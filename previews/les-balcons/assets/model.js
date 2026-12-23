(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zu=0,dc=1,Ju=2;var fc=1,fa=2,ni=3,gi=0,ln=1,He=2,vi=0,es=1,pc=2,mc=3,Zr=4,$u=5,Fi=100,Ku=101,ju=102,Qu=103,th=104,eh=200,nh=201,ih=202,sh=203,Fo=204,Oo=205,rh=206,oh=207,ah=208,lh=209,ch=210,uh=211,hh=212,dh=213,fh=214,pa=0,ma=1,ga=2,ns=3,_a=4,xa=5,ya=6,va=7,gc=0,ph=1,mh=2,Mi=0,gh=1,_h=2,xh=3,Ma=4,yh=5,vh=6,Mh=7;var _c=300,as=301,ls=302,js=303,ba=304,Jr=306,jn=1e3,Ni=1001,Bo=1002,pn=1003,bh=1004;var $r=1005;var We=1006,Sa=1007;var gn=1008;var Gn=1009,xc=1010,yc=1011,Qs=1012,Ta=1013,bi=1014,Wn=1015,Hi=1016,wa=1017,Ea=1018,tr=1020,vc=35902,Mc=35899,bc=1021,Sc=1022,Qe=1023,Bs=1026,er=1027,Aa=1028,Ca=1029,Tc=1030,Ra=1031;var Pa=1033,Kr=33776,jr=33777,Qr=33778,to=33779,Ia=35840,Da=35841,La=35842,Ua=35843,Na=36196,Fa=37492,Oa=37496,Ba=37808,za=37809,ka=37810,Va=37811,Ha=37812,Ga=37813,Wa=37814,Xa=37815,qa=37816,Ya=37817,Za=37818,Ja=37819,$a=37820,Ka=37821,ja=36492,Qa=36494,tl=36495,el=36283,nl=36284,il=36285,sl=36286;var Tr=2300,zo=2301,No=2302,ic=2400,sc=2401,rc=2402;var Sh=3200,Th=3201;var wc=0,wh=1,Si="",Ke="srgb",is="srgb-linear",wr="linear",oe="srgb";var ts=7680;var oc=519,Eh=512,Ah=513,Ch=514,Ec=515,Rh=516,Ph=517,Ih=518,Dh=519,ac=35044;var Ac="300 es",kn=2e3,Er=2001;var Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yu=1234567,Fs=Math.PI/180,zs=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Cc(i,t){return(i%t+t)%t}function Qd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function tf(i,t,e){return i!==t?(e-i)/(t-i):0}function Mr(i,t,e){return(1-e)*i+e*t}function ef(i,t,e,n){return Mr(i,t,1-Math.exp(-e*n))}function nf(i,t=1){return t-Math.abs(Cc(i,t*2)-t)}function sf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function of(i,t){return i+Math.floor(Math.random()*(t-i+1))}function af(i,t){return i+Math.random()*(t-i)}function lf(i){return i*(.5-Math.random())}function cf(i){i!==void 0&&(yu=i);let t=yu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function uf(i){return i*Fs}function hf(i){return i*zs}function df(i){return(i&i-1)===0&&i!==0}function ff(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ns(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _n={DEG2RAD:Fs,RAD2DEG:zs,generateUUID:nr,clamp:Xt,euclideanModulo:Cc,mapLinear:Qd,inverseLerp:tf,lerp:Mr,damp:ef,pingpong:nf,smoothstep:sf,smootherstep:rf,randInt:of,randFloat:af,randFloatSpread:lf,seededRandom:cf,degToRad:uf,radToDeg:hf,isPowerOfTwo:df,ceilPowerOfTwo:ff,floorPowerOfTwo:pf,setQuaternionFromProperEuler:mf,normalize:sn,denormalize:Ns},vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==f||l!==p||u!==g){let m=1-a,d=c*f+l*p+u*g+h*_,T=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let E=Math.sqrt(b),w=Math.atan2(E,d*T);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let v=a*T;if(c=c*m+f*v,l=l*m+p*v,u=u*m+g*v,h=h*m+_*v,m===1-a){let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*p-l*f,t[e+1]=c*g+u*f+l*h-a*p,t[e+2]=l*g+u*p+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new z,vu=new Ie,Vt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],T=s[1],b=s[4],v=s[7],E=s[2],w=s[5],S=s[8];return r[0]=o*_+a*T+c*E,r[3]=o*m+a*b+c*w,r[6]=o*d+a*v+c*S,r[1]=l*_+u*T+h*E,r[4]=l*m+u*b+h*w,r[7]=l*d+u*v+h*S,r[2]=f*_+p*T+g*E,r[5]=f*m+p*b+g*w,r[8]=f*d+p*v+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,p=l*r-o*c,g=e*h+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=h*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Il.makeScale(t,e)),this}rotate(t){return this.premultiply(Il.makeRotation(-t)),this}translate(t,e){return this.premultiply(Il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Il=new Vt;function Rc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){let i=Ar("canvas");return i.style.display="block",i}var Mu={};function ks(i){i in Mu||(Mu[i]=!0,console.warn(i))}function Uh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gf(){let i={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[is]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var te=gf();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=Ar("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_f=0,Vs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xf=0,Ll=new z,on=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=We,o=gn,a=Qe,c=Gn,l=i.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=nr(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=_c;on.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(p+1)/2,E=(d+1)/2,w=(u+f)/4,S=(h+_)/4,A=(g+m)/4;return b>v&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=S/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=S/r,s=A/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(h-_)/T,this.z=(f-u)/T,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new on(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cr=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),uo.subVectors(this.max,pr),Ss.subVectors(t.a,pr),Ts.subVectors(t.b,pr),ws.subVectors(t.c,pr),Ri.subVectors(Ts,Ss),Pi.subVectors(ws,Ts),$i.subVectors(Ss,ws);let e=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-$i.z,$i.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,$i.z,0,-$i.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-$i.y,$i.x,0];return!Ul(e,Ss,Ts,ws,uo)||(e=[1,0,0,0,1,0,0,0,1],!Ul(e,Ss,Ts,ws,uo))?!1:(ho.crossVectors(Ri,Pi),e=[ho.x,ho.y,ho.z],Ul(e,Ss,Ts,ws,uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new z,new z,new z,new z,new z,new z,new z,new z],On=new z,co=new ti,Ss=new z,Ts=new z,ws=new z,Ri=new z,Pi=new z,$i=new z,pr=new z,uo=new z,ho=new z,Ki=new z;function Ul(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),c=t.dot(Ki),l=e.dot(Ki),u=n.dot(Ki);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var yf=new ti,mr=new z,Nl=new z,_i=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(Nl)),this.expandByPoint(mr.copy(t.center).sub(Nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ci=new z,Fl=new z,fo=new z,Ii=new z,Ol=new z,po=new z,Bl=new z,Oi=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fl.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fo),a=Ii.dot(this.direction),c=-Ii.dot(fo),l=Ii.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,p=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Fl).addScaledVector(fo,f),p}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){Ol.subVectors(e,t),po.subVectors(n,t),Bl.crossVectors(Ol,po);let o=this.direction.dot(Bl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);let c=a*this.direction.dot(po.crossVectors(Ii,po));if(c<0)return null;let l=a*this.direction.dot(Ol.cross(Ii));if(l<0||c+l>o)return null;let u=-a*Ii.dot(Bl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,p,g,_,m)}set(t,e,n,s,r,o,a,c,l,u,h,f,p,g,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=p+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,p=c*h,g=l*u,_=l*h;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,p=c*h,g=l*u,_=l*h;e[0]=f-_*a,e[4]=-o*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,p=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=g*l-p,e[8]=f*l+_,e[1]=c*h,e[5]=_*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-f*h,e[8]=g*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*h+g,e[10]=f-_*h}else if(t.order==="XZY"){let f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+_,e[5]=o*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vf,t,Mf)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Di.crossVectors(n,Tn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Di.crossVectors(n,Tn)),Di.normalize(),mo.crossVectors(Tn,Di),s[0]=Di.x,s[4]=mo.x,s[8]=Tn.x,s[1]=Di.y,s[5]=mo.y,s[9]=Tn.y,s[2]=Di.z,s[6]=mo.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],T=n[3],b=n[7],v=n[11],E=n[15],w=s[0],S=s[4],A=s[8],M=s[12],y=s[1],D=s[5],C=s[9],I=s[13],U=s[2],B=s[6],P=s[10],G=s[14],F=s[3],j=s[7],et=s[11],V=s[15];return r[0]=o*w+a*y+c*U+l*F,r[4]=o*S+a*D+c*B+l*j,r[8]=o*A+a*C+c*P+l*et,r[12]=o*M+a*I+c*G+l*V,r[1]=u*w+h*y+f*U+p*F,r[5]=u*S+h*D+f*B+p*j,r[9]=u*A+h*C+f*P+p*et,r[13]=u*M+h*I+f*G+p*V,r[2]=g*w+_*y+m*U+d*F,r[6]=g*S+_*D+m*B+d*j,r[10]=g*A+_*C+m*P+d*et,r[14]=g*M+_*I+m*G+d*V,r[3]=T*w+b*y+v*U+E*F,r[7]=T*S+b*D+v*B+E*j,r[11]=T*A+b*C+v*P+E*et,r[15]=T*M+b*I+v*G+E*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*p-n*c*p)+_*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+m*(+e*l*h-e*a*p-r*o*h+n*o*p+r*a*u-n*l*u)+d*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],T=h*m*l-_*f*l+_*c*p-a*m*p-h*c*d+a*f*d,b=g*f*l-u*m*l-g*c*p+o*m*p+u*c*d-o*f*d,v=u*_*l-g*h*l+g*a*p-o*_*p-u*a*d+o*h*d,E=g*h*c-u*_*c-g*a*f+o*_*f+u*a*m-o*h*m,w=e*T+n*b+s*v+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=T*S,t[1]=(_*f*r-h*m*r-_*s*p+n*m*p+h*s*d-n*f*d)*S,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*d+n*c*d)*S,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*p-n*c*p)*S,t[4]=b*S,t[5]=(u*m*r-g*f*r+g*s*p-e*m*p-u*s*d+e*f*d)*S,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*S,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*p+e*c*p)*S,t[8]=v*S,t[9]=(g*h*r-u*_*r-g*n*p+e*_*p+u*n*d-e*h*d)*S,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*d+e*a*d)*S,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*p-e*a*p)*S,t[12]=E*S,t[13]=(u*_*s-g*h*s+g*n*f-e*_*f-u*n*m+e*h*m)*S,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*S,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,p=r*u,g=r*h,_=o*u,m=o*h,d=a*h,T=c*l,b=c*u,v=c*h,E=n.x,w=n.y,S=n.z;return s[0]=(1-(_+d))*E,s[1]=(p+v)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(f+d))*w,s[6]=(m+T)*w,s[7]=0,s[8]=(g+b)*S,s[9]=(m-T)*S,s[10]=(1-(f+_))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),a=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);let l=1/r,u=1/o,h=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,e.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=kn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===kn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Er)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===kn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Er)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Es=new z,Bn=new Qt,vf=new z(0,0,0),Mf=new z(1,1,1),Di=new z,mo=new z,Tn=new z,Tu=new Qt,wu=new Ie,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wu.setFromEuler(this),this.setFromQuaternion(wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bf=0,Eu=new z,As=new Ie,ui=new Qt,go=new z,gr=new z,Sf=new z,Tf=new Ie,Au=new z(1,0,0),Cu=new z(0,1,0),Ru=new z(0,0,1),Pu={type:"added"},wf={type:"removed"},Cs={type:"childadded",child:null},zl={type:"childremoved",child:null},Xe=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new mn,n=new Ie,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Vt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Cu,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Cu,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?go.copy(t):go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(gr,go,this.up):ui.lookAt(go,gr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),As.setFromRotationMatrix(ui),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wf),zl.child=t,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,Sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Tf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Xe.DEFAULT_UP=new z(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new z,hi=new z,kl=new z,di=new z,Rs=new z,Ps=new z,Iu=new z,Vl=new z,Hl=new z,Gl=new z,Wl=new Te,Xl=new Te,ql=new Te,fi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),hi.subVectors(n,e),kl.subVectors(t,e);let o=zn.dot(zn),a=zn.dot(hi),c=zn.dot(kl),l=hi.dot(hi),u=hi.dot(kl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(t,e),Xl.fromBufferAttribute(t,n),ql.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wl,r.x),o.addScaledVector(Xl,r.y),o.addScaledVector(ql,r.z),o}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),hi.subVectors(t,e),zn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),zn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Rs.subVectors(s,n),Ps.subVectors(r,n),Vl.subVectors(t,n);let c=Rs.dot(Vl),l=Ps.dot(Vl);if(c<=0&&l<=0)return e.copy(n);Hl.subVectors(t,s);let u=Rs.dot(Hl),h=Ps.dot(Hl);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Rs,o);Gl.subVectors(t,r);let p=Rs.dot(Gl),g=Ps.dot(Gl);if(g>=0&&p<=g)return e.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ps,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Iu.subVectors(r,s),a=(h-u)/(h-u+(p-g)),e.copy(s).addScaledVector(Iu,a);let d=1/(m+_+f);return o=_*d,a=f*d,e.copy(n).addScaledVector(Rs,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Yl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Cc(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yl(o,r,t+1/3),this.g=Yl(o,r,t),this.b=Yl(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=Nh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return te.workingToColorSpace($e.copy(this),t),Math.round(Xt($e.r*255,0,255))*65536+Math.round(Xt($e.g*255,0,255))*256+Math.round(Xt($e.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ke){te.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(_o);let n=Mr(Li.h,_o.h,e),s=Mr(Li.s,_o.s,e),r=Mr(Li.l,_o.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new kt;kt.NAMES=Nh;var Ef=0,xi=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=es,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Oo,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==Oo&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ei=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pi=Af();function Af(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Cf(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Xt(i,-65504,65504),pi.floatView[0]=i;let t=pi.uint32View[0],e=t>>23&511;return pi.baseTable[e]+((t&8388607)>>pi.shiftTable[e])}function Rf(i){let t=i>>10;return pi.uint32View[0]=pi.mantissaTable[pi.offsetTable[t]+(i&1023)]+pi.exponentTable[t],pi.floatView[0]}var Rr=class{static toHalfFloat(t){return Cf(t)}static fromHalfFloat(t){return Rf(t)}},Pe=new z,xo=new vt,Pf=0,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ac&&(t.usage=this.usage),t}};var Pr=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ir=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},If=0,Ln=new Qt,Zl=new Xe,Is=new z,wn=new ti,_r=new ti,ze=new z,we=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rc(t)?Ir:Pr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Zl.lookAt(t),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(wn.min,_r.min),wn.expandByPoint(ze),ze.addVectors(wn.max,_r.max),wn.expandByPoint(ze)):(wn.expandByPoint(_r.min),wn.expandByPoint(_r.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)ze.fromBufferAttribute(a,l),c&&(Is.fromBufferAttribute(t,l),ze.add(Is)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new z,c[A]=new z;let l=new z,u=new z,h=new z,f=new vt,p=new vt,g=new vt,_=new z,m=new z;function d(A,M,y){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),u.sub(l),h.sub(l),p.sub(f),g.sub(f);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(D),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(D),a[A].add(_),a[M].add(_),a[y].add(_),c[A].add(m),c[M].add(m),c[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let A=0,M=T.length;A<M;++A){let y=T[A],D=y.start,C=y.count;for(let I=D,U=D+C;I<U;I+=3)d(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new z,v=new z,E=new z,w=new z;function S(A){E.fromBufferAttribute(s,A),w.copy(E);let M=a[A];b.copy(M),b.sub(E.multiplyScalar(E.dot(M))).normalize(),v.crossVectors(w,M);let D=v.dot(c[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,D)}for(let A=0,M=T.length;A<M;++A){let y=T[A],D=y.start,C=y.count;for(let I=D,U=D+C;I<U;I+=3)S(t.getX(I+0)),S(t.getX(I+1)),S(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,h=new z;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new ke(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Du=new Qt,ji=new Oi,yo=new _i,Lu=new z,vo=new z,Mo=new z,bo=new z,Jl=new z,So=new z,Uu=new z,To=new z,re=class extends Xe{constructor(t=new we,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Jl.fromBufferAttribute(h,t),o?So.addScaledVector(Jl,u):So.addScaledVector(Jl.sub(e),u))}e.add(So)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(yo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(yo,Lu)===null||ji.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Du.copy(r).invert(),ji.copy(t.ray).applyMatrix4(Du),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,E=b;v<E;v+=3){let w=a.getX(v),S=a.getX(v+1),A=a.getX(v+2);s=wo(this,d,t,n,l,u,h,w,S,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let T=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);s=wo(this,o,t,n,l,u,h,T,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,E=b;v<E;v+=3){let w=v,S=v+1,A=v+2;s=wo(this,d,t,n,l,u,h,w,S,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let T=m,b=m+1,v=m+2;s=wo(this,o,t,n,l,u,h,T,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Df(i,t,e,n,s,r,o,a){let c;if(t.side===ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===gi,a),c===null)return null;To.copy(a),To.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(To);return l<e.near||l>e.far?null:{distance:l,point:To.clone(),object:i}}function wo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,vo),i.getVertexPosition(c,Mo),i.getVertexPosition(l,bo);let u=Df(i,t,e,n,vo,Mo,bo,Uu);if(u){let h=new z;fi.getBarycoord(Uu,vo,Mo,bo,h),s&&(u.uv=fi.getInterpolatedAttribute(s,a,c,l,h,new vt)),r&&(u.uv1=fi.getInterpolatedAttribute(r,a,c,l,h,new vt)),o&&(u.normal=fi.getInterpolatedAttribute(o,a,c,l,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};fi.getNormal(vo,Mo,bo,f.normal),u.face=f,u.barycoord=h}return u}var qe=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(h,2));function g(_,m,d,T,b,v,E,w,S,A,M){let y=v/S,D=E/A,C=v/2,I=E/2,U=w/2,B=S+1,P=A+1,G=0,F=0,j=new z;for(let et=0;et<P;et++){let V=et*D-I;for(let $=0;$<B;$++){let nt=$*y-C;j[_]=nt*T,j[m]=V*b,j[d]=U,l.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[d]=w>0?1:-1,u.push(j.x,j.y,j.z),h.push($/S),h.push(1-et/A),G+=1}}for(let et=0;et<A;et++)for(let V=0;V<S;V++){let $=f+V+B*et,nt=f+V+B*(et+1),st=f+(V+1)+B*(et+1),ht=f+(V+1)+B*et;c.push($,nt,ht),c.push(nt,st,ht),F+=6}a.addGroup(p,F,M),p+=F,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Lf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Fh={clone:cs,merge:tn},Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Lf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Dr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new z,Nu=new vt,Fu=new vt,je=class extends Dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Fu),e.subVectors(Fu,Nu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ds=-90,Ls=1,Go=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Ds,Ls,t,e);s.layers=this.layers,this.add(s);let r=new je(Ds,Ls,t,e);r.layers=this.layers,this.add(r);let o=new je(Ds,Ls,t,e);o.layers=this.layers,this.add(o);let a=new je(Ds,Ls,t,e);a.layers=this.layers,this.add(a);let c=new je(Ds,Ls,t,e);c.layers=this.layers,this.add(c);let l=new je(Ds,Ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Lr=class extends on{constructor(t=[],e=as,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wo=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qe(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:vi});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===gn&&(e.minFilter=We),new Go(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},rn=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ff={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ff)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ws=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Un=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,c,l=pn,u=pn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new Qt,Ou=new Qt,Eo=[],Bu=new ti,Of=new Qt,xr=new re,yr=new _i,ss=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Of)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Bu.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),yr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),Ou.multiplyMatrices(n,Us),xr.matrixWorld=Ou,xr.raycast(t,Eo);for(let o=0,a=Eo.length;o<a;o++){let c=Eo[o];c.instanceId=r,c.object=this,e.push(c)}Eo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Un(new Float32Array(s*this.count),s,this.count,Aa,Wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$l=new z,Bf=new z,zf=new Vt,fn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$l.subVectors(n,e).cross(Bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zf.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new _i,kf=new vt(.5,.5),Ao=new z,Xs=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,o=new fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],d=r[11],T=r[12],b=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,p-u,d-g,E-T).normalize(),s[1].setComponents(l+o,p+u,d+g,E+T).normalize(),s[2].setComponents(l+a,p+h,d+_,E+b).normalize(),s[3].setComponents(l-a,p-h,d-_,E-b).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,p-f,d-m,E-v).normalize();else if(s[4].setComponents(l-c,p-f,d-m,E-v).normalize(),e===kn)s[5].setComponents(l+c,p+f,d+m,E+v).normalize();else if(e===Er)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=kf.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ao.x=s.normal.x>0?t.max.x:t.min.x,Ao.y=s.normal.y>0?t.max.y:t.min.y,Ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qs=class extends xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xo=new z,qo=new z,zu=new Qt,vr=new Oi,Co=new _i,Kl=new z,ku=new z,Yo=class extends Xe{constructor(t=new we,e=new qs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Xo.fromBufferAttribute(e,s-1),qo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xo.distanceTo(qo);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;zu.copy(s).invert(),vr.copy(t.ray).applyMatrix4(zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){let d=u.getX(_),T=u.getX(_+1),b=Ro(this,t,vr,c,d,T,_);b&&e.push(b)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(p),d=Ro(this,t,vr,c,_,m,g-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){let d=Ro(this,t,vr,c,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){let _=Ro(this,t,vr,c,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ro(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Xo.fromBufferAttribute(a,s),qo.fromBufferAttribute(a,r),e.distanceSqToSegment(Xo,qo,Kl,ku)>n)return;Kl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Kl);if(!(l<t.near||l>t.far))return{distance:l,point:ku.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Vu=new z,Hu=new z,Nr=class extends Yo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Vu.fromBufferAttribute(e,s),Hu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vu.distanceTo(Hu);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ys=class extends on{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zs=class extends on{constructor(t,e,n=bi,s,r,o,a=pn,c=pn,l,u=Bs,h=1){if(u!==Bs&&u!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Or=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],g=0,_=[],m=n/2,d=0;T(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(p,2));function T(){let v=new z,E=new z,w=0,S=(e-t)/n;for(let A=0;A<=r;A++){let M=[],y=A/r,D=y*(e-t)+t;for(let C=0;C<=s;C++){let I=C/s,U=I*c+a,B=Math.sin(U),P=Math.cos(U);E.x=D*B,E.y=-y*n+m,E.z=D*P,h.push(E.x,E.y,E.z),v.set(B,S,P).normalize(),f.push(v.x,v.y,v.z),p.push(I,1-y),M.push(g++)}_.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let y=_[M][A],D=_[M+1][A],C=_[M+1][A+1],I=_[M][A+1];(t>0||M!==0)&&(u.push(y,D,I),w+=3),(e>0||M!==r-1)&&(u.push(D,C,I),w+=3)}l.addGroup(d,w,0),d+=w}function b(v){let E=g,w=new vt,S=new z,A=0,M=v===!0?t:e,y=v===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let D=g;for(let C=0;C<=s;C++){let U=C/s*c+a,B=Math.cos(U),P=Math.sin(U);S.x=M*P,S.y=m*y,S.z=M*B,h.push(S.x,S.y,S.z),f.push(0,y,0),w.x=B*.5+.5,w.y=P*.5*y+.5,p.push(w.x,w.y),g++}for(let C=0;C<s;C++){let I=E+C,U=D+C;v===!0?u.push(U,U+1,I):u.push(U+1,U,I),A+=3}l.addGroup(d,A,v===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Po=new z,Io=new z,jl=new z,Do=new fi,Br=class extends we{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Fs*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},p=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:_,b:m,c:d}=Do;if(_.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),d.fromBufferAttribute(a,l[2]),Do.getNormal(jl),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let T=0;T<3;T++){let b=(T+1)%3,v=h[T],E=h[b],w=Do[u[T]],S=Do[u[b]],A=`${v}_${E}`,M=`${E}_${v}`;M in f&&f[M]?(jl.dot(f[M].normal)<=r&&(p.push(w.x,w.y,w.z),p.push(S.x,S.y,S.z)),f[M]=null):A in f||(f[A]={index0:l[T],index1:l[b],normal:jl.clone()})}}for(let g in f)if(f[g]){let{index0:_,index1:m}=f[g];Po.fromBufferAttribute(a,_),Io.fromBufferAttribute(a,m),p.push(Po.x,Po.y,Po.z),p.push(Io.x,Io.y,Io.z)}this.setAttribute("position",new jt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new vt:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,c=new Qt;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Xt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},zr=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*h+this.aX,l=f*h+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zo=class extends zr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ic(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Lo=new z,Ql=new Ic,tc=new Ic,ec=new Ic,yi=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Lo.subVectors(s[0],s[1]).add(s[0]),l=Lo);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ql.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,_,m),tc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,_,m),ec.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),tc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),ec.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ql.calc(c),tc.calc(c),ec.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Vf(i,t){let e=1-i;return e*e*t}function Hf(i,t){return 2*(1-i)*i*t}function Gf(i,t){return i*i*t}function br(i,t,e,n){return Vf(i,t)+Hf(i,e)+Gf(i,n)}function Wf(i,t){let e=1-i;return e*e*e*t}function Xf(i,t){let e=1-i;return 3*e*e*i*t}function qf(i,t){return 3*(1-i)*i*i*t}function Yf(i,t){return i*i*i*t}function Sr(i,t,e,n,s){return Wf(i,t)+Xf(i,e)+qf(i,n)+Yf(i,s)}var Jo=class extends Nn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends Nn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y),Sr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends Nn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Nn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Nn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Nn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y),br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Gu(a,c.x,l.x,u.x,h.x),Gu(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Zf=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:yi,CubicBezierCurve:Jo,CubicBezierCurve3:$o,EllipseCurve:zr,LineCurve:Ko,LineCurve3:jo,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:kr,SplineCurve:ta});var Hn=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,p=[],g=[],_=[],m=[];for(let d=0;d<u;d++){let T=d*f-o;for(let b=0;b<l;b++){let v=b*h-r;g.push(v,-T,0),_.push(0,0,1),m.push(b/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let T=0;T<a;T++){let b=T+l*d,v=T+l*(d+1),E=T+1+l*(d+1),w=T+1+l*d;p.push(b,v,w),p.push(v,E,w)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var rs=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new z,f=new z,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){let T=[],b=d/n,v=0;d===0&&o===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let w=E/e;h.x=-t*Math.cos(s+w*r)*Math.sin(o+b*a),h.y=t*Math.cos(o+b*a),h.z=t*Math.sin(s+w*r)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(w+v,1-b),T.push(l++)}u.push(T)}for(let d=0;d<n;d++)for(let T=0;T<e;T++){let b=u[d][T+1],v=u[d][T],E=u[d+1][T],w=u[d+1][T+1];(d!==0||o>0)&&p.push(b,v,w),(d!==n-1||c<Math.PI)&&p.push(v,E,w)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vr=class i extends we{constructor(t=new kr(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new vt,u=new z,h=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(p,2));function _(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),T(),d()}function m(b){u=t.getPointAt(b/e,u);let v=o.normals[b],E=o.binormals[b];for(let w=0;w<=s;w++){let S=w/s*Math.PI*2,A=Math.sin(S),M=-Math.cos(S);c.x=M*v.x+A*E.x,c.y=M*v.y+A*E.y,c.z=M*v.z+A*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let E=(s+1)*(b-1)+(v-1),w=(s+1)*b+(v-1),S=(s+1)*b+v,A=(s+1)*(b-1)+v;g.push(E,w,A),g.push(w,S,A)}}function T(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)l.x=b/e,l.y=v/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Zf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ve=class extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hr=class extends Ve{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ea=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},na=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Uo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ia=class extends os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sc:r=t,a=2*e-n;break;case rc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sc:o=t,c=2*n-e;break;case rc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,T=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,b=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let E=0;E!==a;++E)r[E]=d*o[u+E]+T*o[l+E]+b*o[c+E]+v*o[h+E];return r}},sa=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},ra=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Uo(e,this.TimeBufferType),this.values=Uo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Uo(t.times,Array),values:Uo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ia(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case No:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Jf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===No,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let _=e[h+g];if(_!==e[f+g]||_!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=zo;var Bi=class extends En{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Tr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};oa.prototype.ValueTypeName="color";var aa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};aa.prototype.ValueTypeName="number";var la=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ie.slerpFlat(r,0,o,l-a,o,l,c);return r}},Gr=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new la(this.times,this.values,this.getValueSize(),t)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends En{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Tr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};ca.prototype.ValueTypeName="vector";var ua=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Oh=new ua,ha=class{constructor(t){this.manager=t!==void 0?t:Oh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xr=class extends Wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nc=new Qt,Wu=new z,Xu=new z,lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wu),Xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xu),e.updateMatrixWorld(),nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Js=class extends Dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cc=class extends lc{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new cc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var da=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Dc="\\[\\]\\.:\\/",$f=new RegExp("["+Dc+"]","g"),Lc="[^"+Dc+"]",Kf="[^"+Dc.replace("\\.","")+"]",jf=/((?:WC+[\/:])*)/.source.replace("WC",Lc),Qf=/(WCOD+)?/.source.replace("WCOD",Kf),tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),np=new RegExp("^"+jf+Qf+tp+ep+"$"),ip=["material","materials","bones","map"],uc=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($f,"")}static parseTrackName(t){let e=np.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=uc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var qu=new Qt,qr=class{constructor(t,e,n=0,s=1/0){this.ray=new Oi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(t,e=!0,n=[]){return hc(t,this,n,e),n.sort(Yu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)hc(t[s],this,n,e);return n.sort(Yu),n}};function Yu(i,t){return i.distance-t.distance}function hc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)hc(r[o],t,e,!0)}}var Ks=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Xt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Xt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yr=class extends Qn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Uc(i,t,e,n){let s=sp(n);switch(e){case bc:return i*t;case Aa:return i*t/s.components*s.byteLength;case Ca:return i*t/s.components*s.byteLength;case Tc:return i*t*2/s.components*s.byteLength;case Ra:return i*t*2/s.components*s.byteLength;case Sc:return i*t*3/s.components*s.byteLength;case Qe:return i*t*4/s.components*s.byteLength;case Pa:return i*t*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:case Ua:return Math.max(i,16)*Math.max(t,8)/4;case Ia:case La:return Math.max(i,8)*Math.max(t,8)/2;case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ja:case Qa:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sp(i){switch(i){case Gn:case xc:return{byteLength:1,components:1};case Qs:case yc:case Hi:return{byteLength:2,components:1};case wa:case Ea:return{byteLength:2,components:4};case bi:case Ta:case Wn:return{byteLength:4,components:1};case vc:case Mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ad(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ap(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let _=h[p];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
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
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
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
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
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
#endif`,_p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mp=`#ifdef USE_IRIDESCENCE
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
#endif`,bp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ip=`#define PI 3.141592653589793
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
} // validated`,Dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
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
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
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
#endif`,o0=`struct PhysicalMaterial {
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
}`,a0=`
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,x0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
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
#endif`,I0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,J0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,gm=`#define DISTANCE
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`uniform float scale;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,bm=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Cm=`#define NORMAL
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
}`,Rm=`#define PHONG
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
}`,Pm=`#define PHONG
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
}`,Im=`#define STANDARD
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
}`,Dm=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Um=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 color;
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
}`,zm=`uniform float rotation;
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
}`,km=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:lp,alphahash_pars_fragment:cp,alphamap_fragment:up,alphamap_pars_fragment:hp,alphatest_fragment:dp,alphatest_pars_fragment:fp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:_p,begin_vertex:xp,beginnormal_vertex:yp,bsdfs:vp,iridescence_fragment:Mp,bumpmap_pars_fragment:bp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:Tp,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Ep,color_fragment:Ap,color_pars_fragment:Cp,color_pars_vertex:Rp,color_vertex:Pp,common:Ip,cube_uv_reflection_fragment:Dp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Up,displacementmap_vertex:Np,emissivemap_fragment:Fp,emissivemap_pars_fragment:Op,colorspace_fragment:Bp,colorspace_pars_fragment:zp,envmap_fragment:kp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Hp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:t0,envmap_vertex:Wp,fog_vertex:Xp,fog_pars_vertex:qp,fog_fragment:Yp,fog_pars_fragment:Zp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:$p,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:jp,lights_pars_begin:Qp,lights_toon_fragment:e0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:o0,lights_fragment_begin:a0,lights_fragment_maps:l0,lights_fragment_end:c0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:f0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:_0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:y0,morphinstance_vertex:v0,morphcolor_vertex:M0,morphnormal_vertex:b0,morphtarget_pars_vertex:S0,morphtarget_vertex:T0,normal_fragment_begin:w0,normal_fragment_maps:E0,normal_pars_fragment:A0,normal_pars_vertex:C0,normal_vertex:R0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:U0,opaque_fragment:N0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:z0,dithering_pars_fragment:k0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:Z0,skinning_vertex:J0,skinnormal_vertex:$0,specularmap_fragment:K0,specularmap_pars_fragment:j0,tonemapping_fragment:Q0,tonemapping_pars_fragment:tm,transmission_fragment:em,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:om,background_vert:am,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:um,cube_vert:hm,cube_frag:dm,depth_vert:fm,depth_frag:pm,distanceRGBA_vert:mm,distanceRGBA_frag:gm,equirect_vert:_m,equirect_frag:xm,linedashed_vert:ym,linedashed_frag:vm,meshbasic_vert:Mm,meshbasic_frag:bm,meshlambert_vert:Sm,meshlambert_frag:Tm,meshmatcap_vert:wm,meshmatcap_frag:Em,meshnormal_vert:Am,meshnormal_frag:Cm,meshphong_vert:Rm,meshphong_frag:Pm,meshphysical_vert:Im,meshphysical_frag:Dm,meshtoon_vert:Lm,meshtoon_frag:Um,points_vert:Nm,points_frag:Fm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:zm,sprite_frag:km},gt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},ii={basic:{uniforms:tn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:tn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:tn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:tn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:tn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:tn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:tn([gt.points,gt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:tn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:tn([gt.common,gt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:tn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:tn([gt.sprite,gt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:tn([gt.common,gt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:tn([gt.lights,gt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};ii.physical={uniforms:tn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var rl={r:0,b:0,g:0},us=new mn,Vm=new Qt;function Hm(i,t,e,n,s,r,o){let a=new kt(0),c=r===!0?0:1,l,u,h=null,f=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function _(b){let v=!1,E=g(b);E===null?d(a,c):E&&E.isColor&&(d(E,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){let E=g(v);E&&(E.isCubeTexture||E.mapping===Jr)?(u===void 0&&(u=new re(new qe(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:cs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),us.copy(v.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(us)),u.material.toneMapped=te.getTransfer(E.colorSpace)!==oe,(h!==E||f!==E.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,p=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new re(new Hn(2,2),new an({name:"BackgroundMaterial",uniforms:cs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=te.getTransfer(E.colorSpace)!==oe,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,v){b.getRGB(rl,Pc(i)),n.buffers.color.setClear(rl.r,rl.g,rl.b,v,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(a,c)},render:_,addToRenderList:m,dispose:T}}function Gm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,D,C,I,U){let B=!1,P=h(I,C,D);r!==P&&(r=P,l(r.object)),B=p(y,I,C,U),B&&g(y,I,C,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(y,D,C,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,D,C){let I=C.wireframe===!0,U=n[y.id];U===void 0&&(U={},n[y.id]=U);let B=U[D.id];B===void 0&&(B={},U[D.id]=B);let P=B[I];return P===void 0&&(P=f(c()),B[I]=P),P}function f(y){let D=[],C=[],I=[];for(let U=0;U<e;U++)D[U]=0,C[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:I,object:y,attributes:{},index:null}}function p(y,D,C,I){let U=r.attributes,B=D.attributes,P=0,G=C.getAttributes();for(let F in G)if(G[F].location>=0){let et=U[F],V=B[F];if(V===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(V=y.instanceColor)),et===void 0||et.attribute!==V||V&&et.data!==V.data)return!0;P++}return r.attributesNum!==P||r.index!==I}function g(y,D,C,I){let U={},B=D.attributes,P=0,G=C.getAttributes();for(let F in G)if(G[F].location>=0){let et=B[F];et===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(et=y.instanceColor));let V={};V.attribute=et,et&&et.data&&(V.data=et.data),U[F]=V,P++}r.attributes=U,r.attributesNum=P,r.index=I}function _(){let y=r.newAttributes;for(let D=0,C=y.length;D<C;D++)y[D]=0}function m(y){d(y,0)}function d(y,D){let C=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;C[y]=1,I[y]===0&&(i.enableVertexAttribArray(y),I[y]=1),U[y]!==D&&(i.vertexAttribDivisor(y,D),U[y]=D)}function T(){let y=r.newAttributes,D=r.enabledAttributes;for(let C=0,I=D.length;C<I;C++)D[C]!==y[C]&&(i.disableVertexAttribArray(C),D[C]=0)}function b(y,D,C,I,U,B,P){P===!0?i.vertexAttribIPointer(y,D,C,U,B):i.vertexAttribPointer(y,D,C,I,U,B)}function v(y,D,C,I){_();let U=I.attributes,B=C.getAttributes(),P=D.defaultAttributeValues;for(let G in B){let F=B[G];if(F.location>=0){let j=U[G];if(j===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){let et=j.normalized,V=j.itemSize,$=t.get(j);if($===void 0)continue;let nt=$.buffer,st=$.type,ht=$.bytesPerElement,k=st===i.INT||st===i.UNSIGNED_INT||j.gpuType===Ta;if(j.isInterleavedBufferAttribute){let W=j.data,tt=W.stride,pt=j.offset;if(W.isInstancedInterleavedBuffer){for(let ut=0;ut<F.locationSize;ut++)d(F.location+ut,W.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ut=0;ut<F.locationSize;ut++)m(F.location+ut);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let ut=0;ut<F.locationSize;ut++)b(F.location+ut,V/F.locationSize,st,et,tt*ht,(pt+V/F.locationSize*ut)*ht,k)}else{if(j.isInstancedBufferAttribute){for(let W=0;W<F.locationSize;W++)d(F.location+W,j.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let W=0;W<F.locationSize;W++)m(F.location+W);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let W=0;W<F.locationSize;W++)b(F.location+W,V/F.locationSize,st,et,V*ht,V/F.locationSize*W*ht,k)}}else if(P!==void 0){let et=P[G];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(F.location,et);break;case 3:i.vertexAttrib3fv(F.location,et);break;case 4:i.vertexAttrib4fv(F.location,et);break;default:i.vertexAttrib1fv(F.location,et)}}}}T()}function E(){A();for(let y in n){let D=n[y];for(let C in D){let I=D[C];for(let U in I)u(I[U].object),delete I[U];delete D[C]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let D=n[y.id];for(let C in D){let I=D[C];for(let U in I)u(I[U].object),delete I[U];delete D[C]}delete n[y.id]}function S(y){for(let D in n){let C=n[D];if(C[y.id]===void 0)continue;let I=C[y.id];for(let U in I)u(I[U].object),delete I[U];delete C[y.id]}}function A(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function Wm(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];e.update(p,n,1)}function c(l,u,h,f){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Qe&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Gn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Wn&&!A)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:E,maxSamples:w}}function qm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fn,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let T=r?0:n,b=T*4,v=d.clippingState||null;c.value=v,v=u(g,f,b,p);for(let E=0;E!==b;++E)v[E]=e[E];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,p,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let d=p+_*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,v=p;b!==_;++b,v+=4)o.copy(h[b]).applyMatrix4(T,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Ym(i){let t=new WeakMap;function e(o,a){return a===js?o.mapping=as:a===ba&&(o.mapping=ls),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===js||a===ba)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wo(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var sr=4,Bh=[.125,.215,.35,.446,.526,.582],fs=20,Nc=new Js,zh=new kt,Fc=null,Oc=0,Bc=0,zc=!1,ds=(1+Math.sqrt(5))/2,ir=1/ds,kh=[new z(-ds,ir,0),new z(ds,ir,0),new z(-ir,0,ds),new z(ir,0,ds),new z(0,ds,-ir),new z(0,ds,ir),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Zm=new z,ll=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zm}=r;Fc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),Bc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fc,Oc,Bc),this._renderer.xr.enabled=zc,t.scissorTest=!1,ol(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),Bc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:Hi,format:Qe,colorSpace:is,depthBuffer:!1},s=Vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jm(r)),this._blurMaterial=$m(r,t,e)}return s}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,Nc)}_sceneToCubeUV(t,e,n,s,r){let c=new je(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(zh),h.toneMapping=Mi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new ei({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new re(new qe,_),d=!1,T=t.background;T?T.isColor&&(_.color.copy(T),t.background=null,d=!0):(_.color.copy(zh),d=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let E=this._cubeSize;ol(s,v*E,b>2?E:0,E,E),h.setRenderTarget(s),d&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=T}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===as||t.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ol(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Nc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kh[(s-r-1)%kh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new re(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*fs-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):fs;m>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fs}`);let d=[],T=0;for(let S=0;S<fs;++S){let A=S/_,M=Math.exp(-A*A/2);d.push(M),S===0?T+=M:S<m&&(T+=2*M)}for(let S=0;S<d.length;S++)d[S]=d[S]/T;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let v=this._sizeLods[s],E=3*v*(s>b-sr?s-b+sr:0),w=4*(this._cubeSize-v);ol(e,E,w,3*v,2*v),c.setRenderTarget(e),c.render(h,Nc)}};function Jm(i){let t=[],e=[],n=[],s=i,r=i-sr+1+Bh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-sr?c=Bh[o-i+sr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,d=1,T=new Float32Array(_*g*p),b=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let w=0;w<p;w++){let S=w%3*2/3-1,A=w>2?0:-1,M=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];T.set(M,_*g*w),b.set(f,m*g*w);let y=[w,w,w,w,w,w];v.set(y,d*g*w)}let E=new we;E.setAttribute("position",new ke(T,_)),E.setAttribute("uv",new ke(b,m)),E.setAttribute("faceIndex",new ke(v,d)),t.push(E),s>sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vh(i,t,e){let n=new Vn(i,t,e);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ol(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $m(i,t,e){let n=new Float32Array(fs),s=new z(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Hh(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Gh(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Jc(){return`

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
	`}function Km(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===js||c===ba,u=c===as||c===ls;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ll(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new ll(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function jm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qm(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function l(h){let f=[],p=h.index,g=h.attributes.position,_=0;if(p!==null){let T=p.array;_=p.version;for(let b=0,v=T.length;b<v;b+=3){let E=T[b+0],w=T[b+1],S=T[b+2];f.push(E,w,w,S,S,E)}}else if(g!==void 0){let T=g.array;_=g.version;for(let b=0,v=T.length/3-1;b<v;b+=3){let E=b+0,w=b+1,S=b+2;f.push(E,w,w,S,S,E)}}else return;let m=new(Rc(f)?Ir:Pr)(f,1);m.version=_;let d=r.get(h);d&&t.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function t1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function u(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function h(f,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let T=0;T<g;T++)d+=p[T]*_[T];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function e1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function n1(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*E*4*h),S=new Cr(w,v,E,h);S.type=Wn,S.needsUpdate=!0;let A=b*4;for(let y=0;y<h;y++){let D=m[y],C=d[y],I=T[y],U=v*E*4*y;for(let B=0;B<D.count;B++){let P=B*A;p===!0&&(s.fromBufferAttribute(D,B),w[U+P+0]=s.x,w[U+P+1]=s.y,w[U+P+2]=s.z,w[U+P+3]=0),g===!0&&(s.fromBufferAttribute(C,B),w[U+P+4]=s.x,w[U+P+5]=s.y,w[U+P+6]=s.z,w[U+P+7]=0),_===!0&&(s.fromBufferAttribute(I,B),w[U+P+8]=s.x,w[U+P+9]=s.y,w[U+P+10]=s.z,w[U+P+11]=I.itemSize===4?s.w:1)}}f={count:h,texture:S,size:new vt(v,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function i1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ld=new on,Wh=new Zs(1,1),cd=new Cr,ud=new Ho,hd=new Lr,Xh=[],qh=[],Yh=new Float32Array(16),Zh=new Float32Array(9),Jh=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xh[s];if(r===void 0&&(r=new Float32Array(s),Xh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ul(i,t){let e=qh[t];e===void 0&&(e=new Int32Array(t),qh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function l1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),Ue(e,n)}}function c1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,n))return;Zh.set(n),i.uniformMatrix3fv(this.addr,!1,Zh),Ue(e,n)}}function u1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,n))return;Yh.set(n),i.uniformMatrix4fv(this.addr,!1,Yh),Ue(e,n)}}function h1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function m1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wh.compareFunction=Ec,r=Wh):r=ld,e.setTexture2D(t||r,s)}function v1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ud,s)}function M1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hd,s)}function b1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cd,s)}function S1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return o1;case 35666:return a1;case 35674:return l1;case 35675:return c1;case 35676:return u1;case 5124:case 35670:return h1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return _1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return b1}}function T1(i,t){i.uniform1fv(this.addr,t)}function w1(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function E1(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function A1(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function C1(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function R1(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function P1(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function I1(i,t){i.uniform1iv(this.addr,t)}function D1(i,t){i.uniform2iv(this.addr,t)}function L1(i,t){i.uniform3iv(this.addr,t)}function U1(i,t){i.uniform4iv(this.addr,t)}function N1(i,t){i.uniform1uiv(this.addr,t)}function F1(i,t){i.uniform2uiv(this.addr,t)}function O1(i,t){i.uniform3uiv(this.addr,t)}function B1(i,t){i.uniform4uiv(this.addr,t)}function z1(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ld,r[o])}function k1(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ud,r[o])}function V1(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hd,r[o])}function H1(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cd,r[o])}function G1(i){switch(i){case 5126:return T1;case 35664:return w1;case 35665:return E1;case 35666:return A1;case 35674:return C1;case 35675:return R1;case 35676:return P1;case 5124:case 35670:return I1;case 35667:case 35671:return D1;case 35668:case 35672:return L1;case 35669:case 35673:return U1;case 5125:return N1;case 36294:return F1;case 36295:return O1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return H1}}var Vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S1(e.type)}},Hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G1(e.type)}},Gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},kc=/(\w+)(\])?(\[|\.)?/g;function $h(i,t){i.seq.push(t),i.map[t.id]=t}function W1(i,t,e){let n=i.name,s=n.length;for(kc.lastIndex=0;;){let r=kc.exec(n),o=kc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){$h(e,l===void 0?new Vc(a,i,t):new Hc(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Gc(a),$h(e,h)),e=h}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);W1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Kh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X1=37297,q1=0;function Y1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jh=new Vt;function Z1(i){te._getMatrix(jh,te.workingColorSpace,i);let t=`mat3( ${jh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case wr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Y1(i.getShaderSource(t),a)}else return r}function J1(i,t){let e=Z1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $1(i,t){let e;switch(t){case gh:e="Linear";break;case _h:e="Reinhard";break;case xh:e="Cineon";break;case Ma:e="ACESFilmic";break;case vh:e="AgX";break;case Mh:e="Neutral";break;case yh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var al=new z;function K1(){te.getLuminanceCoefficients(al);let i=al.x.toFixed(4),t=al.y.toFixed(4),e=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function Q1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function eo(i){return i!==""}function td(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ed(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(i){return i.replace(eg,ig)}var ng=new Map;function ig(i,t){let e=Yt[t];if(e===void 0){let n=ng.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wc(e)}var sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(i){return i.replace(sg,rg)}function rg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function id(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function og(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fa?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function ag(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case ls:t="ENVMAP_TYPE_CUBE";break;case Jr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ls:t="ENVMAP_MODE_REFRACTION";break}return t}function cg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gc:t="ENVMAP_BLENDING_MULTIPLY";break;case ph:t="ENVMAP_BLENDING_MIX";break;case mh:t="ENVMAP_BLENDING_ADD";break}return t}function ug(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=og(e),l=ag(e),u=lg(e),h=cg(e),f=ug(e),p=j1(e),g=Q1(r),_=s.createProgram(),m,d,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(eo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(eo).join(`
`),d.length>0&&(d+=`
`)):(m=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),d=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?$1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,J1("linearToOutputTexel",e.outputColorSpace),K1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),o=Wc(o),o=td(o,e),o=ed(o,e),a=Wc(a),a=td(a,e),a=ed(a,e),o=nd(o),a=nd(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=T+m+o,v=T+d+a,E=Kh(s,s.VERTEX_SHADER,b),w=Kh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(D){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(E)||"",U=s.getShaderInfoLog(w)||"",B=C.trim(),P=I.trim(),G=U.trim(),F=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{let et=Qh(s,E,"vertex"),V=Qh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+et+`
`+V)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(P===""||G==="")&&(j=!1);j&&(D.diagnostics={runnable:F,programLog:B,vertexShader:{log:P,prefix:m},fragmentShader:{log:G,prefix:d}})}s.deleteShader(E),s.deleteShader(w),A=new rr(s,_),M=tg(s,_)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,X1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var dg=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qc(t),e.set(t,n)),n}},qc=class{constructor(t){this.id=dg++,this.code=t,this.usedTimes=0}};function fg(i,t,e,n,s,r,o){let a=new Hs,c=new Xc,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,D,C,I){let U=C.fog,B=I.geometry,P=M.isMeshStandardMaterial?C.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||P),F=G&&G.mapping===Jr?G.image.height:null,j=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let et=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,V=et!==void 0?et.length:0,$=0;B.morphAttributes.position!==void 0&&($=1),B.morphAttributes.normal!==void 0&&($=2),B.morphAttributes.color!==void 0&&($=3);let nt,st,ht,k;if(j){let se=ii[j];nt=se.vertexShader,st=se.fragmentShader}else nt=M.vertexShader,st=M.fragmentShader,c.update(M),ht=c.getVertexShaderID(M),k=c.getFragmentShaderID(M);let W=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),pt=I.isInstancedMesh===!0,ut=I.isBatchedMesh===!0,Dt=!!M.map,Kt=!!M.matcap,O=!!G,ee=!!M.aoMap,Bt=!!M.lightMap,Mt=!!M.bumpMap,bt=!!M.normalMap,ie=!!M.displacementMap,St=!!M.emissiveMap,Wt=!!M.metalnessMap,Re=!!M.roughnessMap,xe=M.anisotropy>0,L=M.clearcoat>0,x=M.dispersion>0,N=M.iridescence>0,Y=M.sheen>0,Q=M.transmission>0,Z=xe&&!!M.anisotropyMap,wt=L&&!!M.clearcoatMap,lt=L&&!!M.clearcoatNormalMap,Ct=L&&!!M.clearcoatRoughnessMap,Rt=N&&!!M.iridescenceMap,rt=N&&!!M.iridescenceThicknessMap,mt=Y&&!!M.sheenColorMap,Ft=Y&&!!M.sheenRoughnessMap,It=!!M.specularMap,xt=!!M.specularColorMap,qt=!!M.specularIntensityMap,H=Q&&!!M.transmissionMap,ct=Q&&!!M.thicknessMap,ft=!!M.gradientMap,Et=!!M.alphaMap,ot=M.alphaTest>0,it=!!M.alphaHash,Pt=!!M.extensions,Gt=Mi;M.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let fe={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:nt,fragmentShader:st,defines:M.defines,customVertexShaderID:ht,customFragmentShaderID:k,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:ut,batchingColor:ut&&I._colorsTexture!==null,instancing:pt,instancingColor:pt&&I.instanceColor!==null,instancingMorph:pt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:is,alphaToCoverage:!!M.alphaToCoverage,map:Dt,matcap:Kt,envMap:O,envMapMode:O&&G.mapping,envMapCubeUVHeight:F,aoMap:ee,lightMap:Bt,bumpMap:Mt,normalMap:bt,displacementMap:f&&ie,emissiveMap:St,normalMapObjectSpace:bt&&M.normalMapType===wh,normalMapTangentSpace:bt&&M.normalMapType===wc,metalnessMap:Wt,roughnessMap:Re,anisotropy:xe,anisotropyMap:Z,clearcoat:L,clearcoatMap:wt,clearcoatNormalMap:lt,clearcoatRoughnessMap:Ct,dispersion:x,iridescence:N,iridescenceMap:Rt,iridescenceThicknessMap:rt,sheen:Y,sheenColorMap:mt,sheenRoughnessMap:Ft,specularMap:It,specularColorMap:xt,specularIntensityMap:qt,transmission:Q,transmissionMap:H,thicknessMap:ct,gradientMap:ft,opaque:M.transparent===!1&&M.blending===es&&M.alphaToCoverage===!1,alphaMap:Et,alphaTest:ot,alphaHash:it,combine:M.combine,mapUv:Dt&&_(M.map.channel),aoMapUv:ee&&_(M.aoMap.channel),lightMapUv:Bt&&_(M.lightMap.channel),bumpMapUv:Mt&&_(M.bumpMap.channel),normalMapUv:bt&&_(M.normalMap.channel),displacementMapUv:ie&&_(M.displacementMap.channel),emissiveMapUv:St&&_(M.emissiveMap.channel),metalnessMapUv:Wt&&_(M.metalnessMap.channel),roughnessMapUv:Re&&_(M.roughnessMap.channel),anisotropyMapUv:Z&&_(M.anisotropyMap.channel),clearcoatMapUv:wt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:lt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(M.sheenRoughnessMap.channel),specularMapUv:It&&_(M.specularMap.channel),specularColorMapUv:xt&&_(M.specularColorMap.channel),specularIntensityMapUv:qt&&_(M.specularIntensityMap.channel),transmissionMapUv:H&&_(M.transmissionMap.channel),thicknessMapUv:ct&&_(M.thicknessMap.channel),alphaMapUv:Et&&_(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(bt||xe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Dt||Et),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:tt,skinning:I.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:$,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Dt&&M.map.isVideoTexture===!0&&te.getTransfer(M.map.colorSpace)===oe,decodeVideoTextureEmissive:St&&M.emissiveMap.isVideoTexture===!0&&te.getTransfer(M.emissiveMap.colorSpace)===oe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===He,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&M.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function d(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)y.push(D),y.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(T(y,M),b(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function T(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let y=g[M.type],D;if(y){let C=ii[y];D=Fh.clone(C.uniforms)}else D=M.uniforms;return D}function E(M,y){let D;for(let C=0,I=u.length;C<I;C++){let U=u[C];if(U.cacheKey===y){D=U,++D.usedTimes;break}}return D===void 0&&(D=new hg(i,y,M,r),u.push(D)),D}function w(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function S(M){c.remove(M)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:S,programs:u,dispose:A}}function pg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function sd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,p,g,_,m){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=m),t++,d}function a(h,f,p,g,_,m){let d=o(h,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(h,f,p,g,_,m){let d=o(h,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(h,f){e.length>1&&e.sort(h||mg),n.length>1&&n.sort(f||sd),s.length>1&&s.sort(f||sd)}function u(){for(let h=t,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function gg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rd,i.set(n,[o])):s>=r.length?(o=new rd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function _g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new kt};break;case"SpotLight":e={position:new z,direction:new z,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function xg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yg=0;function vg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mg(i){let t=new _g,e=xg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new Qt,o=new Qt;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,T=0,b=0,v=0,E=0,w=0,S=0;l.sort(vg);for(let M=0,y=l.length;M<y;M++){let D=l[M],C=D.color,I=D.intensity,U=D.distance,B=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=C.r*I,h+=C.g*I,f+=C.b*I;else if(D.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(D.sh.coefficients[P],I);S++}else if(D.isDirectionalLight){let P=t.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,F=e.get(D);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=D.shadow.matrix,T++}n.directional[p]=P,p++}else if(D.isSpotLight){let P=t.get(D);P.position.setFromMatrixPosition(D.matrixWorld),P.color.copy(C).multiplyScalar(I),P.distance=U,P.coneCos=Math.cos(D.angle),P.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),P.decay=D.decay,n.spot[_]=P;let G=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,G.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[_]=G.matrix,D.castShadow){let F=e.get(D);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=B,v++}_++}else if(D.isRectAreaLight){let P=t.get(D);P.color.copy(C).multiplyScalar(I),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=P,m++}else if(D.isPointLight){let P=t.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),P.distance=D.distance,P.decay=D.decay,D.castShadow){let G=D.shadow,F=e.get(D);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=P,g++}else if(D.isHemisphereLight){let P=t.get(D);P.skyColor.copy(D.color).multiplyScalar(I),P.groundColor.copy(D.groundColor).multiplyScalar(I),n.hemi[d]=P,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==T||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==E||A.numLightProbes!==S)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=T,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=E,A.numLightProbes=S,n.version=yg++)}function c(l,u){let h=0,f=0,p=0,g=0,_=0,m=u.matrixWorldInverse;for(let d=0,T=l.length;d<T;d++){let b=l[d];if(b.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(b.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function od(i){let t=new Mg(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function bg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new od(i),t.set(s,[a])):r>=o.length?(a=new od(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`;function wg(i,t,e){let n=new Xs,s=new vt,r=new vt,o=new Te,a=new ea({depthPacking:Th}),c=new na,l={},u=e.maxTextureSize,h={[gi]:ln,[ln]:gi,[He]:He},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Sg,fragmentShader:Tg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let d=this.type;this.render=function(w,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),C=i.state;C.setBlending(vi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=d!==ni&&this.type===ni,U=d===ni&&this.type!==ni;for(let B=0,P=w.length;B<P;B++){let G=w[B],F=G.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let j=F.getFrameExtents();if(s.multiply(j),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,F.mapSize.y=r.y)),F.map===null||I===!0||U===!0){let V=this.type!==ni?{minFilter:pn,magFilter:pn}:{};F.map!==null&&F.map.dispose(),F.map=new Vn(s.x,s.y,V),F.map.texture.name=G.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let et=F.getViewportCount();for(let V=0;V<et;V++){let $=F.getViewport(V);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),C.viewport(o),F.updateMatrices(G,V),n=F.getFrustum(),v(S,A,F.camera,G,this.type)}F.isPointLightShadow!==!0&&this.type===ni&&T(F,A),F.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,D)};function T(w,S){let A=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Vn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(S,null,A,f,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(S,null,A,p,_,null)}function b(w,S,A,M){let y=null,D=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)y=D;else if(y=A.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let C=y.uuid,I=S.uuid,U=l[C];U===void 0&&(U={},l[C]=U);let B=U[I];B===void 0&&(B=y.clone(),U[I]=B,S.addEventListener("dispose",E)),y=B}if(y.visible=S.visible,y.wireframe=S.wireframe,M===ni?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:h[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let C=i.properties.get(y);C.light=A}return y}function v(w,S,A,M,y){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let I=t.update(w),U=w.material;if(Array.isArray(U)){let B=I.groups;for(let P=0,G=B.length;P<G;P++){let F=B[P],j=U[F.materialIndex];if(j&&j.visible){let et=b(w,j,M,y);w.onBeforeShadow(i,w,S,A,I,et,F),i.renderBufferDirect(A,null,I,et,w,F),w.onAfterShadow(i,w,S,A,I,et,F)}}}else if(U.visible){let B=b(w,U,M,y);w.onBeforeShadow(i,w,S,A,I,B,null),i.renderBufferDirect(A,null,I,B,w,null),w.onAfterShadow(i,w,S,A,I,B,null)}}let C=w.children;for(let I=0,U=C.length;I<U;I++)v(C[I],S,A,M,y)}function E(w){w.target.removeEventListener("dispose",E);for(let A in l){let M=l[A],y=w.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var Eg={[pa]:ma,[ga]:ya,[_a]:va,[ns]:xa,[ma]:pa,[ya]:ga,[va]:_a,[xa]:ns};function Ag(i,t){function e(){let H=!1,ct=new Te,ft=null,Et=new Te(0,0,0,0);return{setMask:function(ot){ft!==ot&&!H&&(i.colorMask(ot,ot,ot,ot),ft=ot)},setLocked:function(ot){H=ot},setClear:function(ot,it,Pt,Gt,fe){fe===!0&&(ot*=Gt,it*=Gt,Pt*=Gt),ct.set(ot,it,Pt,Gt),Et.equals(ct)===!1&&(i.clearColor(ot,it,Pt,Gt),Et.copy(ct))},reset:function(){H=!1,ft=null,Et.set(-1,0,0,0)}}}function n(){let H=!1,ct=!1,ft=null,Et=null,ot=null;return{setReversed:function(it){if(ct!==it){let Pt=t.get("EXT_clip_control");it?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ct=it;let Gt=ot;ot=null,this.setClear(Gt)}},getReversed:function(){return ct},setTest:function(it){it?W(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(it){ft!==it&&!H&&(i.depthMask(it),ft=it)},setFunc:function(it){if(ct&&(it=Eg[it]),Et!==it){switch(it){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=it}},setLocked:function(it){H=it},setClear:function(it){ot!==it&&(ct&&(it=1-it),i.clearDepth(it),ot=it)},reset:function(){H=!1,ft=null,Et=null,ot=null,ct=!1}}}function s(){let H=!1,ct=null,ft=null,Et=null,ot=null,it=null,Pt=null,Gt=null,fe=null;return{setTest:function(se){H||(se?W(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(se){ct!==se&&!H&&(i.stencilMask(se),ct=se)},setFunc:function(se,ai,Kn){(ft!==se||Et!==ai||ot!==Kn)&&(i.stencilFunc(se,ai,Kn),ft=se,Et=ai,ot=Kn)},setOp:function(se,ai,Kn){(it!==se||Pt!==ai||Gt!==Kn)&&(i.stencilOp(se,ai,Kn),it=se,Pt=ai,Gt=Kn)},setLocked:function(se){H=se},setClear:function(se){fe!==se&&(i.clearStencil(se),fe=se)},reset:function(){H=!1,ct=null,ft=null,Et=null,ot=null,it=null,Pt=null,Gt=null,fe=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,T=null,b=null,v=null,E=null,w=null,S=new kt(0,0,0),A=0,M=!1,y=null,D=null,C=null,I=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,G=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),P=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),P=G>=2);let j=null,et={},V=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),nt=new Te().fromArray(V),st=new Te().fromArray($);function ht(H,ct,ft,Et){let ot=new Uint8Array(4),it=i.createTexture();i.bindTexture(H,it),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<ft;Pt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(ct+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return it}let k={};k[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(ns),Mt(!1),bt(dc),W(i.CULL_FACE),ee(vi);function W(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function tt(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function pt(H,ct){return h[H]!==ct?(i.bindFramebuffer(H,ct),h[H]=ct,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ct),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function ut(H,ct){let ft=p,Et=!1;if(H){ft=f.get(ct),ft===void 0&&(ft=[],f.set(ct,ft));let ot=H.textures;if(ft.length!==ot.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Pt=ot.length;it<Pt;it++)ft[it]=i.COLOR_ATTACHMENT0+it;ft.length=ot.length,Et=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,Et=!0);Et&&i.drawBuffers(ft)}function Dt(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let Kt={[Fi]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};Kt[Qu]=i.MIN,Kt[th]=i.MAX;let O={[eh]:i.ZERO,[nh]:i.ONE,[ih]:i.SRC_COLOR,[Fo]:i.SRC_ALPHA,[ch]:i.SRC_ALPHA_SATURATE,[ah]:i.DST_COLOR,[rh]:i.DST_ALPHA,[sh]:i.ONE_MINUS_SRC_COLOR,[Oo]:i.ONE_MINUS_SRC_ALPHA,[lh]:i.ONE_MINUS_DST_COLOR,[oh]:i.ONE_MINUS_DST_ALPHA,[uh]:i.CONSTANT_COLOR,[hh]:i.ONE_MINUS_CONSTANT_COLOR,[dh]:i.CONSTANT_ALPHA,[fh]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(H,ct,ft,Et,ot,it,Pt,Gt,fe,se){if(H===vi){_===!0&&(tt(i.BLEND),_=!1);return}if(_===!1&&(W(i.BLEND),_=!0),H!==$u){if(H!==m||se!==M){if((d!==Fi||v!==Fi)&&(i.blendEquation(i.FUNC_ADD),d=Fi,v=Fi),se)switch(H){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pc:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zr:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}T=null,b=null,E=null,w=null,S.set(0,0,0),A=0,m=H,M=se}return}ot=ot||ct,it=it||ft,Pt=Pt||Et,(ct!==d||ot!==v)&&(i.blendEquationSeparate(Kt[ct],Kt[ot]),d=ct,v=ot),(ft!==T||Et!==b||it!==E||Pt!==w)&&(i.blendFuncSeparate(O[ft],O[Et],O[it],O[Pt]),T=ft,b=Et,E=it,w=Pt),(Gt.equals(S)===!1||fe!==A)&&(i.blendColor(Gt.r,Gt.g,Gt.b,fe),S.copy(Gt),A=fe),m=H,M=!1}function Bt(H,ct){H.side===He?tt(i.CULL_FACE):W(i.CULL_FACE);let ft=H.side===ln;ct&&(ft=!ft),Mt(ft),H.blending===es&&H.transparent===!1?ee(vi):ee(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Et=H.stencilWrite;a.setTest(Et),Et&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),St(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(H){y!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),y=H)}function bt(H){H!==Zu?(W(i.CULL_FACE),H!==D&&(H===dc?i.cullFace(i.BACK):H===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),D=H}function ie(H){H!==C&&(P&&i.lineWidth(H),C=H)}function St(H,ct,ft){H?(W(i.POLYGON_OFFSET_FILL),(I!==ct||U!==ft)&&(i.polygonOffset(ct,ft),I=ct,U=ft)):tt(i.POLYGON_OFFSET_FILL)}function Wt(H){H?W(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function Re(H){H===void 0&&(H=i.TEXTURE0+B-1),j!==H&&(i.activeTexture(H),j=H)}function xe(H,ct,ft){ft===void 0&&(j===null?ft=i.TEXTURE0+B-1:ft=j);let Et=et[ft];Et===void 0&&(Et={type:void 0,texture:void 0},et[ft]=Et),(Et.type!==H||Et.texture!==ct)&&(j!==ft&&(i.activeTexture(ft),j=ft),i.bindTexture(H,ct||k[H]),Et.type=H,Et.texture=ct)}function L(){let H=et[j];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Rt(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function rt(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(H){nt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),nt.copy(H))}function Ft(H){st.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),st.copy(H))}function It(H,ct){let ft=l.get(ct);ft===void 0&&(ft=new WeakMap,l.set(ct,ft));let Et=ft.get(H);Et===void 0&&(Et=i.getUniformBlockIndex(ct,H.name),ft.set(H,Et))}function xt(H,ct){let Et=l.get(ct).get(H);c.get(ct)!==Et&&(i.uniformBlockBinding(ct,Et,H.__bindingPointIndex),c.set(ct,Et))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,et={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,T=null,b=null,v=null,E=null,w=null,S=new kt(0,0,0),A=0,M=!1,y=null,D=null,C=null,I=null,U=null,nt.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:tt,bindFramebuffer:pt,drawBuffers:ut,useProgram:Dt,setBlending:ee,setMaterial:Bt,setFlipSided:Mt,setCullFace:bt,setLineWidth:ie,setPolygonOffset:St,setScissorTest:Wt,activeTexture:Re,bindTexture:xe,unbindTexture:L,compressedTexImage2D:x,compressedTexImage3D:N,texImage2D:Rt,texImage3D:rt,updateUBOMapping:It,uniformBlockBinding:xt,texStorage2D:lt,texStorage3D:Ct,texSubImage2D:Y,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:wt,scissor:mt,viewport:Ft,reset:qt}}function Cg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,x){return p?new OffscreenCanvas(L,x):Ar("canvas")}function _(L,x,N){let Y=1,Q=xe(L);if((Q.width>N||Q.height>N)&&(Y=N/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Z=Math.floor(Y*Q.width),wt=Math.floor(Y*Q.height);h===void 0&&(h=g(Z,wt));let lt=x?g(Z,wt):h;return lt.width=Z,lt.height=wt,lt.getContext("2d").drawImage(L,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+wt+")."),lt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function m(L){return L.generateMipmaps}function d(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,x,N,Y,Q=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=x;if(x===i.RED&&(N===i.FLOAT&&(Z=i.R32F),N===i.HALF_FLOAT&&(Z=i.R16F),N===i.UNSIGNED_BYTE&&(Z=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.R8UI),N===i.UNSIGNED_SHORT&&(Z=i.R16UI),N===i.UNSIGNED_INT&&(Z=i.R32UI),N===i.BYTE&&(Z=i.R8I),N===i.SHORT&&(Z=i.R16I),N===i.INT&&(Z=i.R32I)),x===i.RG&&(N===i.FLOAT&&(Z=i.RG32F),N===i.HALF_FLOAT&&(Z=i.RG16F),N===i.UNSIGNED_BYTE&&(Z=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RG8UI),N===i.UNSIGNED_SHORT&&(Z=i.RG16UI),N===i.UNSIGNED_INT&&(Z=i.RG32UI),N===i.BYTE&&(Z=i.RG8I),N===i.SHORT&&(Z=i.RG16I),N===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),N===i.UNSIGNED_INT&&(Z=i.RGB32UI),N===i.BYTE&&(Z=i.RGB8I),N===i.SHORT&&(Z=i.RGB16I),N===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),N===i.UNSIGNED_INT&&(Z=i.RGBA32UI),N===i.BYTE&&(Z=i.RGBA8I),N===i.SHORT&&(Z=i.RGBA16I),N===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let wt=Q?wr:te.getTransfer(Y);N===i.FLOAT&&(Z=i.RGBA32F),N===i.HALF_FLOAT&&(Z=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Z=wt===oe?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(L,x){let N;return L?x===null||x===bi||x===tr?N=i.DEPTH24_STENCIL8:x===Wn?N=i.DEPTH32F_STENCIL8:x===Qs&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===bi||x===tr?N=i.DEPTH_COMPONENT24:x===Wn?N=i.DEPTH_COMPONENT32F:x===Qs&&(N=i.DEPTH_COMPONENT16),N}function E(L,x){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==pn&&L.minFilter!==We?Math.log2(Math.max(x.width,x.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?x.mipmaps.length:1}function w(L){let x=L.target;x.removeEventListener("dispose",w),A(x),x.isVideoTexture&&u.delete(x)}function S(L){let x=L.target;x.removeEventListener("dispose",S),y(x)}function A(L){let x=n.get(L);if(x.__webglInit===void 0)return;let N=L.source,Y=f.get(N);if(Y){let Q=Y[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(L),Object.keys(Y).length===0&&f.delete(N)}n.remove(L)}function M(L){let x=n.get(L);i.deleteTexture(x.__webglTexture);let N=L.source,Y=f.get(N);delete Y[x.__cacheKey],o.memory.textures--}function y(L){let x=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let Q=0;Q<x.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=L.textures;for(let Y=0,Q=N.length;Y<Q;Y++){let Z=n.get(N[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(N[Y])}n.remove(L)}let D=0;function C(){D=0}function I(){let L=D;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function U(L){let x=[];return x.push(L.wrapS),x.push(L.wrapT),x.push(L.wrapR||0),x.push(L.magFilter),x.push(L.minFilter),x.push(L.anisotropy),x.push(L.internalFormat),x.push(L.format),x.push(L.type),x.push(L.generateMipmaps),x.push(L.premultiplyAlpha),x.push(L.flipY),x.push(L.unpackAlignment),x.push(L.colorSpace),x.join()}function B(L,x){let N=n.get(L);if(L.isVideoTexture&&Wt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&N.__version!==L.version){let Y=L.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(N,L,x);return}}else L.isExternalTexture&&(N.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function P(L,x){let N=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&N.__version!==L.version){k(N,L,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function G(L,x){let N=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&N.__version!==L.version){k(N,L,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function F(L,x){let N=n.get(L);if(L.version>0&&N.__version!==L.version){W(N,L,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let j={[jn]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},et={[pn]:i.NEAREST,[bh]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[gn]:i.LINEAR_MIPMAP_LINEAR},V={[Eh]:i.NEVER,[Dh]:i.ALWAYS,[Ah]:i.LESS,[Ec]:i.LEQUAL,[Ch]:i.EQUAL,[Ih]:i.GEQUAL,[Rh]:i.GREATER,[Ph]:i.NOTEQUAL};function $(L,x){if(x.type===Wn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===We||x.magFilter===Sa||x.magFilter===$r||x.magFilter===gn||x.minFilter===We||x.minFilter===Sa||x.minFilter===$r||x.minFilter===gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,j[x.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,j[x.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,j[x.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,et[x.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,et[x.minFilter]),x.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,V[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===pn||x.minFilter!==$r&&x.minFilter!==gn||x.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function nt(L,x){let N=!1;L.__webglInit===void 0&&(L.__webglInit=!0,x.addEventListener("dispose",w));let Y=x.source,Q=f.get(Y);Q===void 0&&(Q={},f.set(Y,Q));let Z=U(x);if(Z!==L.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),Q[Z].usedTimes++;let wt=Q[L.__cacheKey];wt!==void 0&&(Q[L.__cacheKey].usedTimes--,wt.usedTimes===0&&M(x)),L.__cacheKey=Z,L.__webglTexture=Q[Z].texture}return N}function st(L,x,N){return Math.floor(Math.floor(L/N)/x)}function ht(L,x,N,Y){let Z=L.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,Y,x.data);else{Z.sort((rt,mt)=>rt.start-mt.start);let wt=0;for(let rt=1;rt<Z.length;rt++){let mt=Z[wt],Ft=Z[rt],It=mt.start+mt.count,xt=st(Ft.start,x.width,4),qt=st(mt.start,x.width,4);Ft.start<=It+1&&xt===qt&&st(Ft.start+Ft.count-1,x.width,4)===xt?mt.count=Math.max(mt.count,Ft.start+Ft.count-mt.start):(++wt,Z[wt]=Ft)}Z.length=wt+1;let lt=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),Rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let rt=0,mt=Z.length;rt<mt;rt++){let Ft=Z[rt],It=Math.floor(Ft.start/4),xt=Math.ceil(Ft.count/4),qt=It%x.width,H=Math.floor(It/x.width),ct=xt,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,qt,H,ct,ft,N,Y,x.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function k(L,x,N){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=nt(L,x),Z=x.source;e.bindTexture(Y,L.__webglTexture,i.TEXTURE0+N);let wt=n.get(Z);if(Z.version!==wt.__version||Q===!0){e.activeTexture(i.TEXTURE0+N);let lt=te.getPrimaries(te.workingColorSpace),Ct=x.colorSpace===Si?null:te.getPrimaries(x.colorSpace),Rt=x.colorSpace===Si||lt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let rt=_(x.image,!1,s.maxTextureSize);rt=Re(x,rt);let mt=r.convert(x.format,x.colorSpace),Ft=r.convert(x.type),It=b(x.internalFormat,mt,Ft,x.colorSpace,x.isVideoTexture);$(Y,x);let xt,qt=x.mipmaps,H=x.isVideoTexture!==!0,ct=wt.__version===void 0||Q===!0,ft=Z.dataReady,Et=E(x,rt);if(x.isDepthTexture)It=v(x.format===er,x.type),ct&&(H?e.texStorage2D(i.TEXTURE_2D,1,It,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,It,rt.width,rt.height,0,mt,Ft,null));else if(x.isDataTexture)if(qt.length>0){H&&ct&&e.texStorage2D(i.TEXTURE_2D,Et,It,qt[0].width,qt[0].height);for(let ot=0,it=qt.length;ot<it;ot++)xt=qt[ot],H?ft&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,xt.width,xt.height,mt,Ft,xt.data):e.texImage2D(i.TEXTURE_2D,ot,It,xt.width,xt.height,0,mt,Ft,xt.data);x.generateMipmaps=!1}else H?(ct&&e.texStorage2D(i.TEXTURE_2D,Et,It,rt.width,rt.height),ft&&ht(x,rt,mt,Ft)):e.texImage2D(i.TEXTURE_2D,0,It,rt.width,rt.height,0,mt,Ft,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){H&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,It,qt[0].width,qt[0].height,rt.depth);for(let ot=0,it=qt.length;ot<it;ot++)if(xt=qt[ot],x.format!==Qe)if(mt!==null)if(H){if(ft)if(x.layerUpdates.size>0){let Pt=Uc(xt.width,xt.height,x.format,x.type);for(let Gt of x.layerUpdates){let fe=xt.data.subarray(Gt*Pt/xt.data.BYTES_PER_ELEMENT,(Gt+1)*Pt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Gt,xt.width,xt.height,1,mt,fe)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,xt.width,xt.height,rt.depth,mt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,It,xt.width,xt.height,rt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,xt.width,xt.height,rt.depth,mt,Ft,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,It,xt.width,xt.height,rt.depth,0,mt,Ft,xt.data)}else{H&&ct&&e.texStorage2D(i.TEXTURE_2D,Et,It,qt[0].width,qt[0].height);for(let ot=0,it=qt.length;ot<it;ot++)xt=qt[ot],x.format!==Qe?mt!==null?H?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,xt.width,xt.height,mt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,It,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ft&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,xt.width,xt.height,mt,Ft,xt.data):e.texImage2D(i.TEXTURE_2D,ot,It,xt.width,xt.height,0,mt,Ft,xt.data)}else if(x.isDataArrayTexture)if(H){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,It,rt.width,rt.height,rt.depth),ft)if(x.layerUpdates.size>0){let ot=Uc(rt.width,rt.height,x.format,x.type);for(let it of x.layerUpdates){let Pt=rt.data.subarray(it*ot/rt.data.BYTES_PER_ELEMENT,(it+1)*ot/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,rt.width,rt.height,1,mt,Ft,Pt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,mt,Ft,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,rt.width,rt.height,rt.depth,0,mt,Ft,rt.data);else if(x.isData3DTexture)H?(ct&&e.texStorage3D(i.TEXTURE_3D,Et,It,rt.width,rt.height,rt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,mt,Ft,rt.data)):e.texImage3D(i.TEXTURE_3D,0,It,rt.width,rt.height,rt.depth,0,mt,Ft,rt.data);else if(x.isFramebufferTexture){if(ct)if(H)e.texStorage2D(i.TEXTURE_2D,Et,It,rt.width,rt.height);else{let ot=rt.width,it=rt.height;for(let Pt=0;Pt<Et;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,It,ot,it,0,mt,Ft,null),ot>>=1,it>>=1}}else if(qt.length>0){if(H&&ct){let ot=xe(qt[0]);e.texStorage2D(i.TEXTURE_2D,Et,It,ot.width,ot.height)}for(let ot=0,it=qt.length;ot<it;ot++)xt=qt[ot],H?ft&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,mt,Ft,xt):e.texImage2D(i.TEXTURE_2D,ot,It,mt,Ft,xt);x.generateMipmaps=!1}else if(H){if(ct){let ot=xe(rt);e.texStorage2D(i.TEXTURE_2D,Et,It,ot.width,ot.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ft,rt)}else e.texImage2D(i.TEXTURE_2D,0,It,mt,Ft,rt);m(x)&&d(Y),wt.__version=Z.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function W(L,x,N){if(x.image.length!==6)return;let Y=nt(L,x),Q=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+N);let Z=n.get(Q);if(Q.version!==Z.__version||Y===!0){e.activeTexture(i.TEXTURE0+N);let wt=te.getPrimaries(te.workingColorSpace),lt=x.colorSpace===Si?null:te.getPrimaries(x.colorSpace),Ct=x.colorSpace===Si||wt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Rt=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,mt=[];for(let it=0;it<6;it++)!Rt&&!rt?mt[it]=_(x.image[it],!0,s.maxCubemapSize):mt[it]=rt?x.image[it].image:x.image[it],mt[it]=Re(x,mt[it]);let Ft=mt[0],It=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),qt=b(x.internalFormat,It,xt,x.colorSpace),H=x.isVideoTexture!==!0,ct=Z.__version===void 0||Y===!0,ft=Q.dataReady,Et=E(x,Ft);$(i.TEXTURE_CUBE_MAP,x);let ot;if(Rt){H&&ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,qt,Ft.width,Ft.height);for(let it=0;it<6;it++){ot=mt[it].mipmaps;for(let Pt=0;Pt<ot.length;Pt++){let Gt=ot[Pt];x.format!==Qe?It!==null?H?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,0,0,Gt.width,Gt.height,It,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,qt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,0,0,Gt.width,Gt.height,It,xt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,qt,Gt.width,Gt.height,0,It,xt,Gt.data)}}}else{if(ot=x.mipmaps,H&&ct){ot.length>0&&Et++;let it=xe(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,qt,it.width,it.height)}for(let it=0;it<6;it++)if(rt){H?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,mt[it].width,mt[it].height,It,xt,mt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,qt,mt[it].width,mt[it].height,0,It,xt,mt[it].data);for(let Pt=0;Pt<ot.length;Pt++){let fe=ot[Pt].image[it].image;H?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,0,0,fe.width,fe.height,It,xt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,qt,fe.width,fe.height,0,It,xt,fe.data)}}else{H?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,It,xt,mt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,qt,It,xt,mt[it]);for(let Pt=0;Pt<ot.length;Pt++){let Gt=ot[Pt];H?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,0,0,It,xt,Gt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,qt,It,xt,Gt.image[it])}}}m(x)&&d(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,x.onUpdate&&x.onUpdate(x)}L.__version=x.version}function tt(L,x,N,Y,Q,Z){let wt=r.convert(N.format,N.colorSpace),lt=r.convert(N.type),Ct=b(N.internalFormat,wt,lt,N.colorSpace),Rt=n.get(x),rt=n.get(N);if(rt.__renderTarget=x,!Rt.__hasExternalTextures){let mt=Math.max(1,x.width>>Z),Ft=Math.max(1,x.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,Ct,mt,Ft,x.depth,0,wt,lt,null):e.texImage2D(Q,Z,Ct,mt,Ft,0,wt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),St(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,rt.__webglTexture,0,ie(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,rt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(L,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,L),x.depthBuffer){let Y=x.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,Z=v(x.stencilBuffer,Q),wt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=ie(x);St(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Z,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,L)}else{let Y=x.textures;for(let Q=0;Q<Y.length;Q++){let Z=Y[Q],wt=r.convert(Z.format,Z.colorSpace),lt=r.convert(Z.type),Ct=b(Z.internalFormat,wt,lt,Z.colorSpace),Rt=ie(x);N&&St(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,Ct,x.width,x.height):St(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,Ct,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(L,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),B(x.depthTexture,0);let Q=Y.__webglTexture,Z=ie(x);if(x.depthTexture.format===Bs)St(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(x.depthTexture.format===er)St(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Dt(L){let x=n.get(L),N=L.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==L.depthTexture){let Y=L.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=Y}if(L.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let Y=L.texture.mipmaps;Y&&Y.length>0?ut(x.__webglFramebuffer[0],L):ut(x.__webglFramebuffer,L)}else if(N){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),pt(x.__webglDepthbuffer[Y],L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else{let Y=L.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),pt(x.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(L,x,N){let Y=n.get(L);x!==void 0&&tt(Y.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Dt(L)}function O(L){let x=L.texture,N=n.get(L),Y=n.get(x);L.addEventListener("dispose",S);let Q=L.textures,Z=L.isWebGLCubeRenderTarget===!0,wt=Q.length>1;if(wt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,o.memory.textures++),Z){N.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[lt]=[];for(let Ct=0;Ct<x.mipmaps.length;Ct++)N.__webglFramebuffer[lt][Ct]=i.createFramebuffer()}else N.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let lt=0;lt<x.mipmaps.length;lt++)N.__webglFramebuffer[lt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(wt)for(let lt=0,Ct=Q.length;lt<Ct;lt++){let Rt=n.get(Q[lt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&St(L)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let lt=0;lt<Q.length;lt++){let Ct=Q[lt];N.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[lt]);let Rt=r.convert(Ct.format,Ct.colorSpace),rt=r.convert(Ct.type),mt=b(Ct.internalFormat,Rt,rt,Ct.colorSpace,L.isXRRenderTarget===!0),Ft=ie(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,mt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,N.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(N.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),$(i.TEXTURE_CUBE_MAP,x);for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ct=0;Ct<x.mipmaps.length;Ct++)tt(N.__webglFramebuffer[lt][Ct],L,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ct);else tt(N.__webglFramebuffer[lt],L,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(x)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let lt=0,Ct=Q.length;lt<Ct;lt++){let Rt=Q[lt],rt=n.get(Rt),mt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,rt.__webglTexture),$(mt,Rt),tt(N.__webglFramebuffer,L,Rt,i.COLOR_ATTACHMENT0+lt,mt,0),m(Rt)&&d(mt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(lt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Y.__webglTexture),$(lt,x),x.mipmaps&&x.mipmaps.length>0)for(let Ct=0;Ct<x.mipmaps.length;Ct++)tt(N.__webglFramebuffer[Ct],L,x,i.COLOR_ATTACHMENT0,lt,Ct);else tt(N.__webglFramebuffer,L,x,i.COLOR_ATTACHMENT0,lt,0);m(x)&&d(lt),e.unbindTexture()}L.depthBuffer&&Dt(L)}function ee(L){let x=L.textures;for(let N=0,Y=x.length;N<Y;N++){let Q=x[N];if(m(Q)){let Z=T(L),wt=n.get(Q).__webglTexture;e.bindTexture(Z,wt),d(Z),e.unbindTexture()}}}let Bt=[],Mt=[];function bt(L){if(L.samples>0){if(St(L)===!1){let x=L.textures,N=L.width,Y=L.height,Q=i.COLOR_BUFFER_BIT,Z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(L),lt=x.length>1;if(lt)for(let Rt=0;Rt<x.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Ct=L.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Rt=0;Rt<x.length;Rt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);let rt=n.get(x[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,N,Y,0,0,N,Y,Q,i.NEAREST),c===!0&&(Bt.length=0,Mt.length=0,Bt.push(i.COLOR_ATTACHMENT0+Rt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Bt.push(Z),Mt.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Mt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Rt=0;Rt<x.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);let rt=n.get(x[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let x=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ie(L){return Math.min(s.maxSamples,L.samples)}function St(L){let x=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Wt(L){let x=o.render.frame;u.get(L)!==x&&(u.set(L,x),L.update())}function Re(L,x){let N=L.colorSpace,Y=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||N!==is&&N!==Si&&(te.getTransfer(N)===oe?(Y!==Qe||Q!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=C,this.setTexture2D=B,this.setTexture2DArray=P,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=Kt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=St}function Rg(i,t){function e(n,s=Si){let r,o=te.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ea)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===yc)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===Ta)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===bc)return i.ALPHA;if(n===Sc)return i.RGB;if(n===Qe)return i.RGBA;if(n===Bs)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===Aa)return i.RED;if(n===Ca)return i.RED_INTEGER;if(n===Tc)return i.RG;if(n===Ra)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===Qr||n===to)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ia||n===Da||n===La||n===Ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Na||n===Fa||n===Oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Na||n===Fa)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ka)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===Qa||n===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ja)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===el)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:Pg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new Yc,d={},T=e.getContextAttributes(),b=null,v=null,E=[],w=[],S=new vt,A=null,M=new je;M.viewport=new Te;let y=new je;y.viewport=new Te;let D=[M,y],C=new da,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let W=E[k];return W===void 0&&(W=new Gs,E[k]=W),W.getTargetRaySpace()},this.getControllerGrip=function(k){let W=E[k];return W===void 0&&(W=new Gs,E[k]=W),W.getGripSpace()},this.getHand=function(k){let W=E[k];return W===void 0&&(W=new Gs,E[k]=W),W.getHandSpace()};function B(k){let W=w.indexOf(k.inputSource);if(W===-1)return;let tt=E[W];tt!==void 0&&(tt.update(k.inputSource,k.frame,l||o),tt.dispatchEvent({type:k.type,data:k.inputSource}))}function P(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",G);for(let k=0;k<E.length;k++){let W=w[k];W!==null&&(w[k]=null,E[k].disconnect(W))}I=null,U=null,m.reset();for(let k in d)delete d[k];t.setRenderTarget(b),p=null,f=null,h=null,s=null,v=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",P),s.addEventListener("inputsourceschange",G),T.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,pt=null,ut=null;T.depth&&(ut=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=T.stencil?er:Bs,pt=T.stencil?tr:bi);let Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Vn(f.textureWidth,f.textureHeight,{format:Qe,type:Gn,depthTexture:new Zs(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let tt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Vn(p.framebufferWidth,p.framebufferHeight,{format:Qe,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(k){for(let W=0;W<k.removed.length;W++){let tt=k.removed[W],pt=w.indexOf(tt);pt>=0&&(w[pt]=null,E[pt].disconnect(tt))}for(let W=0;W<k.added.length;W++){let tt=k.added[W],pt=w.indexOf(tt);if(pt===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=w.length){w.push(tt),pt=Dt;break}else if(w[Dt]===null){w[Dt]=tt,pt=Dt;break}if(pt===-1)break}let ut=E[pt];ut&&ut.connect(tt)}}let F=new z,j=new z;function et(k,W,tt){F.setFromMatrixPosition(W.matrixWorld),j.setFromMatrixPosition(tt.matrixWorld);let pt=F.distanceTo(j),ut=W.projectionMatrix.elements,Dt=tt.projectionMatrix.elements,Kt=ut[14]/(ut[10]-1),O=ut[14]/(ut[10]+1),ee=(ut[9]+1)/ut[5],Bt=(ut[9]-1)/ut[5],Mt=(ut[8]-1)/ut[0],bt=(Dt[8]+1)/Dt[0],ie=Kt*Mt,St=Kt*bt,Wt=pt/(-Mt+bt),Re=Wt*-Mt;if(W.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Re),k.translateZ(Wt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ut[10]===-1)k.projectionMatrix.copy(W.projectionMatrix),k.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let xe=Kt+Wt,L=O+Wt,x=ie-Re,N=St+(pt-Re),Y=ee*O/L*xe,Q=Bt*O/L*xe;k.projectionMatrix.makePerspective(x,N,Y,Q,xe,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function V(k,W){W===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(W.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let W=k.near,tt=k.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(tt=m.depthFar)),C.near=y.near=M.near=W,C.far=y.far=M.far=tt,(I!==C.near||U!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,U=C.far),C.layers.mask=k.layers.mask|6,M.layers.mask=C.layers.mask&3,y.layers.mask=C.layers.mask&5;let pt=k.parent,ut=C.cameras;V(C,pt);for(let Dt=0;Dt<ut.length;Dt++)V(ut[Dt],pt);ut.length===2?et(C,M,y):C.projectionMatrix.copy(M.projectionMatrix),$(k,C,pt)};function $(k,W,tt){tt===null?k.matrix.copy(W.matrixWorld):(k.matrix.copy(tt.matrixWorld),k.matrix.invert(),k.matrix.multiply(W.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(W.projectionMatrix),k.projectionMatrixInverse.copy(W.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=zs*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(k){return d[k]};let nt=null;function st(k,W){if(u=W.getViewerPose(l||o),g=W,u!==null){let tt=u.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let pt=!1;tt.length!==C.cameras.length&&(C.cameras.length=0,pt=!0);for(let O=0;O<tt.length;O++){let ee=tt[O],Bt=null;if(p!==null)Bt=p.getViewport(ee);else{let bt=h.getViewSubImage(f,ee);Bt=bt.viewport,O===0&&(t.setRenderTargetTextures(v,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(v))}let Mt=D[O];Mt===void 0&&(Mt=new je,Mt.layers.enable(O),Mt.viewport=new Te,D[O]=Mt),Mt.matrix.fromArray(ee.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(ee.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),O===0&&(C.matrix.copy(Mt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),pt===!0&&C.cameras.push(Mt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let O=h.getDepthInformation(tt[0]);O&&O.isValid&&O.texture&&m.init(O,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let O=0;O<tt.length;O++){let ee=tt[O].camera;if(ee){let Bt=d[ee];Bt||(Bt=new Fr,d[ee]=Bt);let Mt=h.getCameraImage(ee);Bt.sourceTexture=Mt}}}}for(let tt=0;tt<E.length;tt++){let pt=w[tt],ut=E[tt];pt!==null&&ut!==void 0&&ut.update(pt,W,l||o)}nt&&nt(k,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}let ht=new ad;ht.setAnimationLoop(st),this.setAnimationLoop=function(k){nt=k},this.dispose=function(){}}},hs=new mn,Dg=new Qt;function Lg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Pc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,T,b,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,T,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ln&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ln&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=t.get(d),b=T.envMap,v=T.envMapRotation;b&&(m.envMap.value=b,hs.copy(v),hs.x*=-1,hs.y*=-1,hs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(hs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,T,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let T=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ug(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,b){let v=b.program;n.uniformBlockBinding(T,v)}function l(T,b){let v=s[T.id];v===void 0&&(g(T),v=u(T),s[T.id]=v,T.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(T,E);let w=t.render.frame;r[T.id]!==w&&(f(T),r[T.id]=w)}function u(T){let b=h();T.__bindingPointIndex=b;let v=i.createBuffer(),E=T.__size,w=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let b=s[T.id],v=T.uniforms,E=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,S=v.length;w<S;w++){let A=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,y=A.length;M<y;M++){let D=A[M];if(p(D,w,M,E)===!0){let C=D.__offset,I=Array.isArray(D.value)?D.value:[D.value],U=0;for(let B=0;B<I.length;B++){let P=I[B],G=_(P);typeof P=="number"||typeof P=="boolean"?(D.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,C+U,D.__data)):P.isMatrix3?(D.__data[0]=P.elements[0],D.__data[1]=P.elements[1],D.__data[2]=P.elements[2],D.__data[3]=0,D.__data[4]=P.elements[3],D.__data[5]=P.elements[4],D.__data[6]=P.elements[5],D.__data[7]=0,D.__data[8]=P.elements[6],D.__data[9]=P.elements[7],D.__data[10]=P.elements[8],D.__data[11]=0):(P.toArray(D.__data,U),U+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,b,v,E){let w=T.value,S=b+"_"+v;if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:E[S]=w.clone(),!0;{let A=E[S];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return E[S]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(T){let b=T.uniforms,v=0,E=16;for(let S=0,A=b.length;S<A;S++){let M=Array.isArray(b[S])?b[S]:[b[S]];for(let y=0,D=M.length;y<D;y++){let C=M[y],I=Array.isArray(C.value)?C.value:[C.value];for(let U=0,B=I.length;U<B;U++){let P=I[U],G=_(P),F=v%E,j=F%G.boundary,et=F+j;v+=j,et!==0&&E-et<G.storage&&(v+=E-et),C.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=G.storage}}}let w=v%E;return w>0&&(v+=E-w),T.__size=v,T.__cache={},this}function _(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){let b=T.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var cl=class{constructor(t={}){let{canvas:e=Lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=Ke;let w=0,S=0,A=null,M=-1,y=null,D=new Te,C=new Te,I=null,U=new kt(0),B=0,P=e.width,G=e.height,F=1,j=null,et=null,V=new Te(0,0,P,G),$=new Te(0,0,P,G),nt=!1,st=new Xs,ht=!1,k=!1,W=new Qt,tt=new z,pt=new Te,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Kt(){return A===null?F:1}let O=n;function ee(R,X){return e.getContext(R,X)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ot,!1),O===null){let X="webgl2";if(O=ee(X,R),O===null)throw ee(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Bt,Mt,bt,ie,St,Wt,Re,xe,L,x,N,Y,Q,Z,wt,lt,Ct,Rt,rt,mt,Ft,It,xt,qt;function H(){Bt=new jm(O),Bt.init(),It=new Rg(O,Bt),Mt=new Xm(O,Bt,t,It),bt=new Ag(O,Bt),Mt.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),ie=new e1(O),St=new pg,Wt=new Cg(O,Bt,bt,St,Mt,It,ie),Re=new Ym(v),xe=new Km(v),L=new ap(O),xt=new Gm(O,L),x=new Qm(O,L,ie,xt),N=new i1(O,x,L,ie),rt=new n1(O,Mt,Wt),lt=new qm(St),Y=new fg(v,Re,xe,Bt,Mt,xt,lt),Q=new Lg(v,St),Z=new gg,wt=new bg(Bt),Rt=new Hm(v,Re,xe,bt,N,p,c),Ct=new wg(v,N,Mt),qt=new Ug(O,ie,Mt,bt),mt=new Wm(O,Bt,ie),Ft=new t1(O,Bt,ie),ie.programs=Y.programs,v.capabilities=Mt,v.extensions=Bt,v.properties=St,v.renderLists=Z,v.shadowMap=Ct,v.state=bt,v.info=ie}H();let ct=new Zc(v,O);this.xr=ct,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=Bt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Bt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(P,G,!1))},this.getSize=function(R){return R.set(P,G)},this.setSize=function(R,X,J=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=R,G=X,e.width=Math.floor(R*F),e.height=Math.floor(X*F),J===!0&&(e.style.width=R+"px",e.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(P*F,G*F).floor()},this.setDrawingBufferSize=function(R,X,J){P=R,G=X,F=J,e.width=Math.floor(R*J),e.height=Math.floor(X*J),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(V)},this.setViewport=function(R,X,J,K){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,X,J,K),bt.viewport(D.copy(V).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,X,J,K){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,X,J,K),bt.scissor(C.copy($).multiplyScalar(F).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(R){bt.setScissorTest(nt=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,J=!0){let K=0;if(R){let q=!1;if(A!==null){let at=A.texture.format;q=at===Pa||at===Ra||at===Ca}if(q){let at=A.texture.type,yt=at===Gn||at===bi||at===Qs||at===tr||at===wa||at===Ea,At=Rt.getClearColor(),Tt=Rt.getClearAlpha(),Ot=At.r,zt=At.g,Lt=At.b;yt?(g[0]=Ot,g[1]=zt,g[2]=Lt,g[3]=Tt,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Ot,_[1]=zt,_[2]=Lt,_[3]=Tt,O.clearBufferiv(O.COLOR,0,_))}else K|=O.COLOR_BUFFER_BIT}X&&(K|=O.DEPTH_BUFFER_BIT),J&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Rt.dispose(),Z.dispose(),wt.dispose(),St.dispose(),Re.dispose(),xe.dispose(),N.dispose(),xt.dispose(),qt.dispose(),Y.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Kn),ct.removeEventListener("sessionend",fu),Zi.stop()};function ft(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=ie.autoReset,X=Ct.enabled,J=Ct.autoUpdate,K=Ct.needsUpdate,q=Ct.type;H(),ie.autoReset=R,Ct.enabled=X,Ct.autoUpdate=J,Ct.needsUpdate=K,Ct.type=q}function ot(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function it(R){let X=R.target;X.removeEventListener("dispose",it),Pt(X)}function Pt(R){Gt(R),St.remove(R)}function Gt(R){let X=St.get(R).programs;X!==void 0&&(X.forEach(function(J){Y.releaseProgram(J)}),R.isShaderMaterial&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,J,K,q,at){X===null&&(X=ut);let yt=q.isMesh&&q.matrixWorld.determinant()<0,At=Yd(R,X,J,K,q);bt.setMaterial(K,yt);let Tt=J.index,Ot=1;if(K.wireframe===!0){if(Tt=x.getWireframeAttribute(J),Tt===void 0)return;Ot=2}let zt=J.drawRange,Lt=J.attributes.position,Zt=zt.start*Ot,le=(zt.start+zt.count)*Ot;at!==null&&(Zt=Math.max(Zt,at.start*Ot),le=Math.min(le,(at.start+at.count)*Ot)),Tt!==null?(Zt=Math.max(Zt,0),le=Math.min(le,Tt.count)):Lt!=null&&(Zt=Math.max(Zt,0),le=Math.min(le,Lt.count));let Ee=le-Zt;if(Ee<0||Ee===1/0)return;xt.setup(q,K,At,J,Tt);let pe,de=mt;if(Tt!==null&&(pe=L.get(Tt),de=Ft,de.setIndex(pe)),q.isMesh)K.wireframe===!0?(bt.setLineWidth(K.wireframeLinewidth*Kt()),de.setMode(O.LINES)):de.setMode(O.TRIANGLES);else if(q.isLine){let Ut=K.linewidth;Ut===void 0&&(Ut=1),bt.setLineWidth(Ut*Kt()),q.isLineSegments?de.setMode(O.LINES):q.isLineLoop?de.setMode(O.LINE_LOOP):de.setMode(O.LINE_STRIP)}else q.isPoints?de.setMode(O.POINTS):q.isSprite&&de.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ut=q._multiDrawStarts,be=q._multiDrawCounts,ne=q._multiDrawCount,bn=Tt?L.get(Tt).bytesPerElement:1,Ms=St.get(K).currentProgram.getUniforms();for(let Sn=0;Sn<ne;Sn++)Ms.setValue(O,"_gl_DrawID",Sn),de.render(Ut[Sn]/bn,be[Sn])}else if(q.isInstancedMesh)de.renderInstances(Zt,Ee,q.count);else if(J.isInstancedBufferGeometry){let Ut=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,be=Math.min(J.instanceCount,Ut);de.renderInstances(Zt,Ee,be)}else de.render(Zt,Ee)};function fe(R,X,J){R.transparent===!0&&R.side===He&&R.forceSinglePass===!1?(R.side=ln,R.needsUpdate=!0,lo(R,X,J),R.side=gi,R.needsUpdate=!0,lo(R,X,J),R.side=He):lo(R,X,J)}this.compile=function(R,X,J=null){J===null&&(J=R),d=wt.get(J),d.init(X),b.push(d),J.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),R!==J&&R.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();let K=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let at=q.material;if(at)if(Array.isArray(at))for(let yt=0;yt<at.length;yt++){let At=at[yt];fe(At,J,q),K.add(At)}else fe(at,J,q),K.add(at)}),d=b.pop(),K},this.compileAsync=function(R,X,J=null){let K=this.compile(R,X,J);return new Promise(q=>{function at(){if(K.forEach(function(yt){St.get(yt).currentProgram.isReady()&&K.delete(yt)}),K.size===0){q(R);return}setTimeout(at,10)}Bt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let se=null;function ai(R){se&&se(R)}function Kn(){Zi.stop()}function fu(){Zi.start()}let Zi=new ad;Zi.setAnimationLoop(ai),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(R){se=R,ct.setAnimationLoop(R),R===null?Zi.stop():Zi.start()},ct.addEventListener("sessionstart",Kn),ct.addEventListener("sessionend",fu),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(X),X=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,X,A),d=wt.get(R,b.length),d.init(X),b.push(d),W.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),st.setFromProjectionMatrix(W,kn,X.reversedDepth),k=this.localClippingEnabled,ht=lt.init(this.clippingPlanes,k),m=Z.get(R,T.length),m.init(),T.push(m),ct.enabled===!0&&ct.isPresenting===!0){let at=v.xr.getDepthSensingMesh();at!==null&&Cl(at,X,-1/0,v.sortObjects)}Cl(R,X,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(j,et),Dt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Dt&&Rt.addToRenderList(m,R),this.info.render.frame++,ht===!0&&lt.beginShadows();let J=d.state.shadowsArray;Ct.render(J,R,X),ht===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,q=m.transmissive;if(d.setupLights(),X.isArrayCamera){let at=X.cameras;if(q.length>0)for(let yt=0,At=at.length;yt<At;yt++){let Tt=at[yt];mu(K,q,R,Tt)}Dt&&Rt.render(R);for(let yt=0,At=at.length;yt<At;yt++){let Tt=at[yt];pu(m,R,Tt,Tt.viewport)}}else q.length>0&&mu(K,q,R,X),Dt&&Rt.render(R),pu(m,R,X);A!==null&&S===0&&(Wt.updateMultisampleRenderTarget(A),Wt.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(v,R,X),xt.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],ht===!0&&lt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Cl(R,X,J,K){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||st.intersectsSprite(R)){K&&pt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(W);let yt=N.update(R),At=R.material;At.visible&&m.push(R,yt,At,J,pt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||st.intersectsObject(R))){let yt=N.update(R),At=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pt.copy(R.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),pt.copy(yt.boundingSphere.center)),pt.applyMatrix4(R.matrixWorld).applyMatrix4(W)),Array.isArray(At)){let Tt=yt.groups;for(let Ot=0,zt=Tt.length;Ot<zt;Ot++){let Lt=Tt[Ot],Zt=At[Lt.materialIndex];Zt&&Zt.visible&&m.push(R,yt,Zt,J,pt.z,Lt)}}else At.visible&&m.push(R,yt,At,J,pt.z,null)}}let at=R.children;for(let yt=0,At=at.length;yt<At;yt++)Cl(at[yt],X,J,K)}function pu(R,X,J,K){let q=R.opaque,at=R.transmissive,yt=R.transparent;d.setupLightsView(J),ht===!0&&lt.setGlobalState(v.clippingPlanes,J),K&&bt.viewport(D.copy(K)),q.length>0&&ao(q,X,J),at.length>0&&ao(at,X,J),yt.length>0&&ao(yt,X,J),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function mu(R,X,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[K.id]===void 0&&(d.state.transmissionRenderTarget[K.id]=new Vn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Hi:Gn,minFilter:gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let at=d.state.transmissionRenderTarget[K.id],yt=K.viewport||D;at.setSize(yt.z*v.transmissionResolutionScale,yt.w*v.transmissionResolutionScale);let At=v.getRenderTarget(),Tt=v.getActiveCubeFace(),Ot=v.getActiveMipmapLevel();v.setRenderTarget(at),v.getClearColor(U),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Dt&&Rt.render(J);let zt=v.toneMapping;v.toneMapping=Mi;let Lt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),d.setupLightsView(K),ht===!0&&lt.setGlobalState(v.clippingPlanes,K),ao(R,J,K),Wt.updateMultisampleRenderTarget(at),Wt.updateRenderTargetMipmap(at),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let le=0,Ee=X.length;le<Ee;le++){let pe=X[le],de=pe.object,Ut=pe.geometry,be=pe.material,ne=pe.group;if(be.side===He&&de.layers.test(K.layers)){let bn=be.side;be.side=ln,be.needsUpdate=!0,gu(de,J,K,Ut,be,ne),be.side=bn,be.needsUpdate=!0,Zt=!0}}Zt===!0&&(Wt.updateMultisampleRenderTarget(at),Wt.updateRenderTargetMipmap(at))}v.setRenderTarget(At,Tt,Ot),v.setClearColor(U,B),Lt!==void 0&&(K.viewport=Lt),v.toneMapping=zt}function ao(R,X,J){let K=X.isScene===!0?X.overrideMaterial:null;for(let q=0,at=R.length;q<at;q++){let yt=R[q],At=yt.object,Tt=yt.geometry,Ot=yt.group,zt=yt.material;zt.allowOverride===!0&&K!==null&&(zt=K),At.layers.test(J.layers)&&gu(At,X,J,Tt,zt,Ot)}}function gu(R,X,J,K,q,at){R.onBeforeRender(v,X,J,K,q,at),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(v,X,J,K,R,at),q.transparent===!0&&q.side===He&&q.forceSinglePass===!1?(q.side=ln,q.needsUpdate=!0,v.renderBufferDirect(J,X,K,q,R,at),q.side=gi,q.needsUpdate=!0,v.renderBufferDirect(J,X,K,q,R,at),q.side=He):v.renderBufferDirect(J,X,K,q,R,at),R.onAfterRender(v,X,J,K,q,at)}function lo(R,X,J){X.isScene!==!0&&(X=ut);let K=St.get(R),q=d.state.lights,at=d.state.shadowsArray,yt=q.state.version,At=Y.getParameters(R,q.state,at,X,J),Tt=Y.getProgramCacheKey(At),Ot=K.programs;K.environment=R.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(R.isMeshStandardMaterial?xe:Re).get(R.envMap||K.environment),K.envMapRotation=K.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,Ot===void 0&&(R.addEventListener("dispose",it),Ot=new Map,K.programs=Ot);let zt=Ot.get(Tt);if(zt!==void 0){if(K.currentProgram===zt&&K.lightsStateVersion===yt)return xu(R,At),zt}else At.uniforms=Y.getUniforms(R),R.onBeforeCompile(At,v),zt=Y.acquireProgram(At,Tt),Ot.set(Tt,zt),K.uniforms=At.uniforms;let Lt=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Lt.clippingPlanes=lt.uniform),xu(R,At),K.needsLights=Jd(R),K.lightsStateVersion=yt,K.needsLights&&(Lt.ambientLightColor.value=q.state.ambient,Lt.lightProbe.value=q.state.probe,Lt.directionalLights.value=q.state.directional,Lt.directionalLightShadows.value=q.state.directionalShadow,Lt.spotLights.value=q.state.spot,Lt.spotLightShadows.value=q.state.spotShadow,Lt.rectAreaLights.value=q.state.rectArea,Lt.ltc_1.value=q.state.rectAreaLTC1,Lt.ltc_2.value=q.state.rectAreaLTC2,Lt.pointLights.value=q.state.point,Lt.pointLightShadows.value=q.state.pointShadow,Lt.hemisphereLights.value=q.state.hemi,Lt.directionalShadowMap.value=q.state.directionalShadowMap,Lt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Lt.spotShadowMap.value=q.state.spotShadowMap,Lt.spotLightMatrix.value=q.state.spotLightMatrix,Lt.spotLightMap.value=q.state.spotLightMap,Lt.pointShadowMap.value=q.state.pointShadowMap,Lt.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=zt,K.uniformsList=null,zt}function _u(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=rr.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function xu(R,X){let J=St.get(R);J.outputColorSpace=X.outputColorSpace,J.batching=X.batching,J.batchingColor=X.batchingColor,J.instancing=X.instancing,J.instancingColor=X.instancingColor,J.instancingMorph=X.instancingMorph,J.skinning=X.skinning,J.morphTargets=X.morphTargets,J.morphNormals=X.morphNormals,J.morphColors=X.morphColors,J.morphTargetsCount=X.morphTargetsCount,J.numClippingPlanes=X.numClippingPlanes,J.numIntersection=X.numClipIntersection,J.vertexAlphas=X.vertexAlphas,J.vertexTangents=X.vertexTangents,J.toneMapping=X.toneMapping}function Yd(R,X,J,K,q){X.isScene!==!0&&(X=ut),Wt.resetTextureUnits();let at=X.fog,yt=K.isMeshStandardMaterial?X.environment:null,At=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:is,Tt=(K.isMeshStandardMaterial?xe:Re).get(K.envMap||yt),Ot=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,zt=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Lt=!!J.morphAttributes.position,Zt=!!J.morphAttributes.normal,le=!!J.morphAttributes.color,Ee=Mi;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=v.toneMapping);let pe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,de=pe!==void 0?pe.length:0,Ut=St.get(K),be=d.state.lights;if(ht===!0&&(k===!0||R!==y)){let nn=R===y&&K.id===M;lt.setState(K,R,nn)}let ne=!1;K.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==be.state.version||Ut.outputColorSpace!==At||q.isBatchedMesh&&Ut.batching===!1||!q.isBatchedMesh&&Ut.batching===!0||q.isBatchedMesh&&Ut.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ut.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ut.instancing===!1||!q.isInstancedMesh&&Ut.instancing===!0||q.isSkinnedMesh&&Ut.skinning===!1||!q.isSkinnedMesh&&Ut.skinning===!0||q.isInstancedMesh&&Ut.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ut.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ut.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ut.instancingMorph===!1&&q.morphTexture!==null||Ut.envMap!==Tt||K.fog===!0&&Ut.fog!==at||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==lt.numPlanes||Ut.numIntersection!==lt.numIntersection)||Ut.vertexAlphas!==Ot||Ut.vertexTangents!==zt||Ut.morphTargets!==Lt||Ut.morphNormals!==Zt||Ut.morphColors!==le||Ut.toneMapping!==Ee||Ut.morphTargetsCount!==de)&&(ne=!0):(ne=!0,Ut.__version=K.version);let bn=Ut.currentProgram;ne===!0&&(bn=lo(K,X,q));let Ms=!1,Sn=!1,fr=!1,Se=bn.getUniforms(),In=Ut.uniforms;if(bt.useProgram(bn.program)&&(Ms=!0,Sn=!0,fr=!0),K.id!==M&&(M=K.id,Sn=!0),Ms||y!==R){bt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Se.setValue(O,"projectionMatrix",R.projectionMatrix),Se.setValue(O,"viewMatrix",R.matrixWorldInverse);let dn=Se.map.cameraPosition;dn!==void 0&&dn.setValue(O,tt.setFromMatrixPosition(R.matrixWorld)),Mt.logarithmicDepthBuffer&&Se.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Se.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Sn=!0,fr=!0)}if(q.isSkinnedMesh){Se.setOptional(O,q,"bindMatrix"),Se.setOptional(O,q,"bindMatrixInverse");let nn=q.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Se.setValue(O,"boneTexture",nn.boneTexture,Wt))}q.isBatchedMesh&&(Se.setOptional(O,q,"batchingTexture"),Se.setValue(O,"batchingTexture",q._matricesTexture,Wt),Se.setOptional(O,q,"batchingIdTexture"),Se.setValue(O,"batchingIdTexture",q._indirectTexture,Wt),Se.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Se.setValue(O,"batchingColorTexture",q._colorsTexture,Wt));let Dn=J.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&rt.update(q,J,bn),(Sn||Ut.receiveShadow!==q.receiveShadow)&&(Ut.receiveShadow=q.receiveShadow,Se.setValue(O,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(In.envMap.value=Tt,In.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&X.environment!==null&&(In.envMapIntensity.value=X.environmentIntensity),Sn&&(Se.setValue(O,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&Zd(In,fr),at&&K.fog===!0&&Q.refreshFogUniforms(In,at),Q.refreshMaterialUniforms(In,K,F,G,d.state.transmissionRenderTarget[R.id]),rr.upload(O,_u(Ut),In,Wt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(rr.upload(O,_u(Ut),In,Wt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Se.setValue(O,"center",q.center),Se.setValue(O,"modelViewMatrix",q.modelViewMatrix),Se.setValue(O,"normalMatrix",q.normalMatrix),Se.setValue(O,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let nn=K.uniformsGroups;for(let dn=0,Rl=nn.length;dn<Rl;dn++){let Ji=nn[dn];qt.update(Ji,bn),qt.bind(Ji,bn)}}return bn}function Zd(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Jd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,X,J){let K=St.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),St.get(R.texture).__webglTexture=X,St.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let J=St.get(R);J.__webglFramebuffer=X,J.__useDefaultFramebuffer=X===void 0};let $d=O.createFramebuffer();this.setRenderTarget=function(R,X=0,J=0){A=R,w=X,S=J;let K=!0,q=null,at=!1,yt=!1;if(R){let Tt=St.get(R);if(Tt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(O.FRAMEBUFFER,null),K=!1;else if(Tt.__webglFramebuffer===void 0)Wt.setupRenderTarget(R);else if(Tt.__hasExternalTextures)Wt.rebindTextures(R,St.get(R.texture).__webglTexture,St.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Lt=R.depthTexture;if(Tt.__boundDepthTexture!==Lt){if(Lt!==null&&St.has(Lt)&&(R.width!==Lt.image.width||R.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(R)}}let Ot=R.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(yt=!0);let zt=St.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[X])?q=zt[X][J]:q=zt[X],at=!0):R.samples>0&&Wt.useMultisampledRTT(R)===!1?q=St.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?q=zt[J]:q=zt,D.copy(R.viewport),C.copy(R.scissor),I=R.scissorTest}else D.copy(V).multiplyScalar(F).floor(),C.copy($).multiplyScalar(F).floor(),I=nt;if(J!==0&&(q=$d),bt.bindFramebuffer(O.FRAMEBUFFER,q)&&K&&bt.drawBuffers(R,q),bt.viewport(D),bt.scissor(C),bt.setScissorTest(I),at){let Tt=St.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,Tt.__webglTexture,J)}else if(yt){let Tt=X;for(let Ot=0;Ot<R.textures.length;Ot++){let zt=St.get(R.textures[Ot]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ot,zt.__webglTexture,J,Tt)}}else if(R!==null&&J!==0){let Tt=St.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tt.__webglTexture,J)}M=-1},this.readRenderTargetPixels=function(R,X,J,K,q,at,yt,At=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){bt.bindFramebuffer(O.FRAMEBUFFER,Tt);try{let Ot=R.textures[At],zt=Ot.format,Lt=Ot.type;if(!Mt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-K&&J>=0&&J<=R.height-q&&(R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+At),O.readPixels(X,J,K,q,It.convert(zt),It.convert(Lt),at))}finally{let Ot=A!==null?St.get(A).__webglFramebuffer:null;bt.bindFramebuffer(O.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(R,X,J,K,q,at,yt,At=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt)if(X>=0&&X<=R.width-K&&J>=0&&J<=R.height-q){bt.bindFramebuffer(O.FRAMEBUFFER,Tt);let Ot=R.textures[At],zt=Ot.format,Lt=Ot.type;if(!Mt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Zt),O.bufferData(O.PIXEL_PACK_BUFFER,at.byteLength,O.STREAM_READ),R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+At),O.readPixels(X,J,K,q,It.convert(zt),It.convert(Lt),0);let le=A!==null?St.get(A).__webglFramebuffer:null;bt.bindFramebuffer(O.FRAMEBUFFER,le);let Ee=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Uh(O,Ee,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Zt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,at),O.deleteBuffer(Zt),O.deleteSync(Ee),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,J=0){let K=Math.pow(2,-J),q=Math.floor(R.image.width*K),at=Math.floor(R.image.height*K),yt=X!==null?X.x:0,At=X!==null?X.y:0;Wt.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,yt,At,q,at),bt.unbindTexture()};let Kd=O.createFramebuffer(),jd=O.createFramebuffer();this.copyTextureToTexture=function(R,X,J=null,K=null,q=0,at=null){at===null&&(q!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=q,q=0):at=0);let yt,At,Tt,Ot,zt,Lt,Zt,le,Ee,pe=R.isCompressedTexture?R.mipmaps[at]:R.image;if(J!==null)yt=J.max.x-J.min.x,At=J.max.y-J.min.y,Tt=J.isBox3?J.max.z-J.min.z:1,Ot=J.min.x,zt=J.min.y,Lt=J.isBox3?J.min.z:0;else{let Dn=Math.pow(2,-q);yt=Math.floor(pe.width*Dn),At=Math.floor(pe.height*Dn),R.isDataArrayTexture?Tt=pe.depth:R.isData3DTexture?Tt=Math.floor(pe.depth*Dn):Tt=1,Ot=0,zt=0,Lt=0}K!==null?(Zt=K.x,le=K.y,Ee=K.z):(Zt=0,le=0,Ee=0);let de=It.convert(X.format),Ut=It.convert(X.type),be;X.isData3DTexture?(Wt.setTexture3D(X,0),be=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Wt.setTexture2DArray(X,0),be=O.TEXTURE_2D_ARRAY):(Wt.setTexture2D(X,0),be=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);let ne=O.getParameter(O.UNPACK_ROW_LENGTH),bn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ms=O.getParameter(O.UNPACK_SKIP_PIXELS),Sn=O.getParameter(O.UNPACK_SKIP_ROWS),fr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,pe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ot),O.pixelStorei(O.UNPACK_SKIP_ROWS,zt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Lt);let Se=R.isDataArrayTexture||R.isData3DTexture,In=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let Dn=St.get(R),nn=St.get(X),dn=St.get(Dn.__renderTarget),Rl=St.get(nn.__renderTarget);bt.bindFramebuffer(O.READ_FRAMEBUFFER,dn.__webglFramebuffer),bt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Rl.__webglFramebuffer);for(let Ji=0;Ji<Tt;Ji++)Se&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(R).__webglTexture,q,Lt+Ji),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(X).__webglTexture,at,Ee+Ji)),O.blitFramebuffer(Ot,zt,yt,At,Zt,le,yt,At,O.DEPTH_BUFFER_BIT,O.NEAREST);bt.bindFramebuffer(O.READ_FRAMEBUFFER,null),bt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||St.has(R)){let Dn=St.get(R),nn=St.get(X);bt.bindFramebuffer(O.READ_FRAMEBUFFER,Kd),bt.bindFramebuffer(O.DRAW_FRAMEBUFFER,jd);for(let dn=0;dn<Tt;dn++)Se?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dn.__webglTexture,q,Lt+dn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dn.__webglTexture,q),In?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nn.__webglTexture,at,Ee+dn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nn.__webglTexture,at),q!==0?O.blitFramebuffer(Ot,zt,yt,At,Zt,le,yt,At,O.COLOR_BUFFER_BIT,O.NEAREST):In?O.copyTexSubImage3D(be,at,Zt,le,Ee+dn,Ot,zt,yt,At):O.copyTexSubImage2D(be,at,Zt,le,Ot,zt,yt,At);bt.bindFramebuffer(O.READ_FRAMEBUFFER,null),bt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else In?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(be,at,Zt,le,Ee,yt,At,Tt,de,Ut,pe.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(be,at,Zt,le,Ee,yt,At,Tt,de,pe.data):O.texSubImage3D(be,at,Zt,le,Ee,yt,At,Tt,de,Ut,pe):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,at,Zt,le,yt,At,de,Ut,pe.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,at,Zt,le,pe.width,pe.height,de,pe.data):O.texSubImage2D(O.TEXTURE_2D,at,Zt,le,yt,At,de,Ut,pe);O.pixelStorei(O.UNPACK_ROW_LENGTH,ne),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ms),O.pixelStorei(O.UNPACK_SKIP_ROWS,Sn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,fr),at===0&&X.generateMipmaps&&O.generateMipmap(be),bt.unbindTexture()},this.initRenderTarget=function(R){St.get(R).__webglFramebuffer===void 0&&Wt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Wt.setTextureCube(R,0):R.isData3DTexture?Wt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Wt.setTexture2DArray(R,0):Wt.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){w=0,S=0,A=null,bt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};function dd(i){let n=new Uint16Array(32768),s=(o,a)=>{n[o]=Rr.toHalfFloat(a)};for(let o=0;o<64;o++)for(let a=0;a<128;a++){let c=(a+.5)/128,l=(o+.5)/64,u=_n.smoothstep(l,.42,.73),h=(c>.11&&c<.41||c>.64&&c<.84)&&l>.43&&l<.77,f=h&&Math.cos((c-.125)*Math.PI*24)>.02&&Math.abs(l-.59)>.014,p=Math.exp(-((c-.827)**2*2600+(l-.658)**2*1400)),g=(h?f?2.5:.16:.63)+p*9.5,_=4*(o*128+a);s(_,g*(.57+.12*u)),s(_+1,g*(.39+.42*u)),s(_+2,g*(.245+.81*u)),s(_+3,1)}let r=new Un(n,128,64,Qe,Hi);r.mapping=js,r.needsUpdate=!0,i.environment=r,i.environmentIntensity=.24}function fd(i,t,e,n=!1){let s=e?e.x:0,r=e?e.y+1.55:1.72,o=e?1.62:n?10.5:7.32,a=e?1.06:n?5.6:4.65,c=t.position.clone().sub(i.target),l=c.length();c.normalize();let u=i.target,h=_n.clamp;u.x=h(u.x,s-o,s+o),u.y=h(u.y,r-a,r+a),u.z=h(u.z,-.16,.28);let f=(E,w,S,A)=>Math.abs(E)<1e-6?1/0:((E>0?A:S)-w)/E,p=f(c.x,u.x,s-o-1,s+o+1),g=f(c.y,u.y,r-a-1.15,r+a+1.15),_=f(c.z,u.z,n?-4.4:e?-1.65:-3.02,n?3.55:1.48),m=Math.min(p,g,_),d=_n.smoothstep(Math.abs(c.y),.22,.77),T=1-_n.smoothstep(c.z,.08,.64),b=e?.29+1.25*d+2.15*T:2.05+3.8*d+6*T,v=Math.max(e?1.72:4.65,m+b);i.minDistance=v,t.position.copy(u).addScaledVector(c,h(l,v,i.maxDistance)),t.lookAt(u)}function pd(i){i.minPolarAngle=.465,i.maxPolarAngle=1.96,i.zoomToCursor=!1}var md={type:"change"},Kc={type:"start"},_d={type:"end"},hl=new Oi,gd=new fn,Ng=Math.cos(70*_n.DEG2RAD),Ne=new z,xn=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$c=1e-6,dl=class extends Yr{constructor(t,e=null){super(t,e),this.state=ce.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ki.ROTATE,MIDDLE:ki.DOLLY,RIGHT:ki.PAN},this.touches={ONE:Vi.ROTATE,TWO:Vi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Ie,this._lastTargetPosition=new z,this._quat=new Ie().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ks,this._sphericalDelta=new Ks,this._scale=1,this._panOffset=new z,this._rotateStart=new vt,this._rotateEnd=new vt,this._rotateDelta=new vt,this._panStart=new vt,this._panEnd=new vt,this._panDelta=new vt,this._dollyStart=new vt,this._dollyEnd=new vt,this._dollyDelta=new vt,this._dollyDirection=new z,this._mouse=new vt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Og.bind(this),this._onPointerDown=Fg.bind(this),this._onPointerUp=Bg.bind(this),this._onContextMenu=Xg.bind(this),this._onMouseWheel=Vg.bind(this),this._onKeyDown=Hg.bind(this),this._onTouchStart=Gg.bind(this),this._onTouchMove=Wg.bind(this),this._onMouseDown=zg.bind(this),this._onMouseMove=kg.bind(this),this._interceptControlDown=qg.bind(this),this._interceptControlUp=Yg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(md),this.update(),this.state=ce.NONE}update(t=null){let e=this.object.position;Ne.copy(e).sub(this.target),Ne.applyQuaternion(this._quat),this._spherical.setFromVector3(Ne),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=xn:n>Math.PI&&(n-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ne.setFromSpherical(this._spherical),Ne.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ne),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ne.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ne.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(hl.origin.copy(this.object.position),hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hl.direction))<Ng?this.object.lookAt(this.target):(gd.setFromNormalAndCoplanarPoint(this.object.up,this.target),hl.intersectPlane(gd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$c||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$c||this._lastTargetPosition.distanceToSquared(this.target)>$c?(this.dispatchEvent(md),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xn/60*this.autoRotateSpeed*t:xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ne.setFromMatrixColumn(e,0),Ne.multiplyScalar(-t),this._panOffset.add(Ne)}_panUp(t,e){this.screenSpacePanning===!0?Ne.setFromMatrixColumn(e,1):(Ne.setFromMatrixColumn(e,0),Ne.crossVectors(this.object.up,Ne)),Ne.multiplyScalar(t),this._panOffset.add(Ne)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ne.copy(s).sub(this.target);let r=Ne.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new vt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Fg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Og(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Bg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_d),this.state=ce.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function zg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ce.DOLLY;break;case ki.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}break;case ki.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(Kc)}function kg(i){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Vg(i){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(i.preventDefault(),this.dispatchEvent(Kc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_d))}function Hg(i){this.enabled!==!1&&this._handleKeyDown(i)}function Gg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Vi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ce.TOUCH_ROTATE;break;case Vi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case Vi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ce.TOUCH_DOLLY_PAN;break;case Vi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(Kc)}function Wg(i){switch(this._trackPointer(i),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ce.NONE}}function Xg(i){this.enabled!==!1&&i.preventDefault()}function qg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var xd={g:[4.04,2.54,5.41,3.71,-1.42,.265,1.19,2.74,320,.2,1.74,1.65,1.855,1.79,1.79,1.935,1.715,1.76,1.71,1.79,1.665,.31,.25,.03,.08,.05,.19,-.556,.135,.58,.15,.15,.195,.01,.49,.115,.035,.04,.15,1.47,.77,-1.545,.9,.53905,1.10474,.51765,.1968,1.0503,.40595,.29307,1.18525,.63397,-.24377,1.15891,.25185,.72139,1.14283,.47299,.31,1.24,.4,.24013,1.07989,.78208,1.08,.65,.04,1.22,1.57,-1.57],p:[[.31,1.624,.25],[.03,1.534,.08],[.05,1.739,.19],[-.556,1.674,.135],[.58,1.674,.15],[.15,1.819,.195],[.01,1.599,.49],[.115,1.644,.035],[.04,1.594,.15],[1.47,1.674,.77],[-1.545,1.549,.9]],u:[[.53905,1.10474,.51765],[.1968,1.0503,.40595],[.29307,1.18525,.63397],[-.24377,1.15891,.25185],[.72139,1.14283,.47299],[.31,1.24,.4],[.24013,1.07989,.78208],[1.08,.65,.04],[1.22,1.055,1.27],[1.57,1.055,1.27],[-1.57,1.055,1.27]],centers:[[-5.41,3.71,0],[0,3.71,0],[5.41,3.71,0],[5.41,0,0],[0,0,0],[-5.41,-3.71,0],[-5.41,0,0],[0,-3.71,0],[5.41,-3.71,0]],marks:[[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.74,5.449,.19]]],[null,null,[[3.76417,5.449,.19]]],[null,null,[[3.78833,5.449,.19]]],[null,null,[[3.8125,5.449,.19]]],[null,null,[[3.83667,5.449,.19]]],[null,null,[[3.86083,5.449,.19]]],[null,null,[[3.885,5.449,.19]]],[null,null,[[3.90917,5.449,.19]]],[null,null,[[3.93333,5.449,.19]]],[null,null,[[3.9575,5.449,.19]]],[null,null,[[3.98167,5.449,.19]]],[null,null,[[4.00583,5.449,.19]]],[null,null,[[4.03,5.449,.19]]],[null,null,[[4.06083,5.449,.19]]],[null,null,[[4.09167,5.449,.19]]],[null,null,[[4.1225,5.449,.19]]],[null,null,[[4.15333,5.449,.19]]],[null,null,[[4.18417,5.449,.19]]],[null,null,[[4.215,5.449,.19]]],[null,null,[[4.24583,5.449,.19]]],[null,null,[[4.27667,5.449,.19]]],[null,null,[[4.3075,5.449,.19]]],[null,null,[[4.33833,5.449,.19]]],[null,null,[[4.36917,5.449,.19]]],[null,null,[[4.4,5.449,.19]]],[null,null,[[4.435,5.449,.19]]],[null,null,[[4.47,5.449,.19]]],[null,null,[[4.505,5.449,.19]]],[null,null,[[4.54,5.449,.19]]],[null,null,[[4.575,5.449,.19]]],[null,null,[[4.61,5.449,.19]]],[null,null,[[4.645,5.449,.19]]],[null,null,[[4.68,5.449,.19]]],[null,null,[[4.715,5.449,.19]]],[null,null,[[4.75,5.449,.19]]],[null,null,[[4.785,5.449,.19]]],[null,null,[[4.82,5.449,.19]]],[null,null,[[4.8575,5.449,.19]]],[null,null,[[4.895,5.449,.19]]],[null,null,[[4.9325,5.449,.19]]],[null,null,[[4.97,5.449,.19]]],[null,null,[[5.0075,5.449,.19]]],[null,null,[[5.045,5.449,.19]]],[null,null,[[5.0825,5.449,.19]]],[null,null,[[5.12,5.449,.19]]],[null,null,[[5.1575,5.449,.19]]],[null,null,[[5.195,5.449,.19]]],[null,null,[[5.2325,5.449,.19]]],[null,null,[[5.27,5.449,.19]]],[null,null,[[5.31333,5.449,.19]]],[null,null,[[5.35667,5.449,.19]]],[null,null,[[5.4,5.449,.19]]],[null,null,[[5.44333,5.449,.19]]],[null,null,[[5.48667,5.449,.19]]],[null,null,[[5.53,5.449,.19]]],[null,null,[[5.57333,5.449,.19]]],[null,null,[[5.61667,5.449,.19]]],[null,null,[[5.66,5.449,.19]]],[null,null,[[5.70333,5.449,.19]]],[null,null,[[5.74667,5.449,.19]]],[null,null,[[5.79,5.449,.19]]],[null,null,[[5.82667,5.449,.19]]],[null,null,[[5.86333,5.449,.19]]],[null,null,[[5.9,5.449,.19]]],[null,null,[[5.93667,5.449,.19]]],[null,null,[[5.97333,5.449,.19]]],[null,null,[[6.01,5.449,.19]]],[null,null,[[6.04667,5.449,.19]]],[null,null,[[6.08333,5.449,.19]]],[null,null,[[6.12,5.449,.19]]],[null,null,[[6.15667,5.449,.19]]],[null,null,[[6.19333,5.449,.19]]],[null,null,[[6.23,5.449,.19]]],[null,null,[[6.26083,5.449,.19]]],[null,null,[[6.29167,5.449,.19]]],[null,null,[[6.3225,5.449,.19]]],[null,null,[[6.35333,5.449,.19]]],[null,null,[[6.38417,5.449,.19]]],[null,null,[[6.415,5.449,.19]]],[null,null,[[6.44583,5.449,.19]]],[null,null,[[6.47667,5.449,.19]]],[null,null,[[6.5075,5.449,.19]]],[null,null,[[6.53833,5.449,.19]]],[null,null,[[6.56917,5.449,.19]]],[null,null,[[6.6,5.449,.19]]],[null,null,[[6.62583,5.449,.19]]],[null,null,[[6.65167,5.449,.19]]],[null,null,[[6.6775,5.449,.19]]],[null,null,[[6.70333,5.449,.19]]],[null,null,[[6.72917,5.449,.19]]],[null,null,[[6.755,5.449,.19]]],[null,null,[[6.78083,5.449,.19]]],[null,null,[[6.80667,5.449,.19]]],[null,null,[[6.8325,5.449,.19]]],[null,null,[[6.85833,5.449,.19]]],[null,null,[[6.88417,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]],[null,null,[[6.91,5.449,.19]]]]};var{g:no,p:Jg,u:$g,centers:Kg,path:oM,marks:yd}=xd,Wi={width:no[0],depth:no[1],pitch:no[2],floor:no[3],railH:1},si=Kg.map(([i,t,e],n)=>({id:n,x:i,y:t,z:e,rail:no[1]*.5})),jg=[0,1,2,3,3,4,4,5,6,7,8],Qg=[.08,-.18,1.18,.65,-.7,0,0,-.58,.09,.03,-.15];function t_(i){return .53*vd(201,220,i)*(1-vd(222,252,i))}function e_(i){let t=Math.min(839,Math.max(0,i*30)),e=Math.floor(t);return n_(yd[e][2][0][0],yd[Math.min(839,e+1)][2][0][0],t-e)+t_(t)}var n_=(i,t,e)=>i+(t-i)*e,i_=i=>Math.min(1,Math.max(0,i)),vd=(i,t,e)=>{let n=i_((e-i)/(t-i));return n*n*(3-2*n)},Md=Jg.map(([i,t,e],n)=>{let s=si[jg[n]],r=s.x+i,o=s.y,a=e;n===5&&(r=.13,a=.16),n===7&&(r=s.x+.33);let c={x:s.x+$g[n][0],y:s.y+1,z:s.rail};return n===7&&Object.assign(c,{x:s.x+1.19,y:s.y+.764,z:.232}),{x:r,y:o,z:a,h:[1.74,1.66,1.82,1.79,1.79,1.88,1.67,1.72,1.69,1.77,1.68][n],yaw:Qg[n],id:n,balcony:s,cup:c,walkX:e_}});var{abs:Xi,sin:_t,cos:ye,exp:s_,sqrt:jc,max:en,min:ms,pow:fl,PI:ae}=Math,cn=ae*2,Qc=i=>ms(1,en(0,i)),qn=(i,t,e)=>i+(t-i)*e;function Ae(i,t,e){let n=Qc((e-i)/(t-i));return n*n*(3-2*n)}var Jt=(i,t,e=0,n=1)=>s_(-((i/t)**2+(e/n)**2)),qi=(i,t,e)=>new z(i,t,e);function Td(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}var De=i=>new kt(i),Xn=(i,t)=>i.clone().multiplyScalar(t);function ar(i,t,e=0,n=0,s=0){let r=new rn;return r.name=t,r.position.set(e*.001,n*.001,s*.001),i.add(r),r}var ri=class{constructor(){this.p=[],this.c=[],this.t=[],this.i=[]}put(t,e,n,s,r,o,a=1){this.p.push(t*.001,e*.001,n*.001),this.c.push(s.r*a,s.g*a,s.b*a),this.t.push(r,o)}grid(t,e,n,s=!1){let r=this.p.length/3;for(let o=0;o<=e;o++)for(let a=0;a<=t;a++){let c=a/t,l=o/e;if(n(c,l,a,o),a<t&&o<e){let u=r+a+o*(t+1),h=u+1,f=u+t+1,p=f+1;s?this.i.push(u,f,h,h,f,p):this.i.push(u,h,f,h,p,f)}}}stroke(t,e,n,s=[0,0,1],r=0){let o=qi(),a=qi(),c=qi(...s);this.grid(1,t.length-1,(l,u,h,f)=>{let p=t[f];o.fromArray(t[ms(t.length-1,f+1)]).sub(a.fromArray(t[en(0,f-1)])),o.cross(c).normalize().multiplyScalar((l-.5)*e*(.055+.945*fl(_t(ae*u),r))),this.put(p[0]+o.x,p[1]+o.y,p[2]+o.z,n,l,u,p[3]??1)})}done(t,e,n=!0){if(!this.i.length)return;let s=new we;for(let[o,a,c]of[["position",this.p,3],["color",this.c,3],["uv",this.t,2]])s.setAttribute(o,new jt(a,c));s.setIndex(this.i),s.computeVertexNormals();let r=new re(s,e);return r.castShadow=n,r.receiveShadow=!0,t.add(r),this.p=this.c=this.t=this.i=null,r}};function wd(i,t,e){let n=new Uint8Array(i*t*4);for(let r=0;r<t;r++)for(let o=0;o<i;o++){let a=4*(o+r*i),c=en(0,ms(255,e(o,r)));n[a]=n[a+1]=n[a+2]=c,n[a+3]=255}let s=new Un(n,i,t);return s.wrapS=s.wrapT=jn,s.magFilter=We,s.minFilter=gn,s.generateMipmaps=!0,s.needsUpdate=!0,s}var pl=Td(118),r_=Float32Array.from({length:1024},()=>pl()),o_=wd(256,256,()=>148+83*(pl()-.5)-(pl()<.13?68:0)),bd=wd(1024,128,(i,t)=>{let e=(i+Math.round(_t(t*cn/128+i*.024)*1.25)+1024)%1024;return 126+115*r_[e]+11*_t(e*.18)+10*_t(t*.04+e*.031)+11*pl()});function lr(i,t,e){let n=new Ve({vertexColors:!0,side:He,roughness:t,...e});return n.name="Cast_"+i,n}var a_=lr("Skin",.65,{bumpMap:o_,bumpScale:85e-6}),Sd=lr("Wet",.29),Ed=lr("Velvet",.73),l_=lr("Fibres",.44,{map:bd,bumpMap:bd,bumpScale:13e-5}),c_=lr("Weft",.51),u_=lr("Metal",.29,{metalness:.34}),h_=[[15248520,13090485,6440247,1.07,1.06,1.16,.9,32,28,5,.61],[16760724,2562331,3810073,.99,.91,.78,1.25,31,29,10,.035],[13535336,3285275,6310460,1.04,1.1,1.13,.79,32,26,1,.84],[14916464,4598557,5060145,1.02,1.06,.92,.96,31,26,4,.8],[14654325,4664865,3688261,1.07,1.05,1.08,.77,32,27,3,.71],[15773570,9257252,5920063,1.04,1.01,1.12,.92,32,27,6,.6],[16760723,8474930,5586995,1,.91,.9,1.12,30.8,26,5,.73],[14259049,7747097,5853501,.99,.94,.99,.94,31.6,25,3,.56],[15315860,13614242,5067346,1.01,1.01,1.01,1.08,31.3,27,7,.61],[15313791,3679003,6501152,1.03,1.04,1.06,.88,32,26,5,.79],[16100743,5318425,4928563,1,.92,.92,.97,31,27.5,7,.69]],ps=[[-112,1,78,76],[-110,13,88,65],[-106,23,94,49],[-100,33,97,32],[-90,45,96,13],[-80,53,95,-6],[-69,60,96,-22],[-58,64,96,-39],[-48,66,94,-59],[-35,69,91,-80],[-17,72,90,-96],[-4,72,89,-102],[9,72,89,-106],[23,73,91,-109],[42,74,90,-108],[62,71,85,-103],[79,64,74,-91],[95,52,60,-75],[107,36,42,-56],[114,18,19,-31],[116,1,-3,-6]];function d_(i){let t=0;for(;t<ps.length-2&&ps[t+1][0]<i;)t++;let e=ps[en(0,t-1)],n=ps[t],s=ps[t+1],r=ps[ms(ps.length-1,t+2)],o=s[0]-n[0],a=Qc((i-n[0])/o),c=a*a,l=u=>qn(n[u],s[u],c*(3-2*a))+o*a*(1-a)*((1-a)*(s[u]-e[u])/(s[0]-e[0])-a*(r[u]-n[u])/(r[0]-n[0]));return[l(1),l(2),l(3)]}function f_(i){let[t,e,n,s,r,o,a,c,l,u,h]=h_[i],f=[1,6,7,8,10].includes(i),p=i===0?1:i===8?.88:i===2?.38:.08,g=i===0||i===4,_=De(t),m=De(e),d=De(n);function T(S){let A=d_(S);return A[0]*=s*qn(r,1,Ae(-99,-30,S)),A}function b(S,A){let M=Xi(S),y=M-c,D=A-y*.065,C=0;return C-=7.4*Jt(y,19,D,11),C+=4*Jt(y-2,23,D-13+y*y*.014,6),C-=1.25*Jt(y+1,15,D+8-y*y*.016,3.1),C+=5.1*a*Jt(y-7,21,A+21,15),C-=3.6*Jt(M-45,16,A+50,18),C+=1.1*Jt(M-23,16,A+51,14),C-=1.18*Jt(M-(15-(A+40)*.58),2.9,A+54,13)*(.3+p+u*.07),C+=o*(9.9*Jt(S,8.6,A+13,25)+8.6*Jt(S,9.3,A+24,15)+14.4*Jt(S,9,A+33,7.8)),C+=o*(8.1*Jt(M-11,5.2,A+36.8,5.9)+5*Jt(S,3.5,A+41,5.1)),C-=1.65*Jt(M-16,2.5,A+39,4.5),C+=1.55*Jt(M-3.8,2.2,A+52,8.2)-.83*Jt(S,2.4,A+50,6.1),C+=1.88*Jt(S,24,A+68,11)-2*Jt(S,19,A+82,5.2)+2*Jt(S,16,A+94,8),C-=1.48*Jt(M-l,4,A+67-u,3.8),C}function v(S,A,M=T(A),y=jc(en(0,1-(S/M[0])**2))){let D=y*(1+(.22+.088*Jt(A+60,40))*(1-y*y)*Ae(.02,.58,y));return(M[1]+M[2])*.5+(M[1]-M[2])*.5*D+Ae(.1,.67,y)*b(S,A)}function E(S,A){let M=Xi(S);return en(Ae(-70,-86,A-25*(M/55)**3),Ae(45,66,M)*Ae(-18,-61,A),.78*Jt(M-9,13,A+54+M*.25,6))*Ae(-74,-50,A+.7*M+80)}function w(S,A){let M=[1,5,6,8].includes(i)?128:94,y=M===128?92:72,D=_.clone().multiplyScalar(.92),C=De(i===0?11838872:i===5?9980197:4533797);S.grid(M,y,(I,U)=>{let B=(I-.5)*cn-.53*_t((I-.5)*cn),P=-112+228*U,G=T(P),F=G[0]*_t(B),j=ye(B),et=v(F,P,G,j),V=Xi(F),$=Ae(.09,.58,j),nt=V-c,st=$*(Jt(nt-6,21,P+26,17)*.68+Jt(F,17,P+36,10)*.68+Jt(F,22,P+66,10)*.5),ht=$*Jt(nt,21,P-1,12.7),k=Jt(V-15+(P+40)*.58,2.7,P+54,14)*(.1+.17*p),W=.965+.066*A()-.29*Jt(P+97,24)*Ae(80,9,et);W-=$*(.19*Jt(F,14,P+43,4.5)+k+.13*p*Jt(nt,19,P+11,4));let tt=D.clone();tt.r*=1+.06*st-.2*ht,tt.g*=1-.19*st-.31*ht,tt.b*=1-.125*st-.2*ht,(g||[2,3,5,9].includes(i))&&tt.lerp(C,E(F,P)*$*(g?.84:i===5?.29:.19)),S.put(F,P,et,tt,I*5,U*3,W)})}return{id:i,w:s,skin:_,hair:m,iris:d,span:c,lips:l,smile:u,open:h,age:p,female:f,beard:g,beardMask:E,surface:v,makeSkin:w,profile:T}}var Fe=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i,n));function p_(i,t,e){let{id:n,skin:s,hair:r,iris:o,span:a,lips:c,smile:l,open:u,age:h,female:f,surface:p}=i,g=ar(t,"Lids"),_=ar(t,"Mouth",0,-68,0),m=ar(t,"Face"),d=new ri,T=new ri,b=new ri,v=new ri;i.makeSkin(d,e);let E=De(14404544),w=De(f?3678240:4534055),S=De(n===0?9401956:n===8?8611154:n===5?7354403:4204576),A=s.clone().multiply(De(12089709)),M=s.clone().lerp(De(10503735),.48);function y(P,G,F,j,et=.35,V=.48){P.stroke(G.map(([$,nt,st])=>[$,nt,p($,nt)+et,st]),F,j,[0,0,1],V)}for(let P of[-1,1]){let G=(V,$)=>{let nt=P*(a+14.7*V),st=fl(en(6e-4,1-V*V),.72),ht=.96*V+u*st*($>0?5.4-1.25*V:-3.7)+.25*V*V-(1-u)*st*2.1;return[nt,ht]},F=(V,$)=>{let nt=P*(a+14.7*V);return p(nt,$)+.7+en(0,1-V*V)*(4.6-.072*$*$)};u>.08&&b.grid(44,12,(V,$)=>{let nt=V*2-1,[st,ht]=G(nt,-1),k=qn(ht,G(nt,1)[1],$),W=st-P*a+.45,tt=k-.35,pt=Math.hypot(W,tt),ut=o.clone().multiplyScalar(.7+.35*e()+.22*_t(Math.atan2(tt,W)*39));ut.lerp(De(1249037),Qc((pt-4.35)*.9));let Dt=E.clone().lerp(ut,Ae(6.3,5.67,pt)).lerp(De(1576464),Ae(3.05,2.45,pt));Dt.multiplyScalar((.78+.18*Jt(nt,.5))*(1-.54*$**3)),Dt.lerp(De(16776180),.91*Jt(W+1.9,.86,tt-1.31*u,.86)+.41*Jt(W-2,.46,tt+.7,.51)),b.put(st,k,F(nt,k),Dt,V,$)},P<0);for(let V of[-1,1])b.grid(30,4,($,nt)=>{let st=2*$-1,[ht,k]=G(st,V),W=en(.025,1-st*st),tt=k+nt*V*(V<0?4.2:6.4)*jc(W),pt=qn(F(st,k)+.16,p(ht,tt)+.13,nt)+.98*_t(nt*ae)*W,ut=s.clone().lerp(A,(.1+.5*(V>0))*(1-nt)).multiplyScalar(.86);b.put(ht,tt,pt,ut,$,nt)},P*V<0),b.stroke(Fe(24,$=>{let nt=2*$-1,[st,ht]=G(nt,V);return[st,ht,F(nt,ht)+.39]}),V>0?f?1.72:1.16:.77,V>0?w:M,[0,0,1],.48),(V>0||h>.6)&&y(T,Fe(18,$=>{let nt=2*$-1,[st,ht]=G(nt,V);return[st,ht+V*(V>0?7.3:6.1)*fl(en(.01,1-nt*nt),.54)]}),.8,A);for(let V=0;V<14;V++){let $=-.46+V*.107,[nt,st]=G($,1),ht=F($,st)+.6,k=(1+e()*1.9)*(f?1:.66);b.stroke([[nt,st,ht],[nt+P*.38,st+.32,ht+k*.55],[nt+P*.8,st+k*.6,ht+k]],.49,w,[0,0,1],.45)}let j=V=>[P*(12+V*42),13+(f?2:0)+5.9*_t(ae*V*.95)-V*2.5+P*.68];y(T,Fe(22,V=>j(V)),f?4.2:5.7,S,.45,.32);for(let V=0;V<45;V++){let $=(V+.33*e())/45,[nt,st]=j($),ht=(f?4.3:6)*(.32+.68*_t($*ae)**.5),k=st-.69*ht+e()*ht*.51;y(T,[[nt,k],[nt+P*(.7+2*$),k+.55*ht],[nt+P*(2.1+3*$),k+ht*(1.04-.39*$)]],.53+e()*.34,Xn(S,.48+1.15*e()),.69)}if(y(T,Fe(10,V=>[P*(4.5+8*V),-41+.8*V+1.65*_t(ae*V)]),2.12,De(7619127),.86),y(T,Fe(8,V=>[P*(15+1.5*_t(V*ae)),-34-V*7]),.91,A,.37),y(T,Fe(11,V=>[P*(c+1+1.8*_t(V*ae)),-66+l+3.3-9*V]),.69,Xn(A,1.3)),h>.48){for(let V=0;V<4;V++)y(T,Fe(10,$=>[P*(45+13*$),.5+V*1.33+$*(V-2)*4.5]),.51,A);y(T,Fe(17,V=>[P*(16+V*18+2*_t(V*ae)),-41-31*V]),.81,Xn(A,1.19))}for(let V=0;V<(h>.46?19:12);V++){let $=P*(20+e()*29),nt=-16-e()*21;y(T,[[$,nt],[$+.39,nt+.22],[$+.79,nt-.16]],.46+.46*e(),Xn(s,.55+.21*e()),.42)}let et=(V,$)=>[P*(72+9.1*$+3.1*Jt($-.77,.22)+2.6*ye(V)*$),-18+28*$*ye(V),-15+15*$*_t(V)-4*$*ye(V)];if(d.grid(28,9,(V,$)=>d.put(...et(V*cn,.01+.99*$),s,V,$,.43+.52*Ae(.11,.77,$)),P>0),T.stroke(Fe(17,V=>et(-1.26+4.1*V,.59)),2.3,s,[P,0,.3],.45),i.beard||n===5||n===9){let V=i.beard?575:105;for(let $=0;$<V;$++){let nt=P*(1+62*e()),st=-48-e()*57;if(i.beardMask(nt,st)<e()||Xi(nt)>en(11,57+ms(0,st+78)*1.36)||Xi(nt)<c+1&&Xi(st+68-l*(nt/c)**2)<10)continue;let ht=(i.beard?6.2:1.36)*(.5+e()),k=n===0?.98:1.12;y(T,Fe(3,W=>[nt-P*W*ht*.45,st-W*ht]),i.beard?1.37:.41,Xn(r,k*(.48+e())),1.1,.43)}}if(i.beard)for(let V=0;V<75;V++){let $=e()*21,nt=-49-e()*7-$*.28;y(T,Fe(4,st=>[P*($+st*(3+5*_t($*.121))),nt-st*6]),1.14,Xn(r,.65+e()*.64),1.9,.31)}}if(h>.5)for(let P=0;P<3;P++)y(T,Fe(30,G=>[(G-.5)*(59+P*4),33+P*7+2.6*_t(ae*G)+.52*_t(22*G+P*1.2)]),.42,Xn(s,.74));if(n===0){let P=De(7889732);for(let G of[-1,1])T.stroke(Fe(44,F=>[G*(32+24*ye(F*cn)),17*_t(F*cn),105-6*ye(F*cn)]),1.42,P),T.stroke([[G*56,1,99],[G*66,2,91],[G*77,3,9],[G*78,-4,-21]],1.8,P,[1,0,0]);T.stroke([[-8,2,111],[0,5,112],[8,2,111]],1.53,P)}let D=[2,3,4,10].includes(n),C=[1,6,8].includes(n),I=s.clone().lerp(De(n===10?9774654:10564666),f?.61:.39),U=D?3.95:n===1?6.7:n===8?2.66:C?2.4:1.17;function B(P,G){let F=en(.005,1-P*P),j=P*c,et=l*P*P+.55*_t(2.9*P),V=et+U*.4*F,$=et-U*.6*F,nt=G<0?$+6.3*G*F:G>1?V+(G-1)*(4+2.4*Jt(Xi(P)-.28,.17))*F:qn($,V,G);return[j,nt,p(j,nt-68)+.99+3.3*F]}v.grid(30,3,(P,G)=>v.put(...B(P*2-1,G),De(4398882),P,G)),C&&v.grid(36,2,(P,G)=>{let F=(2*P-1)*.82,j=B(F,.26+.74*G);j[2]+=.49,v.put(...j,De(16772056),P,G,(.97-.44*F*F)*(1-.25*G))});for(let P of[-1,1])v.grid(34,5,(G,F)=>{let j=2*G-1,et=1-j*j,V=B(j,P<0?-F:1+F);V[2]+=.63+et*((P<0?3.4:2.35)*_t(ae*F)-4.1*F*F);let $=I.clone().lerp(s,.47*F*F).multiplyScalar((P<0?1.03:.74)*(.77+.28*_t(ae*F)));v.put(...V,$,G,F)},P<0);return d.done(m,a_),T.done(m,Ed,!1),b.done(g,Sd,!1),v.done(_,Sd,!1),{eyes:g,mouth:_}}function m_(i,t,e,n,s,r,o,a,c=4,l=16){let h=new yi(e.map(m=>qi(...m))).getPoints(l),f=qi(...o),p=a(),g=h.map((m,d)=>{let T=d/l,b=h[ms(d+1,l)].clone().sub(h[en(0,d-1)]).normalize(),v=f.clone().cross(b).normalize(),E=b.clone().cross(v),w=.024+.976*fl(_t((T*.83+.17)*ae),.77);return[m,v.multiplyScalar(n*w),E.multiplyScalar(s*w)]});function _(m,d,T=1){let[b,v,E]=g[m];return b.clone().addScaledVector(v,_t(d)*T).addScaledVector(E,ye(d)*T)}i.grid(7,l,(m,d,T,b)=>{let v=_(b,m*cn);i.put(v.x,v.y,v.z,r,m*.045+p,d,.71+.29*ye(m*cn)+.26*_t(d*ae))});for(let m=0;m<c;m++){let d=qn(-1.18,1.18,(m+a())/c),T=.54+a()*1.16;t.stroke(Fe(l,(b,v)=>{let E=_(v,d+.14*_t(b*5+p),1.04+.11*b);return[E.x,E.y,E.z,.8+.2*_t(ae*b)]}),.32+a()*.38,Xn(r,T),o,.32)}}function g_(i,t,e){let{id:n,w:s,hair:r}=t,o=ar(i,"Hair"),a=new ri,c=new ri,l=n===6||n===10,u=n===4||n===5||n===9,h=n===8,f=n===1,p=n===0,g=n===7,_=l||h||f,m=p?.71:u?1.36:f?1.08:1.01,d=h?31:f?-3:l?-19:n===2?-37:12,T=u?91:p?81:l?87:h?89:82,b=u?126:p?113:f?116:h?122:119,v=u?3.35:l?2.28:h?1.75:1.18,E=f?149:h?106:n===6?337:285,w=Xn(r,1.09);function S(C,I,U=0){let B=ye(C),P=Ae(.8,.24,B),G=Ae(.12,-.92,B),F=Ae(.86,.51,B),j=Math.sign(_t(C)),et=_?.54*F:0,V=ms(1,I/en(.025,1-et)),$=en(0,(I-1+et)/en(.01,et)),nt=V*V*(3-2*V),st=_t(C*9+1.21)*.032+_t(C*26)*.014,k=(qn(m+st,1.91,P)+.57*G)*V,W=_t(C*2.1+4.31*V)*.045+.029*_t(C*9+V*4),tt=(h?.23:f?.1:l?.09:.14)*_t(ae*V)+W*nt,pt=C+tt,Dt=v*(.76*_t(C*27+V*5)+.41*ye(C*37+3*V)+.31*_t(C*56+4*V))*Ae(0,.4,V)+U,Kt=(T*s+Dt)*_t(k)*_t(pt)+.17*d*(1-nt),O=10+(b+Dt)*ye(k),ee=-8+(116+Dt)*_t(k)*ye(pt)-3*(1-nt);if(h&&(Kt-=9*_t(ae*V)*Ae(-.2,.68,B),O+=7*Jt(C+.66,.66,V-.69,.39)),u&&(Kt+=_t(13*C+5*V)*4.1*nt,O+=3.8*_t(17*C+3*V)*nt,ee+=4.9*ye(14*C-9*V)*nt),_&&$>0){let Bt=E+(l?36:9)*_t(7*C+1)+(l?12:4)*_t(C*21),Mt=$,bt=_t(ae*Mt),ie=_t(Mt*9+C*4)+.44*_t(Mt*15+7*C+.5);O=qn(O,-Bt+10*st+4*_t(38*C),Mt*F),Kt+=j*F*(h?17*bt-13*Mt*Mt:f?8*bt+11*Mt*Mt:l?9*bt+11*ie*Mt+13*Mt:0),ee+=F*(h?(13+8*B)*bt:f?13*_t(C*5)*Mt*Mt:15*ie*Mt+26*Mt*Mt*B),l&&(ee+=F*Ae(.04,.82,Mt)*(.25+.75*P)*(G?-31:8))}return[Kt,O,ee]}let A=-ae,M=[1,5,6,8,10].includes(n);a.grid(64,13,(C,I)=>{let U=cn*(C-.5),B=ye(U),P=qn(qn(p?104:u?53:82,-2,Ae(.76,.15,B))-52*Ae(0,-1,B)+2*_t(15*U),116,I),G=t.profile(P),F=G[0]*_t(U);a.put(F+1.4*_t(U),P,t.surface(F,P,G,B)+1.4*B,w,C,I,.61)}),a.grid(M?146:102,_?27:21,(C,I)=>{let U=A+cn*C,B=.006+.994*I,[P,G,F]=S(U,B),j=Jt(P-d*.91,2.3)*Ae(74,111,G)*Ae(-75,5,F),et=1.03+.098*_t(U*31)+.12*_t(4*U+1.4)+.095*_t(17*U+6*I)-.24*j;a.put(P,G,F,w,C,B,et)},!0);let y=M?199:111;for(let C=0;C<y;C++){let I=(C+e())/y*cn-ae,U=C%11===0,B=.015+.31*e(),P=.89+.11*e(),G=C%9===3,F=G?2+e()*6:.31+e()*1.01,j=e(),et=Xn(r,(U?1.91:.47+1.07*e())*(h?.88:1.04)),V=Fe(_?15:10,$=>{let nt=qn(B,P,$),st=I+(G?.048:.011)*_t(j*6+$*5),ht=S(st,nt,.51+F*_t(ae*$));return G&&(ht[1]-=14*$**5),[...ht,.74+.29*_t(ae*$)+.24*ye(11*$+I*7)]});c.stroke(V,U?.65:.33+.35*e(),et,[_t(I),.41,ye(I)],.31)}let D=(C,I,U,B=1,P=5,G=[0,0,1],F=16)=>m_(a,c,C,I,U,Xn(r,B),G,e,P,F);if(u)for(let C=0;C<56;C++){let I=C*2.399963-ae,U=.2+.77*jc((C+.45)/61),B=S(I,U,1.5),P=qi(B[0],B[1]-8,B[2]+8).normalize(),G=P.clone().cross(qi(0,1,0)).normalize(),F=G.clone().cross(P).normalize(),j=7.7+e()*7.5,et=5*e(),V=3.4+e()*2.89,$=Fe(7,nt=>{let st=et+V*nt,ht=j*(.9-.38*nt);return qi(...B).addScaledVector(P,-9+13*_t(ae*nt)+nt).addScaledVector(G,ht*ye(st)).addScaledVector(F,ht*_t(st)-7*nt).toArray()});D($,4+e()*4,2.8+e()*2.1,.71+e()*.6,2,P.toArray(),9)}if(f)for(let C of[-1,1]){for(let I=0;I<8;I++){let U=I/7,B=U+.04*e(),P=C<0?1:-1;D([[-4+C*I,105,-4],[C*(4+12*U),91,64],[C*(9+26*U)-4,63,93],[C*(12+B*36)-4,37,97-U*17],[C*(9+B*55+5*_t(I*5))-7,8-13*U+9*_t(I*2+P),95-38*U]],1.12+4.15*U,1.24+1.6*U,.65+.3*e(),3)}D([[C*39,80,56],[C*56,38,68],[C*54,12,73],[C*69,-12,38],[C*73,-41,-17]],8.1,5.1,1.07);for(let I=0;I<6;I++){let U=C*(69+I*2.41);D([[U,0,-39],[U+3,-54,-41],[U,-93,-38],[U+C*(4+e()*13),-130+e()*9,-14],[U+C*14,-149+e()*19,-42]],6.3,4.3,.72+e()*.45,3)}}if(h||l){let C=h?-1:1;if(h)for(let I=0;I<8;I++){let U=I/7;D([[28,116,-20],[12,111,45],[-9,94,83],[-43+9*U,69-22*U,88+U*4],[-65,35-22*U,67],[-78,-1-24*U,41],[-72,-38-30*U,26]],7.2,3,.78+.31*e(),4)}for(let I of[-1,1]){let U=I*C;for(let B=0;B<8;B++){let P=B/7,G=d+U*4*P,F=h?-112+P*18:-194-79*P,j=[[G,109+8*P,23-44*P],[U*(11+24*P),95+14*P,77-17*P],[U*(43+19*P),64+16*P,87-19*P],[U*(64+12*P),34+18*P,62-16*P],[U*(70+16*P),-18+13*P,54-P*35],[U*(85+14*P),-61,49-P*38]];h?j.push([U*(78+15*P),-96,40-P*43],[U*(58+11*P),F,20-38*P]):j.push([U*(81+20*P),-98,73-65*P],[U*(94+11*P),-138,78-86*P],[U*(99+16*P),-172,83-103*P],[U*(86+18*P),F,81-110*P]),D(j,10+5*P,4.5+e()*3,.77+.38*e(),5,[U*.35,.06,1],23)}if(l)for(let B=0;B<7;B++){let P=U*(.97+.042*B),G=Fe(12,F=>{let[j,et,V]=S(P,.21+.78*F,5+6*e());return[j+_t(B+9*F)*4,et-29*F,V+F*46+4*_t(F*8+B)]});D(G,5.2,3.8,.61+e()*.8,4,[U*.82,0,.63],23)}}}if(g)for(let C=0;C<26;C++){let I=C*2.4,U=Fe(9,B=>{let P=B*cn*.8+I;return[51*ye(P)*_t(ae*B),86+37*B+19*_t(P+1.2),-73+42*_t(P)*_t(ae*B)]});D(U,9,6,.72+e()*.68,3,[ye(I),.73,_t(I)],12)}if(!_&&!u)for(let C=0;C<23;C++){let I=C/22,U=(I-.5)*2.6,B=Fe(10,P=>{let G=(U-.47*_t(P*ae))*(1-.35*P),F=S(G,.95-.88*P,1+6*_t(P*ae));return[F[0],F[1]+1.9*_t(12*U),F[2]]});D(B,5.5,3.6,.77+.43*e(),3,[0,.86,.51],11)}a.done(o,l_),c.done(o,c_,!1)}function __(i){let t=ar(i,"Headphones"),e=new ri,n=new ri,s=De(16771027),r=De(15123885),o=De(12421488);for(let a of[-1,1]){let c=[[74,33,31,r],[76,40,34,r],[82,44,36,r],[89,44,36,r],[92,41,33,o],[93,39,33,o],[94,42,35,s],[98,42,35,s],[106,40,34,s],[110,35,30,s],[112,30,25,r],[113,29,24,s],[115,.8,.75,s]];e.grid(42,c.length-1,(l,u,h,f)=>{let[p,g,_,m]=c[f],d=cn*l;e.put(a*(p+2*ye(d)),g*ye(d)-13,-10+_*_t(d),m,l,u,f===5?.37:f===10?.66:1)},a<0);for(let l=0;l<17;l++){let u=-24+l*1.62;n.stroke([[a*106,-42,u],[a*107.4,-43,u],[a*107.9,-44,u]],.64,o,[a,0,0])}}n.grid(16,50,(a,c)=>{let l=ae*c,u=cn*a,h=_t(u);n.put((99+5.7*h)*ye(l),5+(130+5.7*h)*_t(l),-7+14*ye(u),Xi(ye(u))>.96||h<0?r:s,a,c)}),e.done(t,u_),n.done(t,Ed)}function Ad(i,t){let e=ar(i,"Head",0,1584,18),n=f_(t),s=Td(1999+257*t),{eyes:r,mouth:o}=p_(n,e,s);return g_(e,n,s),t===1&&__(e),{h:e,eyes:r,mouth:o}}var io=new z;function Fn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;io.copy(t),io[n]=0,io.normalize();let l=.5*o/(o+a),u=1-io.angleTo(i)/c;return Math.sign(io[e])===1?u*l:a/(o+a)+l+l*(1-u)}var ml=class i extends qe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,u=new z(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,_=new z,m=.5/o;for(let d=0,T=0;d<h.length;d+=3,T+=2)switch(c.fromArray(h,d),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[d+0]=u.x*Math.sign(c.x)+l.x*r,h[d+1]=u.y*Math.sign(c.y)+l.y*r,h[d+2]=u.z*Math.sign(c.z)+l.z*r,f[d+0]=l.x,f[d+1]=l.y,f[d+2]=l.z,Math.floor(d/g)){case 0:_.set(1,0,0),p[T+0]=Fn(_,l,"z","y",r,n),p[T+1]=1-Fn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),p[T+0]=1-Fn(_,l,"z","y",r,n),p[T+1]=1-Fn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),p[T+0]=1-Fn(_,l,"x","z",r,t),p[T+1]=Fn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),p[T+0]=1-Fn(_,l,"x","z",r,t),p[T+1]=1-Fn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),p[T+0]=1-Fn(_,l,"x","y",r,t),p[T+1]=1-Fn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),p[T+0]=Fn(_,l,"x","y",r,t),p[T+1]=1-Fn(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var he=(...i)=>new z(...i),eu=he(0,1,0),_e=Math.PI,Oe=2*_e,{sin:dt,cos:$t,abs:gl,pow:fM,sqrt:iu,max:Zn,min:su}=Math,_s=i=>su(1,Zn(0,i)),Ht=(i,t,e)=>i+(t-i)*e,Cn=(i,t,e)=>(e=_s((e-i)/(t-i)),e*e*(3-2*e)),_l=i=>new kt(i),ue=(i,t)=>_l(i).multiplyScalar(t),cr=16774367;var Pd=2301218,xl=16776691,yl=14459984,wi=new Ve({vertexColors:!0,roughness:.72,side:He}),An=new Ve({vertexColors:!0,roughness:.24,side:He});function x_(){let t=new Uint8Array(65536),e=new Uint8Array(t.length);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=(n*128+s)*4,o=s*_e/2,a=n*_e/2,c=dt(_e*(s-n)/4),l=.34*$t(o)+.31*$t(a)+.35*c,u=dt(s*.883+n*1.129)*dt(n*.773)*6,h=231+14*l+u;t.set([h,h,h,255],r),e.set([128+38*dt(o)-19*c,128+35*dt(a)+14*c,245,255],r)}return[t,e].map(n=>{let s=new Un(n,128,128,Qe);return s.wrapS=s.wrapT=jn,s.magFilter=We,s.minFilter=gn,s.generateMipmaps=!0,s.needsUpdate=!0,s})}var[y_,v_]=x_(),ru=(i,t)=>({side:He,vertexColors:!0,roughness:i,map:y_,normalMap:v_,normalScale:new vt(t,t)}),vl=new Ve(ru(.79,.43)),xs=new Ve(ru(.64,.25)),Rn=new Ve({vertexColors:!0,roughness:.56,side:He}),Ti=new Hr({...ru(.305,.155),metalness:.068,sheen:.75,sheenColor:16766133,sheenRoughness:.42,specularIntensity:1.35,clearcoat:.1,clearcoatRoughness:.38});Ti.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 satReflection = reflect(-normalize(vViewPosition),normal);
   float windowL = pow(max(dot(satReflection, normalize(vec3(-.67,.37,.87))),0.), 9.);
   float windowR = pow(max(dot(satReflection, normalize(vec3(.73,.21,.63))),0.), 17.);
   float gloss = (windowL*.44+windowR*.24) * (1.-roughnessFactor);
   outgoingLight += gloss * (vec3(.23,.20,.17)+.87*sqrt(diffuseColor.rgb));
   #include <opaque_fragment>
 `)};Ti.customProgramCacheKey=()=>"balconySatin2";Rn.name="Cast_Skin";xs.name="Cast_Linen";vl.name="Cast_Knit";var Id=new ei({color:16776175});wi.name="Cast_Matte";An.name="Cast_Glaze";Ti.name="Cast_Satin";Id.name="Cast_Catchlight";var ur=i=>i<0?"R":"L";function Dd(i,t){i.traverse(e=>{e!==i&&(e.isMesh?(e.name=e.parent.name+"_"+e.material.name.slice(5),e.geometry.name=e.name):e.name=t+"_"+(e.name||"Pivot"))})}var tu=new Map;function Ld(i,t){return tu.has(i)||tu.set(i,t()),tu.get(i)}var nu=10,yn=()=>(nu=Math.imul(nu,1664525)+1013904223>>>0)/4294967296;function ou(i,t,e=0,n=0,s=0){return t.position.set(e,n,s),i.add(t),t}var Ye=(i,...t)=>ou(i,new rn,...t);function Ml(i,t,e,n=0,s=0,r=0,o=wi){let a=ou(i,new re(t,o),n,s,r);return a.userData.pigment=_l(e),a}function M_(i,t){let e=i.attributes.position,n=he(),s=he(),r=he(),o=[];for(let a=0;a<t.length;a+=3){let c=t[a],l=t[a+1],u=t[a+2];n.fromBufferAttribute(e,c),s.fromBufferAttribute(e,l).sub(n),r.fromBufferAttribute(e,u).sub(n),s.cross(r).lengthSq()>=1e-24&&o.push(c,l,u)}if(o.length!==t.length){let a=new Uint32Array(e.count),c=[];for(let l=0;l<o.length;l++){let u=o[l];a[u]||(a[u]=c.push(u)),o[l]=a[u]-1}for(let[l,u]of Object.entries(i.attributes)){let h=new ke(new Float32Array(c.length*u.itemSize),u.itemSize);for(let f=0;f<c.length;f++)h.copyAt(f,u,c[f]);i.setAttribute(l,h)}}i.setIndex(o)}function vn(i){let t=new Map;for(let e of i.children.slice()){if(!e.userData.pigment)continue;e.updateMatrix();let n=e.geometry.attributes,s=e.material;t.has(s)||t.set(s,{p:[],n:[],c:[],i:[],uv:[]});let r=t.get(s),o=r.p.length/3,a=new Vt().getNormalMatrix(e.matrix),c=he(),l=e.userData.pigment;for(let h=0;h<n.position.count;h++){c.fromBufferAttribute(n.position,h).applyMatrix4(e.matrix),r.p.push(c.x,c.y,c.z),s.map&&(n.uv?r.uv.push(n.uv.getX(h),n.uv.getY(h)):r.uv.push(8*(c.x+c.z),8*c.y)),c.fromBufferAttribute(n.normal,h).applyMatrix3(a).normalize(),r.n.push(c.x,c.y,c.z);let f=n.color?n.color.getX(h):1;r.c.push(f*l.r,f*l.g,f*l.b)}let u=e.geometry.index;for(let h=0;h<(u?u.count:n.position.count);h++)r.i.push(o+(u?u.getX(h):h));i.remove(e)}for(let[e,n]of t){let s=new we;for(let[o,a]of[["position",n.p],["normal",n.n],["color",n.c]])s.setAttribute(o,new jt(a,3));n.uv.length&&s.setAttribute("uv",new jt(n.uv,2)),M_(s,n.i);let r=ou(i,new re(s,e));r.castShadow=e!==Id,r.receiveShadow=!0}return i}function ge(i,t,e,n,s,r,o,a,c=0,l=0,u=0,h=12,f=wi){let p=Ml(i,Ld("o"+h,()=>new rs(1,h,Math.ceil(h*.7))),t,e,n,s,f);return p.scale.set(r,o,a),p.rotation.set(c,l,u),p}function gs(i,t,e,n,s,r,o,a,c=.005,l=0,u=0,h=0,f=wi){let p=Ml(i,Ld([r,o,a,c].join(),()=>new ml(r,o,a,1,c)),t,e,n,s,f);return p.rotation.set(l,u,h),p}function Ze(i,t,e,n,s=9,r=6,o=wi){return Ml(i,new Vr(new yi(e.map(a=>he(...a))),s,n,r,!1),t,0,0,0,o)}function un(i,t,e,n,s,r=wi,o=!0){let a=new we,c=[],l=[],u=[],h=[],f=o?e:e+1;for(let p=0;p<=n;p++)for(let g=0;g<f;g++){let[_,m,d,T=1]=s(g/e,p/n,p,g);if(c.push(_,m,d),u.push(T),r.map&&h.push(g/e*5,p/n*3),p<n&&g<e){let b=p*f+g,v=p*f+(g+1)%f;l.push(b,v,b+f,v,v+f,b+f)}}return h.length&&a.setAttribute("uv",new jt(h,2)),a.setIndex(l),a.setAttribute("position",new jt(c,3)),a.setAttribute("color",new jt(u,1)),a.computeVertexNormals(),Ml(i,a,t,0,0,0,r)}function Yn(i,t,e,n=20,s=wi,r=0){return un(i,t,n,e.length-1,(o,a,c)=>{let[l,u,h,f=0,p=0,g=1]=e[c],_=Oe*o,m=1+r*(dt(9*_+a)+.5*$t(15*_-3*a))*.55;return[p+u*dt(_)*m,l,f+h*$t(_)*m,g]},s)}var hr=[[15248520,15655897,9983543,14335379,5457977],[16760724,2627870,14898198,14371091,5449762],[13535336,3548192,1063988,1193520,3821122],[14916464,4531745,11473713,2109507,5060145],[14654325,4860963,2668978,13024692,3688261],[15773570,10698784,13535009,4208177,4941894],[16760723,8930096,1322871,1256822,4682340],[14259049,8863531,9855097,14864824,5853501],[15315860,14011587,1578778,2170660,4016721],[15313791,3416099,10075939,5269116,6501152],[16100743,6304044,11277638,11277638,4928563]],Ge=(i,t=1)=>Math.exp(-i*i/(t*t)),Ud=i=>[1,6,7,8,10].includes(i);function Nd(i){return[1,6].includes(i)?Ti:[0,8].includes(i)?vl:xs}function Fd(i,t,e,n,s,r=-1){let o=Oe,a=t[0][0],c=t[t.length-1][0],l=a<.54,u=(n===Ti?1.18:n===vl?.52:.84)*(r===5?1.3:1),h=(m,d,T=0)=>{let b=0;for(;b<t.length-2&&d>t[b+1][0];)b++;let[v,E,w,S=0]=t[b],[A,M,y,D=0]=t[b+1],C=_s((d-v)/(A-v)),I=(d-a)/(c-a),U=$t(m),B=dt(m),P=gl(B),G=B<0?-1:1,F=Ge(I-.23,.24),j=Ge(I-.69,.2)*P*P,et,V;if(l){let st=(1-I)**.67;et=(.019*dt(9*m+2*I)+.007*dt(14*m-1.8*I)+.005*$t(21*m+1.4*I))*st+.009*Ge(I-.83,.21)*dt(I*36+3*B+1.8*dt(m*2)),V=.92+et*5-.05*st}else{let st=55*(d-.899)+3.3*B+1.6*$t(m*2.1)+.6*dt(3*m+9*I),ht=dt(m*10+B*3.2*I+1.5*dt(I*6+.91*G)+r*.82),k=dt(52*d+4*P+1.6*$t(m*4)+.96*G),W=$t((d-.901)*Oe/.076-4*P+1.7*dt(4*m))*Zn(0,U)**6;et=u*(.0041*ht+.0018*$t(19*m-2*I+dt(I*7))+F*(.0067*dt(st)+.0027*dt(1.88*st))+.008*j*(ht+.55*dt(70*d-4*B))+(.0057*W+.0028*k)*(1-Cn(.72,.85,I))),r===1&&(et+=.0068*dt(12*m+2.4*I+.33*dt(I*15))*(.6+.45*P)),r===6&&(et=(et+.006*Ge(d-1.018,.101)*dt(85*d+4*B))*(1-.9*Cn(1.15,1.221,d))),et*=.34+.66*(1-Cn(.88,1,I)),V=_s(.885+et*10-.13*j-.12*Ge(d-1.375,.043)),(r===0||r===8)&&(V*=.93+.075*$t(44*m))}let $=.009*dt(3*m+.3*r)*(1-I)**4+.003*$t(6*m)*Ge(I-.31,.22),nt=(r===1?.012:r===6?-.009:.005)*B*Ge(I-.63,.23);return[B*(Ht(E,M,C)+T+et),d+$+nt,Ht(S,D,C)+U*(Ht(w,y,C)+T+et),Zn(.49,V)]},f=(m,d,T,b=n)=>un(i,m,16,T.length-1,(v,E,w)=>{let[S,A,M]=T[w];return h(Ht(A,M,v),S,d)},b,!1),p=(m,d,T,b=.003)=>Ze(i,m,T.map(([v,E])=>h(E,v,d).slice(0,3)),b,2*T.length,5,n),g=(m,d,T)=>{let b=yn()<.72?16766404:16161145,v=yn()*Oe;un(i,b,21,1,(E,w)=>{let S=E*o,A=T*w*(.74+.26*$t(S*5+v));return h(m+dt(S)*A/.184,d+$t(S)*A,.0025)}),ge(i,yl,...h(m,d,.003).slice(0,3),T*.207,T*.207,.002,0,m,0,7)},_=[a];for(let m=1;m<t.length;m++){let d=t[m-1][0],T=t[m][0],b=Math.ceil((T-d)/(l?.023:n===Ti?.011:.014));for(let v=1;v<=b;v++)_.push(Ht(d,T,v/b))}if(r===6&&!l){let d=o/80,T=_.filter(A=>A<1.183),b=T.length-1,v=A=>1.219+.049*Ge(gl(dt(A))-.66,.29)*Zn(0,$t(A))+.013*Zn(0,-$t(A))-.008*dt(A)**4,E=A=>h(A,v(A)).slice(0,3);un(i,e,80,b+9,(A,M,y,D)=>h(D*d,y<=b?T[y]:Ht(T[b],v(D*d),(y-b)/9)),n);let w=[[1.277,.161,.124,.007,.975],[1.302,.167,.117,.002],[1.321,.172,.109,-.002],[1.338,.169,.1,-.005],[1.35,.158,.092,-.006],[1.36,.144,.086,-.007],[1.37,.124,.079,-.007],[1.381,.101,.071,-.006],[1.392,.076,.062,-.003],[1.401,.05,.052,0,.87]],S=(A,M)=>{let[y,D,C,I,U=1]=w[M];return[D*dt(A),y,I+C*$t(A),U]};un(i,hr[r][0],80,w.length+1,(A,M,y,D)=>{let C=D*d;if(!y)return[...E(C),.79];if(y===1){let I=S(C,0);return[...E(C).map((U,B)=>Ht(U,I[B],.35)),.954]}return S(C,y-2)},Rn),Ze(i,ue(e,.87),Array.from({length:81},(A,M)=>E(M%80*d)),.0029,120,6,n);for(let A of[-1,1]){let M=A===1?9:71,y=A===1?31:49,D=C=>w.slice(0,7).map(([I,U,B,P],G)=>{let F=.105+.003*dt(_e*G/6);return[A*F,I,P+C*(B*iu(1-(F/U)**2)+.0011)]});Ze(i,e,[E(M*d),...D(1),[A*.104,1.378,-.006],...D(-1).reverse(),E(y*d)],.0042,43,7,n)}}else un(i,e,n===Ti?80:60,_.length-1,(m,d,T)=>h(o*m,_[T]),n);return{point:h,patch:f,seam:p,print:g}}function b_(i,t){let[e,n,s,r]=hr[t],o=[1,6,7,8,10].includes(t),a=t===6,c=Nd(t),l=[0,2,3,5,7].includes(t),u=o?t===1?.171:.155:.187,h=o?t===1?.151:.126:.161,f=t===7?.696:t===2?.783:t===1?.827:t===9?.789:.844,p=o?.047:.055;Yn(i,e,[[1.318,.094,.071,-.01,0,.83],[1.382,p*1.27,.061,-.004,0,.81],[1.413,p*1.05,.053,0,0,.91],[1.466,p,.052,.006,0,.79],[1.49,p*1.13,.059,.009,0,.63],[1.522,p*1.16,.058,.012,0,.56]],30,Rn);for(let S of[-1,1])Ze(i,ue(e,.854),[[S*.044,1.482,.024],[S*.031,1.438,.04],[S*.008,1.39,.053]],.0023,10,5,Rn);let g=t===5||t===3,_=[[f,.171,.116,0,0,.79],[f+.007,.177,.12],[f+.034,g?.173:.181,.123],[.911,.181,.128],[.958,Ht(.181,h,.62),.115],[1.004,h,.105],[1.065,h+.004,.111],[1.121,Ht(u,h,.52),.12,.003],[1.17,u,.125,.007],[1.216,u+.004,.128,.009],[1.267,u+.002,.122,.006],[1.322,u+.01,.111],[1.358,u-.002,.099,-.004],[1.377,.133,.084,-.005],[1.39,.086,.073,-.004],[1.402,p+.004,.059]],{point:m,patch:d,seam:T,print:b}=Fd(i,_,s,c,.019,t),v=(S,A,M)=>m(S,A,M).slice(0,3),E=(S,A,M,y,D,C=.0013)=>T(D,y,Array.from({length:20},(I,U)=>[Ht(A,M,U/19),S]),C),w=(S,A=.0037,M=ue(s,.84))=>Ze(i,M,Array.from({length:55},(y,D)=>v(Oe*D/54,S,A)),.00185,84,4,c);if(w(f+.012),g)for(let S=0;S<6;S++)w(f+.007+S*.0056,.0034,ue(s,S%2?.7:1.11));for(let S of[-1,1])E(S*1.58,f+.018,a?1.206:1.29,.002,ue(s,.64),.00145);if(l||t===1||t===10||a){let S=t===5?.858:t===7?.727:a?1.252:t===10?1.185:t===1?1.231:t===3?.858:1.144,A=t===1||t===10||a?e:cr,M=t===7||t===5||t===3,y=C=>a?1.31:M?.32+.25*_s((C-1.22)*7):.012+.5*_s((C-S)/(1.358-S)),D=Array.from({length:30},(C,I)=>Ht(S,1.4,I/29));a||d(A,.0044,D.map(C=>[C,-y(C),y(C)]),A===e?Rn:xs);for(let C of[-1,1]){if([0,1,2,7].includes(t)){let I=[[S,y(S),y(S)+.022],[Ht(S,1.298,.7),y(Ht(S,1.298,.7)),.626],[1.299,y(1.299),.718],[1.319,y(1.319),.587],[1.328,y(1.328),.787],[1.342,y(1.342),.74],[1.366,.524,.849],[1.39,.564,1.11]],U=[I[0]];for(let P=1;P<I.length;P++)for(let G=1;G<=4;G++)U.push(I[P].map((F,j)=>Ht(I[P-1][j],F,G/4)));let B=U.map(([P,G,F])=>[P,G*C,F*C]);d(ue(s,.62),.0067,B),d(ue(s,1.095),.0102,B),T(ue(s,.71),.0118,U.map(([P,G,F])=>[P,G*C]),.0019),T(t===1?16759946:ue(s,.69),.0114,U.map(([P,G,F])=>[P,F*C]),.002)}if([0,2].includes(t)&&d(xl,.012,[[1.314,.295*C,.312*C],[1.353,.116*C,.479*C],[1.39,.25*C,1.18*C]]),l&&t!==2&&T(ue(s,.56),.002,[[.993,.586*C],[.98,.797*C],[.962,1.16*C]],.0046),(t===3||t===5)&&(T(t===3?cr:ue(s,.59),.006,D.map(I=>[I,y(I)*C]),.004),T(t===3?ue(s,.65):14854209,.007,D.map(I=>[I,(y(I)+.04)*C]),.002),t===5))for(let I=0;I<46;I++){let U=.886+.0105*I;gs(i,12222520,...v(C*y(U),U,.011),.004,.004,.005,.001,0,0,0,An)}}if([0,1,2,3].includes(t)){for(let C=0;C<4;C++){let I=.901+C*.076;ge(i,t===1||t===3?cr:4666155,...v(t===3?-.417:.052,I,.004),.009,.009,.005,0,0,0,10,An)}t!==3&&E(-.043,f,S,.003,ue(s,.54),.00155)}}if(t===8&&(Yn(i,s,[[1.352,.087,.078],[1.387,.074,.07],[1.401,.064,.068],[1.411,.066,.067],[1.439,.058,.061],[1.451,.062,.066],[1.46,.059,.06],[1.462,.049,.056]],40,vl,.021),T(yl,.005,[[1.379,-.951],[1.342,-.357],[1.22,0],[1.342,.357],[1.379,.951]],.002),ge(i,yl,0,1.209,.147,.013,.019,.006,0,0,0,10,An)),t===5&&Yn(i,ue(s,.92),[[1.348,.101,.094],[1.377,.091,.088],[1.394,.073,.084],[1.408,.072,.082],[1.417,.061,.071]],32,xs,.025),t===10||t===6){if(t===10)for(let S=0;S<92;S++){let A=yn()*Oe,M=.89+yn()*.437;M>1.17&&$t(A)>.878||b(A,M,.014+yn()*.011)}Yn(i,ue(s,.73),[[.951,.167,.119],[.982,.146,.115],[.992,.145,.115]],28,c)}if(t===7)for(let S=0;S<36;S++){let A=yn()*Oe;ge(i,[15779469,13797718,3303573,16116955][S%4],...v(A,.748+yn()*.205,.001),.009,.005+yn()*.044,.005,0,A,.1,6)}if(t===0)for(let S=0;S<39;S++){let A=Oe*(S+.5)/39;gl(dt(A))<.075&&$t(A)>0||T(10642497,.001,_.slice(1,$t(A)>.73?5:8).map(([M])=>[M,A]),.0024)}[9,4].includes(t)&&Yn(i,ue(s,.73),[[1.378,.091,.083],[1.396,.078,.08],[1.394,.067,.068]],20),vn(i)}function S_(i,t){let[e,n,s,r]=hr[t],o=[6,10].includes(t),a=t===5,c=o?.069:t===3?.146:.112;if(o){let u=Ye(i),h=t===6?1:1.24;u.name="Skirt";let{print:f}=Fd(u,[[.183,.234*h,.18,0,0,.78],[.213,.23*h,.177],[.53,.205*h,.165],[.838,.19,.132],[.93,.161,.118]],r,t===6?Ti:xs,.056,t);if(t===10)for(let p=0;p<116;p++)f(yn()*Oe,.217+yn()*.622,.015+yn()*.014);vn(u)}let l=[];for(let u of[-1,1]){let h=Ye(i,u*.077,.875,0),f=(c-.077)*u;h.name="Leg_"+ur(u);let p=t===9?[[-.16,.085,.078,0,f*.12],[-.083,.064,.054,0,-u*.024],[.003,.054,.047,0,-u*.034]]:[[-.127,.099,.094,0,f*.12],[.01,.088,.086],[.026,.071,.08]],g=[[-.817,.057,.052,.002,f],[-.803,.061,.062,.002,f],[-.762,.066,.063,.002,f],[-.602,.071,.074,.001,f*.84],[-.459,.065,.071,.019,f*.64],[-.412,.07,.075,.021,f*.59],[-.374,.071,.074,.02,f*.53],...p].slice(0,o?4:10),_=[g[0]];for(let d=1;d<g.length;d++){let T=g[d-1],b=g[d],v=Math.ceil((b[0]-T[0])/.029);for(let E=1;E<=v;E++)_.push(b.map((w,S)=>Ht(T[S],w,E/v)))}un(h,o?e:r,26,_.length-1,(d,T,b)=>{let[v,E,w,S=0,A=0]=_[b],M=Oe*d,y=Ge(v+.749,.065),D=Ge(v+.42,.08),C=o?0:.0032*dt(8*M+v*3+u)+.0017*$t(13*M+v*13)+.0052*dt(94*v+3*$t(M)+u)*(D+y)+.003*Ge(v+.184,.134)*dt(56*v-M*3);return[A+(E+C)*dt(M),v,S+(w+C)*$t(M),.859+17*C-.147*Ge(v+.054,.115)]},o?Rn:t===1?Ti:xs);let m=a?e:t===3||t===6||t===7?cr:3680298;if(ge(h,m,f,-.828,.049,.063,.045,.129,-.065,u*.116,0,16),a){ge(h,e,f,-.797,.002,.056,.051,.066,.12,0,0,12,Rn);for(let d=0;d<5;d++)ge(h,e,f+u*(d*.019-.028),-.85,.171-.004*d,.015-.001*d,.017-.001*d,.027-.002*d,0,.12*u,0,9,Rn)}if(!a){ge(h,m,f,-.804,.002,.074,.058,.092),gs(h,t===3||t===6?xl:3155237,f,-.857,.055,.143,.036,.261,.024,0,u*.116);for(let d=0;d<3;d++)Ze(h,ue(m,.61),[[f-.05,-.797,.071+d*.022],[f,-.776-d*.005,.071+d*.022],[f+.05,-.797,.071+d*.022]],.0035,5,4)}l.push(vn(h))}return l}function T_(i,t,e,n,s,r){let a=new yi(e.map(_=>he(..._)),!1,"centripetal").getPoints(13),c=[],l=he(...s).normalize();for(let _=0;_<a.length;_++){let m=a[su(13,_+1)].clone().sub(a[Zn(0,_-1)]).normalize(),d=he().crossVectors(m,l).normalize();l=he().crossVectors(d,m).normalize(),c.push({p:a[_],n:l,e:d,d:m})}un(i,t,9,13,(_,m,d)=>{let{p:T,n:b,e:v}=c[d],E=_*Oe,w=Ge(m-.41,.09)+.75*Ge(m-.73,.08),S=n*(1.1-.32*m+.106*w)*(1-.972*Cn(.88,1,m)),A=T.clone().addScaledVector(b,$t(E)*S*.875).addScaledVector(v,dt(E)*S),M=Ge(m-.42,.036)+Ge(m-.732,.029);return[...A.toArray(),.838+.108*$t(E)-.124*M+.043*w]},Rn);let{p:u,n:h,e:f,d:p}=c[11];ge(i,r,...u.clone().addScaledVector(h,n*.59).toArray(),n*.55,n*.176,n*.697,0,0,0,8,An).quaternion.setFromRotationMatrix(new Qt().makeBasis(f,p.clone().cross(f),p))}function w_(i,t,e,n,s){let r=Ye(i);r.scale.x=e;let o=Ud(s),a=s===10?11030356:_l(t).lerp(_l(16762290),.54),c=(u,h,f)=>T_(r,t,u,h*(o?.95:1.01),f,a),l=(u,h,f,p,g,_,m=0,d=0,T=0)=>ge(r,t,u,h,f,p,g,_,m,d,T,14,Rn);if(l(0,0,.004,.0255,.022,.025),n==="grip"||n==="support"){let u=n==="support";l(.005,-.002,.034,.019,.039,.045,-.105,-.085),l(-.003,.016,.032,.022,.019,.037,.08,-.216);for(let h=0;h<4;h++){let f=.023-.0167*h,p=.058-.0019*h*h,g=u?-.029:-.037+.0016*h*h;c([[.014,f*.74,.024],[.013,f,.049-.003*h],[.006,f+.001,p+.011],[-.013,f-.001,p+.02],[g,f-.003,p+.011+.005*h]],.0093-55e-5*h,[1,.09,.04])}c([[.002,.016,.008],[-.009,.026,.027],[-.024,.035,.04],[-.038,.034,.056],[-.043,.031,.065]],.0117,[0,1,.2])}else if(n==="book"){l(.001,.021,.012,.035,.032,.025,-.04,-.08,-.35),l(.018,.036,.023,.022,.033,.021,-.29);for(let u=0;u<4;u++){let h=.051-.0147*u,f=.009-43e-5*u,p=.052+[.002,.009,0,-.014][u];c([[.023,h*.63,.021],[.018,h*.81,.039],[-.006,h,.047],[-.031,h+.003,.058],[-p,h+.012,.064+.008*(1-u/3)]],f,[.03,0,1])}c([[.009,.012,.005],[.034,.027,.012],[.046,.052,.016],[.044,.082,.01]],.011,[1,0,.2])}else{l(0,.003,.04,.037,.017,.045),l(-.017,-.009,.036,.018,.014,.036,.12,-.18);let u=n==="fist",h=n==="wave",f=n==="phone",p=n==="free";for(let g=0;g<4;g++){let _=(g-1.5)*.017,m=[.068,.076,.069,.055][g],d=_*(h?.53:f?.18:.11),T=.0092-43e-5*g,b=h?.008:f?.015:.012,v=f?.037:p?.028:.014,E=u?[[_*.82,0,.045],[_,.001,.076],[_,-.013,.092+.004*(1-g)],[_,-.032,.079],[_,-.028,.055]]:[[_*.8,0,.048],[_,.001,.074],[_+d*.26,-b*.37,.066+m*.45],[_+d*.71,-b,.066+m*.76],[_+d,-v-.002*g,.066+m]];c(E,T,[0,1,0]),Ze(r,ue(t,.918),[[_*.49,.017,.019],[_*.86,.018,.046],[_,.012,.068]],.0013,5,4,Rn)}c(u?[[-.017,-.006,.02],[-.037,-.013,.038],[-.034,-.031,.062],[-.012,-.039,.074]]:[[-.016,-.007,.016],[-.036,-.013,.036],[h?-.054:-.042,-.018,.057],[h?-.073:-.047,-.024,.083]],.0119,[-1,.45,0])}return vn(r)}function Cd(i,t,e,n,s){let r=hr[t][2],o=Nd(t),a=t===7&&n,c=s?t===1?.624:.589:a?.363:n?.963:1.015,l=t===1?1.105:t===5?1.075:t===8?.872:1,u=n?-.164:-.216,h=(g,_,m=0)=>{let d=dt(g),T=$t(g),b=.5+.5*$t(g+1.48*e),v=n?.181:.217,E=_<0?iu(Zn(.001,1-(_/v)**2)):1,w=_s(_/c),A=Ge(w-(n?.247:.76),.23),M=Ge(w-.84,.113),y=dt(g*2.27+e),D=n?.057-.0215*w+.005*dt(_e*w):.066-.012*w+.0055*dt(w*_e),C=dt(38*_+2.7*dt(g)+e)+.47*dt(61*_+3.6*$t(g+1.4)),U=(.0025*(dt(8*g+_*3.4+dt(_*6.6))+.47*$t(g*14-_*3))+.0048*(M+A*(.43+b))*C+.0014*y)*l,B=l*E*(D+(s?.015*w:.0016)+U)+m;return[B*d,_+.019*dt(2*g)*w,1.03*B*T+.0045*dt(_e*w),Zn(.43,.878+18*U-.085*A-.07*b)]};un(i,r,30,30,(g,_)=>h(Oe*g,Ht(u,c,_)),o);let f=(g,_,m)=>Ze(i,m,Array.from({length:26},(d,T)=>h(T*Oe/25,c-g,.0017).slice(0,3)),_,44,5,o);if(s||n){let g=a?ue(r,1.27):ue(r,.91),_=a?.167:s?.067:.134;if(un(i,g,30,9,(m,d)=>h(Oe*m,c-_*(1-d),.002+.0016*dt(8*_e*d)),o),f(.016,.002,t===1?16758141:ue(g,.69)),f(_,.0014,ue(r,.64)),un(i,ue(r,.59),30,1,(m,d)=>h(m*Oe,c-.006*d,.002-d*.013),o),t===2&&n&&Yn(i,cr,[[c,.041,.041],[1.013,.039,.039],[1.013,.024,.022]],24,xs),t===5||t===8)for(let m=0;m<3;m++)f(.036+m*.03,.0012,ue(g,.78))}let p=Array.from({length:13},(g,_)=>h(.92*e,c*_/12,.001).slice(0,3));Ze(i,ue(r,.67),p,.0013,22,5,o)}function Rd(i,t,e,n){let[s]=hr[t],r=t===6,o=[1,4,9,10].includes(t),a=Ud(t),c=Ye(i),l=Ye(i),u=w_(i,s,e,n,t);c.name="UpperArm_"+ur(e),l.name="Forearm_"+ur(e),u.name="Hand_"+ur(e);let h=a?.893:1;(o||r)&&Yn(c,s,[...r?[[-.167,.004,.004],[-.145,.023,.023],[-.108,.039,.039],[-.05,.05,.051],[.015,.055,.055]]:[[-.176,.004,.005],[-.158,.027,.031],[-.093,.046,.048],[.015,.054,.055]],[.142,.055,.057],[.29,.051,.054],[.525,.047,.049],[.721,.042,.046],[.91,.037,.041],[1.012,.035,.036],[1.068,.031,.029],[1.113,.017,.016],[1.129,.005,.005]].map(([_,m,d])=>[_,m*h,d*h,.005*dt(_e*_),0,r?1-.105*Cn(.46,1,_):.882+.104*dt(_*_e)]),r?30:22,Rn),(o||r||t===7)&&(Yn(l,s,[[-.119,.003,.003],[-.096,.023,.023],[-.053,.035,.035],[.047,.04,.038],[.156,.042,.043],[.301,.04,.041],[.492,.034,.036],[.74,.026,.029],[.92,.024,.027],[1.026,.023,.024]].map(([g,_,m])=>[g,_*h,m*h,-.004*dt(_e*g),0,.91+.084*dt(_e*g)]),22,Rn),t===10&&e===1&&Yn(l,yl,[[.825,.027,.029],[.842,.0275,.0295],[.844,.024,.024]],22,An)),r||Cd(c,t,e,!1,o),r||o||Cd(l,t,e,!0,!1),vn(c),vn(l);let f=he(e*(r?.143:a?.163:.184),r?1.307:1.313,-.004);function p(g,_,m){let d=m.clone().sub(_);g.position.copy(_),g.scale.y=d.length(),g.quaternion.setFromUnitVectors(eu,d.normalize())}return function(_,m,d,T=0,b=0,v=0,E=he(e*.42,.91,-.09)){let w=he(_,m,d),S=w.clone().sub(f),A=S.length();S.normalize();let M=E.clone().sub(f);M.addScaledVector(S,-S.dot(M)).normalize();let y=su(.58,A),D=(.304**2-.276**2+y**2)/(2*Zn(.04,y)),C=f.clone().addScaledVector(S,D+(A-y)*.54).addScaledVector(M,iu(Zn(5e-5,.304**2-D*D)));t===5&&e===-1&&C.lerp(he(-.336,1.039,.15),Cn(.07,.399,d)),p(c,f,C),p(l,C,w),u.position.copy(w),u.rotation.set(T,b,v,"YXZ")}}function E_(i,t,e=!1){let n=Ye(i);n.name="CoffeeCup";let s=Ye(n);s.name="Porcelain";let r=e?80:40;if(Yn(s,xl,[[0,0,0],[0,.032,.032],[.003,.034,.034],[.006,.034,.034],[.011,.041,.041],[.024,.051,.051],[.05,.062,.062],[.076,.066,.066],[.084,.066,.066],[.0855,.064,.064],[.085,.061,.061],[.08,.06,.06],[.06,.058,.058],[.025,.046,.046],[.012,.02,.02],[.012,0,0]],r,An),Ze(s,xl,[[t*.058,.073,0],[t*.085,.077,0],[t*.095,.057,0],[t*.087,.036,0],[t*.045,.021,0]],.0068,e?31:17,e?16:9,An),vn(s),s=Ye(n),s.name="Espresso",Yn(s,6501403,[[.071,.059,.059],[.073,.059,.059],[.073,0,0]],r,An),un(s,13142078,r,3,(a,c,l)=>{let u=a*Oe,h=.0595-(.008+.0016*dt(7*u)+.002*dt(11*u))*c;return[h*dt(u),.0732+3e-4*(1-c),h*$t(u),[1,.92,.83,.48][l]]},An),e){for(let a=0;a<106;a++){let c=a*2.39,l=.051+.007*yn(),u=25e-5+8e-4*yn();ge(s,a%3===0?15185021:10047521,l*dt(c),.07352,l*$t(c),u,22e-5,u,0,0,0,5,An)}for(let a=0;a<6;a++){let c=1.037*a;un(s,14323785,24,1,(l,u)=>{let h=c+l*1.06,f=.053-.014*l+.0022*u*dt(_e*l);return[f*dt(h),.07342,f*$t(h),.54+.22*dt(l*_e)]},An,!1)}}if(vn(s),s=Ye(n),s.name="Wordmark",e){let l=function(h,f=36e-5){for(let p=1;p<h.length;p++){let[g,_]=h[p-1],[m,d]=h[p],T=Math.hypot(m-g,d-_);un(s,1199167,4,1,(b,v)=>{let E=f*(v*2-1)/T;return c(Ht(g,m,b)+(d-_)*E,Ht(_,d,b)-(m-g)*E)},wi,!1)}},c=(h,f)=>{let p=.051+.011*((f-.024)/.026),g=h/p;return[(p+39e-5)*dt(g),f,(p+39e-5)*$t(g)]};l([[-.0085,.037],[0,.05],[.0085,.037]],.00143),l([[-.0105,.042],[.0105,.042]],95e-5),l([[-.004,.037],[0,.042],[.004,.037]],65e-5);let u={A:[[0,0],[.5,1],[1,0],[.81,.4],[.19,.4]],R:[[0,0],[0,1],[.75,1],[1,.79],[.81,.5],[0,.5],[.45,.5],[1,0]],I:[[.5,0],[.5,1]],Z:[[0,1],[1,1],[0,0],[1,0]],N:[[0,0],[0,1],[1,0],[1,1]],S:[[1,.89],[.8,1],[.16,1],[0,.7],[.16,.57],[.9,.43],[1,.2],[.8,0],[0,0]],T:[[0,1],[1,1],[.5,1],[.5,0]],O:[[0,.17],[0,.83],[.23,1],[.77,1],[1,.83],[1,.17],[.77,0],[.23,0],[0,.17]],E:[[1,1],[0,1],[0,.5],[.83,.5],[0,.5],[0,0],[1,0]]};[..."ARIZNISTORE"].forEach((h,f)=>l(u[h].map(([p,g])=>[(f-5)*.0064+(p-.5)*.00385,.028+.006*g]),59e-5))}else Ze(s,1394739,[[-.008,.036,.056],[0,.048,.0618],[.008,.036,.056]],.00146,7,5),Ze(s,1394739,[[-.008,.041,.0583],[0,.041,.0584],[.008,.041,.0583]],.00112,6,4);return vn(s),n}function A_(i){let t=Ye(i);t.name="Book";for(let e of[-1,1]){let n=Ye(t);n.rotation.y=e*.363,n.name="Pages_"+ur(e),gs(n,9982494,e*.09,0,.018,.18,.212,.007,.003),gs(n,15785919,e*.089,0,.004,.17,.204,.023,.002);for(let s=0;s<7;s++)un(n,ue(cr,.84+.019*s),14,3,(r,o)=>{let a=r*.17,c=dt(_e*r);return[e*(a+.002),o*.202-.101+.003*c,-.009-.0018*s-.002*c*s-.0011*r*s,.95-.12*(1-r)]},wi,!1);for(let s=0;s<7;s++)Ze(n,13217927,[[e*.007,.102,.014-s*.003],[e*.12,.102,.014-s*.003],[e*.175,.102,.014-s*.003]],38e-5,4,4);for(let s of[-.089,.088])Ze(n,12353867,[[.015*e,s,.0218],[.16*e,s,.0218]],64e-5,3,4);Ze(n,11366710,[[.014*e,-.091,.022],[.014*e,.091,.022]],9e-4,4,4),vn(n)}return gs(t,8865058,0,0,.015,.027,.212,.024,.007),vn(t)}function C_(i,t){let e=Ye(i),n=[];e.name="Pigeon",ge(e,7567496,0,.099,-.01,.071,.071,.123,.2,0,0,20),ge(e,3754081,0,.167,.064,.058,.084,.055,.15,0,0,17),ge(e,3302756,0,.181,.066,.059,.045,.057,.15,0,0,17,An),ge(e,3622490,0,.223,.073,.052,.049,.056,0,0,0,20);for(let s of[-1,1]){ge(e,16759911,s*.042,.231,.101,.009,.01,.009),ge(e,Pd,s*.047,.232,.102,.005,.006,.005),Ze(e,12875109,[[s*.023,.059,.022],[s*.026,.012,.002],[s*.035,.006,.037]],.005),Ze(e,12875109,[[s*.025,.006,-.028],[s*.026,.007,.002],[s*.018,.005,.037]],.004);let r=Ye(e,s*.047,.128,.002);n.push(r),r.name="Wing_"+ur(s);for(let o=0;o<12;o++){let a=o/11,c=.65*a-.12,l=1-.48*a*a;ge(r,ue(6515586,.7+.5*a),.159*l*s,.01*dt(o*.34),.047-.169*a,.151*l,.011,.025,0,s*c,0,11),ge(r,3356488,.263*l*s,-.003,.05-.202*a,.047*l,.013,.024,0,s*c,0,11)}for(let o=0;o<18;o++){let a=o%9/9;ge(r,ue(8619927,.68+yn()*.45),s*(.107-.039*(o>8)),.017+.007*(o>8),.057-.143*a,.075,.019,.023,0,s*(.47*a-.18),0,9)}vn(r)}ge(e,3419442,0,.211,.14,.014,.013,.035,.14),ge(e,14076869,0,.219,.126,.017,.01,.022,.16);for(let s=-4;s<5;s++)ge(e,10395565,.014*s,.094,-.142,.019,.01,.111,.12,-.1*s,0,12),ge(e,4211796,.023*s,.106,-.224,.018,.011,.034,.12,-.1*s);return vn(e),Dd(e,"Bird"),s=>{let r=1-Cn(.21,1.54,s),o=dt(s*Oe*5.02),a=Cn(1.21,1.76,s),c=1-a,l=_s(s/1.53),h=1-(l+.18*l*(1-l)+.83*l**3*(1-l)),f=(t.balcony.x??t.x-.31)-1.038-2.49*h+.197*dt(_e*l),p=t.balcony.rail+1.912*h+.074*dt(_e*l),g=t.y+1+.401*(1-Cn(.61,1.43,s))+.025*c*(1+dt(s*Oe*2.81));e.position.set(f,g,p),e.rotation.set(-.141*r,_e-.913+.127*(1-r),-.077*c),n.forEach((_,m)=>{let d=m*2-1;_.rotation.order="YXZ",_.rotation.set(.31*c*o,d*a*1.49,d*Ht(o*.92+.16,-.3,a)),_.scale.x=1-.43*a})}}function R_(i,t){let e=t.id,[n,s,r]=hr[e],o=-1,a=1,c=Ye(i,t.x,t.y,t.z),l=Ye(c,0,.89,0),u=Ye(l,0,-.89,0);c.rotation.y=t.yaw||0,c.scale.setScalar((t.h||1.75)/1.75);let h=String(e+1).padStart(2,"0");c.name="Character."+h,l.name="Hip",u.name="Torso",c.userData.role=["Espresso","Headphones","Telephone","Letterman","Sea glass","Ochre","Cobalt","Studio","Reader","Lime","Fortune"][e];let f=S_(c,e);b_(u,e);let{h:p,eyes:g,mouth:_}=Ad(u,e),m=e===0||e===3,d=[1,5,7,8,10].includes(e)?a:o,T=A=>e===8?"book":A===d?"grip":m?"support":e===1?"fist":e===10||e===9?"wave":e===2?"phone":"free",b=Rd(u,e,o,T(o)),v=Rd(u,e,a,T(a)),E=E_(e===8?i:u,d,e===9),w=e===2?Ye(p):null;if(w&&(w.name="Phone"),e===2){gs(w,1053983,0,0,0,.012,.149,.073,.006),gs(w,5797003,.006,.043,0,.003,.05,.05,.003);for(let A=0;A<2;A++)ge(w,Pd,.008,.034+.021*A,.011,.003,.009,.009);vn(w)}let S=e===8?A_(u):null;return e===8&&(E.position.set(t.cup?.x??t.x+.72,t.cup?.y??t.y+1,t.cup?.z??t.balcony.rail),c.attach(E)),Dd(c,"C"+h),function(M){let y=(k,W)=>Cn(k,W,M),D=dt(M*2.83+e),C=dt(M*4.17+e*.49),I=.005*D,U=(M*1.14+.51*e)%3.57,B=0,P=0,G=0,F=0,j=0,et=0,V=0,$=1.105+I,nt=.306,st=0,ht=0;if(g.scale.y=1-.94*Zn(0,1-gl(U-1.91)*13),_.scale.y=[2,3,4,10].includes(e)?1.005+.089*dt(M*18.3)+.061*dt(M*9.02+e):1,e===0)F=.39-.39*y(.38,1.58),B=.07-.77*y(.66,1.63),P=-.09+.37*y(.64,1.62),G=.086*y(.96,1.87),$=1.139+.017*D;else if(e===1){let k=y(3.37,4.35),W=dt(M*6.53),tt=y(4.16,5.53);F=.135*W,et=.068*W,j=.05*k,l.position.x=.031*W*k,l.position.y=.89+.011*$t(M*13.06)*k,P=.161+.112*$t(M*6.29),G=-.168+.089*C,B=.118-.21*tt,V=.198-.07*tt,$=1.149+.017*C,nt=.243+.251*tt,b(-.313-.071*k+.028*W,.923+.57*k+.047*W,.07+.097*k,Ht(1.15,-1.51,k),.18*W,-.34+.165*W,he(-.62,1.071,.009))}else if(e===2){let k=t.walkX||(ut=>t.x+(Cn(7.17,10.4,ut)-.5)*2.5);c.position.x=k(M);let W=(c.position.x-k(7.17))/.508,tt=y(7.17,7.46)*(1-y(10.16,10.4)),pt=dt(W*_e)*tt;l.position.y=.89-.021*pt*pt;for(let ut=0;ut<2;ut++){let Dt=(W+ut+.5)%2,Kt=Dt<1?Dt-.5:.5-Cn(1,2,Dt);f[ut].rotation.x=Kt*tt*.56,f[ut].position.y=.875-.026*Kt*Kt*4*tt+.034*(Dt>1?dt(_e*(Dt-1)):0)*tt}B=-.17+.071*D,P=.105+.045*C,G=-.106,V=-.09,$=1.068+I,w.position.set(.097,-.043,.006),w.rotation.set(.32,-.06,-.08),v(.125,1.466,.047,-1.34,-.12,-1.44,he(.358,1.097,.198))}else if(e===3)B=.44-.29*y(11.07,11.84),P=.079*D+.08,$=1.096+.019*C;else if(e===4)B=-.49+.07*D,P=-.026+.051*C,V=-.216,$=1.053+I,nt=.245,v(.251,.818,-.01,1.31,0,-1.01);else if(e===5){let k=y(12.88,13.97),W=y(13.13,14.03),tt=y(13.21,13.79)*(1-y(13.92,14.57));c.position.x=t.x+.42*(1-k),c.position.z=t.z-.68*(1-k);let pt=.26*dt(k*Oe);f[0].rotation.x=pt,f[1].rotation.x=-pt,B=-.21-.18*k,P=.16+.119*k,G=.08,V=Ht(.203,.1084,tt),$=Ht(1.035+I,.987,tt),nt=Ht(.302+.079*k,.556,tt),b(-.241-.105*dt(W*_e),Ht(.845,.894,W),Ht(.046,.421,W),Ht(1.3,.03,W),Ht(.19,1.28,W),Ht(.94,-1.44,W),he(-.72,1.042,.32))}else if(e===6){B=.29-.43*y(13.11,14.12),P=.112+.055*D,G=-.067,st=y(15.68,16.49)*(1-y(16.71,17.32));let k=y(13.21,13.79)*(1-y(13.92,14.57));V=Ht(-.052,.109,k)*(1-st),$=Ht(Ht(1.047+I,1.114,k),1.367,st),nt=Ht(Ht(.295,.278,k),.229,st),v(.162,.956,.119,.49,-.91,-.46)}else if(e===7){st=y(17.7,18.33)*(1-y(19.05,19.65)),P=.229-.297*st,$=Ht(1.101+I,1.39,st);let k=1-y(17.41,18.01);c.position.x=t.x+.15*k,c.rotation.y=Ht(t.yaw||0,.88,k),j=.51*k,et=-.407*k,B=-.16*(1-st),G=.049*D,V=.091*(1-st),nt=Ht(.288,.224,st),b(-.236,.807,.041,1.431,0,1.201)}else if(e===8){let k=y(20.77,21.23);P=.32-.4*k,G=.042*D,B=-.128*k,S.position.set(-.011+.006*D,1.213+I-.012*k,.284),S.rotation.set(-.413+.041*k,.046*D,.058*C,"YXZ");for(let W of[o,a]){let tt=he(W*.107,-.115,-.067).applyQuaternion(S.quaternion).add(S.position);(W===o?b:v)(...tt.toArray(),S.rotation.x,S.rotation.y,S.rotation.z,he(W*.345,.984,.052))}}else if(e===9){let k=y(23.47,24.29),W=y(24.56,25.63);P=.288*(1-W),F=.17*k+.35*W,et=-.051*k-.263*W,j=.157*k,B=.634*W,G=-.157*W,ht=y(24.28,24.78);let tt=y(25.17,25.72)*(1-y(26.53,26.94));v(.247+.016*W+.044*tt*dt(M*14),1.002+.404*W,.088+.129*W,-1.405*W+.26*tt*$t(M*14),.12,-1.53,he(.334,1.121,.006))}else if(e===10){let k=y(24.56,25.69),W=y(25.63,26.25)*(1-y(26.62,27.21));F=-.25*k,et=.2*k,j=.151*k,B=-.707*k,P=-.131*k,G=.115*k,V=.146,$=1.041+I,nt=.266,b(-.267+.081*W,1.375+.061*W,.144+.126*W,-1.39+.22*dt(M*17)*W,-.2+.38*dt(M*19)*W,.31,he(-.37,1.176,.082))}if(l.rotation.set(j,F,et,"ZXY"),p.rotation.set(P+.019*D,B+.026*C,G,"YXZ"),e!==8){if((e===7||e===10)&&t.cup){let W=e===10,tt=W?y(25.17,25.86):1-y(17.4,17.97);u.updateWorldMatrix(!0,!1);let pt=u.worldToLocal(he(t.cup.x,t.cup.y,t.cup.z));V=Ht(V,pt.x,tt),$=Ht($,pt.y,tt)+dt(tt*_e)*.066,nt=Ht(nt,pt.z,tt),E.rotation.set(-j-.217*st,0,-et);let ut=u.getWorldQuaternion(new Ie).invert();W||ut.multiply(new Ie().setFromAxisAngle(eu,1.08)),E.quaternion.slerp(ut,tt)}else if(e===9){let W=y(23.47,24.29);u.updateWorldMatrix(!0,!1);let tt=u.worldToLocal(he(t.cup?.x??t.x+.14,t.cup?.y??t.y+1,t.cup?.z??t.balcony.rail));V=Ht(.004,tt.x,W),$=Ht(1.106+I,tt.y,W),nt=Ht(.282,tt.z,W);let pt=new Ie().setFromAxisAngle(eu,.37);E.quaternion.identity().slerp(u.getWorldQuaternion(new Ie).invert().multiply(pt),W)}else E.rotation.set(-j-.217*st,0,-et);if(st>0){let W=he(0,.084,-.065).applyQuaternion(E.quaternion),tt=he(0,-.068,.105).applyQuaternion(p.quaternion).add(p.position).sub(W),pt=Cn(.64,1,st);V=Ht(V,tt.x,pt),$=Ht($,tt.y,pt),nt=Ht(nt,tt.z,pt)}E.position.set(V,$,nt);let k=W=>{let pt=he(W*(W===d?.105:.082),.046,-.056).applyQuaternion(E.quaternion).add(E.position).lerp(he(-.245,.932,-.018),ht);if(pt.x-=.075*dt(ht*_e),e===10){let ut=y(25.85,26.29);pt.lerp(he(.224,.929,.064),ut),pt.x+=.053*dt(ut*_e),ht=ut}(W===o?b:v)(...pt.toArray(),ht*1.12,-W*.11,-W*ht*.64)};k(d),m&&k(-d)}}}function Od(i,t){nu=1977;let e=t.map(r=>R_(i,r)),n=C_(i,t[0]),s=r=>{for(let o of e)o(r);n(r)};return s(0),s}var{sin:mM,cos:gM,floor:bl,min:P_,max:cu,pow:I_,sqrt:D_,PI:L_}=Math,_M=2*L_;function U_(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var au=i=>P_(1,cu(0,i)),lu=(i,t,e)=>i+(t-i)*e,Bd=i=>i*i*(3-2*i);function N_(i,t){let e=Float32Array.from({length:i*i},()=>t()-.5);return(n,s)=>{let r=(n-bl(n))*i,o=(s-bl(s))*i,a=bl(r),c=bl(o),l=(a+1)%i,u=(c+1)%i,h=Bd(r-a),f=Bd(o-c);return lu(lu(e[c*i+a],e[c*i+l],h),lu(e[u*i+a],e[u*i+l],h),f)}}function zd(i,t,e=1){let n=new Un(i,t,t);return n.wrapS=n.wrapT=jn,n.repeat.set(e,e),n.magFilter=We,n.minFilter=gn,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}function kd(){let t=U_(2231),e=new Uint8Array(512*512*4),n=new Uint8Array(512*512*4),s=new Float32Array(512*512),[r,o,a,c]=[5,13,44,129].map(m=>N_(m,t));for(let m=0;m<512;m++)for(let d=0;d<512;d++){let T=d/512,b=m/512,v=d+512*m,E=r(T,b),w=o(T,b),S=a(T,b),A=c(T,b),M=a(T+.004*w,b*.12)*.8+.2*c(T,b*.12),y=a(T*.56+.008*S,4*b+.14*E+.03*w),D=cu(0,-A-.22-.08*S)*3.3,C=t()-.5,I=t()<.025?t():0,U=I_(cu(0,-.26-w-.26*S-.36*E),1.2),B=.843+.133*E+.084*w+.049*S+.073*A+.066*y+.051*M+.075*C-.21*D-.45*I-.24*U;e[4*v]=255*au(B+.022*E+.031*U),e[4*v+1]=255*au(B-.014*E-.032*U),e[4*v+2]=255*au(B-.052*E-.085*U),e[4*v+3]=255,s[v]=.09*y+.18*S+.2*A+.116*C-.29*D-.68*I}for(let m=0;m<512;m++)for(let d=0;d<512;d++){let T=d+512*m,b=s[m*512+(d-1&511)]-s[m*512+(d+1&511)],v=s[(m-1&511)*512+d]-s[(m+1&511)*512+d],E=1/D_(1+b*b+v*v);n[4*T]=128+127*b*E,n[4*T+1]=128+127*v*E,n[4*T+2]=128+127*E,n[4*T+3]=255}let l=zd(e,512),u=zd(n,512),h=(m,d,T={})=>new Ve({vertexColors:!0,roughness:m,map:l,roughnessMap:l,normalMap:u,normalScale:new vt(d,d),...T}),f=h(.995,.91),p=h(.55,.21),g=h(.88,.38);f.name="Lutetian limestone \u2022 weathered ashlar",p.name="Aged ivory oil paint",g.name="Ceramic, timber and foliage",f.onBeforeCompile=m=>{m.vertexShader=`varying vec3 ashlar;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
ashlar = position;`),m.fragmentShader=`varying vec3 ashlar;
`+m.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 P=ashlar;
      vec2 wall=vec2(P.x-.83*P.z,P.y);
      float run=texture2D(map,vec2(wall.x*.71,wall.y*.055)).g;
      float cloud=texture2D(map,(wall+vec2(P.y*.11,P.z))*.21).r;
      float soil=smoothstep(.045,.27,1.-run)*.46+.27*(1.-cloud);
      float skirting=1.-smoothstep(.00,.43,abs(P.y-.015));
      float ledge=1.-smoothstep(.00,.27,abs(P.y-.737));
      float stains=soil*(.25+skirting*.60+ledge*.21);
      float seam=1.-smoothstep(.0006,.008,abs(fract(P.y/.5042857+.5)-.5)*.5042857);
      diffuseColor.rgb*=1.-vec3(.64,.73,.79)*stains;
      diffuseColor.rgb*=1.-.09*seam*(1.-skirting);
      diffuseColor.rgb+=.026*(cloud-.76);
    `)};let _=h(.44,.38,{metalness:.55});return _.name="Blackened iron with burnished edges",F_(_),{chalk:f,metal:_,surface:g,paint:p,normal:u,albedo:l}}function F_(i){i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 metalView=normalize(vViewPosition);
      vec3 refl=inverseTransformDirection(reflect(-metalView,normal),viewMatrix);
      float sky=smoothstep(-.12,.56,refl.y);
      float rim=pow(1.-clamp(dot(normal,metalView),.0,1.),3.5);
      float row=.42+.58*smoothstep(.03,.4,abs(sin(refl.x*14.7+refl.z*8.4)));
      vec3 environs=mix(vec3(.056,.04,.027)*row,vec3(.145,.177,.207),sky);
      float edge=pow(max(dot(refl,normalize(vec3(-.51,.58,.73))),.0),45.);
      outgoingLight+=environs*(.26+.87*rim)+vec3(.59,.39,.19)*edge;
      #include <opaque_fragment>
    `)}}var Ai=Math.PI,$n=Ai*2,{cos:Jn,sin:Be,min:El,max:Sl,sqrt:SM,pow:hu}=Math,hn=(...i)=>new z(...i),uu=(i,t,e)=>i+(t-i)*e,Ei=i=>El(1,Sl(0,i)),Tl=(i,t=1)=>new kt(i).multiplyScalar(t);function O_(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}var Vd=new qe,Hd={},B_=hn(0,1,0),wl=new Qt;function Gd(i,t){let e=t.clone().sub(i),n=i.clone().lerp(t,.5);return new Qt().compose(n,new Ie().setFromUnitVectors(B_,e.normalize()),hn(1,1,1))}function ve(i,t,e,n=0,s=0,r=0){return new Qt().makeRotationFromEuler(new mn(n,s,r,"YXZ")).setPosition(i,t,e)}var ys=class{constructor(){this.p=[],this.n=[],this.k=[],this.u=[],this.i=[],this.m=wl}at(t,e){let n=this.m;this.m=n.clone().multiply(t),e(),this.m=n}add(t,e,n=wl){let s=this.m.clone().multiply(n),r=new Vt().getNormalMatrix(s),o=t.attributes.position,a=t.attributes.normal,c=t.index,l=hn(),u=hn(),h=this.p.length/3,f=e.isColor?e:Tl(e);for(let p=0;p<o.count;p++)l.fromBufferAttribute(o,p).applyMatrix4(s),u.fromBufferAttribute(a,p).applyNormalMatrix(r),this.p.push(l.x,l.y,l.z),this.n.push(u.x,u.y,u.z),this.k.push(f.r,f.g,f.b),Math.abs(u.y)>.91?this.u.push(l.x/1.23,-l.z/1.23):this.u.push((l.x-.93*l.z)/1.23,(l.y+.029*l.z)/1.23);if(c)for(let p=0;p<c.count;p++)this.i.push(h+c.getX(p));else for(let p=0;p<o.count;p++)this.i.push(h+p);return this}finish(t){let e=this.p,n=this.n,s=this.k,r=new we;if(t)for(let o=0;o<e.length;o+=3){let a=t(e[o],e[o+1],e[o+2],n[o],n[o+1],n[o+2]);s[o]*=a,s[o+1]*=a,s[o+2]*=a}for(let[o,a,c]of[["position",e,3],["normal",n,3],["color",s,3],["uv",this.u,2]])r.setAttribute(o,new jt(a,c));return r.setIndex(this.i),r.computeBoundingSphere(),this.p=[],this.k=[],this.i=[],this.u=[],this.n=[],r}box(t,e,n,s,r,o,a,c=0,l=0,u=0){this.add(Vd,a,ve(t,e,n,c,l,u).scale(hn(s,r,o)))}ball(t,e,n,s,r,o,a,c=0,l=0,u=0,h=8){Hd[h]??=new rs(1,h,Math.max(4,h*.6)),this.add(Hd[h],a,ve(t,e,n,c,l,u).scale(hn(s,r,o)))}rod(t,e,n,s,r=n,o=7){t=hn(...t),e=hn(...e),this.add(new Or(r,n,e.distanceTo(t),o),s,Gd(t,e))}beam(t,e,n,s,r){t=hn(...t),e=hn(...e),this.add(Vd,r,Gd(t,e).scale(hn(n,e.distanceTo(t),s)))}turn(t,e,n,s,r=32,o=0){let a=[],c=[],l=[];n.forEach(([f,p,g=1,_=0],m)=>{for(let d=0;d<r;d++){let T=d*$n/r,b=o===0?0:hu(Sl(0,Jn(o*T)*.72+.28),.63),v=p-_*b;a.push(t+Be(T)*v,f,e+Jn(T)*v);let E=g*(1-37*_*b);if(l.push(E),m>0){let w=m*r+d,S=m*r+(d+1)%r;c.push(w-r,S-r,w,S-r,S,w)}}});let u=new we;u.setAttribute("position",new jt(a,3)),u.setIndex(c),u.computeVertexNormals(),this.add(u,s);let h=this.k.length-l.length*3;l.forEach((f,p)=>{this.k[h+3*p]*=f,this.k[h+3*p+1]*=f,this.k[h+3*p+2]*=f})}ribbon(t,e,n,s,r){let o=[],a=[];for(let l=0;l<t.length;l++){let u=t[Sl(0,l-1)],h=t[El(l+1,t.length-1)],f=t[l],p=h[0]-u[0],g=h[1]-u[1],_=.5*n*(f[2]||1)/Math.hypot(p,g);for(let[m,d]of[[1,1],[-1,1],[-1,-1],[1,-1]])o.push(f[0]-m*g*_,f[1]+m*p*_,e+s*d*.5);if(l>0)for(let m=0;m<4;m++){let d=4*l+m,T=l*4+(m+1)%4;a.push(d-4,T-4,d,T-4,T,d)}}let c=new we;c.setAttribute("position",new jt(o,3)),c.setIndex(a),c.computeVertexNormals(),this.add(c,r)}};function z_(i,t,e,n){let s="#34302e",r="#201d1c",o="#4e443e",a="#736151",c=t+.012,l=Math.round(c/.98),u=c/l;for(let[g,_,m,d]of[[e-.024,.041,.071,s],[e-.006,.012,.08,o],[e-.049,.012,.055,r],[.082,.036,.045,s],[.17,.019,.03,s],[e-.16,.019,.03,s]])i.box(0,g,n,c+.028,_,m,d);let h=e-.33;function f(g,_,m,d,T,b,v=20,E=1,w=.021,S=.028,A=0,M=s){let y=[];for(let D=0;D<=v;D++){let C=D/v,I=1-.89*C,U=T+b*C;y.push([g+E*m*I*Jn(U),_+d*I*Be(U),1+.5*C*C])}if(i.ribbon(y,A,w,S,M),v>=17){let[D,C]=y.at(-1);i.ball(D,C,A,.76*w,1.19*w,.017,o,0,0,0,6)}}function p(g,_,m){for(let d=0;d<6;d++){let T=$n*d/6;i.ball(g+Be(T)*m*.6,_+Jn(T)*m*.6,.019,m*.24,m*.51,.009,o,0,0,-T,5)}i.ball(g,_,.03,.46*m,.46*m,.015,a,0,0,0,6)}for(let g=0;g<l;g++)i.at(ve(-c/2+u*(g+.5),.17+h/2,n).scale(hn(u,h,1)),()=>{for(let _ of[-1,1]){f(_*.207,.214,.198,.274,0,2.25*Ai,22,_,.024),f(_*.207,-.214,.198,.274,0,-2.25*Ai,22,_,.024),i.ribbon([[_*.405,-.22],[_*.43,-.12],[_*.441,0],[_*.43,.12],[_*.405,.22]],0,.022,.029,s);for(let m of[-1,1])f(_*.122,m*.195,.122,.142,Ai,m*2.27*Ai,17,_,.021,.028,.001,o),f(_*.052,m*.586,.05,.079,0,m*2.22*Ai,14,_,.018),f(_*.435,m*.43,.065,.069,0,m*2.25*Ai,13,_,.019),i.ball(_*.034,m*.106,.016,.023,.095,.013,o,0,0,-_*m*.38,6),i.ball(_*.35,m*.309,.016,.021,.068,.012,o,0,0,_*m*.73,6)}i.box(0,0,0,.025,1,.027,s),p(0,0,.068),p(.44,0,.056)});for(let g=0;g<=l;g++){let _=-c/2+g*u;for(let[m,d,T,b]of[[(e-.04)/2,e-.04,g===0||g===l?.043:.024,s],[.095,.049,.055,r],[e-.11,.085,.049,s],[e-.162,.024,.061,o],[e-.058,.02,.065,o],[.028,.018,.075,o]])i.box(_,m,n,T,d,T,b)}}function k_(i,t,e,n,s){let r="#e5c89f";i.at(ve(t,0,e).scale(hn(s,1,s)),()=>{for(let[o,a,c,l]of[[.065,.0325,.47,"#d7b98e"],[.061,.0955,.43,"#eed6b3"],[.51,.38,.387,"#e1c59f"],[.039,.642,.41,"#dbc098"],[.06,.69,.451,"#eed3ac"],[.024,.73,.47,"#f6dbb3"],[.06,n-.219,.48,"#d9b995"],[.055,n-.274,.443,"#ccb08d"]])i.box(0,a,0,c,o,c,l);i.turn(0,0,[[.74,.2],[.763,.201],[.784,.195],[.803,.168,.9],[.815,.161,.75],[.822,.171],[.84,.179],[.859,.17],[.87,.15,.92],[.904,.148],[.915,.16],[.925,.16],[.94,.151]],r,40),i.turn(0,0,[[.937,.15],[.962,.15,1,.011],[1.035,.149,1,.011],[n-.7,.134,.96,.01],[n-.604,.134,.86,.01],[n-.58,.136,.82]],r,80,16),i.turn(0,0,[[n-.581,.137,.74],[n-.55,.15],[n-.54,.15],[n-.534,.135],[n-.45,.143,.65],[n-.348,.192,.86],[n-.32,.199],[n-.301,.205]],"#e7c699");for(let o=0;o<12;o++)i.at(ve(0,n-.52,0,0,$n*o/12),()=>{i.ball(0,.052,.143,.029,.088,.019,"#edd2a8",.35,0,0,6),i.ball(0,.129,.176,.023,.052,.024,"#f2d7ab",.81,0,0,6),i.ball(0,.153,.207,.023,.025,.019,"#e5c89e",0,0,0,6)});for(let o of[-1,1])for(let a of[-1,1])i.rod([o*.163,n-.345,a*.135],[o*.163,n-.345,a*.208],.053,"#d9bd92",.058,12),i.ball(o*.163,n-.345,a*.211,.033,.033,.017,"#f4d6aa",0,0,0,8),i.ball(o*.163,n-.345,a*.227,.014,.014,.007,"#cdab7d",0,0,0,6)})}function V_(i,t,e){let n=new Hn(i,t,270,24),{position:s,uv:r}=n.attributes,o=new Float32Array(3*s.count),a=(l,u,h)=>{let f=Ei((h-l)/(u-l));return f*f*(3-2*f)};for(let l=0;l<s.count;l++){let u=r.getX(l),h=r.getY(l),f=u*$n*27+1.12*Be(27*u)+.91*Be(8*u+3*h)-.45*h,p=.018*Be(f)+.0035*Be(2*f+.28)+.0015*Be(3*f+.35),g=(.91+.09*h)*p;s.setZ(l,e-.028+g),s.setY(l,.07+t*h+.002*(1-h)*Be(f));let _=a(.002,.19,El(u,1-u)),m=(.85+.17*Be(f)+.04*Be(2*f)+.045*Be(50*u))*(.48+.52*a(.015,.19,h))*(1-.45*a(.79,.84,h)),d=a(.69,1,u);o[3*l]=(uu(.31,.097,_)+.22*d)*m,o[3*l+1]=(uu(.295,.124,_)+.18*d)*m,o[3*l+2]=(uu(.28,.165,_)+.14*d)*m}n.computeVertexNormals(),n.setAttribute("color",new ke(o,3));let c=new an({vertexShader:`
      varying vec2 t;
      varying vec3 wp;
      void main(){
        t=uv;
        vec4 world=vec4(position,1.);
        #ifdef USE_INSTANCING
          world=instanceMatrix*world;
        #endif
        wp=(modelMatrix*world).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,fragmentShader:`
      varying vec2 t;
      varying vec3 wp;
      void main(){
        vec3 eye=normalize(cameraPosition-wp);
        float f=t.x*169.646+1.12*sin(27.*t.x)+.91*sin(8.*t.x+3.*t.y)-.45*t.y;
        float pleat=.87+.238*sin(f)+.078*sin(2.05*f)+.086*sin(50.*t.x)+.066*sin(107.*t.x);
        float weave=1.-smoothstep(.32,1.32,fwidth(t.x)*231.);
        pleat+=weave*(.021*sin(1450.*t.x+.67*f)+.016*sin(1122.*t.y+.16*f));
        float a=smoothstep(.005,.19,min(t.x,1.-t.x));
        float q=.38+.62*smoothstep(.02,.24,t.y);
        vec3 cloth=mix(vec3(.175,.164,.141),vec3(.061,.077,.096),a)*pleat*q;
        cloth+=vec3(.21,.18,.145)*smoothstep(.67,1.,t.x)*pleat*q;
        cloth*=1.-smoothstep(.78,.82,t.y)*.83;
        // A separate pane in front of the linen. Rays meet a reflected
        // zinc roof, dormers, strings of windows and the pale morning sky.
        float u=(wp.x/24.-eye.x/max(.11,eye.z)) * 3.6;
        float v=wp.y/22.-eye.y/max(.11,eye.z);
        float dist=abs(fract(1.74*u)-.5);
        float ledge=.174+.009*sin(u*2.3)+.024*sin(floor(u)*7.7)
                   +.055*(1.-smoothstep(.057,.089,dist));
        float sky=smoothstep(ledge-.019,ledge+.016,v);
        float bay=1.-smoothstep(.21,.35,abs(fract(2.65*u)-.5));
        float story=1.-smoothstep(.28,.41,abs(fract(6.3*v)-.5));
        float decor=1.-smoothstep(.04,.12,abs(fract(6.3*v)-.06));
        vec3 houses=mix(vec3(.111,.102,.089),vec3(.029,.044,.062),bay*story);
        houses+=.032*decor;
        houses*=1.-.55*smoothstep(.07,.14,v);
        vec3 behind=mix(houses,vec3(.29,.37,.45)+.038*sin(u*1.9),sky);
        float glint=pow(max(0.,dot(eye,normalize(vec3(.42,-.48,.76)))),78.);
        float reflectance=.25+.64*pow(1.-abs(eye.z),3.);
        vec3 glass=cloth*(1.-.71*reflectance)+reflectance*behind;
        glass+=vec3(.29,.193,.076)*glint;
        glass*=.76+.24*smoothstep(.025,.11,abs(fract(t.x*4.)-.5)+.08);
        gl_FragColor=vec4(glass,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return{g:n,m:c}}function H_(i,t,e,n,s,r){let{pitch:o,floor:a,width:c,depth:l,railH:u}=n,h=-l/2,f=c/2,p=c*.635,g=a-.495,_=(o-c)/2;for(let w=0;w<7;w++){let S=(a-.18)/7*(w+.5),A=(a-.18)/7-.002,M=()=>Tl("#e9c99d",.91+.1*r());for(let y of[-1,1])i.add(new qe(_+1e-4,A,s-.248-h,1,1,6),M(),ve(y*(f+_*.5),S,(h+s-.248)*.5)),i.box(y*(p+c)/4,S,h-.067,(c-p)/2+1e-4,A,.136,M()),i.box(y*(f+_*.34),S,s-.212,_*.56,A,.084,M())}i.box(0,(a-.18)*.5,h-.18,o,a-.18,.1,"#8e765e"),i.box(0,a-.315,h-.061,p,.278,.125,"#e5c79f");for(let w of[-1,1]){let S=f+_/2;i.box(w*S,(a-.18)/2,s-.275,_-.002,a-.18,.03,"#aa8561"),i.box(w*S,(a-.18)/2,(h+s-.26)*.5,_-.022,a-.18,s-.255-h,"#a88861");for(let[M,y,D,C]of[[.14,.135,.046,"#d2b693"],[.228,.041,.069,"#f2d5ad"],[.257,.021,.055,"#e2bd8e"],[.659,.056,.048,"#dbc097"],[.7,.033,.074,"#f2d2a3"],[a-.26,.14,.06,"#d3ae81"],[a-.365,.031,.082,"#e5c197"]])i.box(w*S,M,s-.221,_-.001,y,D,C);let A=El(1,_/.51);k_(i,w*(f+.195*A),s-.123*A,a,A),i.box(w*(f-.014),.073,(s+h)/2,.046,.148,l,"#c9ac89"),i.box(w*(f-.021),.16,(s+h)/2,.044,.026,l,"#edcfaa");for(let[M,y,D,C]of[[h+.056,a-.25,.13,.099],[h+.114,a-.212,.06,.021]])i.box(w*(.5*p+.15),y,M,.34,D,C,"#e2c5a1")}let m=s-h+.245;i.box(0,-.133,(s+h+.18)/2,o+1e-4,.104,m,"#bca37f"),i.box(0,-.183,s+.098,o+1e-4,.055,.215,"#d7b68a"),i.box(0,-.126,s+.206,o+1e-4,.029,.059,"#c3a37d"),i.box(0,-.086,s+.189,o+1e-4,.071,.122,"#e3c49b"),i.box(0,-.046,s+.107,o+1e-4,.069,.28,"#a78f79");let d=6,T=4;for(let w=0;w<d;w++)for(let S=0;S<T;S++){let A=o*((w+.5)/d-.5),M=h+m*(S+.5)/T,y=new qe(o/d-.002,.064,m/T-.002,4,1,4);i.add(y,Tl(S===T-1?"#b6a89c":"#a28d7d",.91+.11*r()),ve(A,-.032,M))}let b="#f5e4cb",v="#d7c6ac",E="#e5d4b9";e.box(0,.057,h+.029,p+.113,.114,.158,v),e.box(0,.121,h+.05,p+.17,.036,.191,b),e.box(0,.182,h+.071,p,.102,.065,E),e.box(0,g+.057,h+.03,p+.075,.094,.111,b),e.box(0,g*.82+.07,h+.052,p,.048,.044,b);for(let w of[-1,1]){e.box(w*(p/2+.042),.06+g/2,h+.052,.085,g,.102,v),e.box(w*(p/2+.07),.06+g/2,h+.104,.044,g,.029,b),e.box(w*(p/2+.129),.075+g/2,h+.021,.022,g+.024,.046,"#ccb79b");let S=.174;e.at(ve(w*(p/2+.245),.082+g/2,h+.092,0,w*.14),()=>{e.box(0,0,0,S,g-.045,.055,v);for(let A of[-1,1])e.box(A*S/2,0,.018,.035,g-.026,.063,b);for(let A=0;A<47;A++)e.box(0,(A-23)*(g-.153)/47,.031,S-.029,.046,.021,E,-.45);for(let A of[0,g/2-.066,-g/2+.066])e.box(0,A,.033,S,.076,.031,b)});for(let A of[.39,g-.375])t.box(w*(p/2+.136),A,h+.13,.019,.071,.024,"#5f584f")}for(let w=-2;w<=2;w++){let S=p/4*w;e.box(S,.07+g/2,h+.061,.082,g,.069,b),e.box(S,.07+g/2,h+.101,.051,g,.015,E);for(let A of[-1,1])e.box(S+A*.046,.07+g/2,h+.055,.015,g,.021,v)}return t.box(.031,1.063,h+.112,.028,.136,.017,"#927453"),t.rod([.03,1.086,h+.139],[.14,1.086,h+.139],.009,"#a88753"),t.rod([.03,1.086,h+.11],[.03,1.086,h+.14],.011,"#a88753"),z_(t,c,u,s),V_(p,g,h+.023)}function G_(i){let t=document.createElement("canvas");t.width=640,t.height=800;let e=t.getContext("2d");e.fillStyle="#ffefe0",e.fillRect(0,0,640,800);let n=["#e93642","#1f2b56","#c91047","#ffc326","#f2793a","#2786af","#254487","#172957"];for(let r=0;r<226;r++){let o=320+(i()-.5)*156,a=377+(i()-.5)*153,c=$n*i(),l=(.16+i())*(r<75?315:120),u=Jn(c),h=Be(c);e.strokeStyle=e.fillStyle=n[Math.floor(i()*n.length)];let f=2+i()*23;e.globalAlpha=.37+.63*i(),e.beginPath(),e.moveTo(o-h*f,a+u*f),e.lineTo(o+u*l,a+h*l*1.22),e.lineTo(o+h*f,a-u*f),e.fill(),e.lineWidth=1+i()*2,e.beginPath(),e.moveTo(o+u*l,a+h*l*1.22),r%9===0?e.lineTo(o+u*l,a+h*l*1.22+215*i()):e.lineTo(o+u*l*1.17,a+h*l*1.36),e.stroke();for(let p=0;p<13;p++)e.beginPath(),e.arc(o+u*l+92*(i()-.5),a+h*l*1.12+95*(i()-.5),.38+i()*4,0,$n),e.fill()}let s=new Ys(t);return s.colorSpace=Ke,s.anisotropy=4,s}function W_(i,t,e,n,s,r){let o=new ys,{width:a,depth:c}=e,l="#ac6a3f",u="#d6945d",h="#c49651",f=["#152739","#174c97","#368aa3","#c22f42","#ed7622","#facc36","#fff8ee","#462947","#467754"],p,g;function _(b,v){let E=o.m.clone().multiply(v),w=o.finish();w.applyMatrix4(E.clone().invert());let S=new re(w,s);return S.name=p+b,S.applyMatrix4(E),S.castShadow=S.receiveShadow=!0,i.add(S),S}function m(b,v,E,w,S=!1){d(b,v,E,w,S);let A=w<.1?"TerracottaPot":S?"AutumnPlanter":"PottedPlant";_(A+String(++g).padStart(2,"0"),ve(b,0,v))}function d(b,v,E,w,S){r(b,v,.26+E,.26+E,.64);let A=["#bc704d","#7e4636","#9f5941","#a26b57"][Math.floor(n()*4)];o.turn(b,v,[[0,E*.68,.5],[E*.14,E*.71,.82],[E*1.15,E*.94],[E*1.17,E*1.06],[E*1.37,E*1.06],[E*1.39,E],[E*1.36,E*.91,.68],[E*1.13,E*.86,.43]],A,18),o.rod([b,.001,v],[b,E*.14,v],E*.679,Tl(A,.55),E*.707,18),o.rod([b,E,v],[b,E*1.21,v],E*.86,"#483123",E*.9,16);let M=S?["#af7741","#9f4828","#a45233","#6a452a"]:["#385135","#65753a","#809445","#445b31","#a3a35a"];if(!(w<.1))for(let y=0;y<9;y++){let D=$n*y/9,C=Jn(D),I=Be(D),U=(.13+.9*n())*E*1.6,B=E*1.14,P=w*(.59+.41*n()),G=[b,B,v];for(let F=1;F<=3;F++){let j=b+C*U*F*F/9+.027*n(),et=v+I*U*F*F/9+.028*n(),V=B+P*F/3,$=[j,V,et];if(o.rod(G,$,.009-.0015*F,"#695234",.007-.0016*F,5),G=$,!(F===1&&y%2===0))for(let nt=0;nt<4;nt++){let st=$n*n(),ht=.03+n()*.038;o.ball(j+.035*Jn(st),V+ht*.7,et+.035*Be(st),ht*.42,ht,.008,M[Math.floor(n()*M.length)],.4+n(),st,0,5)}}}}function T(b,v,E,w,S){let A=w*.063;o.turn(b,E,[[v,A*.65],[v+.003,A],[v+.131*w,A*.92],[v+.133*w,A*.8],[v+.094*w,A*.72]],"#adac80",14),o.rod([b,v,E],[b,v+.003,E],A*.65,"#938e68",A*.98,14),o.rod([b,v+.087*w,E],[b,v+.094*w,E],A*.73,"#5f5540",A*.72,14);for(let M=0;M<S;M++){let y=M/S*$n,D=.19+n()*.2,C=[b+A*.52*Jn(y),v+.07*w,E+A*.52*Be(y)],I=U=>[b+D*.41*Jn(y)*U*w,v+D*U*w,E+D*.41*Be(y)*U*w];o.rod(C,I(.81),.0048,"#72402c"),o.rod(I(.81),I(.93),.007,"#baa87d",.011),o.rod(I(.93),I(1),.011,f[M%f.length],.003)}}for(let b of t){let v=ve(b.x,b.y,b.z);p="Prop."+String(b.id+1).padStart(2,"0")+".",g=0,o.at(v,()=>{r.origin=v;let E=a/2-.29,w=-c/2+.38;if(b.id===1&&(m(E-.05,w,.132,.58,!0),m(E-.28,w-.059,.147,.44,!0),m(E-.29,w+.24,.108,.035)),b.id===2){let S=E-.25;o.turn(S,w,[[0,.105,.7],[.026,.098],[.28,.071],[.32,.08],[.328,.061],[.29,.057,.55]],"#885237",14),o.rod([S,0,w],[S,.004,w],.104,"#68412c",.103,14),o.rod([S,.285,w],[S,.29,w],.057,"#462a1a",.057,14),r(S,w,.285,.24,.6);for(let A=0;A<12;A++){let M=$n*A/12,y=.15*n()+.056;o.rod([S,.21,w],[S+Jn(M)*y,.6+n()*.24,w+y*Be(M)],.008,"#825634",.007)}_("ReedVase",ve(S,0,w))}if(b.id===4&&(m(E,w-.83,.149,.34),m(E-.27,w-.91,.118,.32),m(E-.026,.25,.116,.27),m(E-.025,.5,.128,.39)),b.id===5){m(-E,w,.145,.52),m(-E+.23,w+.16,.105,.21);let S=ve(-1.14,0,0,0,.84);o.at(S,()=>{for(let I of[-1,1])o.beam([I*.302,.012,.19],[I*.157,1.66,-.091],.044,.044,l),o.box(I*.302,.007,.19,.045,.014,.046,"#6d4931"),o.ball(I*.221,.63,.108,.013,.013,.009,h);o.beam([0,.015,-.46],[0,1.57,-.052],.05,.05,l),o.box(0,.009,-.46,.051,.018,.052,"#6d4931"),o.box(0,.354,.126,.525,.054,.039,l),o.box(0,.623,.121,.823,.055,.113,u),o.box(0,1.12,-.044,.06,1.59,.047,l),o.box(0,1.615,-.045,.201,.048,.066,u)}),_("Easel",S);let A=new qe(.759,.949,.035),{normal:M,uv:y}=A.attributes;for(let I=0;I<y.count;I++)M.getZ(I)<.99&&y.setXY(I,.008+.02*y.getX(I),.008+.02*y.getY(I));let D=new re(A,new Ve({map:G_(n),roughness:.83}));D.name=p+"PaintedCanvas",D.applyMatrix4(v.clone().multiply(S).multiply(ve(0,1.121,.055,-.142))),D.castShadow=D.receiveShadow=!0,i.add(D),r(-1.19,0,.51,.48,.42);let C=ve(1.08,0,.04,0,-.18);o.at(C,()=>{T(.246,.764,-.146,1,12),_("BrushJarTall",ve(.246,.764,-.146)),T(.277,.764,.129,.77,6),_("BrushJarSmall",ve(.277,.764,.129)),o.ball(-.084,.777,.059,.268,.013,.19,"#e9cb9e",0,.1,0,24),o.ball(-.21,.79,.115,.024,.004,.018,"#6a3929");for(let I=0;I<37;I++){let U=I/37*$n,B=.38+.59*n();o.ball(-.08+.211*Jn(U)*B,.793+.006*n(),.058+.136*Be(U)*B,.018+n()*.033,.009+n()*.007,.02,f[I%f.length],0,U,0,7)}_("PigmentPalette",ve(-.084,.764,.059,0,.1)),o.rod([-.29,.7705,-.205],[.095,.776,-.089],.007,"#593326"),o.rod([.065,.7765,-.098],[.119,.777,-.082],.013,"#c34438"),_("BrushCarmine",ve(-.087,.773,-.144,0,-.296)),o.rod([-.28,.7685,-.257],[.121,.7705,-.132],.005,"#b89764"),o.rod([.104,.7705,-.137],[.144,.7705,-.123],.007,"#153447",.002),_("BrushIndigo",ve(-.068,.7695,-.19,0,-.3)),o.box(0,.735,0,.78,.057,.61,l);for(let I of[-1,1]){for(let U of[-1,1])o.box(I*.306,.35275,U*.235,.053,.7055,.047,l),o.box(I*.306,.182,U*.235,.059,.054,.056,u);o.box(I*.306,.166,0,.034,.039,.466,l)}o.box(0,.167,0,.605,.039,.048,u);for(let I=0;I<18;I++)o.ball(n()*.56-.28,.764,n()*.41-.22,.022*n(),.003,.015*n(),f[I%f.length]);_("Worktable",wl)}),T(.798,0,.488,1.64,7),_("FloorBrushJar",ve(.798,0,.488)),r(1.08,0,.68,.61,.56)}b.id===6&&m(E-.17,w+.05,.104,.18)})}}function X_(i){let t=new ys;function e(n,s,r,o,a){let c=new Hn(2*r,2*o,10,10),l=t.k.length;t.at(e.origin,()=>t.add(c,"#ffffff",ve(n,.002,s,-Ai/2)));let u=c.attributes.uv;for(let h=0;h<u.count;h++){let f=(2*u.getX(h)-1)**2+(2*u.getY(h)-1)**2,p=hu(1-a*hu(Sl(0,1-f),2.6),1.72);t.k[l+h*3]=p,t.k[l+h*3+1]=p,t.k[l+h*3+2]=p}}return e.origin=wl,e.flush=(n="Static contact shadows")=>{let s=new ei({vertexColors:!0,blending:Zr,premultipliedAlpha:!0,transparent:!0,depthWrite:!1,toneMapped:!1}),r=new re(t.finish(),s);r.name=n,r.renderOrder=-3,i.add(r)},e}function q_(i){let t=Array.from({length:11},(o,a)=>"Character."+String(a+1).padStart(2,"0")),e=new an({vertexShader:`
      varying vec2 t;
      void main() {
        t=2.*uv-1.;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 t;
      void main() {
        float a=max(0.,1.-dot(t,t));
        gl_FragColor=vec4(.096,.065,.054,.56*a*a);
      }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),n=new ss(new Hn(2,2).rotateX(-Ai/2),e,22);n.name="Foot contact",n.frustumCulled=!1,n.renderOrder=-2,i.add(n);let s=[];function r(){s=[],t.forEach((o,a)=>{let c=i.getObjectByName(o);if(!c)return;let l=a===6||a===10?.069:a===3?.146:.112;for(let u of c.children){if(!u.name.includes("Leg_")&&(Math.abs(u.position.y-.875)>.001||Math.abs(Math.abs(u.position.x)-.077)>.001))continue;let h=(l-.077)*Math.sign(u.position.x);s.push({root:c,leg:u,dx:h})}})}return()=>{s.length||r(),n.count=s.length,s.forEach(({root:o,leg:a,dx:c},l)=>{let u=hn(c,-.867,.055).applyQuaternion(a.quaternion).add(a.position);u.y=.002;let h=ve(0,0,0).compose(o.position,o.quaternion,o.scale);h.multiply(ve(u.x,u.y,u.z)).scale(hn(.166,1,.252)),n.setMatrixAt(l,h)}),n.instanceMatrix.needsUpdate=!0}}function Wd(i,t,e){let n=O_(437179),s=new ys,r=new ys,o=new ys,{width:a,depth:c,floor:l}=e,u=(t[0].rail??c/2)-t[0].z,h=H_(s,r,o,e,u,n),{chalk:f,paint:p,metal:g,surface:_}=kd();function m(w,S,A,M,y,D){let C=Ei((a*.5-Math.abs(w))/.36),I=Ei((A+c*.5)/.44),U=.58+.42*Ei((A+c*.5)/c);return A>=u-.29&&S>.04?(.8+.2*Ei(S/.12))*(.66+.34*Ei((l-S)/.47)):y>.93&&S<=.002&&S>-.04?(.48+.52*I)*(.61+.39*C)*U:(.6+.4*Ei((l-.17-S)/.62))*(.66+.34*Ei(S/.51))*U*(D>.64?.76+.24*C:.72+.28*I)}function d(w,S,A,M=!0){let y=t.filter(I=>I.id!==4),D=t.find(I=>I.id===4),C=new ss(w,S,y.length);if(y.forEach((I,U)=>C.setMatrixAt(U,ve(I.x,I.y,I.z))),C.name=A,C.castShadow=M,C.receiveShadow=M,i.add(C),D){let I=w.clone(),U=I.getAttribute("position");for(let P=0;P<U.count;P++){let G=U.getZ(P);U.setZ(P,G-.9*Ei((-G-.17)/(c*.5-.36)))}I.computeBoundingSphere();let B=new re(I,S);B.name=A+" \u2022 central loggia",B.position.set(D.x,D.y,D.z),B.castShadow=B.receiveShadow=M,i.add(B)}return C}d(s.finish(m),f,"Limestone \u2022 fluted columns, architrave and terrace"),d(r.finish(),g,"Forged black iron \u2022 paired scrolls"),d(o.finish(m),p,"French doors and shutters"),d(h.g,h.m,"Paris reflected in glass",!1);let T=X_(i);W_(i,t,e,n,_,T),T.flush();let b=i.children.length,v=()=>{};T.flush("Street.ContactShadows");for(let w of i.children.slice(b))w.userData.street=!0;let E=q_(i);return w=>{v(w),E()}}function Xd(i,t){let e=t.pitch,n=t.floor,s=3*e,r=t.depth,o=[];function a(l,u,h,f,p,g,_,m){let d=new re(new qe(p,g,_),new Ve({color:m,roughness:.82}));return d.name="Plinth."+l,d.position.set(u,h,f),d.castShadow=d.receiveShadow=!0,i.add(d),o.push(d),d}a("Back",0,n/2-.2,-r/2-1.26,s,3*n,.45,11309682);for(let l of[-1,1])a("Return "+l,l*(s/2-.066),n/2-.2,-r/2-.69,.134,3*n,1.17,14203016),a("Rear pilaster "+l,l*(s/2-.105),n/2-.2,-r/2-1.45,.21,3*n,.17,14268554);let c=r+1.84;for(let[l,u,h,f,p]of[["Coping",2*n-.09,.12,.2,13215874],["Frieze",2*n+.12,.2,.23,15453597],["Crown",2*n+.27,.32,.09,16768943],["Flashing",2*n+.34,.34,.052,5525062],["Base",-n-.25,.12,.12,15386775],["Plinth",-n-.385,.2,.17,5524806],["Brass",-n-.482,.225,.026,12355153],["Foot",-n-.57,.29,.15,3157550]])a(l,0,u,-.61,s+h,f,c+h,p);for(let l=-1;l<=1;l++){for(let u of[1,2])a("Band "+l+"-"+u,0,l*n-(u===1?.02:.18),-r/2-1.52,s,u===1?.09:.04,.14,14794897);for(let u=-1;u<=1;u++){let h=l*n+1.66,f=u*e;a("Recess "+l+"-"+u,f,h,-r/2-1.5,3.46,2.54,.042,10060391),a("Panel "+l+"-"+u,f,h,-r/2-1.536,3.25,2.33,.052,13283469)}}return o}var Nt=i=>document.getElementById(i),Al=Nt("stage"),Pn=Al.querySelector("canvas"),vs=[["\u8001\u4EBA\u548C\u7070\u9E3D","\u4E00\u53EA\u9E3D\u5B50\u6536\u8D77\u7FC5\u8180\uFF0C\u843D\u5230\u5DE6\u4E0A\u89D2\u7684\u680F\u6746\u4E0A\u3002\u8001\u4EBA\u6367\u7740\u676F\u5B50\uFF0C\u8F6C\u5934\u671B\u5411\u5B83\u3002","#9d6b42",54],["\u8033\u673A\u91CC\u7684\u8282\u62CD","\u8033\u673A\u9694\u5F00\u4E86\u8857\u4E0A\u7684\u58F0\u97F3\u3002\u7A7F\u6A59\u8272\u7761\u8863\u7684\u821E\u8005\u4E3E\u8D77\u53F3\u624B\uFF0C\u53E6\u4E00\u53EA\u624B\u8FD8\u7AEF\u7740\u5496\u5561\u3002","#e58c1b",139],["\u6668\u95F4\u6765\u7535","\u4E00\u8FB9\u542C\u7535\u8BDD\uFF0C\u4E00\u8FB9\u6CBF\u680F\u6746\u8E31\u6B65\u3002\u8F6C\u52A8\u6A21\u578B\uFF0C\u770B\u770B\u7EFF\u8272\u897F\u88C5\u548C\u624B\u91CC\u90A3\u90E8\u9ED1\u8272\u624B\u673A\u3002","#20724d",266],["\u9694\u58C1\u7684\u95F2\u8C08","\u7EA2\u8272\u548C\u6E56\u84DD\u8272\u7684\u4E0A\u8863\u76F8\u5BF9\u800C\u7ACB\u3002\u4E24\u4EBA\u7684\u89C6\u7EBF\u4EA4\u6C47\u5728\u676F\u5B50\u4E0A\u65B9\u3002","#cd424b",350],["\u4E24\u4E2A\u4EBA\u7684\u5496\u5561","\u9EC4\u8863\u7537\u5B50\u4ECE\u8EAB\u540E\u73AF\u4F4F\u84DD\u88D9\u5973\u5B50\u3002\u628A\u89C6\u89D2\u8F6C\u5411\u4FA7\u9762\uFF0C\u53EF\u4EE5\u770B\u5230\u4E24\u53EA\u767D\u74F7\u676F\u9760\u5728\u4E00\u8D77\u3002","#437ac7",418],["\u753B\u5BB6\u7684\u5DE5\u4F5C\u53F0","\u753B\u7B14\u3001\u8C03\u8272\u677F\u548C\u676F\u5B50\u6324\u5728\u540C\u4E00\u5F20\u6728\u684C\u4E0A\u3002\u62C9\u8FD1\u770B\uFF0C\u753B\u5E03\u4E0A\u521A\u521A\u843D\u4E0B\u51E0\u9053\u9C9C\u8273\u7684\u7B14\u89E6\u3002","#95598a",555],["\u6E05\u6668\u8BFB\u51E0\u9875","\u94F6\u53D1\u8BFB\u8005\u6367\u7740\u6253\u5F00\u7684\u4E66\uFF0C\u5496\u5561\u6401\u5728\u53F3\u624B\u8FB9\u7684\u6276\u680F\u4E0A\u3002\u9ED1\u8272\u5377\u8349\u7EB9\u6CBF\u7740\u94F8\u94C1\u680F\u6746\u91CD\u590D\u3002","#413f40",631],["\u63A2\u8EAB\u95EE\u597D","\u7A7F\u9752\u67E0\u8272\u4E0A\u8863\u7684\u5E74\u8F7B\u4EBA\u5F80\u53F3\u4FA7\u63A2\u8EAB\u3002\u676F\u5B50\u7559\u5728\u680F\u6746\u4E0A\uFF0C\u65C1\u8FB9\u7684\u90BB\u5C45\u6B63\u5411\u4ED6\u6325\u624B\u3002","#9baa28",785],["\u82B1\u88D9\u4E0E\u62DB\u624B","\u53F3\u4E0B\u89D2\u7684\u90BB\u5C45\u7A7F\u7740\u82B1\u88D9\u5B50\uFF0C\u671D\u9694\u58C1\u62AC\u8D77\u624B\u3002\u4ED4\u7EC6\u770B\u88D9\u6446\u4E0A\u7684\u5C0F\u82B1\u548C\u676F\u53E3\u7684\u6DF1\u8272\u5496\u5561\u3002","#c54177",779]],Y_=[0,1,2,6,4,3,5,7,8],Z_=[0,1,2,3,3,4,4,5,6,7,8,0],dr=(...i)=>new z(...i),so=i=>String(i+1).padStart(2,"0"),J_=matchMedia("(prefers-reduced-motion:reduce)").matches,Me=-1,oi=!1,ro=!1,$_=!1,Mn=!1,Yi=0,K_=420,oo=!0,Ce=null,du=0,Ci=document.querySelector("dialog");Nt("help").onclick=()=>Ci.showModal();Nt("close").onclick=()=>Ci.close();Ci.onclick=i=>{i.target===Ci&&Ci.close()};Nt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Nt("full").hidden=!0}};document.fullscreenEnabled||(Nt("full").style.display="none");function qd(){Nt("load").hidden=!1,Nt("load").innerHTML="\u65E0\u6CD5\u542F\u52A8 WebGL 2\u3002\u8BF7\u542F\u7528\u6D4F\u89C8\u5668\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u8BD5\u3002<br><button>\u91CD\u65B0\u52A0\u8F7D</button>",Nt("load").querySelector("button").onclick=()=>location.reload()}function j_(){let i=matchMedia("(pointer:coarse)").matches,t=new cl({canvas:Pn,alpha:!0,antialias:!0,powerPreference:"high-performance"});t.setClearColor(0,0),t.shadowMap.enabled=!1,t.shadowMap.type=fa,t.shadowMap.autoUpdate=!1,t.toneMapping=Ma,t.toneMappingExposure=1.06;let e=new Ws,n=new je(32,1,.02,150),s=new dl(n,Pn);s.minDistance=1.25,s.maxDistance=90,s.enableDamping=!0,s.dampingFactor=.15,pd(s),s.rotateSpeed=.75,dd(e);let r=new Xr(13229050,15778200,1.27),o=new $s(16768953,3.15),a=new $s(16768970,.27);o.position.set(-13,10,16),a.position.set(4,0,2),o.castShadow=!0,o.shadow.mapSize.setScalar(i?1024:2048),Object.assign(o.shadow.camera,{near:.4,far:55,left:-14,right:14,top:12,bottom:-12}),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-13e-5,o.shadow.normalBias=.0038;let c=new rn;c.add(r,o,a),e.add(c);let l=new rn,u=Od(l,Md),h=[...l.children],f=Wd(l,si,Wi),p=l.children.slice(h.length),g=si.map((x,N)=>{let Y=new rn;return Y.name="Balcony "+so(N),e.add(Y),Y}),_=Xd(e,Wi),m=[];for(let x of h){let N=Number(x.name.match(/Character\.(\d+)|^C(\d+)/)?.slice(1).find(Boolean))||12;g[Z_[N-1]].add(x)}let d=si.filter(x=>x.id!==4);for(let x of p)if(!x.userData.street){if(x.name==="Foot contact"||x.name==="Static contact shadows"){m.push(x),e.add(x);continue}x.isInstancedMesh?d.forEach((N,Y)=>{let Q=new re(x.geometry,x.material);Q.name=x.name,Q.matrixAutoUpdate=!1,x.getMatrixAt(Y,Q.matrix),Q.matrixWorldNeedsUpdate=!0,Q.castShadow=x.castShadow,Q.receiveShadow=x.receiveShadow,g[N.id].add(Q)}):g[x.name.startsWith("Prop.")?Number(x.name.split(".")[1])-1:4].add(x)}let T=new Nr(new Br(new qe(Wi.width+.14,Wi.floor-.26,.085)),new qs({color:16743201,depthTest:!1,transparent:!0,opacity:.94,toneMapped:!1}));T.visible=!1,T.renderOrder=120,e.add(T);function b(x){if(Me>=0||x<0){T.visible=!1,G();return}let N=si[x];T.position.set(N.x,N.y+1.68,Wi.depth*.5+.19).add(g[x].position),T.visible=!0,G()}let v=0,E=!1,w=0,S=[];for(let x of Y_){let N=document.createElement("button");N.title=vs[x][0],N.setAttribute("aria-label",so(x)+" "+vs[x][0]),N.innerHTML="<i></i>"+so(x),N.style.setProperty("--swatch",vs[x][2]),N.style.setProperty("--order",x),N.onmouseenter=()=>b(x),N.onmouseleave=()=>b(-1),N.onfocus=()=>b(x),N.onblur=()=>b(-1),N.onclick=()=>Kt(x),Nt("map").append(N),S[x]=N}let A=new qr,M=new vt,y=new z,D=new fn(dr(0,0,1),0),C=1,I=null,U,B=-1,P=0;function G(){oo=!0,P||(P=requestAnimationFrame(L))}function F(){t.shadowMap.needsUpdate=!0,G()}function j(x){$_=x,document.body.classList.toggle("night",x),Nt("sun").setAttribute("aria-pressed",!x),Nt("moon").setAttribute("aria-pressed",x),r.color.setHex(x?9547775:13229050),r.groundColor.setHex(x?8147552:15778200),r.intensity=x?.8:1.27,e.environmentIntensity=x?.095:.24,o.position.set(x?15:-13,x?5:10,16),o.color.setHex(x?16755040:16768953),o.intensity=x?1.82:3.15,a.color.setHex(x?8625658:16768970),a.position.set(x?-5:4,0,2),a.intensity=x?.9:.27,t.toneMappingExposure=x?.87:1.06,F()}function et(){let x=Me>=0;Nt("number").textContent=x?so(Me):"00",Nt("subject").textContent=x?vs[Me][0]:Mn?"\u7ACB\u9762\u62C6\u5206":"\u4E5D\u5EA7\u9633\u53F0",Nt("copy").textContent=x?vs[Me][1]:Mn?"\u4E5D\u4E2A\u5355\u5143\u5DF2\u7ECF\u5206\u79BB\u3002\u8F6C\u52A8\u6A21\u578B\u89C2\u5BDF\u6BCF\u5C42\u7684\u8FDB\u6DF1\u3001\u77F3\u67F1\u548C\u680F\u6746\uFF0C\u70B9\u9009\u4E00\u5EA7\u9633\u53F0\u67E5\u770B\u7EC6\u8282\u3002":"\u6668\u5149\u843D\u5728\u5DF4\u9ECE\u7684\u77F3\u7070\u5CA9\u7ACB\u9762\u4E0A\u3002\u70B9\u9009\u4E00\u6247\u7A97\uFF0C\u770B\u770B\u5341\u4E00\u4F4D\u90BB\u5C45\u600E\u6837\u5F00\u59CB\u65B0\u7684\u4E00\u5929\u3002",S.forEach((N,Y)=>N.setAttribute("aria-pressed",Me===Y)),Nt("all").setAttribute("aria-pressed",!x&&!Mn),Nt("explode").setAttribute("aria-pressed",Mn),Nt("explode").querySelector("span").textContent=Mn?"\u5408\u62E2\u7ACB\u9762":"\u62C6\u5206\u7ACB\u9762",Nt("tour").setAttribute("aria-pressed",oi),Nt("tour").querySelector("span").textContent=oi?"\u6682\u505C\u5BFC\u89C8":"\u81EA\u52A8\u5BFC\u89C8",Nt("tour").querySelector("use").setAttribute("href",oi?"#i-stop":"#i-play")}function V(){g.forEach((N,Y)=>{let Q=si[Y];N.visible=Me<0||Y===Me,N.position.set(Yi*Q.x*.36,Yi*Q.y*.43,Yi*((Y===4?2.1:0)-Q.y*.24))});let x=Me<0&&!Mn&&Yi<.002;for(let N of[..._,...m])N.visible=x;Nt("ground").style.opacity=x?"1":"0",F()}function $(x){K_=x,u(x/30),f(x/30),F()}function nt(x=!1){let N=si[Me],Y=n.aspect;s.minDistance=N?1.72:4.65;let Q=N?dr(N.x,N.y+1.49,.03):dr(0,1.74,-.18),Z=N?dr([.14,-.16,.22,-.22,.23,.29,-.15,.12,-.15][Me],.14,1):dr(Mn?-.38:-.29,Mn?.205:.145,1);v===1&&Z.set(0,.018,1),v===2&&Z.set(1,.26,.89),v===3&&Z.set(.14,1.6,.88),v===3&&Z.multiplyScalar(1.06);let wt=N?Math.max(2.09,2.84/Y):Math.max(Mn?9.85:7.6,(Mn?12.85:9.5)/Y),lt=(v===3?1.1:1)*wt/Math.tan(n.fov*Math.PI/360)+(N?.9:1.26);C=lt;let Ct=Z.normalize().multiplyScalar(lt).add(Q);s.maxDistance=Math.max(45,lt*1.85);let Rt=n.position.clone().sub(s.target),rt=Ct.clone().sub(Q),mt=s.target.clone();Me>=0&&x===!1&&mt.distanceTo(Q)>3.4&&(Rt.copy(rt).multiplyScalar(1.23),mt.copy(Q)),Ce={time:performance.now(),old:mt,initial:Rt,target:Q,goal:rt,start:Yi,end:Mn?1:0,ms:x||J_?0:620},G()}function st(x){E=x,w=0,Nt("spin").setAttribute("aria-pressed",String(x)),Nt("spin").querySelector("span").textContent=x?"\u6682\u505C":"\u81EA\u8F6C",G()}function ht(x){v=x,Nt("angle").querySelector("span").textContent=["\u900F\u89C6","\u6B63\u9762","\u4FA7\u9762","\u4FEF\u89C6"][v],Nt("angle").title="\u5F53\u524D"+["\u900F\u89C6","\u6B63\u9762","\u4FA7\u9762","\u4FEF\u89C6"][v]+"\uFF0C\u70B9\u51FB\u5207\u6362\u89C6\u89D2"}Nt("spin").onclick=()=>{let x=!E;ut(),st(x)},Nt("angle").onclick=()=>{ut(),ht((v+1)%4),nt()};let k=Nt("studioDialog"),W,tt;function pt(x){ut(),St(),W=x?"film":"studio",k.showModal(),k.dataset.loading="true";let N=document.createElement("iframe");N.title="\u5B8C\u6574\u5DE5\u4F5C\u53F0",N.allowFullscreen=!0,N.onload=()=>{if(!k.open)return;let Y=N.contentWindow,Q=Y.screening;if(k.dataset.loading="false",!Q){Nt("pending").textContent="\u5DE5\u4F5C\u53F0\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u8FD4\u56DE\u5C55\u9875\u91CD\u8BD5\u3002",k.dataset.loading="true";return}if(!x&&tt){let{api:Z}=Q;Z.mode(tt.mode),tt.focus>=0&&Z.focus(tt.focus),Z.speed(tt.speed),Z.mute(tt.muted),Z.seek(tt.frame)}N.focus()},N.src="./assets/studio.html?v=1223b"+(x?"#journey":""),k.appendChild(N)}Nt("studio").onclick=()=>pt(!1),Nt("film").onclick=()=>pt(!0),Nt("exitStudio").onclick=()=>k.close(),k.onclose=()=>{let x=k.querySelector("iframe"),N=x?.contentWindow?.screening;N&&(N.api.play(!1),tt={...N.state},N.release()),x?.remove(),Nt(W).focus({preventScroll:!0}),F()};function ut(){E&&st(!1),oi&&(oi=!1,ro=!0,et())}function Dt(x,N=!1){Me=x,Mn=N,ht(0),St(),Me>=0&&(Yi=0),$(x>=0?vs[x][3]:420),et(),V(),nt()}function Kt(x){ut(),ro=!1,Dt(x)}function O(x){Kt(Me<0?x===1?0:8:(Me+x+9)%9)}function ee(){if(oi){ut();return}st(!1),oi=!0,du=performance.now(),Dt(ro&&Me>=0?Me:0),ro=!1}function Bt(){ut(),Ce&&(Yi=Ce.end,s.target.copy(Ce.target),n.position.copy(Ce.goal).add(s.target),Ce=null,V())}function Mt(x){Bt();let N=n.position.clone().sub(s.target);N.setLength(_n.clamp(N.length()*x,s.minDistance,s.maxDistance)),n.position.copy(N).add(s.target),s.update(),G()}function bt(){let x=Al.clientWidth||1,N=Al.clientHeight||1;t.setPixelRatio(Math.min(devicePixelRatio||1,i?1.55:1.8,2e3/Math.max(x,N))),t.setSize(x,N,!1),n.aspect=x/N,n.updateProjectionMatrix(),nt(!0)}function ie(x){if(Me>=0)return-1;let N=Pn.getBoundingClientRect();M.set(2*(x.clientX-N.left)/N.width-1,1-2*(x.clientY-N.top)/N.height),A.setFromCamera(M,n);let Y=1/0,Q=-1;for(let Z of si){let wt=g[Z.id].position;if(D.constant=-wt.z-.55,!A.ray.intersectPlane(D,y))continue;let lt=n.position.distanceTo(y);Math.abs(y.x-wt.x-Z.x)<Wi.pitch*.5&&y.y-wt.y-Z.y>-.2&&y.y-wt.y-Z.y<Wi.floor-.2&&lt<Y&&(Y=lt,Q=Z.id)}return Q}function St(){B>=0&&S[B].classList.remove("hover"),b(-1),B=-1,Nt("tip").hidden=!0,Pn.style.cursor=""}Pn.addEventListener("pointermove",x=>{if(x.buttons||x.pointerType!=="mouse"){St();return}let N=ie(x);if(N!==B&&St(),N<0)return;B=N,b(N),Pn.style.cursor="pointer",S[N].classList.add("hover");let Y=Nt("tip"),Q=Pn.getBoundingClientRect();Y.hidden=!1,Y.textContent=so(N)+"\u3000"+vs[N][0],Y.style.transform="translate("+Math.min(Q.width-Y.offsetWidth,x.clientX-Q.left+15)+"px,"+Math.max(2,x.clientY-Q.top-48)+"px)"}),Pn.addEventListener("pointerleave",St),Pn.addEventListener("pointerdown",x=>{if(x.button!==0||!x.isPrimary){I=null;return}I={x:x.clientX,y:x.clientY,t:performance.now()},St()}),Pn.addEventListener("pointerup",x=>{if(I&&x.isPrimary&&Math.hypot(x.clientX-I.x,x.clientY-I.y)<6&&performance.now()-I.t<450){let N=ie(x);clearTimeout(U),N>=0&&(U=setTimeout(()=>Kt(N),210))}I=null}),Pn.addEventListener("dblclick",()=>{clearTimeout(U),Kt(-1)}),s.addEventListener("start",Bt),s.addEventListener("change",G),Nt("prev").onclick=()=>O(-1),Nt("next").onclick=()=>O(1),Nt("all").onclick=()=>Kt(-1),Nt("reset").onclick=()=>{Kt(-1),j(!1)},Nt("explode").onclick=()=>{ut(),Dt(-1,!Mn)},Nt("tour").onclick=ee,Nt("plus").onclick=()=>Mt(.8),Nt("minus").onclick=()=>Mt(1.25),Nt("sun").onclick=()=>j(!1),Nt("moon").onclick=()=>j(!0),window.addEventListener("keydown",x=>{if(x.ctrlKey||x.altKey||x.metaKey||Ci.open||k.open)return;let N=x.key.toLowerCase(),Y={arrowright:()=>O(1),arrowleft:()=>O(-1),r:Nt("reset").onclick,f:Nt("film").onclick,t:ee,e:Nt("explode").onclick,"+":()=>Mt(.8),"=":()=>Mt(.8),"-":()=>Mt(1.25),0:()=>Kt(-1),escape:()=>Kt(-1),"?":()=>Ci.showModal()}[N];Y?(x.preventDefault(),Y()):/^[1-9]$/.test(N)&&Kt(+N-1)});let Wt=[0,98,211,307,374,519,604,673,741],Re=[87,185,300,366,506,575,658,735,804],xe=-1;function L(x){if(P=0,oi&&!Ci.open){let N=(x-du)/4900;if(N>=1&&(Me===8?(ut(),ro=!1,Dt(-1)):(du=x,Dt(Me+1),N=0)),oi){let Y=Math.floor(_n.lerp(Wt[Me],Re[Me],Math.min(1,N*1.14)));Y!==xe&&($(Y),xe=Y)}}if(Ce){let N=Ce.ms?_n.clamp((x-Ce.time)/Ce.ms,0,1):1,Y=N*N*(3-2*N);s.target.lerpVectors(Ce.old,Ce.target,Y),n.position.lerpVectors(Ce.initial,Ce.goal,Y).add(s.target),Yi=_n.lerp(Ce.start,Ce.end,Y),Ce.start!==Ce.end&&V(),N===1&&(Ce=null),oo=!0}if(E&&!Ce&&!Ci.open&&!k.open){let N=w?Math.min(.1,(x-w)/1e3):0;w=x,n.position.sub(s.target).applyAxisAngle(dr(0,1,0),N*.39).add(s.target),oo=!0}s.update(),oo&&(Ce||fd(s,n,si[Me],Mn),t.render(e,n),oo=!1,Nt("scale").textContent=Math.round(100*C/n.position.distanceTo(s.target))+"%",Nt("load").hidden=!0),(oi||Ce||E)&&!P&&(P=requestAnimationFrame(L))}document.addEventListener("visibilitychange",()=>{document.hidden&&ut()}),Pn.addEventListener("webglcontextlost",x=>{x.preventDefault(),ut(),qd()}),Pn.addEventListener("webglcontextrestored",()=>{F()}),$(420),V(),bt(),et(),new ResizeObserver(bt).observe(Al),requestAnimationFrame(()=>requestAnimationFrame(()=>{let x=()=>{t.shadowMap.enabled=!0,F()};"requestIdleCallback"in window?requestIdleCallback(x,{timeout:1400}):setTimeout(x,250)}))}try{j_()}catch(i){qd(),console.error(i)}})();
