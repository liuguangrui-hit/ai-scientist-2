requestAnimationFrame(()=>requestAnimationFrame(()=>{
(()=>{var Rn=["./assets/0.webp?v=b9415a79de41","./assets/1.webp?v=4244e6e384b1","./assets/2.webp?v=c240031fd247","./assets/3.webp?v=55f6b3fafa23"];/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Xh=0,vl=1,qh=2;var yl=1,To=2,mi=3,Pi=0,pn=1,an=2,xi=0,ds=1,bl=2,Ml=3,Sl=4,Yh=5,$i=100,Zh=101,Jh=102,$h=103,Kh=104,jh=200,Qh=201,eu=202,tu=203,$a=204,Ka=205,nu=206,iu=207,su=208,ru=209,au=210,ou=211,cu=212,lu=213,hu=214,wo=0,Ao=1,Eo=2,ps=3,Co=4,Ro=5,Io=6,Po=7,Lo=0,uu=1,fu=2,Fi=0,du=1,pu=2,mu=3,Do=4,xu=5,gu=6,_u=7;var Tl=300,vs=301,ys=302,Uo=303,No=304,ha=306,fi=1e3,ui=1001,ja=1002,In=1003,vu=1004;var ua=1005;var sn=1006,Fo=1007;var Un=1008;var ri=1009,wl=1010,Al=1011,sr=1012,Bo=1013,rs=1014,ai=1015,bs=1016,Oo=1017,zo=1018,rr=1020,El=35902,Cl=35899,Rl=1021,Il=1022,vn=1023,qs=1026,ar=1027,or=1028,ko=1029,Vo=1030,Go=1031;var Ho=1033,fa=33776,da=33777,pa=33778,ma=33779,Wo=35840,Xo=35841,qo=35842,Yo=35843,Zo=36196,Jo=37492,$o=37496,Ko=37808,jo=37809,Qo=37810,ec=37811,tc=37812,nc=37813,ic=37814,sc=37815,rc=37816,ac=37817,oc=37818,cc=37819,lc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,xc=36285,gc=36286;var Fr=2300,Qa=2301,Ja=2302,ol=2400,cl=2401,ll=2402;var yu=3200,bu=3201;var _c=0,Mu=1,Bi="",Bn="srgb",ms="srgb-linear",Br="linear",Ot="srgb";var fs=7680;var hl=519,Su=512,Tu=513,wu=514,Pl=515,Au=516,Eu=517,Cu=518,Ru=519,ul=35044;var Ll="300 es",ti=2e3,Or=2001;function Dl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=zr("canvas");return i.style.display="block",i}var xh={},Ys=null;function Ul(...i){let e="THREE."+i.shift();Ys?Ys("log",e,...i):console.log(e,...i)}function xt(...i){let e="THREE."+i.shift();Ys?Ys("warn",e,...i):console.warn(e,...i)}function At(...i){let e="THREE."+i.shift();Ys?Ys("error",e,...i):console.error(e,...i)}function Zs(...i){let e=i.join(" ");e in xh||(xh[e]=!0,xt(...i))}function Pu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gh=1234567,Lr=Math.PI/180,Js=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function Nl(i,e){return(i%e+e)%e}function Rf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function If(i,e,t){return i!==e?(t-i)/(e-i):0}function Dr(i,e,t){return(1-t)*i+t*e}function Pf(i,e,t,n){return Dr(i,e,1-Math.exp(-t*n))}function Lf(i,e=1){return e-Math.abs(Nl(i,e*2)-e)}function Df(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Uf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Nf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ff(i,e){return i+Math.random()*(e-i)}function Bf(i){return i*(.5-Math.random())}function Of(i){i!==void 0&&(gh=i);let e=gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zf(i){return i*Lr}function kf(i){return i*Js}function Vf(i){return(i&i-1)===0&&i!==0}function Gf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),p=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*p,o*l);break;case"YZY":i.set(c*p,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*p,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ws(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oi={DEG2RAD:Lr,RAD2DEG:Js,generateUUID:Ms,clamp:Et,euclideanModulo:Nl,mapLinear:Rf,inverseLerp:If,lerp:Dr,damp:Pf,pingpong:Lf,smoothstep:Df,smootherstep:Uf,randInt:Nf,randFloat:Ff,randFloatSpread:Bf,seededRandom:Of,degToRad:zf,radToDeg:kf,isPowerOfTwo:Vf,ceilPowerOfTwo:Gf,floorPowerOfTwo:Hf,setQuaternionFromProperEuler:Wf,normalize:bn,denormalize:Ws},Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==p||l!==d||h!==g){let x=c*p+l*d+h*g+u*_;x<0&&(p=-p,d=-d,g=-g,_=-_,x=-x);let m=1-o;if(x<.9995){let T=Math.acos(x),S=Math.sin(T);m=Math.sin(m*T)/S,o=Math.sin(o*T)/S,c=c*m+p*o,l=l*m+d*o,h=h*m+g*o,u=u*m+_*o}else{c=c*m+p*o,l=l*m+d*o,h=h*m+g*o,u=u*m+_*o;let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],p=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*d-l*p,e[t+1]=c*g+h*p+l*u-o*d,e[t+2]=l*g+h*d+o*p-c*u,e[t+3]=h*g-o*u-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),p=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=p*h*u+l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u+p*d*g;break;case"YZX":this._x=p*h*u+l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u-p*d*g;break;case"XZY":this._x=p*h*u-l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u+p*d*g;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_h.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_h.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nc.copy(this).projectOnVector(e),this.sub(Nc)}reflect(e){return this.sub(Nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nc=new V,_h=new ni,Mt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],_=s[0],x=s[3],m=s[6],T=s[1],S=s[4],A=s[7],L=s[2],E=s[5],U=s[8];return r[0]=a*_+o*T+c*L,r[3]=a*x+o*S+c*E,r[6]=a*m+o*A+c*U,r[1]=l*_+h*T+u*L,r[4]=l*x+h*S+u*E,r[7]=l*m+h*A+u*U,r[2]=p*_+d*T+g*L,r[5]=p*x+d*S+g*E,r[8]=p*m+d*A+g*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,p=o*c-h*r,d=l*r-a*c,g=t*u+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=p*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new Mt,vh=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xf(){let i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ot&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ot&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:e,whitePoint:n,transfer:Br,toXYZ:vh,fromXYZ:yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:vh,fromXYZ:yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),i}var Lt=Xf();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ps,eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=zr("canvas")),Ps.width=e.width,Ps.height=e.height;let s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qf=0,$s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bc(s[a].image)):r.push(Bc(s[a]))}else r=Bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}var Yf=0,Oc=new V,Pn=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=sn,a=Un,o=vn,c=ri,l=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Ms(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Tl;Pn.DEFAULT_ANISOTROPY=1;var Ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],d=c[5],g=c[9],_=c[2],x=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(g+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,A=(d+1)/2,L=(m+1)/2,E=(h+p)/4,U=(u+_)/4,z=(g+x)/4;return S>A&&S>L?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=U/n):A>L?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=E/s,r=z/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=U/r,s=z/r),this.set(n,s,r,t),this}let T=Math.sqrt((x-g)*(x-g)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(T)<.001&&(T=1),this.x=(x-g)/T,this.y=(u-_)/T,this.z=(p-h)/T,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Pn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends to{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kr=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),Ca.subVectors(this.max,Tr),Ls.subVectors(e.a,Tr),Ds.subVectors(e.b,Tr),Us.subVectors(e.c,Tr),Hi.subVectors(Ds,Ls),Wi.subVectors(Us,Ds),cs.subVectors(Ls,Us);let t=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-cs.z,cs.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,cs.z,0,-cs.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-cs.y,cs.x,0];return!zc(t,Ls,Ds,Us,Ca)||(t=[1,0,0,0,1,0,0,0,1],!zc(t,Ls,Ds,Us,Ca))?!1:(Ra.crossVectors(Hi,Wi),t=[Ra.x,Ra.y,Ra.z],zc(t,Ls,Ds,Us,Ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new V,new V,new V,new V,new V,new V,new V,new V],jn=new V,Ea=new Ln,Ls=new V,Ds=new V,Us=new V,Hi=new V,Wi=new V,cs=new V,Tr=new V,Ca=new V,Ra=new V,ls=new V;function zc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ls.fromArray(i,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=e.dot(ls),l=t.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Zf=new Ln,wr=new V,kc=new V,Ki=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(kc)),this.expandByPoint(wr.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=new V,Vc=new V,Ia=new V,Xi=new V,Gc=new V,Pa=new V,Hc=new V,Vr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vc.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Vc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ia),o=Xi.dot(this.direction),c=-Xi.dot(Ia),l=Xi.lengthSq(),h=Math.abs(1-a*a),u,p,d,g;if(h>0)if(u=a*c-o,p=a*o-c,g=r*h,u>=0)if(p>=-g)if(p<=g){let _=1/h;u*=_,p*=_,d=u*(u+a*p+2*o)+p*(a*u+p+2*c)+l}else p=r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vc).addScaledVector(Ia,p),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){Gc.subVectors(t,e),Pa.subVectors(n,e),Hc.crossVectors(Gc,Pa);let a=this.direction.dot(Hc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xi.subVectors(this.origin,e);let c=o*this.direction.dot(Pa.crossVectors(Xi,Pa));if(c<0)return null;let l=o*this.direction.dot(Gc.cross(Xi));if(l<0||c+l>a)return null;let h=-o*Xi.dot(Hc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,p,d,g,_,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,p,d,g,_,x)}set(e,t,n,s,r,a,o,c,l,h,u,p,d,g,_,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=p,m[3]=d,m[7]=g,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=a*h,d=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=p-_*l,t[9]=-o*c,t[2]=_-p*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*h,d=c*u,g=l*h,_=l*u;t[0]=p+_*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=_+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*h,d=c*u,g=l*h,_=l*u;t[0]=p-_*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=_-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*h,d=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=g*l-d,t[8]=p*l+_,t[1]=c*u,t[5]=_*l+p,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,d=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-p*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+g,t[10]=p-_*u}else if(e.order==="XZY"){let p=a*c,d=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+_,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=_*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jf,e,$f)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),qi.crossVectors(n,Nn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),qi.crossVectors(n,Nn)),qi.normalize(),La.crossVectors(Nn,qi),s[0]=qi.x,s[4]=La.x,s[8]=Nn.x,s[1]=qi.y,s[5]=La.y,s[9]=Nn.y,s[2]=qi.z,s[6]=La.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],_=n[6],x=n[10],m=n[14],T=n[3],S=n[7],A=n[11],L=n[15],E=s[0],U=s[4],z=s[8],w=s[12],M=s[1],F=s[5],Z=s[9],H=s[13],se=s[2],ue=s[6],ne=s[10],Re=s[14],$=s[3],me=s[7],fe=s[11],Ue=s[15];return r[0]=a*E+o*M+c*se+l*$,r[4]=a*U+o*F+c*ue+l*me,r[8]=a*z+o*Z+c*ne+l*fe,r[12]=a*w+o*H+c*Re+l*Ue,r[1]=h*E+u*M+p*se+d*$,r[5]=h*U+u*F+p*ue+d*me,r[9]=h*z+u*Z+p*ne+d*fe,r[13]=h*w+u*H+p*Re+d*Ue,r[2]=g*E+_*M+x*se+m*$,r[6]=g*U+_*F+x*ue+m*me,r[10]=g*z+_*Z+x*ne+m*fe,r[14]=g*w+_*H+x*Re+m*Ue,r[3]=T*E+S*M+A*se+L*$,r[7]=T*U+S*F+A*ue+L*me,r[11]=T*z+S*Z+A*ne+L*fe,r[15]=T*w+S*H+A*Re+L*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],d=e[14],g=e[3],_=e[7],x=e[11],m=e[15];return g*(+r*c*u-s*l*u-r*o*p+n*l*p+s*o*d-n*c*d)+_*(+t*c*d-t*l*p+r*a*p-s*a*d+s*l*h-r*c*h)+x*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+m*(-s*o*h-t*c*u+t*o*p+s*a*u-n*a*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],d=e[11],g=e[12],_=e[13],x=e[14],m=e[15],T=u*x*l-_*p*l+_*c*d-o*x*d-u*c*m+o*p*m,S=g*p*l-h*x*l-g*c*d+a*x*d+h*c*m-a*p*m,A=h*_*l-g*u*l+g*o*d-a*_*d-h*o*m+a*u*m,L=g*u*c-h*_*c-g*o*p+a*_*p+h*o*x-a*u*x,E=t*T+n*S+s*A+r*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/E;return e[0]=T*U,e[1]=(_*p*r-u*x*r-_*s*d+n*x*d+u*s*m-n*p*m)*U,e[2]=(o*x*r-_*c*r+_*s*l-n*x*l-o*s*m+n*c*m)*U,e[3]=(u*c*r-o*p*r-u*s*l+n*p*l+o*s*d-n*c*d)*U,e[4]=S*U,e[5]=(h*x*r-g*p*r+g*s*d-t*x*d-h*s*m+t*p*m)*U,e[6]=(g*c*r-a*x*r-g*s*l+t*x*l+a*s*m-t*c*m)*U,e[7]=(a*p*r-h*c*r+h*s*l-t*p*l-a*s*d+t*c*d)*U,e[8]=A*U,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*m-t*u*m)*U,e[10]=(a*_*r-g*o*r+g*n*l-t*_*l-a*n*m+t*o*m)*U,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*U,e[12]=L*U,e[13]=(h*_*s-g*u*s+g*n*p-t*_*p-h*n*x+t*u*x)*U,e[14]=(g*o*s-a*_*s-g*n*c+t*_*c+a*n*x-t*o*x)*U,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*p+t*o*p)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,p=r*l,d=r*h,g=r*u,_=a*h,x=a*u,m=o*u,T=c*l,S=c*h,A=c*u,L=n.x,E=n.y,U=n.z;return s[0]=(1-(_+m))*L,s[1]=(d+A)*L,s[2]=(g-S)*L,s[3]=0,s[4]=(d-A)*E,s[5]=(1-(p+m))*E,s[6]=(x+T)*E,s[7]=0,s[8]=(g+S)*U,s[9]=(x-T)*U,s[10]=(1-(p+_))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),a=Ns.set(s[4],s[5],s[6]).length(),o=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let l=1/r,h=1/a,u=1/o;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===ti)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Or)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),p=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===ti)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Or)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ns=new V,Qn=new kt,Jf=new V(0,0,0),$f=new V(1,1,1),qi=new V,La=new V,Nn=new V,bh=new kt,Mh=new ni,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kf=0,Sh=new V,Fs=new ni,Ei=new kt,Da=new V,Ar=new V,jf=new V,Qf=new ni,Th=new V(1,0,0),wh=new V(0,1,0),Ah=new V(0,0,1),Eh={type:"added"},ed={type:"removed"},Bs={type:"childadded",child:null},Wc={type:"childremoved",child:null},fn=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Xn,n=new ni,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new Mt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Th,e)}rotateY(e){return this.rotateOnAxis(wh,e)}rotateZ(e){return this.rotateOnAxis(Ah,e)}translateOnAxis(e,t){return Sh.copy(e).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Th,e)}translateY(e){return this.translateOnAxis(wh,e)}translateZ(e){return this.translateOnAxis(Ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Ar,Da,this.up):Ei.lookAt(Da,Ar,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ed),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};fn.DEFAULT_UP=new V(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new V,Ci=new V,Xc=new V,Ri=new V,Os=new V,zs=new V,Ch=new V,qc=new V,Yc=new V,Zc=new V,Jc=new Ut,$c=new Ut,Kc=new Ut,Ji=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Ci.subVectors(n,t),Xc.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Ci),c=ei.dot(Xc),l=Ci.dot(Ci),h=Ci.dot(Xc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(l*c-o*h)*p,g=(a*h-o*c)*p;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(o,Ri.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Jc.setScalar(0),$c.setScalar(0),Kc.setScalar(0),Jc.fromBufferAttribute(e,t),$c.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jc,r.x),a.addScaledVector($c,r.y),a.addScaledVector(Kc,r.z),a}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Ci.subVectors(e,t),ei.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ei.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,n),zs.subVectors(r,n),qc.subVectors(e,n);let c=Os.dot(qc),l=zs.dot(qc);if(c<=0&&l<=0)return t.copy(n);Yc.subVectors(e,s);let h=Os.dot(Yc),u=zs.dot(Yc);if(h>=0&&u<=h)return t.copy(s);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Os,a);Zc.subVectors(e,r);let d=Os.dot(Zc),g=zs.dot(Zc);if(g>=0&&d<=g)return t.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(zs,o);let x=h*g-d*u;if(x<=0&&u-h>=0&&d-g>=0)return Ch.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Ch,o);let m=1/(x+_+p);return a=_*m,o=p*m,t.copy(n).addScaledVector(Os,a).addScaledVector(zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var It=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Lt.workingColorSpace){if(e=Nl(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=jc(a,r,e+1/3),this.g=jc(a,r,e),this.b=jc(a,r,e-1/3)}return Lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Bn){function n(r){r!==void 0&&parseFloat(r)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){let n=Lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return Lt.workingToColorSpace(_n.copy(this),e),Math.round(Et(_n.r*255,0,255))*65536+Math.round(Et(_n.g*255,0,255))*256+Math.round(Et(_n.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Bn){Lt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Ua);let n=Dr(Yi.h,Ua.h,t),s=Dr(Yi.s,Ua.s,t),r=Dr(Yi.l,Ua.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new It;It.NAMES=Lu;var td=0,Di=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=ds,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=Ka,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$a&&(n.blendSrc=this.blendSrc),this.blendDst!==Ka&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ji=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new V,Na=new Fe,nd=0,un=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ul,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ws(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ul&&(e.usage=this.usage),e}};var Gr=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hr=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},id=0,Hn=new kt,Qc=new fn,ks=new V,Fn=new Ln,Er=new Ln,hn=new V,Vt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dl(e)?Hr:Gr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Qc.lookAt(e),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Fn.min,Er.min),Fn.expandByPoint(hn),hn.addVectors(Fn.max,Er.max),Fn.expandByPoint(hn)):(Fn.expandByPoint(Er.min),Fn.expandByPoint(Er.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)hn.fromBufferAttribute(o,l),c&&(ks.fromBufferAttribute(e,l),hn.add(ks)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let z=0;z<n.count;z++)o[z]=new V,c[z]=new V;let l=new V,h=new V,u=new V,p=new Fe,d=new Fe,g=new Fe,_=new V,x=new V;function m(z,w,M){l.fromBufferAttribute(n,z),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),p.fromBufferAttribute(r,z),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(p),g.sub(p);let F=1/(d.x*g.y-g.x*d.y);isFinite(F)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(F),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(F),o[z].add(_),o[w].add(_),o[M].add(_),c[z].add(x),c[w].add(x),c[M].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let z=0,w=T.length;z<w;++z){let M=T[z],F=M.start,Z=M.count;for(let H=F,se=F+Z;H<se;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let S=new V,A=new V,L=new V,E=new V;function U(z){L.fromBufferAttribute(s,z),E.copy(L);let w=o[z];S.copy(w),S.sub(L.multiplyScalar(L.dot(w))).normalize(),A.crossVectors(E,w);let F=A.dot(c[z])<0?-1:1;a.setXYZW(z,S.x,S.y,S.z,F)}for(let z=0,w=T.length;z<w;++z){let M=T[z],F=M.start,Z=M.count;for(let H=F,se=F+Z;H<se;H+=3)U(e.getX(H+0)),U(e.getX(H+1)),U(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,u=new V;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),_=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,p=new l.constructor(c.length*h),d=0,g=0;for(let _=0,x=c.length;_<x;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let m=0;m<h;m++)p[g++]=l[d++]}return new un(p,h,u)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let p=l[h],d=e(p,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rh=new kt,hs=new Vr,Fa=new Ki,Ih=new V,Ba=new V,Oa=new V,za=new V,el=new V,ka=new V,Ph=new V,Va=new V,Ft=class extends fn{constructor(e=new Vt,t=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(el.fromBufferAttribute(u,e),a?ka.addScaledVector(el,h):ka.addScaledVector(el.sub(t),h))}t.add(ka)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Fa.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Fa,Ih)===null||hs.origin.distanceToSquared(Ih)>(e.far-e.near)**2))&&(Rh.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Rh),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let x=p[g],m=a[x.materialIndex],T=Math.max(x.start,d.start),S=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let A=T,L=S;A<L;A+=3){let E=o.getX(A),U=o.getX(A+1),z=o.getX(A+2);s=Ga(this,m,e,n,l,h,u,E,U,z),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let x=g,m=_;x<m;x+=3){let T=o.getX(x),S=o.getX(x+1),A=o.getX(x+2);s=Ga(this,a,e,n,l,h,u,T,S,A),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let x=p[g],m=a[x.materialIndex],T=Math.max(x.start,d.start),S=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let A=T,L=S;A<L;A+=3){let E=A,U=A+1,z=A+2;s=Ga(this,m,e,n,l,h,u,E,U,z),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let x=g,m=_;x<m;x+=3){let T=x,S=x+1,A=x+2;s=Ga(this,a,e,n,l,h,u,T,S,A),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function sd(i,e,t,n,s,r,a,o){let c;if(e.side===pn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Pi,o),c===null)return null;Va.copy(o),Va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Va);return l<t.near||l>t.far?null:{distance:l,point:Va.clone(),object:i}}function Ga(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Ba),i.getVertexPosition(c,Oa),i.getVertexPosition(l,za);let h=sd(i,e,t,n,Ba,Oa,za,Ph);if(h){let u=new V;Ji.getBarycoord(Ph,Ba,Oa,za,u),s&&(h.uv=Ji.getInterpolatedAttribute(s,o,c,l,u,new Fe)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,o,c,l,u,new Fe)),a&&(h.normal=Ji.getInterpolatedAttribute(a,o,c,l,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new V,materialIndex:0};Ji.getNormal(Ba,Oa,za,p.normal),h.face=p,h.barycoord=u}return h}var rn=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],p=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function g(_,x,m,T,S,A,L,E,U,z,w){let M=A/U,F=L/z,Z=A/2,H=L/2,se=E/2,ue=U+1,ne=z+1,Re=0,$=0,me=new V;for(let fe=0;fe<ne;fe++){let Ue=fe*F-H;for(let Qe=0;Qe<ue;Qe++){let qe=Qe*M-Z;me[_]=qe*T,me[x]=Ue*S,me[m]=se,l.push(me.x,me.y,me.z),me[_]=0,me[x]=0,me[m]=E>0?1:-1,h.push(me.x,me.y,me.z),u.push(Qe/U),u.push(1-fe/z),Re+=1}}for(let fe=0;fe<z;fe++)for(let Ue=0;Ue<U;Ue++){let Qe=p+Ue+ue*fe,qe=p+Ue+ue*(fe+1),He=p+(Ue+1)+ue*(fe+1),ot=p+(Ue+1)+ue*fe;c.push(Qe,qe,ot),c.push(qe,He,ot),$+=6}o.addGroup(d,$,w),d+=$,p+=Re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=Ss(i[t]);for(let s in n)e[s]=n[s]}return e}function rd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var Du={clone:Ss,merge:yn},ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Wr=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new V,Lh=new Fe,Dh=new Fe,dn=class extends Wr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Lh,Dh),t.subVectors(Dh,Lh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vs=-90,Gs=1,io=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Vs,Gs,e,t);s.layers=this.layers,this.add(s);let r=new dn(Vs,Gs,e,t);r.layers=this.layers,this.add(r);let a=new dn(Vs,Gs,e,t);a.layers=this.layers,this.add(a);let o=new dn(Vs,Gs,e,t);o.layers=this.layers,this.add(o);let c=new dn(Vs,Gs,e,t);c.layers=this.layers,this.add(c);let l=new dn(Vs,Gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xr=class extends Pn{constructor(e=[],t=vs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},so=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:xi});r.uniforms.tEquirect.value=t;let a=new Ft(s,r),o=t.minFilter;return t.minFilter===Un&&(t.minFilter=sn),new io(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Mn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cd={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,n),m=this._getHandJoint(l,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&p>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Qi=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ii=class extends Pn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=In,h=In,u,p){super(null,a,o,c,l,h,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qs=class extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new kt,Uh=new kt,Ha=[],Nh=new Ln,ld=new kt,Cr=new Ft,Rr=new Ki,qr=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ld)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Nh.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Nh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Rr.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),Uh.multiplyMatrices(n,Hs),Cr.matrixWorld=Uh,Cr.raycast(e,Ha);for(let a=0,o=Ha.length;a<o;a++){let c=Ha[a];c.instanceId=r,c.object=this,t.push(c)}Ha.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ii(new Float32Array(s*this.count),s,this.count,or,ai));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tl=new V,hd=new V,ud=new Mt,hi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tl.subVectors(n,t).cross(hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ud.getNormalMatrix(e),s=this.coplanarPoint(tl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new Ki,fd=new Fe(.5,.5),Wa=new V,er=class{constructor(e=new hi,t=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],p=r[6],d=r[7],g=r[8],_=r[9],x=r[10],m=r[11],T=r[12],S=r[13],A=r[14],L=r[15];if(s[0].setComponents(l-a,d-h,m-g,L-T).normalize(),s[1].setComponents(l+a,d+h,m+g,L+T).normalize(),s[2].setComponents(l+o,d+u,m+_,L+S).normalize(),s[3].setComponents(l-o,d-u,m-_,L-S).normalize(),n)s[4].setComponents(c,p,x,A).normalize(),s[5].setComponents(l-c,d-p,m-x,L-A).normalize();else if(s[4].setComponents(l-c,d-p,m-x,L-A).normalize(),t===ti)s[5].setComponents(l+c,d+p,m+x,L+A).normalize();else if(t===Or)s[5].setComponents(c,p,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=fd.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wa.x=s.normal.x>0?e.max.x:e.min.x,Wa.y=s.normal.y>0?e.max.y:e.min.y,Wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yr=class extends Pn{constructor(e,t,n=rs,s,r,a,o=In,c=In,l,h=qs,u=1){if(h!==qs&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zr=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ui=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],g=0,_=[],x=n/2,m=0;T(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(p,3)),this.setAttribute("uv",new _t(d,2));function T(){let A=new V,L=new V,E=0,U=(t-e)/n;for(let z=0;z<=r;z++){let w=[],M=z/r,F=M*(t-e)+e;for(let Z=0;Z<=s;Z++){let H=Z/s,se=H*c+o,ue=Math.sin(se),ne=Math.cos(se);L.x=F*ue,L.y=-M*n+x,L.z=F*ne,u.push(L.x,L.y,L.z),A.set(ue,U,ne).normalize(),p.push(A.x,A.y,A.z),d.push(H,1-M),w.push(g++)}_.push(w)}for(let z=0;z<s;z++)for(let w=0;w<r;w++){let M=_[w][z],F=_[w+1][z],Z=_[w+1][z+1],H=_[w][z+1];(e>0||w!==0)&&(h.push(M,F,H),E+=3),(t>0||w!==r-1)&&(h.push(F,Z,H),E+=3)}l.addGroup(m,E,0),m+=E}function S(A){let L=g,E=new Fe,U=new V,z=0,w=A===!0?e:t,M=A===!0?1:-1;for(let Z=1;Z<=s;Z++)u.push(0,x*M,0),p.push(0,M,0),d.push(.5,.5),g++;let F=g;for(let Z=0;Z<=s;Z++){let se=Z/s*c+o,ue=Math.cos(se),ne=Math.sin(se);U.x=w*ne,U.y=x*M,U.z=w*ue,u.push(U.x,U.y,U.z),p.push(0,M,0),E.x=ue*.5+.5,E.y=ne*.5*M+.5,d.push(E.x,E.y),g++}for(let Z=0;Z<s;Z++){let H=L+Z,se=F+Z;A===!0?h.push(se,se+1,H):h.push(se+1,se,H),z+=3}l.addGroup(m,z,A===!0?1:2),m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Fe:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],o=new V,c=new kt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},tr=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*u+this.aX,l=p*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ro=class extends tr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;p*=h,d*=h,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Xa=new V,nl=new Bl,il=new Bl,sl=new Bl,qn=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Xa.subVectors(s[0],s[1]).add(s[0]),l=Xa);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(p),d),x=Math.pow(p.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),nl.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,_,x),il.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,_,x),sl.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,_,x)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),il.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),sl.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(nl.calc(c),il.calc(c),sl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function dd(i,e){let t=1-i;return t*t*e}function pd(i,e){return 2*(1-i)*i*e}function md(i,e){return i*i*e}function Ur(i,e,t,n){return dd(i,e)+pd(i,t)+md(i,n)}function xd(i,e){let t=1-i;return t*t*t*e}function gd(i,e){let t=1-i;return 3*t*t*i*e}function _d(i,e){return 3*(1-i)*i*i*e}function vd(i,e){return i*i*i*e}function Nr(i,e,t,n,s){return xd(i,e)+gd(i,t)+_d(i,n)+vd(i,s)}var Jr=class extends zn{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(e,s.x,r.x,a.x,o.x),Nr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ao=class extends zn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(e,s.x,r.x,a.x,o.x),Nr(e,s.y,r.y,a.y,o.y),Nr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$r=class extends zn{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends zn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends zn{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jr=class extends zn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y),Ur(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Fh(o,c.x,l.x,h.x,u.x),Fh(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},co=Object.freeze({__proto__:null,ArcCurve:ro,CatmullRomCurve3:qn,CubicBezierCurve:Jr,CubicBezierCurve3:ao,EllipseCurve:tr,LineCurve:$r,LineCurve3:oo,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:jr,SplineCurve:Qr}),lo=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new co[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new co[s.type]().fromJSON(s))}return this}},Sn=class extends lo{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $r(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Kr(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Jr(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s),new Fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new tr(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gt=class extends Sn{constructor(e){super(e),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Sn().fromJSON(s))}return this}};function yd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Uu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=wd(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let p=t;p<s;p+=t){let d=i[p],g=i[p+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ea(r,a,t,o,c,l,0),a}function Uu(i,e,t,n,s){let r;if(s===Fd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Bh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Bh(a/n|0,i[a],i[a+1],r);return r&&nr(r,r.next)&&(na(r),r=r.next),r}function xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(nr(t,t.next)||Yt(t.prev,t,t.next)===0)){if(na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ea(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Id(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Md(i,n,s,r):bd(i)){e.push(c.i,i.i,l.i),na(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Sd(xs(i),e),ea(i,e,t,n,s,r,2)):a===2&&Td(i,e,t,n,s,r):ea(xs(i),e,t,n,s,r,1);break}}}function bd(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),p=Math.max(s,r,a),d=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=d&&Pr(s,o,r,c,a,l,g.x,g.y)&&Yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Md(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Yt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,p=a.y,d=Math.min(o,c,l),g=Math.min(h,u,p),_=Math.max(o,c,l),x=Math.max(h,u,p),m=fl(d,g,e,t,n),T=fl(_,x,e,t,n),S=i.prevZ,A=i.nextZ;for(;S&&S.z>=m&&A&&A.z<=T;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=x&&S!==s&&S!==a&&Pr(o,h,c,u,l,p,S.x,S.y)&&Yt(S.prev,S,S.next)>=0||(S=S.prevZ,A.x>=d&&A.x<=_&&A.y>=g&&A.y<=x&&A!==s&&A!==a&&Pr(o,h,c,u,l,p,A.x,A.y)&&Yt(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=x&&S!==s&&S!==a&&Pr(o,h,c,u,l,p,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;A&&A.z<=T;){if(A.x>=d&&A.x<=_&&A.y>=g&&A.y<=x&&A!==s&&A!==a&&Pr(o,h,c,u,l,p,A.x,A.y)&&Yt(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function Sd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!nr(n,s)&&Fu(n,t,t.next,s)&&ta(n,s)&&ta(s,n)&&(e.push(n.i,t.i,s.i),na(t),na(t.next),t=i=s),t=t.next}while(t!==i);return xs(t)}function Td(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dd(a,o)){let c=Bu(a,o);a=xs(a,a.next),c=xs(c,c.next),ea(a,e,t,n,s,r,0),ea(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function wd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Uu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Ld(l))}s.sort(Ad);for(let r=0;r<s.length;r++)t=Ed(s[r],t);return t}function Ad(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ed(i,e){let t=Cd(i,e);if(!t)return e;let n=Bu(t,i);return xs(n,n.next),xs(t,t.next)}function Cd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(nr(i,t))return t;do{if(nr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Nu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ta(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Rd(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Rd(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function Id(i,e,t,n){let s=i;do s.z===0&&(s.z=fl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pd(s)}function Pd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function fl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ld(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Pr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Nu(i,e,t,n,s,r,a,o)}function Dd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ud(i,e)&&(ta(i,e)&&ta(e,i)&&Nd(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||nr(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function nr(i,e){return i.x===e.x&&i.y===e.y}function Fu(i,e,t,n){let s=Ya(Yt(i,e,t)),r=Ya(Yt(i,e,n)),a=Ya(Yt(t,n,i)),o=Ya(Yt(t,n,e));return!!(s!==r&&a!==o||s===0&&qa(i,t,e)||r===0&&qa(i,n,e)||a===0&&qa(t,i,n)||o===0&&qa(t,e,n))}function qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ya(i){return i>0?1:i<0?-1:0}function Ud(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ta(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function Nd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bu(i,e){let t=dl(i.i,i.x,i.y),n=dl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bh(i,e,t,n){let s=dl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var pl=class{static triangulate(e,t,n=2){return yd(e,t,n)}},On=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Oh(e),zh(n,e);let a=e.length;t.forEach(Oh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,zh(n,t[c]);let o=pl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Oh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var si=class i extends Vt{constructor(e=new Gt([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Bd,S,A=!1,L,E,U,z;m&&(S=m.getSpacedPoints(h),A=!0,p=!1,L=m.computeFrenetFrames(h,!1),E=new V,U=new V,z=new V),p||(x=0,d=0,g=0,_=0);let w=o.extractPoints(l),M=w.shape,F=w.holes;if(!On.isClockWise(M)){M=M.reverse();for(let q=0,y=F.length;q<y;q++){let G=F[q];On.isClockWise(G)&&(F[q]=G.reverse())}}function H(q){let G=10000000000000001e-36,re=q[0];for(let te=1;te<=q.length;te++){let ie=te%q.length,Be=q[ie],Me=Be.x-re.x,Ee=Be.y-re.y,C=Me*Me+Ee*Ee,v=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(re.x),Math.abs(re.y)),X=G*v*v;if(C<=X){q.splice(ie,1),te--;continue}re=Be}}H(M),F.forEach(H);let se=F.length,ue=M;for(let q=0;q<se;q++){let y=F[q];M=M.concat(y)}function ne(q,y,G){return y||At("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(y,G)}let Re=M.length;function $(q,y,G){let re,te,ie,Be=q.x-y.x,Me=q.y-y.y,Ee=G.x-q.x,C=G.y-q.y,v=Be*Be+Me*Me,X=Be*C-Me*Ee;if(Math.abs(X)>Number.EPSILON){let k=Math.sqrt(v),ae=Math.sqrt(Ee*Ee+C*C),j=y.x-Me/k,Ye=y.y+Be/k,Te=G.x-C/ae,De=G.y+Ee/ae,Ve=((Te-j)*C-(De-Ye)*Ee)/(Be*C-Me*Ee);re=j+Be*Ve-q.x,te=Ye+Me*Ve-q.y;let Se=re*re+te*te;if(Se<=2)return new Fe(re,te);ie=Math.sqrt(Se/2)}else{let k=!1;Be>Number.EPSILON?Ee>Number.EPSILON&&(k=!0):Be<-Number.EPSILON?Ee<-Number.EPSILON&&(k=!0):Math.sign(Me)===Math.sign(C)&&(k=!0),k?(re=-Me,te=Be,ie=Math.sqrt(v)):(re=Be,te=Me,ie=Math.sqrt(v/2))}return new Fe(re/ie,te/ie)}let me=[];for(let q=0,y=ue.length,G=y-1,re=q+1;q<y;q++,G++,re++)G===y&&(G=0),re===y&&(re=0),me[q]=$(ue[q],ue[G],ue[re]);let fe=[],Ue,Qe=me.concat();for(let q=0,y=se;q<y;q++){let G=F[q];Ue=[];for(let re=0,te=G.length,ie=te-1,Be=re+1;re<te;re++,ie++,Be++)ie===te&&(ie=0),Be===te&&(Be=0),Ue[re]=$(G[re],G[ie],G[Be]);fe.push(Ue),Qe=Qe.concat(Ue)}let qe;if(x===0)qe=On.triangulateShape(ue,F);else{let q=[],y=[];for(let G=0;G<x;G++){let re=G/x,te=d*Math.cos(re*Math.PI/2),ie=g*Math.sin(re*Math.PI/2)+_;for(let Be=0,Me=ue.length;Be<Me;Be++){let Ee=ne(ue[Be],me[Be],ie);le(Ee.x,Ee.y,-te),re===0&&q.push(Ee)}for(let Be=0,Me=se;Be<Me;Be++){let Ee=F[Be];Ue=fe[Be];let C=[];for(let v=0,X=Ee.length;v<X;v++){let k=ne(Ee[v],Ue[v],ie);le(k.x,k.y,-te),re===0&&C.push(k)}re===0&&y.push(C)}}qe=On.triangulateShape(q,y)}let He=qe.length,ot=g+_;for(let q=0;q<Re;q++){let y=p?ne(M[q],Qe[q],ot):M[q];A?(U.copy(L.normals[0]).multiplyScalar(y.x),E.copy(L.binormals[0]).multiplyScalar(y.y),z.copy(S[0]).add(U).add(E),le(z.x,z.y,z.z)):le(y.x,y.y,0)}for(let q=1;q<=h;q++)for(let y=0;y<Re;y++){let G=p?ne(M[y],Qe[y],ot):M[y];A?(U.copy(L.normals[q]).multiplyScalar(G.x),E.copy(L.binormals[q]).multiplyScalar(G.y),z.copy(S[q]).add(U).add(E),le(z.x,z.y,z.z)):le(G.x,G.y,u/h*q)}for(let q=x-1;q>=0;q--){let y=q/x,G=d*Math.cos(y*Math.PI/2),re=g*Math.sin(y*Math.PI/2)+_;for(let te=0,ie=ue.length;te<ie;te++){let Be=ne(ue[te],me[te],re);le(Be.x,Be.y,u+G)}for(let te=0,ie=F.length;te<ie;te++){let Be=F[te];Ue=fe[te];for(let Me=0,Ee=Be.length;Me<Ee;Me++){let C=ne(Be[Me],Ue[Me],re);A?le(C.x,C.y+S[h-1].y,S[h-1].x+G):le(C.x,C.y,u+G)}}}ee(),ve();function ee(){let q=s.length/3;if(p){let y=0,G=Re*y;for(let re=0;re<He;re++){let te=qe[re];O(te[2]+G,te[1]+G,te[0]+G)}y=h+x*2,G=Re*y;for(let re=0;re<He;re++){let te=qe[re];O(te[0]+G,te[1]+G,te[2]+G)}}else{for(let y=0;y<He;y++){let G=qe[y];O(G[2],G[1],G[0])}for(let y=0;y<He;y++){let G=qe[y];O(G[0]+Re*h,G[1]+Re*h,G[2]+Re*h)}}n.addGroup(q,s.length/3-q,0)}function ve(){let q=s.length/3,y=0;Y(ue,y),y+=ue.length;for(let G=0,re=F.length;G<re;G++){let te=F[G];Y(te,y),y+=te.length}n.addGroup(q,s.length/3-q,1)}function Y(q,y){let G=q.length;for(;--G>=0;){let re=G,te=G-1;te<0&&(te=q.length-1);for(let ie=0,Be=h+x*2;ie<Be;ie++){let Me=Re*ie,Ee=Re*(ie+1),C=y+re+Me,v=y+te+Me,X=y+te+Ee,k=y+re+Ee;W(C,v,X,k)}}}function le(q,y,G){c.push(q),c.push(y),c.push(G)}function O(q,y,G){oe(q),oe(y),oe(G);let re=s.length/3,te=T.generateTopUV(n,s,re-3,re-2,re-1);ce(te[0]),ce(te[1]),ce(te[2])}function W(q,y,G,re){oe(q),oe(y),oe(re),oe(y),oe(G),oe(re);let te=s.length/3,ie=T.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);ce(ie[0]),ce(ie[1]),ce(ie[3]),ce(ie[1]),ce(ie[2]),ce(ie[3])}function oe(q){s.push(c[q*3+0]),s.push(c[q*3+1]),s.push(c[q*3+2])}function ce(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Od(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new co[s.type]().fromJSON(s)),new i(n,e.options)}},Bd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Fe(r,a),new Fe(o,c),new Fe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],p=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Fe(a,1-c),new Fe(l,1-u),new Fe(p,1-g),new Fe(_,1-m)]:[new Fe(o,1-c),new Fe(h,1-u),new Fe(d,1-g),new Fe(x,1-m)]}};function Od(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ni=class i extends Vt{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Et(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new V,p=new Fe,d=new V,g=new V,_=new V,x=0,m=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:x=e[T+1].x-e[T].x,m=e[T+1].y-e[T].y,d.x=m*1,d.y=-x,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:x=e[T+1].x-e[T].x,m=e[T+1].y-e[T].y,d.x=m*1,d.y=-x,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let T=0;T<=t;T++){let S=n+T*h*s,A=Math.sin(S),L=Math.cos(S);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*A,u.y=e[E].y,u.z=e[E].x*L,a.push(u.x,u.y,u.z),p.x=T/t,p.y=E/(e.length-1),o.push(p.x,p.y);let U=c[3*E+0]*A,z=c[3*E+1],w=c[3*E+0]*L;l.push(U,z,w)}}for(let T=0;T<t;T++)for(let S=0;S<e.length-1;S++){let A=S+T*e.length,L=A,E=A+e.length,U=A+e.length+1,z=A+1;r.push(L,E,z),r.push(U,z,E)}this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("uv",new _t(o,2)),this.setAttribute("normal",new _t(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var es=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,p=t/c,d=[],g=[],_=[],x=[];for(let m=0;m<h;m++){let T=m*p-a;for(let S=0;S<l;S++){let A=S*u-r;g.push(A,-T,0),_.push(0,0,1),x.push(S/o),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let T=0;T<o;T++){let S=T+l*m,A=T+l*(m+1),L=T+1+l*(m+1),E=T+1+l*m;d.push(S,A,E),d.push(A,L,E)}this.setIndex(d),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ia=class i extends Vt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,p=(t-e)/s,d=new V,g=new Fe;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){let m=r+x/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=p}for(let _=0;_<s;_++){let x=_*(n+1);for(let m=0;m<n;m++){let T=m+x,S=T,A=T+n+1,L=T+n+2,E=T+1;o.push(S,A,E),o.push(A,L,E)}}this.setIndex(o),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sa=class i extends Vt{constructor(e=new Gt([new Fe(0,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(r,3)),this.setAttribute("uv",new _t(a,2));function l(h){let u=s.length/3,p=h.extractPoints(t),d=p.shape,g=p.holes;On.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,m=g.length;x<m;x++){let T=g[x];On.isClockWise(T)===!0&&(g[x]=T.reverse())}let _=On.triangulateShape(d,g);for(let x=0,m=g.length;x<m;x++){let T=g[x];d=d.concat(T)}for(let x=0,m=d.length;x<m;x++){let T=d[x];s.push(T.x,T.y,0),r.push(0,0,1),a.push(T.x,T.y)}for(let x=0,m=_.length;x<m;x++){let T=_[x],S=T[0]+u,A=T[1]+u,L=T[2]+u;n.push(S,A,L),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return zd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function zd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var gs=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new V,p=new V,d=[],g=[],_=[],x=[];for(let m=0;m<=n;m++){let T=[],S=m/n,A=0;m===0&&a===0?A=.5/t:m===n&&c===Math.PI&&(A=-.5/t);for(let L=0;L<=t;L++){let E=L/t;u.x=-e*Math.cos(s+E*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(s+E*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),x.push(E+A,1-S),T.push(l++)}h.push(T)}for(let m=0;m<n;m++)for(let T=0;T<t;T++){let S=h[m][T+1],A=h[m][T],L=h[m+1][T],E=h[m+1][T+1];(m!==0||a>0)&&d.push(S,A,E),(m!==n-1||c<Math.PI)&&d.push(A,L,E)}this.setIndex(d),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var di=class i extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new V,u=new V,p=new V;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,x=d/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(_),u.y=(e+t*Math.cos(x))*Math.sin(_),u.z=t*Math.sin(x),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,x=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,T=(s+1)*d+g;a.push(_,x,T),a.push(x,m,T)}this.setIndex(a),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pi=class i extends Vt{constructor(e=new jr(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,c=new V,l=new Fe,h=new V,u=[],p=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(p,3)),this.setAttribute("uv",new _t(d,2));function _(){for(let S=0;S<t;S++)x(S);x(r===!1?t:0),T(),m()}function x(S){h=e.getPointAt(S/t,h);let A=a.normals[S],L=a.binormals[S];for(let E=0;E<=s;E++){let U=E/s*Math.PI*2,z=Math.sin(U),w=-Math.cos(U);c.x=w*A.x+z*L.x,c.y=w*A.y+z*L.y,c.z=w*A.z+z*L.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let A=1;A<=s;A++){let L=(s+1)*(S-1)+(A-1),E=(s+1)*S+(A-1),U=(s+1)*S+A,z=(s+1)*(S-1)+A;g.push(L,E,z),g.push(E,U,z)}}function T(){for(let S=0;S<=t;S++)for(let A=0;A<=s;A++)l.x=S/t,l.y=A/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new co[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Yn=class extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ra=class extends Di{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ho=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uo=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Za(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fo=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ol,endingEnd:ol}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cl:r=e,o=2*t-n;break;case ll:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cl:a=e,c=2*n-t;break;case ll:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,x=_*g,m=-p*x+2*p*_-p*g,T=(1+p)*x+(-1.5-2*p)*_+(-.5+p)*g+1,S=(-1-d)*x+(1.5+d)*_+.5*g,A=d*x-d*_;for(let L=0;L!==o;++L)r[L]=m*a[h+L]+T*a[l+L]+S*a[c+L]+A*a[u+L];return r}},po=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*u+a[c+p]*h;return r}},mo=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Za(t,this.TimeBufferType),this.values=Za(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Za(e.times,Array),values:Za(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case Qa:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(At("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(At("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){At("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){At("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&kd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){At("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ja,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,p=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[p+g]||_!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,p=a*n;for(let d=0;d!==n;++d)t[p+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Qa;var ts=class extends kn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Fr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="color";var go=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="number";var _o=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)ni.slerpFlat(r,0,a,l-o,a,l,c);return r}},aa=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends kn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Fr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="vector";var yo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ou=new yo,bo=class{constructor(e){this.manager=e!==void 0?e:Ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=class extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new It(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},oa=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rl=new kt,kh=new V,Vh=new V,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(kh),Vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vh),t.updateMatrixWorld(),rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gh=new kt,Ir=new V,al=new V,ml=class extends Mo{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ir),al.copy(n.position),al.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(al),n.updateMatrixWorld(),s.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh,n.coordinateSystem,n.reversedDepth)}},ca=class extends ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ml}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},is=class extends Wr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xl=class extends Mo{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new xl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var So=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ol="\\[\\]\\.:\\/",Vd=new RegExp("["+Ol+"]","g"),zl="[^"+Ol+"]",Gd="[^"+Ol.replace("\\.","")+"]",Hd=/((?:WC+[\/:])*)/.source.replace("WC",zl),Wd=/(WCOD+)?/.source.replace("WCOD",Gd),Xd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),Yd=new RegExp("^"+Hd+Wd+Xd+qd+"$"),Zd=["material","materials","bones","map"],gl=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vd,"")}static parseTrackName(e){let t=Yd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){At("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){At("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){At("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){At("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){At("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;At("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=gl;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gg=new Float32Array(1);var Hh=new kt,ss=class{constructor(e,t,n=0,s=1/0){this.ray=new Vr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):At("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hh),this}intersectObject(e,t=!0,n=[]){return _l(e,this,n,t),n.sort(Wh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_l(e[s],this,n,t);return n.sort(Wh),n}};function Wh(i,e){return i.distance-e.distance}function _l(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)_l(r[a],e,t,!0)}}function kl(i,e,t,n){let s=Jd(n);switch(t){case Rl:return i*e;case or:return i*e/s.components*s.byteLength;case ko:return i*e/s.components*s.byteLength;case Vo:return i*e*2/s.components*s.byteLength;case Go:return i*e*2/s.components*s.byteLength;case Il:return i*e*3/s.components*s.byteLength;case vn:return i*e*4/s.components*s.byteLength;case Ho:return i*e*4/s.components*s.byteLength;case fa:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:case Yo:return Math.max(i,16)*Math.max(e,8)/4;case Wo:case qo:return Math.max(i,8)*Math.max(e,8)/2;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case uc:case fc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jd(i){switch(i){case ri:case wl:return{byteLength:1,components:1};case sr:case Al:case bs:return{byteLength:2,components:1};case Oo:case zo:return{byteLength:2,components:4};case rs:case Bo:case ai:return{byteLength:4,components:1};case El:case Cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function np(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){let g=u[p],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,u[p]=_)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ap=`#define PI 3.141592653589793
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
} // validated`,Ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#endif`,Jp=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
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
#endif`,t0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,n0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V0=`float getShadowMask() {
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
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
}`,lm=`#if DEPTH_PACKING == 3200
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
}`,hm=`#define DISTANCE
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
}`,um=`#define DISTANCE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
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
}`,mm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,_m=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,ym=`#define MATCAP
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
}`,bm=`#define MATCAP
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
}`,Mm=`#define NORMAL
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
}`,Sm=`#define NORMAL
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
}`,Tm=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Em=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Rm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Um=`uniform float rotation;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:ap,alphatest_fragment:op,alphatest_pars_fragment:cp,aomap_fragment:lp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:fp,begin_vertex:dp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:xp,bumpmap_pars_fragment:gp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:yp,clipping_planes_vertex:bp,color_fragment:Mp,color_pars_fragment:Sp,color_pars_vertex:Tp,color_vertex:wp,common:Ap,cube_uv_reflection_fragment:Ep,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Rp,displacementmap_vertex:Ip,emissivemap_fragment:Pp,emissivemap_pars_fragment:Lp,colorspace_fragment:Dp,colorspace_pars_fragment:Up,envmap_fragment:Np,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Bp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:Jp,envmap_vertex:zp,fog_vertex:kp,fog_pars_vertex:Vp,fog_fragment:Gp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Xp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:Yp,lights_pars_begin:Zp,lights_toon_fragment:$p,lights_toon_pars_fragment:Kp,lights_phong_fragment:jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:e0,lights_physical_pars_fragment:t0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:a0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:c0,map_fragment:l0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:f0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:x0,morphnormal_vertex:g0,morphtarget_pars_vertex:_0,morphtarget_vertex:v0,normal_fragment_begin:y0,normal_fragment_maps:b0,normal_pars_fragment:M0,normal_pars_vertex:S0,normal_vertex:T0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:R0,opaque_fragment:I0,packing:P0,premultiplied_alpha_fragment:L0,project_vertex:D0,dithering_fragment:U0,dithering_pars_fragment:N0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:z0,shadowmap_vertex:k0,shadowmask_pars_fragment:V0,skinbase_vertex:G0,skinning_pars_vertex:H0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:J0,transmission_fragment:$0,transmission_pars_fragment:K0,uv_pars_fragment:j0,uv_pars_vertex:Q0,uv_vertex:em,worldpos_vertex:tm,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:am,cube_frag:om,depth_vert:cm,depth_frag:lm,distanceRGBA_vert:hm,distanceRGBA_frag:um,equirect_vert:fm,equirect_frag:dm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:xm,meshbasic_frag:gm,meshlambert_vert:_m,meshlambert_frag:vm,meshmatcap_vert:ym,meshmatcap_frag:bm,meshnormal_vert:Mm,meshnormal_frag:Sm,meshphong_vert:Tm,meshphong_frag:wm,meshphysical_vert:Am,meshphysical_frag:Em,meshtoon_vert:Cm,meshtoon_frag:Rm,points_vert:Im,points_frag:Pm,shadow_vert:Lm,shadow_frag:Dm,sprite_vert:Um,sprite_frag:Nm},Ke={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},gi={basic:{uniforms:yn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:yn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new It(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:yn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:yn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:yn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new It(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:yn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:yn([Ke.points,Ke.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:yn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:yn([Ke.common,Ke.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:yn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:yn([Ke.sprite,Ke.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:yn([Ke.common,Ke.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:yn([Ke.lights,Ke.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};gi.physical={uniforms:yn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var vc={r:0,b:0,g:0},Ts=new Xn,Fm=new kt;function Bm(i,e,t,n,s,r,a){let o=new It(0),c=r===!0?0:1,l,h,u=null,p=0,d=null;function g(S){let A=S.isScene===!0?S.background:null;return A&&A.isTexture&&(A=(S.backgroundBlurriness>0?t:e).get(A)),A}function _(S){let A=!1,L=g(S);L===null?m(o,c):L&&L.isColor&&(m(L,1),A=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,A){let L=g(A);L&&(L.isCubeTexture||L.mapping===ha)?(h===void 0&&(h=new Ft(new rn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Ss(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,U,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ts.copy(A.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(Ts)),h.material.toneMapped=Lt.getTransfer(L.colorSpace)!==Ot,(u!==L||p!==L.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,p=L.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new Ft(new es(2,2),new Dn({name:"BackgroundMaterial",uniforms:Ss(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Lt.getTransfer(L.colorSpace)!==Ot,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||p!==L.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=L,p=L.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,A){S.getRGB(vc,Fl(i)),n.buffers.color.setClear(vc.r,vc.g,vc.b,A,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,A=1){o.set(S),c=A,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(o,c)},render:_,addToRenderList:x,dispose:T}}function Om(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(M,F,Z,H,se){let ue=!1,ne=u(H,Z,F);r!==ne&&(r=ne,l(r.object)),ue=d(M,H,Z,se),ue&&g(M,H,Z,se),se!==null&&e.update(se,i.ELEMENT_ARRAY_BUFFER),(ue||a)&&(a=!1,A(M,F,Z,H),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,F,Z){let H=Z.wireframe===!0,se=n[M.id];se===void 0&&(se={},n[M.id]=se);let ue=se[F.id];ue===void 0&&(ue={},se[F.id]=ue);let ne=ue[H];return ne===void 0&&(ne=p(c()),ue[H]=ne),ne}function p(M){let F=[],Z=[],H=[];for(let se=0;se<t;se++)F[se]=0,Z[se]=0,H[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Z,attributeDivisors:H,object:M,attributes:{},index:null}}function d(M,F,Z,H){let se=r.attributes,ue=F.attributes,ne=0,Re=Z.getAttributes();for(let $ in Re)if(Re[$].location>=0){let fe=se[$],Ue=ue[$];if(Ue===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(Ue=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(Ue=M.instanceColor)),fe===void 0||fe.attribute!==Ue||Ue&&fe.data!==Ue.data)return!0;ne++}return r.attributesNum!==ne||r.index!==H}function g(M,F,Z,H){let se={},ue=F.attributes,ne=0,Re=Z.getAttributes();for(let $ in Re)if(Re[$].location>=0){let fe=ue[$];fe===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor));let Ue={};Ue.attribute=fe,fe&&fe.data&&(Ue.data=fe.data),se[$]=Ue,ne++}r.attributes=se,r.attributesNum=ne,r.index=H}function _(){let M=r.newAttributes;for(let F=0,Z=M.length;F<Z;F++)M[F]=0}function x(M){m(M,0)}function m(M,F){let Z=r.newAttributes,H=r.enabledAttributes,se=r.attributeDivisors;Z[M]=1,H[M]===0&&(i.enableVertexAttribArray(M),H[M]=1),se[M]!==F&&(i.vertexAttribDivisor(M,F),se[M]=F)}function T(){let M=r.newAttributes,F=r.enabledAttributes;for(let Z=0,H=F.length;Z<H;Z++)F[Z]!==M[Z]&&(i.disableVertexAttribArray(Z),F[Z]=0)}function S(M,F,Z,H,se,ue,ne){ne===!0?i.vertexAttribIPointer(M,F,Z,se,ue):i.vertexAttribPointer(M,F,Z,H,se,ue)}function A(M,F,Z,H){_();let se=H.attributes,ue=Z.getAttributes(),ne=F.defaultAttributeValues;for(let Re in ue){let $=ue[Re];if($.location>=0){let me=se[Re];if(me===void 0&&(Re==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),Re==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),me!==void 0){let fe=me.normalized,Ue=me.itemSize,Qe=e.get(me);if(Qe===void 0)continue;let qe=Qe.buffer,He=Qe.type,ot=Qe.bytesPerElement,ee=He===i.INT||He===i.UNSIGNED_INT||me.gpuType===Bo;if(me.isInterleavedBufferAttribute){let ve=me.data,Y=ve.stride,le=me.offset;if(ve.isInstancedInterleavedBuffer){for(let O=0;O<$.locationSize;O++)m($.location+O,ve.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let O=0;O<$.locationSize;O++)x($.location+O);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let O=0;O<$.locationSize;O++)S($.location+O,Ue/$.locationSize,He,fe,Y*ot,(le+Ue/$.locationSize*O)*ot,ee)}else{if(me.isInstancedBufferAttribute){for(let ve=0;ve<$.locationSize;ve++)m($.location+ve,me.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ve=0;ve<$.locationSize;ve++)x($.location+ve);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let ve=0;ve<$.locationSize;ve++)S($.location+ve,Ue/$.locationSize,He,fe,Ue*ot,Ue/$.locationSize*ve*ot,ee)}}else if(ne!==void 0){let fe=ne[Re];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv($.location,fe);break;case 3:i.vertexAttrib3fv($.location,fe);break;case 4:i.vertexAttrib4fv($.location,fe);break;default:i.vertexAttrib1fv($.location,fe)}}}}T()}function L(){z();for(let M in n){let F=n[M];for(let Z in F){let H=F[Z];for(let se in H)h(H[se].object),delete H[se];delete F[Z]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let F=n[M.id];for(let Z in F){let H=F[Z];for(let se in H)h(H[se].object),delete H[se];delete F[Z]}delete n[M.id]}function U(M){for(let F in n){let Z=n[F];if(Z[M.id]===void 0)continue;let H=Z[M.id];for(let se in H)h(H[se].object),delete H[se];delete Z[M.id]}}function z(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:U,initAttributes:_,enableAttribute:x,disableUnusedAttributes:T}}function zm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*p[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function km(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==vn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let z=U===bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==ri&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==ai&&!z)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(xt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:A,vertexTextures:L,maxSamples:E}}function Vm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hi,o=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let g=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):l();else{let T=r?0:n,S=T*4,A=m.clippingState||null;c.value=A,A=h(g,p,S,d);for(let L=0;L!==S;++L)A[L]=t[L];m.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,d,g){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=c.value,g!==!0||x===null){let m=d+_*4,T=p.matrixWorldInverse;o.getNormalMatrix(T),(x===null||x.length<m)&&(x=new Float32Array(m));for(let S=0,A=d;S!==_;++S,A+=4)a.copy(u[S]).applyMatrix4(T,o),a.normal.toArray(x,A),x[A+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function Gm(i){let e=new WeakMap;function t(a,o){return o===Uo?a.mapping=vs:o===No&&(a.mapping=ys),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Uo||o===No)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new so(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var as=4,zu=[.125,.215,.35,.446,.526,.582],As=20,Hm=256,xa=new is,ku=new It,Vl=null,Gl=0,Hl=0,Wl=!1,Wm=new V,hr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Wm}=r;Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Gl,Hl),this._renderer.xr.enabled=Wl,e.scissorTest=!1,cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:bs,format:vn,colorSpace:ms,depthBuffer:!1},s=Vu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Xm(r)),this._blurMaterial=Ym(r,e,t),this._ggxMaterial=qm(r,e,t)}return s}_compileMaterial(e){let t=new Ft(new Vt,e);this._renderer.compile(t,xa)}_sceneToCubeUV(e,t,n,s,r){let c=new dn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(ku),u.toneMapping=Fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ft(new rn,new ji({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,x=_.material,m=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,m=!0):(x.color.copy(ku),m=!0);for(let S=0;S<6;S++){let A=S%3;A===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):A===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let L=this._cubeSize;cr(s,A*L,S>2?L:0,L,L),u.setRenderTarget(s),m&&u.render(_,c),u.render(e,c)}u.toneMapping=d,u.autoClear=p,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===vs||e.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;cr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,xa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),p=.05+l*.95,d=u*p,{_lodMax:g}=this,_=this._sizeLods[n],x=3*_*(n>g-as?n-g+as:0),m=4*(this._cubeSize-_);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=g-t,cr(r,x,m,3*_,2*_),s.setRenderTarget(r),s.render(o,xa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,cr(e,x,m,3*_,2*_),s.setRenderTarget(e),s.render(o,xa)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&At("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=l;let p=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*As-1),_=r/g,x=isFinite(r)?1+Math.floor(h*_):As;x>As&&xt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${As}`);let m=[],T=0;for(let U=0;U<As;++U){let z=U/_,w=Math.exp(-z*z/2);m.push(w),U===0?T+=w:U<x&&(T+=2*w)}for(let U=0;U<m.length;U++)m[U]=m[U]/T;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=m,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-n;let A=this._sizeLods[s],L=3*A*(s>S-as?s-S+as:0),E=4*(this._cubeSize-A);cr(t,L,E,3*A,2*A),c.setRenderTarget(t),c.render(u,xa)}};function Xm(i){let e=[],t=[],n=[],s=i,r=i-as+1+zu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-as?c=zu[a-i+as-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,x=2,m=1,T=new Float32Array(_*g*d),S=new Float32Array(x*g*d),A=new Float32Array(m*g*d);for(let E=0;E<d;E++){let U=E%3*2/3-1,z=E>2?0:-1,w=[U,z,0,U+2/3,z,0,U+2/3,z+1,0,U,z,0,U+2/3,z+1,0,U,z+1,0];T.set(w,_*g*E),S.set(p,x*g*E);let M=[E,E,E,E,E,E];A.set(M,m*g*E)}let L=new Vt;L.setAttribute("position",new un(T,_)),L.setAttribute("uv",new un(S,x)),L.setAttribute("faceIndex",new un(A,m)),n.push(new Ft(L,null)),s>as&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Vu(i,e,t){let n=new Wn(i,e,t);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function qm(i,e,t){return new Dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Hm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Mc(),fragmentShader:`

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

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ym(i,e,t){let n=new Float32Array(As),s=new V(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Gu(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Hu(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Mc(){return`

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
	`}function Zm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Uo||c===No,h=c===vs||c===ys;if(l||h){let u=e.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new hr(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new hr(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Jm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zs("WebGLRenderer: "+n+" extension not supported."),s}}}function $m(i,e,t,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function l(u){let p=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let T=d.array;_=d.version;for(let S=0,A=T.length;S<A;S+=3){let L=T[S+0],E=T[S+1],U=T[S+2];p.push(L,E,E,U,U,L)}}else if(g!==void 0){let T=g.array;_=g.version;for(let S=0,A=T.length/3-1;S<A;S+=3){let L=S+0,E=S+1,U=S+2;p.push(L,E,E,U,U,L)}}else return;let x=new(Dl(p)?Hr:Gr)(p,1);x.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,x)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Km(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function l(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*a,g),t.update(d,n,g))}function h(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let x=0;for(let m=0;m<g;m++)x+=d[m];t.update(x,n,1)}function u(p,d,g,_){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<p.length;m++)l(p[m]/a,d[m],_[m]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,_,0,g);let m=0;for(let T=0;T<g;T++)m+=d[T]*_[T];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:At("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qm(i,e,t){let n=new WeakMap,s=new Ut;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let w=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let A=o.attributes.position.count*S,L=1;A>e.maxTextureSize&&(L=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let E=new Float32Array(A*L*4*u),U=new kr(E,A,L,u);U.type=ai,U.needsUpdate=!0;let z=S*4;for(let M=0;M<u;M++){let F=x[M],Z=m[M],H=T[M],se=A*L*4*M;for(let ue=0;ue<F.count;ue++){let ne=ue*z;d===!0&&(s.fromBufferAttribute(F,ue),E[se+ne+0]=s.x,E[se+ne+1]=s.y,E[se+ne+2]=s.z,E[se+ne+3]=0),g===!0&&(s.fromBufferAttribute(Z,ue),E[se+ne+4]=s.x,E[se+ne+5]=s.y,E[se+ne+6]=s.z,E[se+ne+7]=0),_===!0&&(s.fromBufferAttribute(H,ue),E[se+ne+8]=s.x,E[se+ne+9]=s.y,E[se+ne+10]=s.z,E[se+ne+11]=H.itemSize===4?s.w:1)}}p={count:u,texture:U,size:new Fe(A,L)},n.set(o,p),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function ex(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var lf=new Pn,Wu=new Yr(1,1),hf=new kr,uf=new no,ff=new Xr,Xu=[],qu=[],Yu=new Float32Array(16),Zu=new Float32Array(9),Ju=new Float32Array(4);function ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sc(i,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),cn(t,n)}}function ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;Zu.set(n),i.uniformMatrix3fv(this.addr,!1,Zu),cn(t,n)}}function ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(on(t,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),cn(t,n)}}function cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wu.compareFunction=Pl,r=Wu):r=lf,t.setTexture2D(e||r,s)}function gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||uf,s)}function _x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ff,s)}function vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hf,s)}function yx(i){switch(i){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return cx;case 35667:case 35671:return lx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return vx}}function bx(i,e){i.uniform1fv(this.addr,e)}function Mx(i,e){let t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function Sx(i,e){let t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function Tx(i,e){let t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function wx(i,e){let t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ax(i,e){let t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ex(i,e){let t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cx(i,e){i.uniform1iv(this.addr,e)}function Rx(i,e){i.uniform2iv(this.addr,e)}function Ix(i,e){i.uniform3iv(this.addr,e)}function Px(i,e){i.uniform4iv(this.addr,e)}function Lx(i,e){i.uniform1uiv(this.addr,e)}function Dx(i,e){i.uniform2uiv(this.addr,e)}function Ux(i,e){i.uniform3uiv(this.addr,e)}function Nx(i,e){i.uniform4uiv(this.addr,e)}function Fx(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||lf,r[a])}function Bx(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||uf,r[a])}function Ox(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ff,r[a])}function zx(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hf,r[a])}function kx(i){switch(i){case 5126:return bx;case 35664:return Mx;case 35665:return Sx;case 35666:return Tx;case 35674:return wx;case 35675:return Ax;case 35676:return Ex;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Ix;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Dx;case 36295:return Ux;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return zx}}var ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yx(t.type)}},Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kx(t.type)}},Zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Xl=/(\w+)(\])?(\[|\.)?/g;function $u(i,e){i.seq.push(e),i.map[e.id]=e}function Vx(i,e,t){let n=i.name,s=n.length;for(Xl.lastIndex=0;;){let r=Xl.exec(n),a=Xl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){$u(t,l===void 0?new ql(o,i,e):new Yl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Zl(o),$u(t,u)),t=u}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Vx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ku(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gx=37297,Hx=0;function Wx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ju=new Mt;function Xx(i){Lt._getMatrix(ju,Lt.workingColorSpace,i);let e=`mat3( ${ju.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(i)){case Br:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Wx(i.getShaderSource(e),o)}else return r}function qx(i,e){let t=Xx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yx(i,e){let t;switch(e){case du:t="Linear";break;case pu:t="Reinhard";break;case mu:t="Cineon";break;case Do:t="ACESFilmic";break;case gu:t="AgX";break;case _u:t="Neutral";break;case xu:t="Custom";break;default:xt("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new V;function Zx(){Lt.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function $x(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ga(i){return i!==""}function ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(i){return i.replace(jx,eg)}var Qx=new Map;function eg(i,e){let t=Tt[e];if(t===void 0){let n=Qx.get(e);if(n!==void 0)t=Tt[n],xt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Jl(t)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(i){return i.replace(tg,ng)}function ng(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ig(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===To?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function sg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case ys:e="ENVMAP_TYPE_CUBE";break;case ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ys:e="ENVMAP_MODE_REFRACTION";break}return e}function ag(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lo:e="ENVMAP_BLENDING_MULTIPLY";break;case uu:e="ENVMAP_BLENDING_MIX";break;case fu:e="ENVMAP_BLENDING_ADD";break}return e}function og(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ig(t),l=sg(t),h=rg(t),u=ag(t),p=og(t),d=Jx(t),g=$x(r),_=s.createProgram(),x,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ga).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ga).join(`
`),m.length>0&&(m+=`
`)):(x=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),m=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?Yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,qx("linearToOutputTexel",t.outputColorSpace),Zx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),a=Jl(a),a=ef(a,t),a=tf(a,t),o=Jl(o),o=ef(o,t),o=tf(o,t),a=nf(a),o=nf(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=T+x+a,A=T+m+o,L=Ku(s,s.VERTEX_SHADER,S),E=Ku(s,s.FRAGMENT_SHADER,A);s.attachShader(_,L),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function U(F){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(L)||"",se=s.getShaderInfoLog(E)||"",ue=Z.trim(),ne=H.trim(),Re=se.trim(),$=!0,me=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,E);else{let fe=Qu(s,L,"vertex"),Ue=Qu(s,E,"fragment");At("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ue+`
`+fe+`
`+Ue)}else ue!==""?xt("WebGLProgram: Program Info Log:",ue):(ne===""||Re==="")&&(me=!1);me&&(F.diagnostics={runnable:$,programLog:ue,vertexShader:{log:ne,prefix:x},fragmentShader:{log:Re,prefix:m}})}s.deleteShader(L),s.deleteShader(E),z=new lr(s,_),w=Kx(s,_)}let z;this.getUniforms=function(){return z===void 0&&U(this),z};let w;this.getAttributes=function(){return w===void 0&&U(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Gx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=E,this}var lg=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kl(e),t.set(e,n)),n}},Kl=class{constructor(e){this.id=lg++,this.code=e,this.usedTimes=0}};function hg(i,e,t,n,s,r,a){let o=new Ks,c=new $l,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function x(w,M,F,Z,H){let se=Z.fog,ue=H.geometry,ne=w.isMeshStandardMaterial?Z.environment:null,Re=(w.isMeshStandardMaterial?t:e).get(w.envMap||ne),$=Re&&Re.mapping===ha?Re.image.height:null,me=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&xt("WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let fe=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Ue=fe!==void 0?fe.length:0,Qe=0;ue.morphAttributes.position!==void 0&&(Qe=1),ue.morphAttributes.normal!==void 0&&(Qe=2),ue.morphAttributes.color!==void 0&&(Qe=3);let qe,He,ot,ee;if(me){let bt=gi[me];qe=bt.vertexShader,He=bt.fragmentShader}else qe=w.vertexShader,He=w.fragmentShader,c.update(w),ot=c.getVertexShaderID(w),ee=c.getFragmentShaderID(w);let ve=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),le=H.isInstancedMesh===!0,O=H.isBatchedMesh===!0,W=!!w.map,oe=!!w.matcap,ce=!!Re,q=!!w.aoMap,y=!!w.lightMap,G=!!w.bumpMap,re=!!w.normalMap,te=!!w.displacementMap,ie=!!w.emissiveMap,Be=!!w.metalnessMap,Me=!!w.roughnessMap,Ee=w.anisotropy>0,C=w.clearcoat>0,v=w.dispersion>0,X=w.iridescence>0,k=w.sheen>0,ae=w.transmission>0,j=Ee&&!!w.anisotropyMap,Ye=C&&!!w.clearcoatMap,Te=C&&!!w.clearcoatNormalMap,De=C&&!!w.clearcoatRoughnessMap,Ve=X&&!!w.iridescenceMap,Se=X&&!!w.iridescenceThicknessMap,Pe=k&&!!w.sheenColorMap,nt=k&&!!w.sheenRoughnessMap,et=!!w.specularMap,Oe=!!w.specularColorMap,je=!!w.specularIntensityMap,N=ae&&!!w.transmissionMap,Ge=ae&&!!w.thicknessMap,ke=!!w.gradientMap,Ne=!!w.alphaMap,Ce=w.alphaTest>0,pe=!!w.alphaHash,Xe=!!w.extensions,st=Fi;w.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(st=i.toneMapping);let yt={shaderID:me,shaderType:w.type,shaderName:w.name,vertexShader:qe,fragmentShader:He,defines:w.defines,customVertexShaderID:ot,customFragmentShaderID:ee,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:O,batchingColor:O&&H._colorsTexture!==null,instancing:le,instancingColor:le&&H.instanceColor!==null,instancingMorph:le&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:ms,alphaToCoverage:!!w.alphaToCoverage,map:W,matcap:oe,envMap:ce,envMapMode:ce&&Re.mapping,envMapCubeUVHeight:$,aoMap:q,lightMap:y,bumpMap:G,normalMap:re,displacementMap:p&&te,emissiveMap:ie,normalMapObjectSpace:re&&w.normalMapType===Mu,normalMapTangentSpace:re&&w.normalMapType===_c,metalnessMap:Be,roughnessMap:Me,anisotropy:Ee,anisotropyMap:j,clearcoat:C,clearcoatMap:Ye,clearcoatNormalMap:Te,clearcoatRoughnessMap:De,dispersion:v,iridescence:X,iridescenceMap:Ve,iridescenceThicknessMap:Se,sheen:k,sheenColorMap:Pe,sheenRoughnessMap:nt,specularMap:et,specularColorMap:Oe,specularIntensityMap:je,transmission:ae,transmissionMap:N,thicknessMap:Ge,gradientMap:ke,opaque:w.transparent===!1&&w.blending===ds&&w.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Ce,alphaHash:pe,combine:w.combine,mapUv:W&&_(w.map.channel),aoMapUv:q&&_(w.aoMap.channel),lightMapUv:y&&_(w.lightMap.channel),bumpMapUv:G&&_(w.bumpMap.channel),normalMapUv:re&&_(w.normalMap.channel),displacementMapUv:te&&_(w.displacementMap.channel),emissiveMapUv:ie&&_(w.emissiveMap.channel),metalnessMapUv:Be&&_(w.metalnessMap.channel),roughnessMapUv:Me&&_(w.roughnessMap.channel),anisotropyMapUv:j&&_(w.anisotropyMap.channel),clearcoatMapUv:Ye&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Te&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:nt&&_(w.sheenRoughnessMap.channel),specularMapUv:et&&_(w.specularMap.channel),specularColorMapUv:Oe&&_(w.specularColorMap.channel),specularIntensityMapUv:je&&_(w.specularIntensityMap.channel),transmissionMapUv:N&&_(w.transmissionMap.channel),thicknessMapUv:Ge&&_(w.thicknessMap.channel),alphaMapUv:Ne&&_(w.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(re||Ee),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!ue.attributes.uv&&(W||Ne),fog:!!se,useFog:w.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:H.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Qe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:W&&w.map.isVideoTexture===!0&&Lt.getTransfer(w.map.colorSpace)===Ot,decodeVideoTextureEmissive:ie&&w.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(w.emissiveMap.colorSpace)===Ot,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===an,flipSided:w.side===pn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&w.extensions.multiDraw===!0||O)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function m(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)M.push(F),M.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(T(M,w),S(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function T(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function S(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function A(w){let M=g[w.type],F;if(M){let Z=gi[M];F=Du.clone(Z.uniforms)}else F=w.uniforms;return F}function L(w,M){let F;for(let Z=0,H=h.length;Z<H;Z++){let se=h[Z];if(se.cacheKey===M){F=se,++F.usedTimes;break}}return F===void 0&&(F=new cg(i,M,w,r),h.push(F)),F}function E(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function U(w){c.remove(w)}function z(){c.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:A,acquireProgram:L,releaseProgram:E,releaseShaderCache:U,programs:h,dispose:z}}function ug(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function af(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,p,d,g,_,x){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:x},i[e]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=x),e++,m}function o(u,p,d,g,_,x){let m=a(u,p,d,g,_,x);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(u,p,d,g,_,x){let m=a(u,p,d,g,_,x);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,p){t.length>1&&t.sort(u||fg),n.length>1&&n.sort(p||rf),s.length>1&&s.sort(p||rf)}function h(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function dg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new af,i.set(n,[a])):s>=r.length?(a=new af,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function pg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new It};break;case"SpotLight":t={position:new V,direction:new V,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new It,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new It,groundColor:new It};break;case"RectAreaLight":t={color:new It,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xg=0;function gg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){let e=new pg,t=mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new kt,a=new kt;function o(l){let h=0,u=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,_=0,x=0,m=0,T=0,S=0,A=0,L=0,E=0,U=0;l.sort(gg);for(let w=0,M=l.length;w<M;w++){let F=l[w],Z=F.color,H=F.intensity,se=F.distance,ue=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=Z.r*H,u+=Z.g*H,p+=Z.b*H;else if(F.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(F.sh.coefficients[ne],H);U++}else if(F.isDirectionalLight){let ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Re=F.shadow,$=t.get(F);$.shadowIntensity=Re.intensity,$.shadowBias=Re.bias,$.shadowNormalBias=Re.normalBias,$.shadowRadius=Re.radius,$.shadowMapSize=Re.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=ue,n.directionalShadowMatrix[d]=F.shadow.matrix,T++}n.directional[d]=ne,d++}else if(F.isSpotLight){let ne=e.get(F);ne.position.setFromMatrixPosition(F.matrixWorld),ne.color.copy(Z).multiplyScalar(H),ne.distance=se,ne.coneCos=Math.cos(F.angle),ne.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ne.decay=F.decay,n.spot[_]=ne;let Re=F.shadow;if(F.map&&(n.spotLightMap[L]=F.map,L++,Re.updateMatrices(F),F.castShadow&&E++),n.spotLightMatrix[_]=Re.matrix,F.castShadow){let $=t.get(F);$.shadowIntensity=Re.intensity,$.shadowBias=Re.bias,$.shadowNormalBias=Re.normalBias,$.shadowRadius=Re.radius,$.shadowMapSize=Re.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=ue,A++}_++}else if(F.isRectAreaLight){let ne=e.get(F);ne.color.copy(Z).multiplyScalar(H),ne.halfWidth.set(F.width*.5,0,0),ne.halfHeight.set(0,F.height*.5,0),n.rectArea[x]=ne,x++}else if(F.isPointLight){let ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),ne.distance=F.distance,ne.decay=F.decay,F.castShadow){let Re=F.shadow,$=t.get(F);$.shadowIntensity=Re.intensity,$.shadowBias=Re.bias,$.shadowNormalBias=Re.normalBias,$.shadowRadius=Re.radius,$.shadowMapSize=Re.mapSize,$.shadowCameraNear=Re.camera.near,$.shadowCameraFar=Re.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=ue,n.pointShadowMatrix[g]=F.shadow.matrix,S++}n.point[g]=ne,g++}else if(F.isHemisphereLight){let ne=e.get(F);ne.skyColor.copy(F.color).multiplyScalar(H),ne.groundColor.copy(F.groundColor).multiplyScalar(H),n.hemi[m]=ne,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let z=n.hash;(z.directionalLength!==d||z.pointLength!==g||z.spotLength!==_||z.rectAreaLength!==x||z.hemiLength!==m||z.numDirectionalShadows!==T||z.numPointShadows!==S||z.numSpotShadows!==A||z.numSpotMaps!==L||z.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=x,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=A+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=U,z.directionalLength=d,z.pointLength=g,z.spotLength=_,z.rectAreaLength=x,z.hemiLength=m,z.numDirectionalShadows=T,z.numPointShadows=S,z.numSpotShadows=A,z.numSpotMaps=L,z.numLightProbes=U,n.version=xg++)}function c(l,h){let u=0,p=0,d=0,g=0,_=0,x=h.matrixWorldInverse;for(let m=0,T=l.length;m<T;m++){let S=l[m];if(S.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),u++}else if(S.isSpotLight){let A=n.spot[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),d++}else if(S.isRectAreaLight){let A=n.rectArea[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),p++}else if(S.isHemisphereLight){let A=n.hemi[_];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),_++}}}return{setup:o,setupView:c,state:n}}function of(i){let e=new _g(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function vg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new of(i),e.set(s,[o])):r>=a.length?(o=new of(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`;function Mg(i,e,t){let n=new er,s=new Fe,r=new Fe,a=new Ut,o=new ho({depthPacking:bu}),c=new uo,l={},h=t.maxTextureSize,u={[Pi]:pn,[pn]:Pi,[an]:an},p=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:yg,fragmentShader:bg}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ft(g,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let m=this.type;this.render=function(E,U,z){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(xi),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let H=m!==mi&&this.type===mi,se=m===mi&&this.type!==mi;for(let ue=0,ne=E.length;ue<ne;ue++){let Re=E[ue],$=Re.shadow;if($===void 0){xt("WebGLShadowMap:",Re,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let me=$.getFrameExtents();if(s.multiply(me),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/me.x),s.x=r.x*me.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/me.y),s.y=r.y*me.y,$.mapSize.y=r.y)),$.map===null||H===!0||se===!0){let Ue=this.type!==mi?{minFilter:In,magFilter:In}:{};$.map!==null&&$.map.dispose(),$.map=new Wn(s.x,s.y,Ue),$.map.texture.name=Re.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let fe=$.getViewportCount();for(let Ue=0;Ue<fe;Ue++){let Qe=$.getViewport(Ue);a.set(r.x*Qe.x,r.y*Qe.y,r.x*Qe.z,r.y*Qe.w),Z.viewport(a),$.updateMatrices(Re,Ue),n=$.getFrustum(),A(U,z,$.camera,Re,this.type)}$.isPointLightShadow!==!0&&this.type===mi&&T($,z),$.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(w,M,F)};function T(E,U){let z=e.update(_);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Wn(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(U,null,z,p,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(U,null,z,d,_,null)}function S(E,U,z,w){let M=null,F=z.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)M=F;else if(M=z.isPointLight===!0?c:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let Z=M.uuid,H=U.uuid,se=l[Z];se===void 0&&(se={},l[Z]=se);let ue=se[H];ue===void 0&&(ue=M.clone(),se[H]=ue,U.addEventListener("dispose",L)),M=ue}if(M.visible=U.visible,M.wireframe=U.wireframe,w===mi?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:u[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,z.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Z=i.properties.get(M);Z.light=z}return M}function A(E,U,z,w,M){if(E.visible===!1)return;if(E.layers.test(U.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===mi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld);let H=e.update(E),se=E.material;if(Array.isArray(se)){let ue=H.groups;for(let ne=0,Re=ue.length;ne<Re;ne++){let $=ue[ne],me=se[$.materialIndex];if(me&&me.visible){let fe=S(E,me,w,M);E.onBeforeShadow(i,E,U,z,H,fe,$),i.renderBufferDirect(z,null,H,fe,E,$),E.onAfterShadow(i,E,U,z,H,fe,$)}}}else if(se.visible){let ue=S(E,se,w,M);E.onBeforeShadow(i,E,U,z,H,ue,null),i.renderBufferDirect(z,null,H,ue,E,null),E.onAfterShadow(i,E,U,z,H,ue,null)}}let Z=E.children;for(let H=0,se=Z.length;H<se;H++)A(Z[H],U,z,w,M)}function L(E){E.target.removeEventListener("dispose",L);for(let z in l){let w=l[z],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Sg={[wo]:Ao,[Eo]:Io,[Co]:Po,[ps]:Ro,[Ao]:wo,[Io]:Eo,[Po]:Co,[Ro]:ps};function Tg(i,e){function t(){let N=!1,Ge=new Ut,ke=null,Ne=new Ut(0,0,0,0);return{setMask:function(Ce){ke!==Ce&&!N&&(i.colorMask(Ce,Ce,Ce,Ce),ke=Ce)},setLocked:function(Ce){N=Ce},setClear:function(Ce,pe,Xe,st,yt){yt===!0&&(Ce*=st,pe*=st,Xe*=st),Ge.set(Ce,pe,Xe,st),Ne.equals(Ge)===!1&&(i.clearColor(Ce,pe,Xe,st),Ne.copy(Ge))},reset:function(){N=!1,ke=null,Ne.set(-1,0,0,0)}}}function n(){let N=!1,Ge=!1,ke=null,Ne=null,Ce=null;return{setReversed:function(pe){if(Ge!==pe){let Xe=e.get("EXT_clip_control");pe?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Ge=pe;let st=Ce;Ce=null,this.setClear(st)}},getReversed:function(){return Ge},setTest:function(pe){pe?ve(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(pe){ke!==pe&&!N&&(i.depthMask(pe),ke=pe)},setFunc:function(pe){if(Ge&&(pe=Sg[pe]),Ne!==pe){switch(pe){case wo:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=pe}},setLocked:function(pe){N=pe},setClear:function(pe){Ce!==pe&&(Ge&&(pe=1-pe),i.clearDepth(pe),Ce=pe)},reset:function(){N=!1,ke=null,Ne=null,Ce=null,Ge=!1}}}function s(){let N=!1,Ge=null,ke=null,Ne=null,Ce=null,pe=null,Xe=null,st=null,yt=null;return{setTest:function(bt){N||(bt?ve(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(bt){Ge!==bt&&!N&&(i.stencilMask(bt),Ge=bt)},setFunc:function(bt,Nt,Pt){(ke!==bt||Ne!==Nt||Ce!==Pt)&&(i.stencilFunc(bt,Nt,Pt),ke=bt,Ne=Nt,Ce=Pt)},setOp:function(bt,Nt,Pt){(pe!==bt||Xe!==Nt||st!==Pt)&&(i.stencilOp(bt,Nt,Pt),pe=bt,Xe=Nt,st=Pt)},setLocked:function(bt){N=bt},setClear:function(bt){yt!==bt&&(i.clearStencil(bt),yt=bt)},reset:function(){N=!1,Ge=null,ke=null,Ne=null,Ce=null,pe=null,Xe=null,st=null,yt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,d=[],g=null,_=!1,x=null,m=null,T=null,S=null,A=null,L=null,E=null,U=new It(0,0,0),z=0,w=!1,M=null,F=null,Z=null,H=null,se=null,ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,Re=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Re=parseFloat(/^WebGL (\d)/.exec($)[1]),ne=Re>=1):$.indexOf("OpenGL ES")!==-1&&(Re=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),ne=Re>=2);let me=null,fe={},Ue=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),qe=new Ut().fromArray(Ue),He=new Ut().fromArray(Qe);function ot(N,Ge,ke,Ne){let Ce=new Uint8Array(4),pe=i.createTexture();i.bindTexture(N,pe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<ke;Xe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Ge,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(Ge+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return pe}let ee={};ee[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(ps),G(!1),re(vl),ve(i.CULL_FACE),q(xi);function ve(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Y(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function le(N,Ge){return u[N]!==Ge?(i.bindFramebuffer(N,Ge),u[N]=Ge,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ge),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ge),!0):!1}function O(N,Ge){let ke=d,Ne=!1;if(N){ke=p.get(Ge),ke===void 0&&(ke=[],p.set(Ge,ke));let Ce=N.textures;if(ke.length!==Ce.length||ke[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Xe=Ce.length;pe<Xe;pe++)ke[pe]=i.COLOR_ATTACHMENT0+pe;ke.length=Ce.length,Ne=!0}}else ke[0]!==i.BACK&&(ke[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(ke)}function W(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let oe={[$i]:i.FUNC_ADD,[Zh]:i.FUNC_SUBTRACT,[Jh]:i.FUNC_REVERSE_SUBTRACT};oe[$h]=i.MIN,oe[Kh]=i.MAX;let ce={[jh]:i.ZERO,[Qh]:i.ONE,[eu]:i.SRC_COLOR,[$a]:i.SRC_ALPHA,[au]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[nu]:i.DST_ALPHA,[tu]:i.ONE_MINUS_SRC_COLOR,[Ka]:i.ONE_MINUS_SRC_ALPHA,[ru]:i.ONE_MINUS_DST_COLOR,[iu]:i.ONE_MINUS_DST_ALPHA,[ou]:i.CONSTANT_COLOR,[cu]:i.ONE_MINUS_CONSTANT_COLOR,[lu]:i.CONSTANT_ALPHA,[hu]:i.ONE_MINUS_CONSTANT_ALPHA};function q(N,Ge,ke,Ne,Ce,pe,Xe,st,yt,bt){if(N===xi){_===!0&&(Y(i.BLEND),_=!1);return}if(_===!1&&(ve(i.BLEND),_=!0),N!==Yh){if(N!==x||bt!==w){if((m!==$i||A!==$i)&&(i.blendEquation(i.FUNC_ADD),m=$i,A=$i),bt)switch(N){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFunc(i.ONE,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:At("WebGLState: Invalid blending: ",N);break}else switch(N){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ml:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sl:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",N);break}T=null,S=null,L=null,E=null,U.set(0,0,0),z=0,x=N,w=bt}return}Ce=Ce||Ge,pe=pe||ke,Xe=Xe||Ne,(Ge!==m||Ce!==A)&&(i.blendEquationSeparate(oe[Ge],oe[Ce]),m=Ge,A=Ce),(ke!==T||Ne!==S||pe!==L||Xe!==E)&&(i.blendFuncSeparate(ce[ke],ce[Ne],ce[pe],ce[Xe]),T=ke,S=Ne,L=pe,E=Xe),(st.equals(U)===!1||yt!==z)&&(i.blendColor(st.r,st.g,st.b,yt),U.copy(st),z=yt),x=N,w=!1}function y(N,Ge){N.side===an?Y(i.CULL_FACE):ve(i.CULL_FACE);let ke=N.side===pn;Ge&&(ke=!ke),G(ke),N.blending===ds&&N.transparent===!1?q(xi):q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ne=N.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function G(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function re(N){N!==Xh?(ve(i.CULL_FACE),N!==F&&(N===vl?i.cullFace(i.BACK):N===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),F=N}function te(N){N!==Z&&(ne&&i.lineWidth(N),Z=N)}function ie(N,Ge,ke){N?(ve(i.POLYGON_OFFSET_FILL),(H!==Ge||se!==ke)&&(i.polygonOffset(Ge,ke),H=Ge,se=ke)):Y(i.POLYGON_OFFSET_FILL)}function Be(N){N?ve(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function Me(N){N===void 0&&(N=i.TEXTURE0+ue-1),me!==N&&(i.activeTexture(N),me=N)}function Ee(N,Ge,ke){ke===void 0&&(me===null?ke=i.TEXTURE0+ue-1:ke=me);let Ne=fe[ke];Ne===void 0&&(Ne={type:void 0,texture:void 0},fe[ke]=Ne),(Ne.type!==N||Ne.texture!==Ge)&&(me!==ke&&(i.activeTexture(ke),me=ke),i.bindTexture(N,Ge||ee[N]),Ne.type=N,Ne.texture=Ge)}function C(){let N=fe[me];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function k(){try{i.texSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function ae(){try{i.texSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function Te(){try{i.texStorage2D(...arguments)}catch(N){N("WebGLState:",N)}}function De(){try{i.texStorage3D(...arguments)}catch(N){N("WebGLState:",N)}}function Ve(){try{i.texImage2D(...arguments)}catch(N){N("WebGLState:",N)}}function Se(){try{i.texImage3D(...arguments)}catch(N){N("WebGLState:",N)}}function Pe(N){qe.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),qe.copy(N))}function nt(N){He.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),He.copy(N))}function et(N,Ge){let ke=l.get(Ge);ke===void 0&&(ke=new WeakMap,l.set(Ge,ke));let Ne=ke.get(N);Ne===void 0&&(Ne=i.getUniformBlockIndex(Ge,N.name),ke.set(N,Ne))}function Oe(N,Ge){let Ne=l.get(Ge).get(N);c.get(Ge)!==Ne&&(i.uniformBlockBinding(Ge,Ne,N.__bindingPointIndex),c.set(Ge,Ne))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},me=null,fe={},u={},p=new WeakMap,d=[],g=null,_=!1,x=null,m=null,T=null,S=null,A=null,L=null,E=null,U=new It(0,0,0),z=0,w=!1,M=null,F=null,Z=null,H=null,se=null,qe.set(0,0,i.canvas.width,i.canvas.height),He.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Y,bindFramebuffer:le,drawBuffers:O,useProgram:W,setBlending:q,setMaterial:y,setFlipSided:G,setCullFace:re,setLineWidth:te,setPolygonOffset:ie,setScissorTest:Be,activeTexture:Me,bindTexture:Ee,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:X,texImage2D:Ve,texImage3D:Se,updateUBOMapping:et,uniformBlockBinding:Oe,texStorage2D:Te,texStorage3D:De,texSubImage2D:k,texSubImage3D:ae,compressedTexSubImage2D:j,compressedTexSubImage3D:Ye,scissor:Pe,viewport:nt,reset:je}}function wg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,v){return d?new OffscreenCanvas(C,v):zr("canvas")}function _(C,v,X){let k=1,ae=Ee(C);if((ae.width>X||ae.height>X)&&(k=X/Math.max(ae.width,ae.height)),k<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let j=Math.floor(k*ae.width),Ye=Math.floor(k*ae.height);u===void 0&&(u=g(j,Ye));let Te=v?g(j,Ye):u;return Te.width=j,Te.height=Ye,Te.getContext("2d").drawImage(C,0,0,j,Ye),xt("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+j+"x"+Ye+")."),Te}else return"data"in C&&xt("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),C;return C}function x(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,v,X,k,ae=!1){if(C!==null){if(i[C]!==void 0)return i[C];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=v;if(v===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8)),v===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),v===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8)),v===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),v===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),v===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),v===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),v===i.RGBA){let Ye=ae?Br:Lt.getTransfer(k);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=Ye===Ot?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function A(C,v){let X;return C?v===null||v===rs||v===rr?X=i.DEPTH24_STENCIL8:v===ai?X=i.DEPTH32F_STENCIL8:v===sr&&(X=i.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===rs||v===rr?X=i.DEPTH_COMPONENT24:v===ai?X=i.DEPTH_COMPONENT32F:v===sr&&(X=i.DEPTH_COMPONENT16),X}function L(C,v){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==In&&C.minFilter!==sn?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function E(C){let v=C.target;v.removeEventListener("dispose",E),z(v),v.isVideoTexture&&h.delete(v)}function U(C){let v=C.target;v.removeEventListener("dispose",U),M(v)}function z(C){let v=n.get(C);if(v.__webglInit===void 0)return;let X=C.source,k=p.get(X);if(k){let ae=k[v.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&w(C),Object.keys(k).length===0&&p.delete(X)}n.remove(C)}function w(C){let v=n.get(C);i.deleteTexture(v.__webglTexture);let X=C.source,k=p.get(X);delete k[v.__cacheKey],a.memory.textures--}function M(C){let v=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(v.__webglFramebuffer[k]))for(let ae=0;ae<v.__webglFramebuffer[k].length;ae++)i.deleteFramebuffer(v.__webglFramebuffer[k][ae]);else i.deleteFramebuffer(v.__webglFramebuffer[k]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[k])}else{if(Array.isArray(v.__webglFramebuffer))for(let k=0;k<v.__webglFramebuffer.length;k++)i.deleteFramebuffer(v.__webglFramebuffer[k]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let k=0;k<v.__webglColorRenderbuffer.length;k++)v.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[k]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let X=C.textures;for(let k=0,ae=X.length;k<ae;k++){let j=n.get(X[k]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(X[k])}n.remove(C)}let F=0;function Z(){F=0}function H(){let C=F;return C>=s.maxTextures&&xt("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function se(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function ue(C,v){let X=n.get(C);if(C.isVideoTexture&&Be(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let k=C.image;if(k===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(X,C,v);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+v)}function ne(C,v){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ee(X,C,v);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+v)}function Re(C,v){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ee(X,C,v);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+v)}function $(C,v){let X=n.get(C);if(C.version>0&&X.__version!==C.version){ve(X,C,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+v)}let me={[fi]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},fe={[In]:i.NEAREST,[vu]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},Ue={[Su]:i.NEVER,[Ru]:i.ALWAYS,[Tu]:i.LESS,[Pl]:i.LEQUAL,[wu]:i.EQUAL,[Cu]:i.GEQUAL,[Au]:i.GREATER,[Eu]:i.NOTEQUAL};function Qe(C,v){if(v.type===ai&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===sn||v.magFilter===Fo||v.magFilter===ua||v.magFilter===Un||v.minFilter===sn||v.minFilter===Fo||v.minFilter===ua||v.minFilter===Un)&&xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,me[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,me[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,me[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,fe[v.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,fe[v.minFilter]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ue[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===In||v.minFilter!==ua&&v.minFilter!==Un||v.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function qe(C,v){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",E));let k=v.source,ae=p.get(k);ae===void 0&&(ae={},p.set(k,ae));let j=se(v);if(j!==C.__cacheKey){ae[j]===void 0&&(ae[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ae[j].usedTimes++;let Ye=ae[C.__cacheKey];Ye!==void 0&&(ae[C.__cacheKey].usedTimes--,Ye.usedTimes===0&&w(v)),C.__cacheKey=j,C.__webglTexture=ae[j].texture}return X}function He(C,v,X){return Math.floor(Math.floor(C/X)/v)}function ot(C,v,X,k){let j=C.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,X,k,v.data);else{j.sort((Se,Pe)=>Se.start-Pe.start);let Ye=0;for(let Se=1;Se<j.length;Se++){let Pe=j[Ye],nt=j[Se],et=Pe.start+Pe.count,Oe=He(nt.start,v.width,4),je=He(Pe.start,v.width,4);nt.start<=et+1&&Oe===je&&He(nt.start+nt.count-1,v.width,4)===Oe?Pe.count=Math.max(Pe.count,nt.start+nt.count-Pe.start):(++Ye,j[Ye]=nt)}j.length=Ye+1;let Te=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Se=0,Pe=j.length;Se<Pe;Se++){let nt=j[Se],et=Math.floor(nt.start/4),Oe=Math.ceil(nt.count/4),je=et%v.width,N=Math.floor(et/v.width),Ge=Oe,ke=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,je),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,je,N,Ge,ke,X,k,v.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Te),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function ee(C,v,X){let k=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(k=i.TEXTURE_3D);let ae=qe(C,v),j=v.source;t.bindTexture(k,C.__webglTexture,i.TEXTURE0+X);let Ye=n.get(j);if(j.version!==Ye.__version||ae===!0){t.activeTexture(i.TEXTURE0+X);let Te=Lt.getPrimaries(Lt.workingColorSpace),De=v.colorSpace===Bi?null:Lt.getPrimaries(v.colorSpace),Ve=v.colorSpace===Bi||Te===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Se=_(v.image,!1,s.maxTextureSize);Se=Me(v,Se);let Pe=r.convert(v.format,v.colorSpace),nt=r.convert(v.type),et=S(v.internalFormat,Pe,nt,v.colorSpace,v.isVideoTexture);Qe(k,v);let Oe,je=v.mipmaps,N=v.isVideoTexture!==!0,Ge=Ye.__version===void 0||ae===!0,ke=j.dataReady,Ne=L(v,Se);if(v.isDepthTexture)et=A(v.format===ar,v.type),Ge&&(N?t.texStorage2D(i.TEXTURE_2D,1,et,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,et,Se.width,Se.height,0,Pe,nt,null));else if(v.isDataTexture)if(je.length>0){N&&Ge&&t.texStorage2D(i.TEXTURE_2D,Ne,et,je[0].width,je[0].height);for(let Ce=0,pe=je.length;Ce<pe;Ce++)Oe=je[Ce],N?ke&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Oe.width,Oe.height,Pe,nt,Oe.data):t.texImage2D(i.TEXTURE_2D,Ce,et,Oe.width,Oe.height,0,Pe,nt,Oe.data);v.generateMipmaps=!1}else N?(Ge&&t.texStorage2D(i.TEXTURE_2D,Ne,et,Se.width,Se.height),ke&&ot(v,Se,Pe,nt)):t.texImage2D(i.TEXTURE_2D,0,et,Se.width,Se.height,0,Pe,nt,Se.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){N&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,et,je[0].width,je[0].height,Se.depth);for(let Ce=0,pe=je.length;Ce<pe;Ce++)if(Oe=je[Ce],v.format!==vn)if(Pe!==null)if(N){if(ke)if(v.layerUpdates.size>0){let Xe=kl(Oe.width,Oe.height,v.format,v.type);for(let st of v.layerUpdates){let yt=Oe.data.subarray(st*Xe/Oe.data.BYTES_PER_ELEMENT,(st+1)*Xe/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,st,Oe.width,Oe.height,1,Pe,yt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Oe.width,Oe.height,Se.depth,Pe,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,et,Oe.width,Oe.height,Se.depth,0,Oe.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Oe.width,Oe.height,Se.depth,Pe,nt,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,et,Oe.width,Oe.height,Se.depth,0,Pe,nt,Oe.data)}else{N&&Ge&&t.texStorage2D(i.TEXTURE_2D,Ne,et,je[0].width,je[0].height);for(let Ce=0,pe=je.length;Ce<pe;Ce++)Oe=je[Ce],v.format!==vn?Pe!==null?N?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,Oe.width,Oe.height,Pe,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,et,Oe.width,Oe.height,0,Oe.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ke&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Oe.width,Oe.height,Pe,nt,Oe.data):t.texImage2D(i.TEXTURE_2D,Ce,et,Oe.width,Oe.height,0,Pe,nt,Oe.data)}else if(v.isDataArrayTexture)if(N){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,et,Se.width,Se.height,Se.depth),ke)if(v.layerUpdates.size>0){let Ce=kl(Se.width,Se.height,v.format,v.type);for(let pe of v.layerUpdates){let Xe=Se.data.subarray(pe*Ce/Se.data.BYTES_PER_ELEMENT,(pe+1)*Ce/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,Se.width,Se.height,1,Pe,nt,Xe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Pe,nt,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,et,Se.width,Se.height,Se.depth,0,Pe,nt,Se.data);else if(v.isData3DTexture)N?(Ge&&t.texStorage3D(i.TEXTURE_3D,Ne,et,Se.width,Se.height,Se.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Pe,nt,Se.data)):t.texImage3D(i.TEXTURE_3D,0,et,Se.width,Se.height,Se.depth,0,Pe,nt,Se.data);else if(v.isFramebufferTexture){if(Ge)if(N)t.texStorage2D(i.TEXTURE_2D,Ne,et,Se.width,Se.height);else{let Ce=Se.width,pe=Se.height;for(let Xe=0;Xe<Ne;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,et,Ce,pe,0,Pe,nt,null),Ce>>=1,pe>>=1}}else if(je.length>0){if(N&&Ge){let Ce=Ee(je[0]);t.texStorage2D(i.TEXTURE_2D,Ne,et,Ce.width,Ce.height)}for(let Ce=0,pe=je.length;Ce<pe;Ce++)Oe=je[Ce],N?ke&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Pe,nt,Oe):t.texImage2D(i.TEXTURE_2D,Ce,et,Pe,nt,Oe);v.generateMipmaps=!1}else if(N){if(Ge){let Ce=Ee(Se);t.texStorage2D(i.TEXTURE_2D,Ne,et,Ce.width,Ce.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,nt,Se)}else t.texImage2D(i.TEXTURE_2D,0,et,Pe,nt,Se);x(v)&&m(k),Ye.__version=j.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function ve(C,v,X){if(v.image.length!==6)return;let k=qe(C,v),ae=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let j=n.get(ae);if(ae.version!==j.__version||k===!0){t.activeTexture(i.TEXTURE0+X);let Ye=Lt.getPrimaries(Lt.workingColorSpace),Te=v.colorSpace===Bi?null:Lt.getPrimaries(v.colorSpace),De=v.colorSpace===Bi||Ye===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ve=v.isCompressedTexture||v.image[0].isCompressedTexture,Se=v.image[0]&&v.image[0].isDataTexture,Pe=[];for(let pe=0;pe<6;pe++)!Ve&&!Se?Pe[pe]=_(v.image[pe],!0,s.maxCubemapSize):Pe[pe]=Se?v.image[pe].image:v.image[pe],Pe[pe]=Me(v,Pe[pe]);let nt=Pe[0],et=r.convert(v.format,v.colorSpace),Oe=r.convert(v.type),je=S(v.internalFormat,et,Oe,v.colorSpace),N=v.isVideoTexture!==!0,Ge=j.__version===void 0||k===!0,ke=ae.dataReady,Ne=L(v,nt);Qe(i.TEXTURE_CUBE_MAP,v);let Ce;if(Ve){N&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,je,nt.width,nt.height);for(let pe=0;pe<6;pe++){Ce=Pe[pe].mipmaps;for(let Xe=0;Xe<Ce.length;Xe++){let st=Ce[Xe];v.format!==vn?et!==null?N?ke&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe,0,0,st.width,st.height,et,st.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe,je,st.width,st.height,0,st.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe,0,0,st.width,st.height,et,Oe,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe,je,st.width,st.height,0,et,Oe,st.data)}}}else{if(Ce=v.mipmaps,N&&Ge){Ce.length>0&&Ne++;let pe=Ee(Pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,je,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Se){N?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Pe[pe].width,Pe[pe].height,et,Oe,Pe[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,je,Pe[pe].width,Pe[pe].height,0,et,Oe,Pe[pe].data);for(let Xe=0;Xe<Ce.length;Xe++){let yt=Ce[Xe].image[pe].image;N?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe+1,0,0,yt.width,yt.height,et,Oe,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe+1,je,yt.width,yt.height,0,et,Oe,yt.data)}}else{N?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,et,Oe,Pe[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,je,et,Oe,Pe[pe]);for(let Xe=0;Xe<Ce.length;Xe++){let st=Ce[Xe];N?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe+1,0,0,et,Oe,st.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe+1,je,et,Oe,st.image[pe])}}}x(v)&&m(i.TEXTURE_CUBE_MAP),j.__version=ae.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Y(C,v,X,k,ae,j){let Ye=r.convert(X.format,X.colorSpace),Te=r.convert(X.type),De=S(X.internalFormat,Ye,Te,X.colorSpace),Ve=n.get(v),Se=n.get(X);if(Se.__renderTarget=v,!Ve.__hasExternalTextures){let Pe=Math.max(1,v.width>>j),nt=Math.max(1,v.height>>j);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,j,De,Pe,nt,v.depth,0,Ye,Te,null):t.texImage2D(ae,j,De,Pe,nt,0,Ye,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ie(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,ae,Se.__webglTexture,0,te(v)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,ae,Se.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(C,v,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){let k=v.depthTexture,ae=k&&k.isDepthTexture?k.type:null,j=A(v.stencilBuffer,ae),Ye=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=te(v);ie(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,j,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,j,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ye,i.RENDERBUFFER,C)}else{let k=v.textures;for(let ae=0;ae<k.length;ae++){let j=k[ae],Ye=r.convert(j.format,j.colorSpace),Te=r.convert(j.type),De=S(j.internalFormat,Ye,Te,j.colorSpace),Ve=te(v);X&&ie(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,De,v.width,v.height):ie(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,De,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,De,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function O(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(v.depthTexture);k.__renderTarget=v,(!k.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),ue(v.depthTexture,0);let ae=k.__webglTexture,j=te(v);if(v.depthTexture.format===qs)ie(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(v.depthTexture.format===ar)ie(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function W(C){let v=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let k=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),k){let ae=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,k.removeEventListener("dispose",ae)};k.addEventListener("dispose",ae),v.__depthDisposeCallback=ae}v.__boundDepthTexture=k}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let k=C.texture.mipmaps;k&&k.length>0?O(v.__webglFramebuffer[0],C):O(v.__webglFramebuffer,C)}else if(X){v.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[k]),v.__webglDepthbuffer[k]===void 0)v.__webglDepthbuffer[k]=i.createRenderbuffer(),le(v.__webglDepthbuffer[k],C,!1);else{let ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,j)}}else{let k=C.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),le(v.__webglDepthbuffer,C,!1);else{let ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(C,v,X){let k=n.get(C);v!==void 0&&Y(k.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&W(C)}function ce(C){let v=C.texture,X=n.get(C),k=n.get(v);C.addEventListener("dispose",U);let ae=C.textures,j=C.isWebGLCubeRenderTarget===!0,Ye=ae.length>1;if(Ye||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=v.version,a.memory.textures++),j){X.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer[Te]=[];for(let De=0;De<v.mipmaps.length;De++)X.__webglFramebuffer[Te][De]=i.createFramebuffer()}else X.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer=[];for(let Te=0;Te<v.mipmaps.length;Te++)X.__webglFramebuffer[Te]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ye)for(let Te=0,De=ae.length;Te<De;Te++){let Ve=n.get(ae[Te]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ie(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Te=0;Te<ae.length;Te++){let De=ae[Te];X.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Te]);let Ve=r.convert(De.format,De.colorSpace),Se=r.convert(De.type),Pe=S(De.internalFormat,Ve,Se,De.colorSpace,C.isXRRenderTarget===!0),nt=te(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,Pe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,X.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),le(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,v);for(let Te=0;Te<6;Te++)if(v.mipmaps&&v.mipmaps.length>0)for(let De=0;De<v.mipmaps.length;De++)Y(X.__webglFramebuffer[Te][De],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,De);else Y(X.__webglFramebuffer[Te],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);x(v)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Te=0,De=ae.length;Te<De;Te++){let Ve=ae[Te],Se=n.get(Ve),Pe=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Pe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,Se.__webglTexture),Qe(Pe,Ve),Y(X.__webglFramebuffer,C,Ve,i.COLOR_ATTACHMENT0+Te,Pe,0),x(Ve)&&m(Pe)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,k.__webglTexture),Qe(Te,v),v.mipmaps&&v.mipmaps.length>0)for(let De=0;De<v.mipmaps.length;De++)Y(X.__webglFramebuffer[De],C,v,i.COLOR_ATTACHMENT0,Te,De);else Y(X.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,Te,0);x(v)&&m(Te),t.unbindTexture()}C.depthBuffer&&W(C)}function q(C){let v=C.textures;for(let X=0,k=v.length;X<k;X++){let ae=v[X];if(x(ae)){let j=T(C),Ye=n.get(ae).__webglTexture;t.bindTexture(j,Ye),m(j),t.unbindTexture()}}}let y=[],G=[];function re(C){if(C.samples>0){if(ie(C)===!1){let v=C.textures,X=C.width,k=C.height,ae=i.COLOR_BUFFER_BIT,j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ye=n.get(C),Te=v.length>1;if(Te)for(let Ve=0;Ve<v.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer);let De=C.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Ve=0;Ve<v.length;Ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ve]);let Se=n.get(v[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,X,k,0,0,X,k,ae,i.NEAREST),c===!0&&(y.length=0,G.length=0,y.push(i.COLOR_ATTACHMENT0+Ve),C.depthBuffer&&C.resolveDepthBuffer===!1&&(y.push(j),G.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,y))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let Ve=0;Ve<v.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ve]);let Se=n.get(v[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function te(C){return Math.min(s.maxSamples,C.samples)}function ie(C){let v=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Be(C){let v=a.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function Me(C,v){let X=C.colorSpace,k=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==ms&&X!==Bi&&(Lt.getTransfer(X)===Ot?(k!==vn||ae!==ri)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",X)),v}function Ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=Z,this.setTexture2D=ue,this.setTexture2DArray=ne,this.setTexture3D=Re,this.setTextureCube=$,this.rebindTextures=oe,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=ie}function Ag(i,e){function t(n,s=Bi){let r,a=Lt.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Oo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===El)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wl)return i.BYTE;if(n===Al)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===bs)return i.HALF_FLOAT;if(n===Rl)return i.ALPHA;if(n===Il)return i.RGB;if(n===vn)return i.RGBA;if(n===qs)return i.DEPTH_COMPONENT;if(n===ar)return i.DEPTH_STENCIL;if(n===or)return i.RED;if(n===ko)return i.RED_INTEGER;if(n===Vo)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Ho)return i.RGBA_INTEGER;if(n===fa||n===da||n===pa||n===ma)if(a===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Xo||n===qo||n===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Jo||n===$o)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===Jo)return a===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ko||n===jo||n===Qo||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc||n===lc||n===hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ac)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===fc||n===dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===uc)return a===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===xc||n===gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cg=`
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

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dn({vertexShader:Eg,fragmentShader:Cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,p=null,d=null,g=null,_=typeof XRWebGLBinding<"u",x=new jl,m={},T=t.getContextAttributes(),S=null,A=null,L=[],E=[],U=new Fe,z=null,w=new dn;w.viewport=new Ut;let M=new dn;M.viewport=new Ut;let F=[w,M],Z=new So,H=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ve=L[ee];return ve===void 0&&(ve=new js,L[ee]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ee){let ve=L[ee];return ve===void 0&&(ve=new js,L[ee]=ve),ve.getGripSpace()},this.getHand=function(ee){let ve=L[ee];return ve===void 0&&(ve=new js,L[ee]=ve),ve.getHandSpace()};function ue(ee){let ve=E.indexOf(ee.inputSource);if(ve===-1)return;let Y=L[ve];Y!==void 0&&(Y.update(ee.inputSource,ee.frame,l||a),Y.dispatchEvent({type:ee.type,data:ee.inputSource}))}function ne(){s.removeEventListener("select",ue),s.removeEventListener("selectstart",ue),s.removeEventListener("selectend",ue),s.removeEventListener("squeeze",ue),s.removeEventListener("squeezestart",ue),s.removeEventListener("squeezeend",ue),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",Re);for(let ee=0;ee<L.length;ee++){let ve=E[ee];ve!==null&&(E[ee]=null,L[ee].disconnect(ve))}H=null,se=null,x.reset();for(let ee in m)delete m[ee];e.setRenderTarget(S),d=null,p=null,u=null,s=null,A=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",ue),s.addEventListener("selectstart",ue),s.addEventListener("selectend",ue),s.addEventListener("squeeze",ue),s.addEventListener("squeezestart",ue),s.addEventListener("squeezeend",ue),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",Re),T.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(U),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,le=null,O=null;T.depth&&(O=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=T.stencil?ar:qs,le=T.stencil?rr:rs);let W={colorFormat:t.RGBA8,depthFormat:O,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(W),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),A=new Wn(p.textureWidth,p.textureHeight,{format:vn,type:ri,depthTexture:new Yr(p.textureWidth,p.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Y={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Wn(d.framebufferWidth,d.framebufferHeight,{format:vn,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Re(ee){for(let ve=0;ve<ee.removed.length;ve++){let Y=ee.removed[ve],le=E.indexOf(Y);le>=0&&(E[le]=null,L[le].disconnect(Y))}for(let ve=0;ve<ee.added.length;ve++){let Y=ee.added[ve],le=E.indexOf(Y);if(le===-1){for(let W=0;W<L.length;W++)if(W>=E.length){E.push(Y),le=W;break}else if(E[W]===null){E[W]=Y,le=W;break}if(le===-1)break}let O=L[le];O&&O.connect(Y)}}let $=new V,me=new V;function fe(ee,ve,Y){$.setFromMatrixPosition(ve.matrixWorld),me.setFromMatrixPosition(Y.matrixWorld);let le=$.distanceTo(me),O=ve.projectionMatrix.elements,W=Y.projectionMatrix.elements,oe=O[14]/(O[10]-1),ce=O[14]/(O[10]+1),q=(O[9]+1)/O[5],y=(O[9]-1)/O[5],G=(O[8]-1)/O[0],re=(W[8]+1)/W[0],te=oe*G,ie=oe*re,Be=le/(-G+re),Me=Be*-G;if(ve.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Me),ee.translateZ(Be),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),O[10]===-1)ee.projectionMatrix.copy(ve.projectionMatrix),ee.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{let Ee=oe+Be,C=ce+Be,v=te-Me,X=ie+(le-Me),k=q*ce/C*Ee,ae=y*ce/C*Ee;ee.projectionMatrix.makePerspective(v,X,k,ae,Ee,C),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Ue(ee,ve){ve===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ve.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ve=ee.near,Y=ee.far;x.texture!==null&&(x.depthNear>0&&(ve=x.depthNear),x.depthFar>0&&(Y=x.depthFar)),Z.near=M.near=w.near=ve,Z.far=M.far=w.far=Y,(H!==Z.near||se!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),H=Z.near,se=Z.far),Z.layers.mask=ee.layers.mask|6,w.layers.mask=Z.layers.mask&3,M.layers.mask=Z.layers.mask&5;let le=ee.parent,O=Z.cameras;Ue(Z,le);for(let W=0;W<O.length;W++)Ue(O[W],le);O.length===2?fe(Z,w,M):Z.projectionMatrix.copy(w.projectionMatrix),Qe(ee,Z,le)};function Qe(ee,ve,Y){Y===null?ee.matrix.copy(ve.matrixWorld):(ee.matrix.copy(Y.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ve.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ve.projectionMatrix),ee.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Js*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(ee){c=ee,p!==null&&(p.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function(ee){return m[ee]};let qe=null;function He(ee,ve){if(h=ve.getViewerPose(l||a),g=ve,h!==null){let Y=h.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let le=!1;Y.length!==Z.cameras.length&&(Z.cameras.length=0,le=!0);for(let ce=0;ce<Y.length;ce++){let q=Y[ce],y=null;if(d!==null)y=d.getViewport(q);else{let re=u.getViewSubImage(p,q);y=re.viewport,ce===0&&(e.setRenderTargetTextures(A,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(A))}let G=F[ce];G===void 0&&(G=new dn,G.layers.enable(ce),G.viewport=new Ut,F[ce]=G),G.matrix.fromArray(q.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(q.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(y.x,y.y,y.width,y.height),ce===0&&(Z.matrix.copy(G.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),le===!0&&Z.cameras.push(G)}let O=s.enabledFeatures;if(O&&O.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ce=u.getDepthInformation(Y[0]);ce&&ce.isValid&&ce.texture&&x.init(ce,s.renderState)}if(O&&O.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let ce=0;ce<Y.length;ce++){let q=Y[ce].camera;if(q){let y=m[q];y||(y=new Zr,m[q]=y);let G=u.getCameraImage(q);y.sourceTexture=G}}}}for(let Y=0;Y<L.length;Y++){let le=E[Y],O=L[Y];le!==null&&O!==void 0&&O.update(le,ve,l||a)}qe&&qe(ee,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),g=null}let ot=new cf;ot.setAnimationLoop(He),this.setAnimationLoop=function(ee){qe=ee},this.dispose=function(){}}},ws=new Xn,Rg=new kt;function Ig(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Fl(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,T,S,A){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),p(x,m),m.isMeshPhysicalMaterial&&d(x,m,A)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?c(x,m,T,S):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===pn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===pn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let T=e.get(m),S=T.envMap,A=T.envMapRotation;S&&(x.envMap.value=S,ws.copy(A),ws.x*=-1,ws.y*=-1,ws.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),x.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(ws)),x.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,T,S){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*T,x.scale.value=S*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function p(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,T){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=T.texture,x.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let T=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(T.matrixWorld),x.nearDistance.value=T.shadow.camera.near,x.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,S){let A=S.program;n.uniformBlockBinding(T,A)}function l(T,S){let A=s[T.id];A===void 0&&(g(T),A=h(T),s[T.id]=A,T.addEventListener("dispose",x));let L=S.program;n.updateUBOMapping(T,L);let E=e.render.frame;r[T.id]!==E&&(p(T),r[T.id]=E)}function h(T){let S=u();T.__bindingPointIndex=S;let A=i.createBuffer(),L=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,L,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,A),A}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return At("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(T){let S=s[T.id],A=T.uniforms,L=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,U=A.length;E<U;E++){let z=Array.isArray(A[E])?A[E]:[A[E]];for(let w=0,M=z.length;w<M;w++){let F=z[w];if(d(F,E,w,L)===!0){let Z=F.__offset,H=Array.isArray(F.value)?F.value:[F.value],se=0;for(let ue=0;ue<H.length;ue++){let ne=H[ue],Re=_(ne);typeof ne=="number"||typeof ne=="boolean"?(F.__data[0]=ne,i.bufferSubData(i.UNIFORM_BUFFER,Z+se,F.__data)):ne.isMatrix3?(F.__data[0]=ne.elements[0],F.__data[1]=ne.elements[1],F.__data[2]=ne.elements[2],F.__data[3]=0,F.__data[4]=ne.elements[3],F.__data[5]=ne.elements[4],F.__data[6]=ne.elements[5],F.__data[7]=0,F.__data[8]=ne.elements[6],F.__data[9]=ne.elements[7],F.__data[10]=ne.elements[8],F.__data[11]=0):(ne.toArray(F.__data,se),se+=Re.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,S,A,L){let E=T.value,U=S+"_"+A;if(L[U]===void 0)return typeof E=="number"||typeof E=="boolean"?L[U]=E:L[U]=E.clone(),!0;{let z=L[U];if(typeof E=="number"||typeof E=="boolean"){if(z!==E)return L[U]=E,!0}else if(z.equals(E)===!1)return z.copy(E),!0}return!1}function g(T){let S=T.uniforms,A=0,L=16;for(let U=0,z=S.length;U<z;U++){let w=Array.isArray(S[U])?S[U]:[S[U]];for(let M=0,F=w.length;M<F;M++){let Z=w[M],H=Array.isArray(Z.value)?Z.value:[Z.value];for(let se=0,ue=H.length;se<ue;se++){let ne=H[se],Re=_(ne),$=A%L,me=$%Re.boundary,fe=$+me;A+=me,fe!==0&&L-fe<Re.storage&&(A+=L-fe),Z.__data=new Float32Array(Re.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=A,A+=Re.storage}}}let E=A%L;return E>0&&(A+=L-E),T.__size=A,T.__cache={},this}function _(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):xt("WebGLRenderer: Unsupported uniform value type.",T),S}function x(T){let S=T.target;S.removeEventListener("dispose",x);let A=a.indexOf(S.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Lg=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),zi=null;function Dg(){return zi===null&&(zi=new ii(Lg,32,32,Vo,bs),zi.minFilter=sn,zi.magFilter=sn,zi.wrapS=ui,zi.wrapT=ui,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var bc=class{constructor(e={}){let{canvas:t=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Set([Ho,Go,ko]),_=new Set([ri,rs,sr,rr,Oo,zo]),x=new Uint32Array(4),m=new Int32Array(4),T=null,S=null,A=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,U=!1;this._outputColorSpace=Bn;let z=0,w=0,M=null,F=-1,Z=null,H=new Ut,se=new Ut,ue=null,ne=new It(0),Re=0,$=t.width,me=t.height,fe=1,Ue=null,Qe=null,qe=new Ut(0,0,$,me),He=new Ut(0,0,$,me),ot=!1,ee=new er,ve=!1,Y=!1,le=new kt,O=new V,W=new Ut,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function q(){return M===null?fe:1}let y=n;function G(f,b){return t.getContext(f,b)}try{let f={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),y===null){let b="webgl2";if(y=G(b,f),y===null)throw G(b)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(f){throw f("WebGLRenderer: "+f.message),f}let re,te,ie,Be,Me,Ee,C,v,X,k,ae,j,Ye,Te,De,Ve,Se,Pe,nt,et,Oe,je,N,Ge;function ke(){re=new Jm(y),re.init(),je=new Ag(y,re),te=new km(y,re,e,je),ie=new Tg(y,re),te.reversedDepthBuffer&&p&&ie.buffers.depth.setReversed(!0),Be=new jm(y),Me=new ug,Ee=new wg(y,re,ie,Me,te,je,Be),C=new Gm(E),v=new Zm(E),X=new np(y),N=new Om(y,X),k=new $m(y,X,Be,N),ae=new ex(y,k,X,Be),nt=new Qm(y,te,Ee),Ve=new Vm(Me),j=new hg(E,C,v,re,te,N,Ve),Ye=new Ig(E,Me),Te=new dg,De=new vg(re),Pe=new Bm(E,C,v,ie,ae,d,c),Se=new Mg(E,ae,te),Ge=new Pg(y,Be,te,ie),et=new zm(y,re,Be),Oe=new Km(y,re,Be),Be.programs=j.programs,E.capabilities=te,E.extensions=re,E.properties=Me,E.renderLists=Te,E.shadowMap=Se,E.state=ie,E.info=Be}ke();let Ne=new Ql(E,y);this.xr=Ne,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let f=re.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){let f=re.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(f){f!==void 0&&(fe=f,this.setSize($,me,!1))},this.getSize=function(f){return f.set($,me)},this.setSize=function(f,b,I=!0){if(Ne.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}$=f,me=b,t.width=Math.floor(f*fe),t.height=Math.floor(b*fe),I===!0&&(t.style.width=f+"px",t.style.height=b+"px"),this.setViewport(0,0,f,b)},this.getDrawingBufferSize=function(f){return f.set($*fe,me*fe).floor()},this.setDrawingBufferSize=function(f,b,I){$=f,me=b,fe=I,t.width=Math.floor(f*I),t.height=Math.floor(b*I),this.setViewport(0,0,f,b)},this.getCurrentViewport=function(f){return f.copy(H)},this.getViewport=function(f){return f.copy(qe)},this.setViewport=function(f,b,I,D){f.isVector4?qe.set(f.x,f.y,f.z,f.w):qe.set(f,b,I,D),ie.viewport(H.copy(qe).multiplyScalar(fe).round())},this.getScissor=function(f){return f.copy(He)},this.setScissor=function(f,b,I,D){f.isVector4?He.set(f.x,f.y,f.z,f.w):He.set(f,b,I,D),ie.scissor(se.copy(He).multiplyScalar(fe).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(f){ie.setScissorTest(ot=f)},this.setOpaqueSort=function(f){Ue=f},this.setTransparentSort=function(f){Qe=f},this.getClearColor=function(f){return f.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(f=!0,b=!0,I=!0){let D=0;if(f){let P=!1;if(M!==null){let K=M.texture.format;P=g.has(K)}if(P){let K=M.texture.type,Q=_.has(K),_e=Pe.getClearColor(),he=Pe.getClearAlpha(),Ie=_e.r,ge=_e.g,ye=_e.b;Q?(x[0]=Ie,x[1]=ge,x[2]=ye,x[3]=he,y.clearBufferuiv(y.COLOR,0,x)):(m[0]=Ie,m[1]=ge,m[2]=ye,m[3]=he,y.clearBufferiv(y.COLOR,0,m))}else D|=y.COLOR_BUFFER_BIT}b&&(D|=y.DEPTH_BUFFER_BIT),I&&(D|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),Pe.dispose(),Te.dispose(),De.dispose(),Me.dispose(),C.dispose(),v.dispose(),ae.dispose(),N.dispose(),Ge.dispose(),j.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",mn),Ne.removeEventListener("sessionend",Rt),Xt.stop()};function Ce(f){f.preventDefault(),Ul("WebGLRenderer: Context Lost."),U=!0}function pe(){Ul("WebGLRenderer: Context Restored."),U=!1;let f=Be.autoReset,b=Se.enabled,I=Se.autoUpdate,D=Se.needsUpdate,P=Se.type;ke(),Be.autoReset=f,Se.enabled=b,Se.autoUpdate=I,Se.needsUpdate=D,Se.type=P}function Xe(f){At("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function st(f){let b=f.target;b.removeEventListener("dispose",st),yt(b)}function yt(f){bt(f),Me.remove(f)}function bt(f){let b=Me.get(f).programs;b!==void 0&&(b.forEach(function(I){j.releaseProgram(I)}),f.isShaderMaterial&&j.releaseShaderCache(f))}this.renderBufferDirect=function(f,b,I,D,P,K){b===null&&(b=oe);let Q=P.isMesh&&P.matrixWorld.determinant()<0,_e=ft(f,b,I,D,P);ie.setMaterial(D,Q);let he=I.index,Ie=1;if(D.wireframe===!0){if(he=k.getWireframeAttribute(I),he===void 0)return;Ie=2}let ge=I.drawRange,ye=I.attributes.position,be=ge.start*Ie,ze=(ge.start+ge.count)*Ie;K!==null&&(be=Math.max(be,K.start*Ie),ze=Math.min(ze,(K.start+K.count)*Ie)),he!==null?(be=Math.max(be,0),ze=Math.min(ze,he.count)):ye!=null&&(be=Math.max(be,0),ze=Math.min(ze,ye.count));let ct=ze-be;if(ct<0||ct===1/0)return;N.setup(P,D,_e,I,he);let dt,mt=et;if(he!==null&&(dt=X.get(he),mt=Oe,mt.setIndex(dt)),P.isMesh)D.wireframe===!0?(ie.setLineWidth(D.wireframeLinewidth*q()),mt.setMode(y.LINES)):mt.setMode(y.TRIANGLES);else if(P.isLine){let Ze=D.linewidth;Ze===void 0&&(Ze=1),ie.setLineWidth(Ze*q()),P.isLineSegments?mt.setMode(y.LINES):P.isLineLoop?mt.setMode(y.LINE_LOOP):mt.setMode(y.LINE_STRIP)}else P.isPoints?mt.setMode(y.POINTS):P.isSprite&&mt.setMode(y.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)Zs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))mt.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let Ze=P._multiDrawStarts,at=P._multiDrawCounts,Je=P._multiDrawCount,ht=he?X.get(he).bytesPerElement:1,Bt=Me.get(D).currentProgram.getUniforms();for(let R=0;R<Je;R++)Bt.setValue(y,"_gl_DrawID",R),mt.render(Ze[R]/ht,at[R])}else if(P.isInstancedMesh)mt.renderInstances(be,ct,P.count);else if(I.isInstancedBufferGeometry){let Ze=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,at=Math.min(I.instanceCount,Ze);mt.renderInstances(be,ct,at)}else mt.render(be,ct)};function Nt(f,b,I){f.transparent===!0&&f.side===an&&f.forceSinglePass===!1?(f.side=pn,f.needsUpdate=!0,Ae(f,b,I),f.side=Pi,f.needsUpdate=!0,Ae(f,b,I),f.side=an):Ae(f,b,I)}this.compile=function(f,b,I=null){I===null&&(I=f),S=De.get(I),S.init(b),L.push(S),I.traverseVisible(function(P){P.isLight&&P.layers.test(b.layers)&&(S.pushLight(P),P.castShadow&&S.pushShadow(P))}),f!==I&&f.traverseVisible(function(P){P.isLight&&P.layers.test(b.layers)&&(S.pushLight(P),P.castShadow&&S.pushShadow(P))}),S.setupLights();let D=new Set;return f.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let K=P.material;if(K)if(Array.isArray(K))for(let Q=0;Q<K.length;Q++){let _e=K[Q];Nt(_e,I,P),D.add(_e)}else Nt(K,I,P),D.add(K)}),S=L.pop(),D},this.compileAsync=function(f,b,I=null){let D=this.compile(f,b,I);return new Promise(P=>{function K(){if(D.forEach(function(Q){Me.get(Q).currentProgram.isReady()&&D.delete(Q)}),D.size===0){P(f);return}setTimeout(K,10)}re.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let Pt=null;function An(f){Pt&&Pt(f)}function mn(){Xt.stop()}function Rt(){Xt.start()}let Xt=new cf;Xt.setAnimationLoop(An),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(f){Pt=f,Ne.setAnimationLoop(f),f===null?Xt.stop():Xt.start()},Ne.addEventListener("sessionstart",mn),Ne.addEventListener("sessionend",Rt),this.render=function(f,b){if(b!==void 0&&b.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),b.parent===null&&b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(b),b=Ne.getCamera()),f.isScene===!0&&f.onBeforeRender(E,f,b,M),S=De.get(f,L.length),S.init(b),L.push(S),le.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),ee.setFromProjectionMatrix(le,ti,b.reversedDepth),Y=this.localClippingEnabled,ve=Ve.init(this.clippingPlanes,Y),T=Te.get(f,A.length),T.init(),A.push(T),Ne.enabled===!0&&Ne.isPresenting===!0){let K=E.xr.getDepthSensingMesh();K!==null&&En(K,b,-1/0,E.sortObjects)}En(f,b,0,E.sortObjects),T.finish(),E.sortObjects===!0&&T.sort(Ue,Qe),ce=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,ce&&Pe.addToRenderList(T,f),this.info.render.frame++,ve===!0&&Ve.beginShadows();let I=S.state.shadowsArray;Se.render(I,f,b),ve===!0&&Ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let D=T.opaque,P=T.transmissive;if(S.setupLights(),b.isArrayCamera){let K=b.cameras;if(P.length>0)for(let Q=0,_e=K.length;Q<_e;Q++){let he=K[Q];ln(D,P,f,he)}ce&&Pe.render(f);for(let Q=0,_e=K.length;Q<_e;Q++){let he=K[Q];tn(T,f,he,he.viewport)}}else P.length>0&&ln(D,P,f,b),ce&&Pe.render(f),tn(T,f,b);M!==null&&w===0&&(Ee.updateMultisampleRenderTarget(M),Ee.updateRenderTargetMipmap(M)),f.isScene===!0&&f.onAfterRender(E,f,b),N.resetDefaultState(),F=-1,Z=null,L.pop(),L.length>0?(S=L[L.length-1],ve===!0&&Ve.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?T=A[A.length-1]:T=null};function En(f,b,I,D){if(f.visible===!1)return;if(f.layers.test(b.layers)){if(f.isGroup)I=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(b);else if(f.isLight)S.pushLight(f),f.castShadow&&S.pushShadow(f);else if(f.isSprite){if(!f.frustumCulled||ee.intersectsSprite(f)){D&&W.setFromMatrixPosition(f.matrixWorld).applyMatrix4(le);let Q=ae.update(f),_e=f.material;_e.visible&&T.push(f,Q,_e,I,W.z,null)}}else if((f.isMesh||f.isLine||f.isPoints)&&(!f.frustumCulled||ee.intersectsObject(f))){let Q=ae.update(f),_e=f.material;if(D&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),W.copy(f.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),W.copy(Q.boundingSphere.center)),W.applyMatrix4(f.matrixWorld).applyMatrix4(le)),Array.isArray(_e)){let he=Q.groups;for(let Ie=0,ge=he.length;Ie<ge;Ie++){let ye=he[Ie],be=_e[ye.materialIndex];be&&be.visible&&T.push(f,Q,be,I,W.z,ye)}}else _e.visible&&T.push(f,Q,_e,I,W.z,null)}}let K=f.children;for(let Q=0,_e=K.length;Q<_e;Q++)En(K[Q],b,I,D)}function tn(f,b,I,D){let{opaque:P,transmissive:K,transparent:Q}=f;S.setupLightsView(I),ve===!0&&Ve.setGlobalState(E.clippingPlanes,I),D&&ie.viewport(H.copy(D)),P.length>0&&Le(P,b,I),K.length>0&&Le(K,b,I),Q.length>0&&Le(Q,b,I),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function ln(f,b,I,D){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[D.id]===void 0&&(S.state.transmissionRenderTarget[D.id]=new Wn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?bs:ri,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));let K=S.state.transmissionRenderTarget[D.id],Q=D.viewport||H;K.setSize(Q.z*E.transmissionResolutionScale,Q.w*E.transmissionResolutionScale);let _e=E.getRenderTarget(),he=E.getActiveCubeFace(),Ie=E.getActiveMipmapLevel();E.setRenderTarget(K),E.getClearColor(ne),Re=E.getClearAlpha(),Re<1&&E.setClearColor(16777215,.5),E.clear(),ce&&Pe.render(I);let ge=E.toneMapping;E.toneMapping=Fi;let ye=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),S.setupLightsView(D),ve===!0&&Ve.setGlobalState(E.clippingPlanes,D),Le(f,I,D),Ee.updateMultisampleRenderTarget(K),Ee.updateRenderTargetMipmap(K),re.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let ze=0,ct=b.length;ze<ct;ze++){let dt=b[ze],{object:mt,geometry:Ze,material:at,group:Je}=dt;if(at.side===an&&mt.layers.test(D.layers)){let ht=at.side;at.side=pn,at.needsUpdate=!0,J(mt,I,D,Ze,at,Je),at.side=ht,at.needsUpdate=!0,be=!0}}be===!0&&(Ee.updateMultisampleRenderTarget(K),Ee.updateRenderTargetMipmap(K))}E.setRenderTarget(_e,he,Ie),E.setClearColor(ne,Re),ye!==void 0&&(D.viewport=ye),E.toneMapping=ge}function Le(f,b,I){let D=b.isScene===!0?b.overrideMaterial:null;for(let P=0,K=f.length;P<K;P++){let Q=f[P],{object:_e,geometry:he,group:Ie}=Q,ge=Q.material;ge.allowOverride===!0&&D!==null&&(ge=D),_e.layers.test(I.layers)&&J(_e,b,I,he,ge,Ie)}}function J(f,b,I,D,P,K){f.onBeforeRender(E,b,I,D,P,K),f.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),P.onBeforeRender(E,b,I,D,f,K),P.transparent===!0&&P.side===an&&P.forceSinglePass===!1?(P.side=pn,P.needsUpdate=!0,E.renderBufferDirect(I,b,D,P,f,K),P.side=Pi,P.needsUpdate=!0,E.renderBufferDirect(I,b,D,P,f,K),P.side=an):E.renderBufferDirect(I,b,D,P,f,K),f.onAfterRender(E,b,I,D,P,K)}function Ae(f,b,I){b.isScene!==!0&&(b=oe);let D=Me.get(f),P=S.state.lights,K=S.state.shadowsArray,Q=P.state.version,_e=j.getParameters(f,P.state,K,b,I),he=j.getProgramCacheKey(_e),Ie=D.programs;D.environment=f.isMeshStandardMaterial?b.environment:null,D.fog=b.fog,D.envMap=(f.isMeshStandardMaterial?v:C).get(f.envMap||D.environment),D.envMapRotation=D.environment!==null&&f.envMap===null?b.environmentRotation:f.envMapRotation,Ie===void 0&&(f.addEventListener("dispose",st),Ie=new Map,D.programs=Ie);let ge=Ie.get(he);if(ge!==void 0){if(D.currentProgram===ge&&D.lightsStateVersion===Q)return pt(f,_e),ge}else _e.uniforms=j.getUniforms(f),f.onBeforeCompile(_e,E),ge=j.acquireProgram(_e,he),Ie.set(he,ge),D.uniforms=_e.uniforms;let ye=D.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(ye.clippingPlanes=Ve.uniform),pt(f,_e),D.needsLights=gt(f),D.lightsStateVersion=Q,D.needsLights&&(ye.ambientLightColor.value=P.state.ambient,ye.lightProbe.value=P.state.probe,ye.directionalLights.value=P.state.directional,ye.directionalLightShadows.value=P.state.directionalShadow,ye.spotLights.value=P.state.spot,ye.spotLightShadows.value=P.state.spotShadow,ye.rectAreaLights.value=P.state.rectArea,ye.ltc_1.value=P.state.rectAreaLTC1,ye.ltc_2.value=P.state.rectAreaLTC2,ye.pointLights.value=P.state.point,ye.pointLightShadows.value=P.state.pointShadow,ye.hemisphereLights.value=P.state.hemi,ye.directionalShadowMap.value=P.state.directionalShadowMap,ye.directionalShadowMatrix.value=P.state.directionalShadowMatrix,ye.spotShadowMap.value=P.state.spotShadowMap,ye.spotLightMatrix.value=P.state.spotLightMatrix,ye.spotLightMap.value=P.state.spotLightMap,ye.pointShadowMap.value=P.state.pointShadowMap,ye.pointShadowMatrix.value=P.state.pointShadowMatrix),D.currentProgram=ge,D.uniformsList=null,ge}function rt(f){if(f.uniformsList===null){let b=f.currentProgram.getUniforms();f.uniformsList=lr.seqWithValue(b.seq,f.uniforms)}return f.uniformsList}function pt(f,b){let I=Me.get(f);I.outputColorSpace=b.outputColorSpace,I.batching=b.batching,I.batchingColor=b.batchingColor,I.instancing=b.instancing,I.instancingColor=b.instancingColor,I.instancingMorph=b.instancingMorph,I.skinning=b.skinning,I.morphTargets=b.morphTargets,I.morphNormals=b.morphNormals,I.morphColors=b.morphColors,I.morphTargetsCount=b.morphTargetsCount,I.numClippingPlanes=b.numClippingPlanes,I.numIntersection=b.numClipIntersection,I.vertexAlphas=b.vertexAlphas,I.vertexTangents=b.vertexTangents,I.toneMapping=b.toneMapping}function ft(f,b,I,D,P){b.isScene!==!0&&(b=oe),Ee.resetTextureUnits();let K=b.fog,Q=D.isMeshStandardMaterial?b.environment:null,_e=M===null?E.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ms,he=(D.isMeshStandardMaterial?v:C).get(D.envMap||Q),Ie=D.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,ge=!!I.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),ye=!!I.morphAttributes.position,be=!!I.morphAttributes.normal,ze=!!I.morphAttributes.color,ct=Fi;D.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(ct=E.toneMapping);let dt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,mt=dt!==void 0?dt.length:0,Ze=Me.get(D),at=S.state.lights;if(ve===!0&&(Y===!0||f!==Z)){let $e=f===Z&&D.id===F;Ve.setState(D,f,$e)}let Je=!1;D.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==at.state.version||Ze.outputColorSpace!==_e||P.isBatchedMesh&&Ze.batching===!1||!P.isBatchedMesh&&Ze.batching===!0||P.isBatchedMesh&&Ze.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&Ze.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&Ze.instancing===!1||!P.isInstancedMesh&&Ze.instancing===!0||P.isSkinnedMesh&&Ze.skinning===!1||!P.isSkinnedMesh&&Ze.skinning===!0||P.isInstancedMesh&&Ze.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Ze.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Ze.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Ze.instancingMorph===!1&&P.morphTexture!==null||Ze.envMap!==he||D.fog===!0&&Ze.fog!==K||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Ve.numPlanes||Ze.numIntersection!==Ve.numIntersection)||Ze.vertexAlphas!==Ie||Ze.vertexTangents!==ge||Ze.morphTargets!==ye||Ze.morphNormals!==be||Ze.morphColors!==ze||Ze.toneMapping!==ct||Ze.morphTargetsCount!==mt)&&(Je=!0):(Je=!0,Ze.__version=D.version);let ht=Ze.currentProgram;Je===!0&&(ht=Ae(D,b,P));let Bt=!1,R=!1,B=!1,de=ht.getUniforms(),we=Ze.uniforms;if(ie.useProgram(ht.program)&&(Bt=!0,R=!0,B=!0),D.id!==F&&(F=D.id,R=!0),Bt||Z!==f){ie.buffers.depth.getReversed()&&f.reversedDepth!==!0&&(f._reversedDepth=!0,f.updateProjectionMatrix()),de.setValue(y,"projectionMatrix",f.projectionMatrix),de.setValue(y,"viewMatrix",f.matrixWorldInverse);let We=de.map.cameraPosition;We!==void 0&&We.setValue(y,O.setFromMatrixPosition(f.matrixWorld)),te.logarithmicDepthBuffer&&de.setValue(y,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&de.setValue(y,"isOrthographic",f.isOrthographicCamera===!0),Z!==f&&(Z=f,R=!0,B=!0)}if(P.isSkinnedMesh){de.setOptional(y,P,"bindMatrix"),de.setOptional(y,P,"bindMatrixInverse");let $e=P.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),de.setValue(y,"boneTexture",$e.boneTexture,Ee))}P.isBatchedMesh&&(de.setOptional(y,P,"batchingTexture"),de.setValue(y,"batchingTexture",P._matricesTexture,Ee),de.setOptional(y,P,"batchingIdTexture"),de.setValue(y,"batchingIdTexture",P._indirectTexture,Ee),de.setOptional(y,P,"batchingColorTexture"),P._colorsTexture!==null&&de.setValue(y,"batchingColorTexture",P._colorsTexture,Ee));let xe=I.morphAttributes;if((xe.position!==void 0||xe.normal!==void 0||xe.color!==void 0)&&nt.update(P,I,ht),(R||Ze.receiveShadow!==P.receiveShadow)&&(Ze.receiveShadow=P.receiveShadow,de.setValue(y,"receiveShadow",P.receiveShadow)),D.isMeshGouraudMaterial&&D.envMap!==null&&(we.envMap.value=he,we.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),D.isMeshStandardMaterial&&D.envMap===null&&b.environment!==null&&(we.envMapIntensity.value=b.environmentIntensity),we.dfgLUT!==void 0&&(we.dfgLUT.value=Dg()),R&&(de.setValue(y,"toneMappingExposure",E.toneMappingExposure),Ze.needsLights&&vt(we,B),K&&D.fog===!0&&Ye.refreshFogUniforms(we,K),Ye.refreshMaterialUniforms(we,D,fe,me,S.state.transmissionRenderTarget[f.id]),lr.upload(y,rt(Ze),we,Ee)),D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(lr.upload(y,rt(Ze),we,Ee),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&de.setValue(y,"center",P.center),de.setValue(y,"modelViewMatrix",P.modelViewMatrix),de.setValue(y,"normalMatrix",P.normalMatrix),de.setValue(y,"modelMatrix",P.matrixWorld),D.isShaderMaterial||D.isRawShaderMaterial){let $e=D.uniformsGroups;for(let We=0,it=$e.length;We<it;We++){let lt=$e[We];Ge.update(lt,ht),Ge.bind(lt,ht)}}return ht}function vt(f,b){f.ambientLightColor.needsUpdate=b,f.lightProbe.needsUpdate=b,f.directionalLights.needsUpdate=b,f.directionalLightShadows.needsUpdate=b,f.pointLights.needsUpdate=b,f.pointLightShadows.needsUpdate=b,f.spotLights.needsUpdate=b,f.spotLightShadows.needsUpdate=b,f.rectAreaLights.needsUpdate=b,f.hemisphereLights.needsUpdate=b}function gt(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(f,b,I){let D=Me.get(f);D.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),Me.get(f.texture).__webglTexture=b,Me.get(f.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:I,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,b){let I=Me.get(f);I.__webglFramebuffer=b,I.__useDefaultFramebuffer=b===void 0};let qt=y.createFramebuffer();this.setRenderTarget=function(f,b=0,I=0){M=f,z=b,w=I;let D=!0,P=null,K=!1,Q=!1;if(f){let he=Me.get(f);if(he.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(y.FRAMEBUFFER,null),D=!1;else if(he.__webglFramebuffer===void 0)Ee.setupRenderTarget(f);else if(he.__hasExternalTextures)Ee.rebindTextures(f,Me.get(f.texture).__webglTexture,Me.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let ye=f.depthTexture;if(he.__boundDepthTexture!==ye){if(ye!==null&&Me.has(ye)&&(f.width!==ye.image.width||f.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(f)}}let Ie=f.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Q=!0);let ge=Me.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(ge[b])?P=ge[b][I]:P=ge[b],K=!0):f.samples>0&&Ee.useMultisampledRTT(f)===!1?P=Me.get(f).__webglMultisampledFramebuffer:Array.isArray(ge)?P=ge[I]:P=ge,H.copy(f.viewport),se.copy(f.scissor),ue=f.scissorTest}else H.copy(qe).multiplyScalar(fe).floor(),se.copy(He).multiplyScalar(fe).floor(),ue=ot;if(I!==0&&(P=qt),ie.bindFramebuffer(y.FRAMEBUFFER,P)&&D&&ie.drawBuffers(f,P),ie.viewport(H),ie.scissor(se),ie.setScissorTest(ue),K){let he=Me.get(f.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+b,he.__webglTexture,I)}else if(Q){let he=b;for(let Ie=0;Ie<f.textures.length;Ie++){let ge=Me.get(f.textures[Ie]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+Ie,ge.__webglTexture,I,he)}}else if(f!==null&&I!==0){let he=Me.get(f.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,he.__webglTexture,I)}F=-1},this.readRenderTargetPixels=function(f,b,I,D,P,K,Q,_e=0){if(!(f&&f.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Me.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Q!==void 0&&(he=he[Q]),he){ie.bindFramebuffer(y.FRAMEBUFFER,he);try{let Ie=f.textures[_e],ge=Ie.format,ye=Ie.type;if(!te.textureFormatReadable(ge)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(ye)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}b>=0&&b<=f.width-D&&I>=0&&I<=f.height-P&&(f.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+_e),y.readPixels(b,I,D,P,je.convert(ge),je.convert(ye),K))}finally{let Ie=M!==null?Me.get(M).__webglFramebuffer:null;ie.bindFramebuffer(y.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(f,b,I,D,P,K,Q,_e=0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Me.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Q!==void 0&&(he=he[Q]),he)if(b>=0&&b<=f.width-D&&I>=0&&I<=f.height-P){ie.bindFramebuffer(y.FRAMEBUFFER,he);let Ie=f.textures[_e],ge=Ie.format,ye=Ie.type;if(!te.textureFormatReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,be),y.bufferData(y.PIXEL_PACK_BUFFER,K.byteLength,y.STREAM_READ),f.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+_e),y.readPixels(b,I,D,P,je.convert(ge),je.convert(ye),0);let ze=M!==null?Me.get(M).__webglFramebuffer:null;ie.bindFramebuffer(y.FRAMEBUFFER,ze);let ct=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await Pu(y,ct,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,be),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,K),y.deleteBuffer(be),y.deleteSync(ct),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,b=null,I=0){let D=Math.pow(2,-I),P=Math.floor(f.image.width*D),K=Math.floor(f.image.height*D),Q=b!==null?b.x:0,_e=b!==null?b.y:0;Ee.setTexture2D(f,0),y.copyTexSubImage2D(y.TEXTURE_2D,I,0,0,Q,_e,P,K),ie.unbindTexture()};let zt=y.createFramebuffer(),Zt=y.createFramebuffer();this.copyTextureToTexture=function(f,b,I=null,D=null,P=0,K=null){K===null&&(P!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),K=P,P=0):K=0);let Q,_e,he,Ie,ge,ye,be,ze,ct,dt=f.isCompressedTexture?f.mipmaps[K]:f.image;if(I!==null)Q=I.max.x-I.min.x,_e=I.max.y-I.min.y,he=I.isBox3?I.max.z-I.min.z:1,Ie=I.min.x,ge=I.min.y,ye=I.isBox3?I.min.z:0;else{let xe=Math.pow(2,-P);Q=Math.floor(dt.width*xe),_e=Math.floor(dt.height*xe),f.isDataArrayTexture?he=dt.depth:f.isData3DTexture?he=Math.floor(dt.depth*xe):he=1,Ie=0,ge=0,ye=0}D!==null?(be=D.x,ze=D.y,ct=D.z):(be=0,ze=0,ct=0);let mt=je.convert(b.format),Ze=je.convert(b.type),at;b.isData3DTexture?(Ee.setTexture3D(b,0),at=y.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(Ee.setTexture2DArray(b,0),at=y.TEXTURE_2D_ARRAY):(Ee.setTexture2D(b,0),at=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,b.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,b.unpackAlignment);let Je=y.getParameter(y.UNPACK_ROW_LENGTH),ht=y.getParameter(y.UNPACK_IMAGE_HEIGHT),Bt=y.getParameter(y.UNPACK_SKIP_PIXELS),R=y.getParameter(y.UNPACK_SKIP_ROWS),B=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,dt.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,dt.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Ie),y.pixelStorei(y.UNPACK_SKIP_ROWS,ge),y.pixelStorei(y.UNPACK_SKIP_IMAGES,ye);let de=f.isDataArrayTexture||f.isData3DTexture,we=b.isDataArrayTexture||b.isData3DTexture;if(f.isDepthTexture){let xe=Me.get(f),$e=Me.get(b),We=Me.get(xe.__renderTarget),it=Me.get($e.__renderTarget);ie.bindFramebuffer(y.READ_FRAMEBUFFER,We.__webglFramebuffer),ie.bindFramebuffer(y.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let lt=0;lt<he;lt++)de&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Me.get(f).__webglTexture,P,ye+lt),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Me.get(b).__webglTexture,K,ct+lt)),y.blitFramebuffer(Ie,ge,Q,_e,be,ze,Q,_e,y.DEPTH_BUFFER_BIT,y.NEAREST);ie.bindFramebuffer(y.READ_FRAMEBUFFER,null),ie.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(P!==0||f.isRenderTargetTexture||Me.has(f)){let xe=Me.get(f),$e=Me.get(b);ie.bindFramebuffer(y.READ_FRAMEBUFFER,zt),ie.bindFramebuffer(y.DRAW_FRAMEBUFFER,Zt);for(let We=0;We<he;We++)de?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,xe.__webglTexture,P,ye+We):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,xe.__webglTexture,P),we?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,$e.__webglTexture,K,ct+We):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,$e.__webglTexture,K),P!==0?y.blitFramebuffer(Ie,ge,Q,_e,be,ze,Q,_e,y.COLOR_BUFFER_BIT,y.NEAREST):we?y.copyTexSubImage3D(at,K,be,ze,ct+We,Ie,ge,Q,_e):y.copyTexSubImage2D(at,K,be,ze,Ie,ge,Q,_e);ie.bindFramebuffer(y.READ_FRAMEBUFFER,null),ie.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else we?f.isDataTexture||f.isData3DTexture?y.texSubImage3D(at,K,be,ze,ct,Q,_e,he,mt,Ze,dt.data):b.isCompressedArrayTexture?y.compressedTexSubImage3D(at,K,be,ze,ct,Q,_e,he,mt,dt.data):y.texSubImage3D(at,K,be,ze,ct,Q,_e,he,mt,Ze,dt):f.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,K,be,ze,Q,_e,mt,Ze,dt.data):f.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,K,be,ze,dt.width,dt.height,mt,dt.data):y.texSubImage2D(y.TEXTURE_2D,K,be,ze,Q,_e,mt,Ze,dt);y.pixelStorei(y.UNPACK_ROW_LENGTH,Je),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,ht),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Bt),y.pixelStorei(y.UNPACK_SKIP_ROWS,R),y.pixelStorei(y.UNPACK_SKIP_IMAGES,B),K===0&&b.generateMipmaps&&y.generateMipmap(at),ie.unbindTexture()},this.initRenderTarget=function(f){Me.get(f).__webglFramebuffer===void 0&&Ee.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?Ee.setTextureCube(f,0):f.isData3DTexture?Ee.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?Ee.setTexture2DArray(f,0):Ee.setTexture2D(f,0),ie.unbindTexture()},this.resetState=function(){z=0,w=0,M=null,ie.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};var Tc=class extends Qi{constructor(){super();let e=new rn;e.deleteAttribute("uv");let t=new Yn({side:pn}),n=new Yn,s=new ca(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ft(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new qr(e,n,6),o=new fn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Ft(e,fr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ft(e,fr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Ft(e,fr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ft(e,fr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let p=new Ft(e,fr(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new Ft(e,fr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fr(i){return new ra({color:0,emissive:16777215,emissiveIntensity:i})}function Es(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Vt,l=0;for(let h=0;h<i.length;++h){let u=i[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[p].attributes.position.count}c.setIndex(u)}for(let h in r){let u=df(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][p]);let g=df(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function df(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new un(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let p=0,d=h.count;p<d;p++)for(let g=0;g<t;g++){let _=h.getComponent(p,g);o.setComponent(p+u,g,_)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function pf(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let T=0,S=o.length;T<S;T++){let A=o[T],L=i.attributes[A];c[A]=new L.constructor(new L.array.constructor(L.count*L.itemSize),L.itemSize,L.normalized);let E=i.morphAttributes[A];E&&(l[A]||(l[A]=[]),E.forEach((U,z)=>{let w=new U.array.constructor(U.count*U.itemSize);l[A][z]=new U.constructor(w,U.itemSize,U.normalized)}))}let d=e*.5,g=Math.log10(1/e),_=Math.pow(10,g),x=d*_;for(let T=0;T<r;T++){let S=n?n.getX(T):T,A="";for(let L=0,E=o.length;L<E;L++){let U=o[L],z=i.getAttribute(U),w=z.itemSize;for(let M=0;M<w;M++)A+=`${~~(z[u[M]](S)*_+x)},`}if(A in t)h.push(t[A]);else{for(let L=0,E=o.length;L<E;L++){let U=o[L],z=i.getAttribute(U),w=i.morphAttributes[U],M=z.itemSize,F=c[U],Z=l[U];for(let H=0;H<M;H++){let se=u[H],ue=p[H];if(F[ue](a,z[se](S)),w)for(let ne=0,Re=w.length;ne<Re;ne++)Z[ne][ue](a,w[ne][se](S))}}t[A]=a,h.push(a),a++}}let m=i.clone();for(let T in i.attributes){let S=c[T];if(m.setAttribute(T,new S.constructor(S.array.slice(0,a*S.itemSize),S.itemSize,S.normalized)),T in l)for(let A=0;A<l[T].length;A++){let L=l[T][A];m.morphAttributes[T][A]=new L.constructor(L.array.slice(0,a*L.itemSize),L.itemSize,L.normalized)}}return m.setIndex(h),m}var Kt=Math.PI,dr=Kt*2,mf=V;function eh(i){function e(Y,le,O=0,W=0,oe=0){let ce=new Mn;return ce.name=le,ce.position.set(O,W,oe),Y&&Y.add(ce),ce}function t(Y,le,O=.49,W=0,oe=1){let ce=new Yn({name:i+" \xB7 "+Y,color:le,roughness:O,metalness:W});return oe<1&&(ce.opacity=oe,ce.transparent=!0,ce.depthWrite=!1,ce.side=an,ce.forceSinglePass=!0),ce}let n=40391,s=new Uint8Array(16384),r=new Uint8Array(512*128);for(let Y=0;Y<s.length;Y++)s[Y]=(n=Math.imul(n,1664525)+1013904223>>>0)>>>24;for(let Y=0;Y<s.length;Y++){let le=(s[Y+1&16383]-s[Y-1&16383])/340,O=(s[Y+128&16383]-s[Y-128&16383])/340,W=127/Math.hypot(le,O,1);r.set([128+W*le,128+W*O,128+W,255],4*Y)}function a(Y,le=.085,O=le,W=.18){let oe=new ii(r,128,128,vn);return oe.wrapS=oe.wrapT=fi,oe.repeat.set(le,O),oe.magFilter=sn,oe.minFilter=Un,oe.generateMipmaps=!0,oe.anisotropy=2,oe.needsUpdate=!0,Y.normalMap=oe,Y.normalScale.set(W,W),Y}let o=t("Graphite ABS",2236966,.46),c=t("Recess",855571,.54),l=t("Nitrile",1908e3,.76),h=t("Nickel plate",10923449,.29,.79),u=t("Black oxide",2565674,.46,.73),p=t("Tin",10923189,.34,.76),d=t("Brass",15049770,.32,.68),g=t("Black laminate",1841435,.79,.57),_=t("Vermilion edge",15485984,.4,.12),x=t("Fire",15933742,.35),m=t("Print",15987438,.48),T=t("Copper traces",13520932,.52,.52),S=t("Cable jacket",1973537,.59),A=t("Acrylic edge",16251647,.2,.18,.44),L=t("Clear polycarbonate",15988730,.24,.1,.067),E=t("Clear side",15068661,.31,.12,.039),U=t("Diffuser",15856630,.29,.1,.39);function z(Y,le,O,W,oe=0,ce=0,q=0){let y=new Ft(O,W);return y.name=le,y.position.set(oe,ce,q),Y.add(y),y.castShadow=!W.transparent,y.receiveShadow=!W.transparent,W.transparent&&(y.renderOrder=W===L?3:W===E?1:2),y}function w(Y,le,O,W,oe,ce,q,y,G){return z(Y,le,new rn(q,y,G),O,W,oe,ce)}function M(Y,le,O,W,oe,ce,q,y,G=32){return z(Y,le,new Ui(q,q,y,G),O,W,oe,ce)}function F(Y,le,O,W,oe,ce,q,y,G=40){let re=z(Y,le,new di(q,y,8,G),O,W,oe,ce);return re.rotation.x=-Kt/2,re}function Z(Y,le,O,W,oe,ce,q,y=48){return z(Y,le,new Ni(q.map(([G,re])=>new Fe(G,re)),y),O,W,oe,ce)}function H(Y,le,O,W,oe,ce=48,q=10,y=!1){let G=new qn(W.map(re=>new mf(...re)),y,"centripetal");return z(Y,le,new pi(G,ce,oe,q,y),O)}function se(Y){let le=new Gt(Y.map(([O,W])=>new Fe(O,-W)));return le.closePath(),le}function ue(Y,le,O){let W=new Sn;return W.absarc(Y,-le,O,0,dr,!1),W.closePath(),W}function ne(Y,le,O,W=0,oe=0){O=Math.max(.002,Math.min(Y*.5-.002,le*.5-.002,O));let ce=new Gt,q=W-Y*.5,y=W+Y*.5,G=-oe-le*.5,re=-oe+le*.5;return ce.moveTo(q+O,G),ce.lineTo(y-O,G),ce.absarc(y-O,G+O,O,-Kt/2,0,!1),ce.lineTo(y,re-O),ce.absarc(y-O,re-O,O,0,Kt/2,!1),ce.lineTo(q+O,re),ce.absarc(q+O,re-O,O,Kt/2,Kt,!1),ce.lineTo(q,G+O),ce.absarc(q+O,G+O,O,Kt,1.5*Kt,!1),ce.closePath(),ce}function Re(Y,le,O,W,oe,ce,q,y,G=0,re=6){G=Math.min(y*.48,G);let te=new si(W,{depth:y-2*G,bevelEnabled:G>0,bevelSegments:3,bevelSize:G,bevelThickness:G,curveSegments:re});return te.rotateX(-Kt/2),z(Y,le,te,O,oe,ce+G,q)}function $(Y,le,O,W,oe,ce,q,y,G,re,te=0,ie=[]){let Be=ne(q-te*2,G-te*2,re-te);return Be.holes.push(...ie),Re(Y,le,O,Be,W,oe,ce,y,te)}function me(Y,le,O,W,oe,ce,q,y,G,re,te,ie=0){return $(Y,le,O,W,oe,ce,q,y,G,re,ie,[ne(q-2*(te-ie),G-2*(te-ie),re-te+ie)])}function fe(Y,le){let O=new Map;for(let W of[...Y.children]){if(!W.isMesh||!W.material)continue;W.updateMatrix();let oe=W.geometry.index?W.geometry.toNonIndexed():W.geometry.clone();oe.applyMatrix4(W.matrix),oe.clearGroups(),O.has(W.material)||O.set(W.material,[]),O.get(W.material).push(oe),Y.remove(W)}for(let[W,oe]of O)z(Y,le+" \xB7 "+W.name.split(" \xB7 ").pop(),Es(oe),W);return Y}function Ue(Y,le,O,W,oe,ce,q,y=.27,G=.04){let re=w(Y,"Trace",le,(O+oe)/2,q,(W+ce)/2,Math.hypot(oe-O,ce-W)+y*.3,G,y);re.rotation.y=-Math.atan2(ce-W,oe-O)}function Qe(Y,le,O,W=.046,oe=.29,ce=.043){for(let q=1;q<O.length;q++)Ue(Y,le,...O[q-1],...O[q],W,oe,ce)}function qe(Y,le,O,W=13){let oe=e(Y,"Vias and silkscreen"),ce=t("Solder mask hatching",4077881,.53),q=t("Via annulus",13141602,.5,.31),y=()=>(W=W*1664525+1013904223>>>0)/4294967296;for(let G=0;G<4;G++){let re=y()*.5;for(let te=0;te<46;te++){let ie=-(le/2-3)+(le-6)*te/46,Be=(O-6)*((te/46+re)%1-.5);y()>.23&&M(oe,"Via",G===1?q:ce,ie,.024,Be,y()*.115+.087,.03,7)}}for(let G=0;G<18;G++){let re=y()*(le-10)-(le-10)/2,te=(y()>.5?1:-1)*(O*.5-2.6);w(oe,"SMD ceramic",c,re,.22,te,1.36,.41,.65);for(let ie of[-1,1])w(oe,"Tinned end",h,re+ie*.62,.23,te,.22,.42,.66)}me(oe,"Registration line",ce,0,.015,0,le-3,.019,O-3,2.1,.18),fe(oe,"PCB print")}function He(Y,le,O,W,oe=1.78){let ce=e(Y,"Phillips M2",le,O,W);Z(ce,"Socket head",u,0,0,0,[[0,0],[oe*.97,0],[oe,.13],[oe,.44],[oe*.84,.75],[oe*.68,.84],[0,.84]],20);for(let q=0;q<2;q++)w(ce,"Recess",c,0,.848,0,2.1,.028,.5).rotation.y=Kt/2*q;return ce.rotation.y=.32,ce}function ot(Y,le,O,W){M(Y,"Foot pad",l,le,O,W,3.2,.94),M(Y,"Foot insert",o,le,O-.43,W,1.84,.21)}function ee(Y,le,O,W,oe,ce,q,y){$(Y,"Bottom shell",q,0,oe,0,le,2.45,O,W,1),$(Y,"Tray floor",t("Tray lining",1184277,.93,.78),0,oe+2.44,0,le-3,.33,O-3,W-1.5,.12),me(Y,"Return flange",q,0,oe+2.35,0,le,ce-oe-2.3,O,W,2.1,.24);let G=me(Y,"Orange gasket",_,0,ce,0,le+.08,.98,O+.08,W,1.67,.16),re=me(Y,"Polished edge",p,0,ce+.98,0,le-.38,.43,O-.38,W-.19,.72,.095);for(let[te,ie]of y){let Me=oe+2.68;M(Y,"Stand-off",h,te,(-1.61+Me)/2,ie,1.35,-1.61-Me,20),M(Y,"Stand-off flange",u,te,Me+.43,ie,2.03,.87,20),M(Y,"M2 bore",c,te,-1.61+.006,ie,.58,.019,16)}for(let te of[-1,1])for(let ie of[-1,1])ot(Y,te*(le*.5-7),oe-.28,ie*(O*.5-7)),M(Y,"Countersunk screw",u,te*(le*.5-15),oe-.045,ie*(O*.5-7),1.64,.12,20),w(Y,"Driver slot",c,te*(le*.5-15),oe-.11,ie*(O*.5-7),2.14,.024,.4);$(Y,"Reverse label",c,0,oe-.12,0,39,.23,17,1.3,.05);for(let te=0;te<12;te++)w(Y,"Serial",h,-14+te*.94,oe-.25,2,.2+te%3*.14,.032,5);for(let te=0;te<3;te++)w(Y,"Reverse label line",h,6,oe-.25,-3+te*2,16-te*2,.035,.43);return te=>{G.material=te?c:_,re.material=te?q:p}}function ve(Y,le,O,W,oe,ce,q,y=!0){let G=e(Y,"Mark \xB7 "+le,W,oe,ce),re=[],te=Me=>new Gt(Me.map(([Ee,C])=>new Fe(Ee,C))),ie=0;for(let Me of le){let C=function(k,ae=[]){let j=new sa(Object.assign(k,{holes:ae}),10);j.translate(ie,0,0),re.push(j)},v=function(k,ae,j,Ye){C(te([[k,ae],[k+j,ae],[k+j,ae+Ye],[k,ae+Ye]]))},X=function(k,ae,j,Ye){let Te=new Gt;return Te.absellipse(k,ae,j,Ye,0,dr),Te},Ee=.77;if(Me==="A"&&(C(te([[0,0],[.31,1],[.56,1],[.87,0],[.64,0],[.58,.21],[.29,.21],[.23,0]]),[te([[.34,.39],[.43,.77],[.53,.39]])]),Ee=.87),Me==="T"&&(v(0,.8,.77,.2),v(.28,0,.21,.81)),Me==="B"||Me==="P"){let k=new Gt;k.moveTo(0,0),k.lineTo(0,1),k.lineTo(.45,1);let ae=[ne(.326,.221,.1,.37,-.707)];Me==="B"?(k.bezierCurveTo(.795,1,.81,.606,.617,.538),k.bezierCurveTo(.883,.455,.82,0,.47,0),ae.push(ne(.351,.234,.106,.382,-.294))):(k.bezierCurveTo(.853,1,.854,.39,.44,.39),k.lineTo(.21,.39),k.lineTo(.21,0)),k.closePath(),C(k,ae),Ee=.76}if(Me==="O"&&(C(X(.419,.5,.419,.506),[X(.419,.5,.202,.31)]),Ee=.838),(Me==="L"||Me==="E")&&(v(0,0,.21,1),v(.21,0,.47,.182),Me==="E"&&(v(.21,.416,.395,.182),v(.21,.818,.47,.182)),Ee=.68),Me==="C"){let k=new Gt;k.moveTo(.797,.66),k.bezierCurveTo(.77,1.12,0,1.18,0,.5),k.bezierCurveTo(0,-.18,.77,-.12,.797,.34),k.lineTo(.588,.34),k.bezierCurveTo(.556,.095,.213,.102,.213,.5),k.bezierCurveTo(.213,.898,.556,.905,.588,.66),k.closePath(),C(k),Ee=.81}if(Me==="S"){let k=new Gt;k.moveTo(.747,.694),k.bezierCurveTo(.71,1.13,.02,1.1,.02,.704),k.bezierCurveTo(.02,.35,.54,.452,.54,.277),k.bezierCurveTo(.54,.124,.218,.133,.213,.31),k.lineTo(.001,.31),k.bezierCurveTo(.006,-.126,.758,-.115,.758,.293),k.bezierCurveTo(.758,.647,.24,.548,.24,.72),k.bezierCurveTo(.24,.861,.517,.873,.534,.694),k.closePath(),C(k),Ee=.758}if((Me==="I"||Me==="i")&&(v(0,0,.21,Me==="i"?.72:1),Me==="i"&&v(0,.8,.21,.2),Ee=.21),Me==="R"){let k=new Gt;k.moveTo(0,0),k.lineTo(0,1),k.lineTo(.43,1),k.bezierCurveTo(.85,1,.85,.49,.58,.43),k.lineTo(.8,0),k.lineTo(.55,0),k.lineTo(.36,.39),k.lineTo(.21,.39),k.lineTo(.21,0),k.closePath(),C(k,[ne(.31,.25,.1,.368,-.7)]),Ee=.79}if(Me==="N"&&(C(te([[0,0],[0,1],[.22,1],[.64,.36],[.64,1],[.85,1],[.85,0],[.63,0],[.21,.66],[.21,0]])),Ee=.85),Me==="n"){let k=new Gt;k.moveTo(0,0),k.lineTo(0,.72),k.lineTo(.2,.72),k.lineTo(.2,.63),k.bezierCurveTo(.36,.825,.68,.76,.68,.48),k.lineTo(.68,0),k.lineTo(.47,0),k.lineTo(.47,.435),k.bezierCurveTo(.47,.638,.21,.623,.21,.396),k.lineTo(.21,0),k.closePath(),C(k),Ee=.68}if(Me==="t"&&(v(.12,.01,.21,.93),v(0,.55,.48,.17),v(.19,.01,.29,.16),Ee=.48),Me==="e"){let k=new Gt;k.moveTo(.71,.31),k.bezierCurveTo(.765,.9,0,.88,0,.36),k.bezierCurveTo(0,-.12,.6,-.13,.697,.205),k.lineTo(.489,.205),k.bezierCurveTo(.395,.075,.21,.15,.21,.31),k.closePath();let ae=new Sn;ae.moveTo(.21,.44),ae.bezierCurveTo(.22,.624,.495,.622,.5,.44),ae.closePath(),C(k,[ae]),Ee=.718}(Me==="o"||Me==="d")&&(C(X(.362,.36,.362,.37),[X(.362,.36,.152,.197)]),Me==="d"&&v(.52,0,.21,1),Ee=.73),ie+=Ee+.085}let Be=Es(re);return Be.translate(-(ie-.085)/2,-.5,0),Be.scale(q,q,q),z(G,"Lettering",Be,O),y&&(G.rotation.x=-Kt/2),G}return{group:e,mat:t,ink:o,recess:c,rubber:l,steel:h,blackSteel:u,foil:p,gold:d,pcb:g,orange:_,red:x,white:m,copper:T,cable:S,edge:A,glass:L,haze:E,frost:U,mesh:z,box:w,disk:M,tor:F,lathe:Z,tube:H,path:se,circle:ue,rect:ne,slab:Re,rounded:$,band:me,batch:fe,route:Qe,populate:qe,screw:He,base:ee,word:ve,stipple:a}}function th(){let{group:i,mat:e,ink:t,recess:n,rubber:s,steel:r,blackSteel:a,foil:o,gold:c,pcb:l,orange:h,red:u,white:p,copper:d,cable:g,edge:_,glass:x,haze:m,frost:T,mesh:S,box:A,disk:L,tor:E,lathe:U,tube:z,path:w,circle:M,rect:F,slab:Z,rounded:H,band:se,batch:ue,route:ne,populate:Re,screw:$,base:me,word:fe,stipple:Ue}=eh("CX40"),Qe=i(null,"1977 \xB7 Atari CX40"),[qe,He,ot,ee,ve,Y,le,O]=["Base","Board","Domes","Shaft","Stick","Cover","Fire","Harness"].map(Le=>i(Qe,Le)),W=[[-39,-36],[39,-36],[-39,36],[39,36]],oe=95,ce=88,q=9,y=Ue(e("Carbon black ABS",2960688,.5),.071,.071,.32),G=Ue(e("Smoked bezel",2236964,.42),.068,.068,.21),re=me(qe,oe,ce,q,-15.1,-7.2,y,W),te=i(qe,"Fuji emblem",-8,-11.1,ce/2+.07);for(let Le of[-1,1])z(te,"Outer arch",p,[[Le*.72,1.9,0],[Le*.79,.03,0],[Le*1.15,-1.39,0],[Le*2.2,-2,0]],.22,10,6);A(te,"Central column",p,0,0,0,.44,4,.1),fe(qe,"ATARI",p,4,-11,ce/2+.07,4.09,!1),H(He,"Through-hole PCB",l,0,-1.61,0,90,1.61,83,5,.28,W.map(([Le,J])=>M(Le,J,1.36)));for(let[Le,J]of W)E(He,"Plated mount",c,Le,.012,J,1.79,.15);let ie=i(He,"Switch copper"),Be=-30;for(let Le=0;Le<4;Le++)for(let J=0;J<3;J++){let Ae=Kt/2*Le,rt=Math.cos(Ae),pt=Math.sin(Ae),ft=(J-1)*1.1,vt=[[16,ft],[24,ft],[29,ft+5],[38,ft+5],[40,ft+7]].map(([gt,qt])=>[gt*rt-qt*pt,gt*pt+qt*rt]);ne(ie,d,vt,.067,.42)}for(let Le=0;Le<3;Le++)ne(ie,d,[[-40,4+Le],[-35,4+Le],[-25,14+Le],[-21,14+Le],[-16,9+Le],[-16,0+Le]],.067,.29);ne(ie,d,[[-30,-29],[-30,-18],[-25,-13],[-15,-13],[-10,-18],[-2,-18],[-2,-36]],.068,.5),ne(ie,d,[[39,-31],[25,-31],[21,-27],[21,-19],[13,-11],[13,2]],.068,.44),ue(ie,"Track"),Re(He,90,83),fe(He,"ATARI",p,31,.125,36,3.25);let Me=[],Ee=i(ee,"Gimbal",0,5.63,0),C=[],v=e("Tempered steel",6116689,.21,.96),X=e("Actuated switch",16738081,.38,.21);X.emissive.set(16728320),X.emissiveIntensity=.74;for(let Le=0;Le<4;Le++){let J=Le*Kt/2,Ae=Math.cos(J)*17.3,rt=Math.sin(J)*17.3,pt=i(ot,["Right","Down","Left","Up"][Le]+" contact",Ae,.11,rt);L(pt,"Contact disc",a,0,.055,0,5.19,.108),E(pt,"Gold perimeter",c,0,.14,0,4.72,.235),E(pt,"Retention bead",r,0,.22,0,3.98,.14);let ft=U(pt,"Spring dome",v,0,0,0,[[0,.22],[3.98,.22],[3.78,.67],[3.23,1.37],[2.36,2.02],[1.22,2.39],[.01,2.49],[0,2.49]]),vt=E(pt,"Continuity indicator",X,0,.31,0,4.65,.42),gt=i(Ee,"Lever "+(Le+1));gt.rotation.y=-J;let qt=L(gt,"Radial axle",a,9.7,0,0,1.72,14.6);qt.rotation.z=Kt/2;for(let Zt of[4.6,14.2])L(gt,"Seat",o,Zt,0,0,2.64,.65,24).rotation.z=Kt/2;let zt=Array.from({length:109},(Zt,f)=>[4.93+f/108*8.97,Math.sin(f*dr/12)*2.24,Math.cos(f*dr/12)*2.24]);z(gt,"Nine-turn compression spring",o,zt,.316,126,7),H(gt,"Pressure shoe",r,17.3,-2.38,0,5.26,4.63,6.83,.78,.29),$(gt,17.3,2.22,0,1.4),C.push(i(gt,"Pressure centre",17.3,-2.38,0)),Me.push({x:Ae,z:rt,dome:pt,cap:ft,led:vt})}let k=S(Ee,"Brass ball",new gs(4.58,30,18),c);L(Ee,"Steel shaft",a,0,2.5,0,2.26,6.24),E(Ee,"Pivot collar",c,0,3.8,0,3.1,.48);let ae=[[-37,24],[37,24],[-14,-36],[37,-27]],j=-31,Ye=-27.5,Te=[M(0,0,11.6),M(j,Ye,8.48),...ae.map(([Le,J])=>M(Le,J,1.27))];H(Y,"Clear deck",x,0,10.65,0,oe,1.27,ce,q,.18,Te),se(Y,"Burnt orange lip",h,0,11.48,0,oe+.04,.46,ce+.04,q,.56,.068),se(Y,"Acrylic skirt",m,0,-5.72,0,oe-.86,16.4,ce-.86,q-.42,1.08,.079),E(Y,"Fire guide",_,j,11.93,Ye,8.77,.4);for(let[Le,J]of ae)L(Y,"Clear stand-off",T,Le,5.43,J,2.21,10.4,20),L(Y,"Thread",r,Le,5.9,J,.87,11.5,20),$(Y,Le,11.94,J,2.1);let De=i(Y,"Transparent inspection shell");for(let Le of[...Y.children])Le!==De&&De.add(Le);let Ve=i(Y,"CX40 injection moulding");for(let[Le,J]of ae)U(Ve,"Blind fixing post",t,Le,.28,J,[[1.11,0],[2.28,0],[2.39,9.43],[2.8,9.66],[1.11,9.66],[1.11,0]],18);se(Ve,"Body wall",y,0,-5.79,0,oe,15.73,ce,q,1.66,.36),H(Ve,"Textured top",y,0,9.94,0,oe,1.98,ce,q,.78,[M(0,0,12.42),M(j,Ye,9.09)]),se(Ve,"Recessed perimeter",t,0,11.93,0,oe-5.1,.16,ce-5.1,q-2.48,.42,.073);let Se=e("Tangerine screen ink",16742433,.42,.08);U(Ve,"Directional trim",G,0,11.922,0,[[23.16,0],[30.98,0],[31.01,.12],[30.89,.43],[30.48,.74],[29.82,.77],[29.62,.52],[23.99,.52],[23.8,.69],[23.4,.69],[23.16,.44],[23.16,0]],100);let Pe=i(Ve,"Eight-way dial");for(let Le=0;Le<8;Le++){let J=Le*Kt/4;S(Pe,"Enamel quadrant",new ia(25.6,28.17,15,1,J+.061,Kt/4-.122),Se,0,12.46,0).rotation.x=-Kt/2,Z(Pe,"Direction notch",Se,w([[0,-29.36],[1.38,-25.56],[-1.38,-25.56]]),0,12.46,0,.032).rotation.y=J}ue(Pe,"Vitrified ink"),fe(Ve,"TOP",Se,0,11.954,-35.98,3.34),U(Ve,"Fire register",t,j,11.926,Ye,[[8.21,0],[10.29,0],[10.29,.23],[10.11,.63],[9.65,.96],[8.69,.96],[8.19,.73],[8.17,.24],[8.21,0]],56),E(Ve,"Fire lip",a,j,12.88,Ye,8.82,.095,56);for(let Le of[-1,1]){let J=i(Ve,"Finger rake");for(let Ae=0;Ae<18;Ae++)A(J,"Embossed rib",t,Le*47.51,1.24,Ae*2.86-24.31,.22,9.69,.47);ue(J,"Edge ridges")}let nt=[[11.25,12.03],[22.16,12.03],[22.58,12.25],[22.78,12.66]];for(let Le=0;Le<5;Le++){let J=22.68-2.57*Le,Ae=12.63+3.23*Le;nt.push([J+.08,Ae+.48],[J-.15,Ae+1.05],[J-.78,Ae+1.67],[J-2.21,Ae+2.17],[J-2.85,Ae+2.52],[J-2.95,Ae+2.86],[J-2.57,Ae+3.23])}nt.push([9.97,29.35],[9.77,29.98],[9.09,30.43],[8.49,30.43],[8.42,30.29],[8.42,28.67],[9.71,25.97],[10.26,19.15],[11.25,12.03]);let et=U(ve,"Bellows",Ue(e("Rubber boot",1776672,.6),9,1.85,.13),0,0,0,nt,72),Oe=et.geometry.attributes.position,je=Oe.array.slice(),N=new mf,Ge=new ni,ke=nt.map(([,Le])=>Oi.smoothstep(Le,12.95,28.63)),Ne=NaN,Ce=NaN;function pe(Le,J){if(!(Ne===Le&&Ce===J)){Ne=Le,Ce=J;for(let Ae=0;Ae<nt.length;Ae++){Ge.identity().slerp(Xe.quaternion,ke[Ae]);for(let rt=Ae;rt<Oe.count;rt+=nt.length)N.fromArray(je,3*rt),N.y-=5.63,N.applyQuaternion(Ge),N.y+=5.63,Oe.setXYZ(rt,N.x,N.y,N.z)}Oe.needsUpdate=!0,et.geometry.computeVertexNormals(),et.geometry.computeBoundingSphere()}}let Xe=i(ve,"Grip pivot",0,5.63,0),st=U(Xe,"Grip",Ue(e("Textured elastomer",2500138,.46),3.1,6.45,.34),0,0,0,[[0,5.62],[3.1,5.62],[3.1,11.4],[6.7,14.6],[8.2,18.1],[8.2,24.77],[8.12,25.21],[8.36,25.66],[8.36,27.1],[8.23,27.27],[8.23,28.19],[8.5,29.4],[8.83,33.54],[8.76,66.7],[8.86,81.37],[8.87,84.2],[8.75,85.29],[8.31,86.57],[7.42,87.76],[6.83,88.14],[6.09,88.36],[0,88.36]],96),yt=st.geometry.attributes.position;for(let Le=0;Le<yt.count;Le++){N.fromBufferAttribute(yt,Le);let J=Math.atan2(N.x,N.z),Ae=J-Math.round(4*J/Kt)*Kt/4,rt=.93/Math.cos(Ae),ft=1+Oi.smoothstep(N.y,27,33)*(1-Oi.smoothstep(N.y,85,88.32))*(Math.min(.998,rt)-1);yt.setXYZ(Le,N.x*ft,N.y,N.z*ft)}st.geometry.computeVertexNormals(),E(Xe,"Mould seam",s,0,27.72,0,8.218,.082,64),L(Xe,"End cap",s,0,88.386,0,5.91,.051),E(Xe,"End cap lip",t,0,88.397,0,5.72,.055,60);let bt=i(Xe,"Ribbed thumb rest");for(let Le=-4;Le<=4;Le++)A(bt,"Fine rib",t,0,88.46,Le*.935,2*Math.sqrt(23-(Le*.935)**2),.112,.238);ue(bt,"Antislip ribs");let Nt=i(le,"Fire microswitch",j,0,Ye);H(Nt,"Brass plate",c,0,.1,0,13.4,1.06,13.4,.93,.18),H(Nt,"Switch body",a,0,1.16,0,11.3,2.12,11.3,.76,.22),U(Nt,"Return cup",r,0,3.27,0,[[2.41,0],[3.1,0],[3.1,1.63],[2.41,1.63],[2.41,0]]);let Pt=i(Nt,"Fire cap");L(Pt,"Plunger",t,0,7.74,0,2.33,5.89);let An=e("Vermilion resin",14756889,.265);U(Pt,"Red pushbutton",An,0,0,0,[[0,10.48],[7.15,10.48],[7.67,10.85],[7.67,16],[7.61,16.73],[7.27,17.38],[6.64,17.81],[6.18,17.94],[5.79,17.88],[4.62,17.54],[3.41,17.25],[1.98,17.07],[0,16.99]],64);let mn=E(Pt,"Reflector",p,0,16.45,0,7.53,.22),Rt=Array.from({length:80},(Le,J)=>[Math.cos(J*dr/16)*2.98,J/79*5.34,Math.sin(J*dr/16)*2.98]),Xt=i(Nt,"Fire return spring",0,4.87,0);z(Xt,"Compression wire",r,Rt,.2,104,6);function En(Le=!0){Ve.visible=!!Le,De.visible=!Le,mn.visible=!Le,re(Le)}z(O,"Joystick cord",g,[[13,-9,-43],[13,-9,-53],[1,-9,-60],[-19,-9,-58],[-27,-8,-51],[-13,-8,-45],[0,-7,-52],[-6,-7,-58],[-17,-7,-67]],1.76,90),H(O,"Connector",t,-18,-9.74,-70,11.7,5.85,7.7,1,.41),H(O,"DE-9 collar",r,-18,-8.95,-74.38,9.91,4.12,1.66,.54,.19);for(let Le=0;Le<9;Le++)L(O,"Pin",c,Le%5*1.66-21.4+(Le>4?.8:0),-7.6+(Le>4?1.52:0),-75.57,.39,1.06,10).rotation.x=Kt/2;L(O,"Strain relief",s,13,-9,-45.48,2.61,5.89,24).rotation.x=Kt/2;let tn=(Le,J,Ae)=>(Le=Oi.clamp((Le-J)/(Ae-J),0,1),Le*Le*(3-2*Le));function ln(Le=0,J=.5,Ae=0,rt=void 0){let pt=tn(Le,0,.74),ft=tn(Le,.22,1),vt=tn(Le,.48,1);function gt(P,K,Q,_e=0,he=ft){P.position.set((.792*K+.612*_e)*he,Q*pt,(.612*K-.792*_e)*he)}gt(qe,-82,-61,13),O.position.copy(qe.position),gt(He,-3,0),ot.position.copy(He.position),gt(le,-40,4,4),gt(ee,36,28,4,vt),gt(ve,72,48,9,vt),gt(Y,107,46.5,63,vt);let qt=2*J-1,zt=Math.abs(qt),Zt=Math.sign(qt),f=Zt*(.24*zt),b=rt??.24*Math.sin(Ae*3)*zt,I=f*Math.cos(b),D=f*Math.sin(b);Ee.rotation.set(D*.159,0,-I*.159),Xe.rotation.set(D,0,-I),pe(I,D);for(let P=0;P<4;P++){let{x:K,z:Q,cap:_e,led:he}=Me[P],Ie=Math.max(0,(I*K+D*Q)*.159-.646);_e.scale.y=1-1.1*Ie,_e.material=Ie>.002?X:v,he.scale.setScalar(Ie>.002?1:1e-4)}Pt.position.y=-1.41*tn(J,.72,.99),Xt.scale.y=1+Pt.position.y/5.34}return En(),ln(),{root:Qe,pose:ln,finish:En,focus:[31,34,19],anchors:[Me[2].dome,k]}}var wc=Math.PI;function nh(){let{group:i,mat:e,ink:t,recess:n,rubber:s,steel:r,blackSteel:a,foil:o,gold:c,pcb:l,orange:h,red:u,white:p,copper:d,cable:g,edge:_,glass:x,haze:m,frost:T,mesh:S,box:A,disk:L,tor:E,lathe:U,tube:z,path:w,circle:M,rect:F,slab:Z,rounded:H,band:se,batch:ue,route:ne,populate:Re,screw:$,base:me,word:fe,stipple:Ue}=eh("NES"),Qe=i(null,"1985 \xB7 NES controller"),[qe,He,ot,ee,ve,Y,le,O,W]=["Base","Board","Chip","Harness","Membrane","D-pad","Action","Menu","Cover"].map(J=>i(Qe,J)),oe=125,ce=54,q=4.26,y=5.5,G=-39,re=8.25,te=[27.4,45.5],ie=Ue(e("Warm grey",13289666,.54),.091,.091,.2),Be=e("Badge",1513243,.84,.46),Me=e("Legend red",14946599,.68,.32),Ee=e("Silicone elastomer",16185334,.31,.09,.36),C=e("White rim",16185594,.32,.07,.85),v=e("Conductive carbon",1250070,.62),X=e("Phosphor bronze",14321729,.37,.45),k=e("Active contact",16737056,.35);k.emissive.set(16731406),k.emissiveIntensity=.79;let ae=[[-52,-20],[0,-20],[51,-20],[-52,20],[0,20],[51,20]],j=[[-56,-21],[18,-21],[56,-21],[-56,20],[-18,20],[56,20]],Ye=me(qe,oe,ce,q,-10.52,-5.52,ie,ae),Te=e("Ruby silkscreen",15671854,.53),De=e("Scarlet keycap",14354716,.265),Ve=Ue(e("Carbon face foil",2170915,.58),.09,.09,.18),Se=e("Ecru surround",14934233,.45),Pe=e("Smoke print",8749699,.5),nt=Ue(e("Satin key",1644827,.42),.097,.097,.18);H(He,"Black resin board",l,0,-1.61,0,118,1.61,48,2.01,.29,ae.map(([J,Ae])=>M(J,Ae,1.25)));for(let[J,Ae]of ae)E(He,"Annulus",c,J,.004,Ae,1.57,.15,24);for(let J of[-1,1])A(He,"Alignment square",h,J*58.07,.061,-15.42,1.65,.11,1.65);Re(He,118,48,27);let et=i(He,"Parallel bus"),Oe=6.7,je=-11,N=-9;for(let J=0;J<8;J++){let Ae=N+1.24*(J-3.5);ne(et,d,[[Oe-1.5,Ae],[-6,Ae],[-17,Ae+1.65],[-22.9,Ae+1.65]],.062,.42)}for(let J=0;J<4;J++)ne(et,d,[[-18.6-J*.73,N+1.64*J],[-20.8-J*.72,6.54+J*.83],[-34.2-J,6.54+J*.83]],.064,.38);for(let J=0;J<3;J++){let Ae=J*.75;ne(et,d,[[-3+Ae,N],[-3+Ae,10.1+Ae],[-9,10.1+Ae]],.062,.39),ne(et,d,[[4+Ae,N],[5.6+Ae,10.1+Ae],[9.9,10.1+Ae]],.062,.39),ne(et,d,[[16.4+Ae,N],[16.4+Ae,10.1+Ae],[46,10.1+Ae]],.062,.39),ne(et,d,[[-18.62-Ae,N],[-27.6-Ae,-15.4],[-34-Ae,-15.4],[-37-Ae,-20]],.064,.39)}for(let J=0;J<te.length;J++){let Ae=te[J];ne(et,d,[[Ae,10.5],[Ae,y],[Ae+6,y],[Ae+6,-6.3],[Ae+2,-10.2],[20,-10.2]],.063,.45)}ue(et,"Copper bus");let Ge=i(ot,"CD4021B",Oe,.11,je);H(Ge,"DIP-16 package",t,0,.78,0,19.25,3.47,7.11,.61,.28),L(Ge,"Orientation dot",n,-7.86,4.27,1.97,.57,.052,18),L(Ge,"Keying notch",a,-9.12,4.27,0,.77,.055,16);for(let J of[-1,1])for(let Ae=0;Ae<8;Ae++){let rt=(Ae-3.5)*2.35;z(Ge,"Tin lead "+(J===-1?Ae+1:16-Ae),r,[[rt,2.4,J*3.45],[rt,2.36,J*4.23],[rt,1.9,J*4.66],[rt,.32,J*4.66],[rt,.19,J*4.98]],.234,12,6),L(He,"Pin land",o,Oe+rt,.14,je+J*4.96,.55,.2,15),L(He,"Through-hole solder",r,Oe+rt,-1.68,je+J*4.96,.51,.15,15)}let ke=i(ee,"Data wire",-37,0,-20);z(ke,"Serial lead",h,[[0,.23,0],[4,.29,3],[7.65,.28,4.38],[11,.2,4.38]],.52,24,9),H(ke,"Cable clamp",h,0,.17,0,6.41,1.12,6,1,.23);for(let J of[-2.1,2.1])$(ke,J,1.24,0,.81);z(ee,"Jacket",g,[[-37,.61,-20],[-37,.98,-27.15],[-37,1.54,-38.42],[-32,2,-43.3],[-13,2.67,-43.3],[7,3.49,-38.3],[11,3.5,-33.4],[2,3.13,-29.9],[-12,4.44,-31.5],[-16,6.8,-36.7],[-7,7.5,-47],[12.5,2.5,-58.5],[26.5,2.86,-58.5],[40,2.85,-52.4]],1.71,144,14),H(ee,"Strain relief",s,-37,-.59,-26.6,5.1,3.55,5.65,1.2,.32);let Ne=i(ee,"Seven-contact plug",40,2.83,-52.4);Ne.rotation.y=-.49,H(Ne,"Boot",t,1.28,-2.29,0,4.7,4.58,5.6,.83,.34),H(Ne,"Plug body",t,7.35,-3.25,0,8.72,6.54,9.45,1.03,.46),H(Ne,"Plug bezel",a,11.66,-2.81,0,.5,5.63,8.43,.22,.09);for(let J=0;J<7;J++){let rt=J<4?-.96:1.1,pt=-2.84+J%4*1.89;L(Ne,"Socket",c,12.02,rt,pt,.67,.34,14).rotation.z=wc/2,L(Ne,"Pin bore",n,12.02+.19,rt,pt,.43,.048,14).rotation.z=wc/2}let Ce=[],pe=[],Xe=[[G-7.8,y],[G,y-7.8],[G+7.8,y],[G,y+7.8],[-re,y],[re,y],...te.map(J=>[J,y])];for(let[J,[Ae,rt]]of Xe.entries()){let pt=i(He,["Left","Up","Right","Down","Select","Start","B","A"][J]+" contact",Ae,.12,rt),ft=H(pt,"Switch pad",X,0,0,0,4.15,.13,4.15,.37,.022);for(let gt=0;gt<5;gt++)A(pt,"Interdigitated finger",v,(gt-2)*.76,.157,gt%2?.36:-.36,.39,.043,3.26);let vt=i(ve,"Return cup "+(J+1),Ae,.27,rt);U(vt,"Silicone cup",Ee,0,0,0,[[.01,.01],[3.96,.01],[3.96,.65],[3.18,1.15],[2.84,2.94],[2.26,3.07],[.01,3.07]],24),L(vt,"Conductive pill",v,0,1.17,0,2.23,.74,22),Ce.push({patch:ft,plunger:vt})}function st(J=0,Ae=0,rt=0){let pt=11.4+rt,ft=3.96+rt;return w([[-ft,-pt],[ft,-pt],[ft,-ft],[pt,-ft],[pt,ft],[ft,ft],[ft,pt],[-ft,pt],[-ft,ft],[-pt,ft],[-pt,-ft],[-ft,-ft]].map(([vt,gt])=>[vt+J,gt+Ae]))}H(Y,"Directional frame",Ee,G,3.41,y,28.9,4.6,28.9,3.37,.37,[st(0,0,1.14)]),se(Y,"Frosted trim",C,G,8.015,y,28.5,.66,28.5,3.22,1.25,.17);let yt=i(Y,"Directional rocker",G,3.52,y),bt=st();bt.holes.push(M(0,0,2.94));let Nt=e("Directional engravings",394760,.65);for(let J=0;J<4;J++){let Ae=J*wc/2,rt=(ft,vt)=>[Math.cos(Ae)*ft+Math.sin(Ae)*vt,Math.cos(Ae)*vt-Math.sin(Ae)*ft],pt=[rt(0,-10.08),rt(1.94,-7.42),rt(-1.94,-7.42)];bt.holes.push(w(pt)),Z(yt,"Arrow groove",Nt,w(pt),0,.3,0,8.73);for(let ft=0;ft<2;ft++){let vt=rt(0,-5.66-ft*.69);H(yt,"Grip cleat",nt,vt[0],9.385,vt[1],3.47,.133,.31,.14,.05).rotation.y=Ae}}Z(yt,"Cruciform",nt,bt,0,0,0,9.39,.32),U(yt,"Concave pivot",nt,0,0,0,[[0,.38],[2.55,.38],[2.56,9.02],[2.51,9.15],[2.27,9.13],[1.73,8.93],[.88,8.74],[0,8.68]],44);let Pt=[st(G,y,1.38)];for(let J of te){H(le,"AB bezel",Ee,J,3.42,y,15.52,4.51,15.52,2.6,.31,[M(0,0,6.09)]),se(le,"White bezel",C,J,7.93,y,15.37,.72,15.37,2.51,1.12,.23);let Ae=i(le,J<40?"B":"A",J,3.53,y);U(Ae,"Concave button",De,0,0,0,[[0,0],[4.91,0],[5.3,.32],[5.3,8.84],[5.23,9.31],[5.02,9.74],[4.68,9.96],[4.23,10.02],[3.83,9.94],[3.26,9.76],[2.6,9.57],[1.75,9.42],[.8,9.31],[0,9.29]],64),Pt.push(M(J,y,5.96)),pe.push(Ae)}H(O,"Select and Start",Ee,0,3.42,y,34.39,4.56,10.71,5.34,.39,[-re,re].map(J=>F(10.94,5.97,2.85,J,0))),se(O,"Menu rim",C,0,7.98,y,34.22,.62,10.62,5.29,.92,.2);for(let J of[-re,re]){let Ae=i(O,J<0?"Select":"Start",J,3.49,y);H(Ae,"Elastomer key",nt,0,0,0,9.54,8.72,4.73,2.32,.91);let rt=i(Ae,"Rubber texture");for(let pt=-4;pt<=4;pt++)H(rt,"Sipe",t,pt*.69,8.704,0,.24,.098,2.04,.11,.044);ue(rt,"Rubber siping"),Pt.push(F(10.65,5.7,2.82,J,y)),pe.unshift(Ae)}H(W,"Clear face",x,0,8.71,0,oe,1.04,ce,q,.134,[...Pt,...j.map(([J,Ae])=>M(J,Ae,1.3))]),se(W,"Enamel keyline",h,0,9.36,0,oe,.43,ce,q,.54,.08);function An(J){let Ae=[[-33.85,-26.625+J]];for(let rt=0;rt<4;rt++)for(let pt=0;pt<=10;pt++){let ft=(rt-1+pt*.1)*wc/2,vt=q-.38-J;Ae.push([(rt<2?1:-1)*(oe/2-q)+vt*Math.cos(ft),(rt===0||rt===3?-1:1)*(ce/2-q)+vt*Math.sin(ft)])}return Ae.push([-40.15,-26.625+J]),Ae}Z(W,"Notched sidewalls",m,w([...An(0),...An(1.04).reverse()]),0,-4.12,0,12.83),A(W,"Cable bridge",m,-37,6.01,-26.11,6.3,5.4,1.04);for(let[J,Ae]of j)L(W,"Clear pillar",T,J,4.43,Ae,1.74,8.52,24),L(W,"Machine thread",r,J,5.35,Ae,.97,8.91,20),$(W,J,9.75,Ae,2.02);H(He,"Badge back",Be,35.2,7.43,-12.1,35.15,1.17,8.34,1.25,.16);for(let J of[24,46])L(He,"Badge post",a,J,3.79,-12.1,1.67,7.28,18);fe(W,"Nintendo",Me,35.25,9.79,-12.1,5.11);let mn=i(W,"Transparent inspection shell");for(let J of[...W.children])J!==mn&&mn.add(J);let Rt=i(W,"NES-004 case");Z(Rt,"Rear relief and flanks",ie,w([...An(0),...An(1.04).reverse()]),0,-4.11,0,12.82),A(Rt,"Cord stay",ie,-37,6.01,-26.11,6.3,5.39,1.04),H(Rt,"Cartridge grey bezel",ie,0,8.71,0,oe,1.22,ce,q,.44,[st(G,y,1.81),...te.map(J=>M(J,y,6.43)),...[-re,re].map(J=>F(11.78,6.84,3.39,J,y))]);let Xt=F(115.8,45.7,1.97);Xt.holes.push(st(G,y,2.47),...te.map(J=>F(15.83,15.83,1.81,J,y)),F(34.72,10.97,5.2,0,y)),Z(Rt,"Die-cut face foil",Ve,Xt,0,9.937,0,.135,.027);let En=i(Rt,"Hot-stamped stripes");for(let J of[-20.51,-14.57,-8.62,14.48,20.42])H(En,"Grey band",Pe,0,10.084,J,34.66,.035,4.5,1.24,.012);ue(En,"Smoke print"),Z(Rt,"Cross surround",Se,Object.assign(st(G,y,2.39),{holes:[st(G,y,1.44)]}),0,9.939,0,.188,.045);for(let J of te)H(Rt,"Key surround",Se,J,9.939,y,15.73,.19,15.73,1.77,.048,[M(0,0,5.91)]),E(Rt,"Key chamfer",Pe,J,10.105,y,6.05,.078,44),fe(Rt,J<40?"B":"A",Te,J+5.03,10.119,16.98,4.08);H(Rt,"Soft-key surround",Se,0,9.939,y,34.59,.36,10.83,5.17,.147,[-re,re].map(J=>F(10.8,6.1,3.01,J,0))),H(Rt,"Select/Start field",Pe,0,10.084,-2.76,34.65,.044,4.49,1.17,.017),fe(Rt,"SELECT",Te,-8.12,10.157,-2.76,2.52),fe(Rt,"START",Te,8.22,10.157,-2.76,2.52),fe(Rt,"Nintendo",Te,36.54,10.118,-12.56,5.58),E(Rt,"Trademark ring",Te,54.65,10.149,-14.64,.883,.091,24),fe(Rt,"R",Te,54.65,10.153,-14.64,1.18);for(let[J,Ae]of j)U(Rt,"Locating boss",ie,J,.43,Ae,[[.96,0],[1.78,0],[1.89,7.9],[2.16,8.28],[.96,8.28],[.96,0]],18);function tn(J=!0){Rt.visible=!!J,mn.visible=!J,Ye(J)}let ln=(J,Ae,rt)=>(J=Oi.clamp((J-Ae)/(rt-Ae),0,1),J*J*(3-2*J));function Le(J=0,Ae=.5,rt=0){let pt=ln(J,0,.69),ft=ln(J,.28,1),vt=ln(J,.47,1);function gt(Zt,f,b,I=0,D=ft){Zt.position.set((f*.952+I*.303)*D,b*pt,(f*.303-I*.952)*D)}gt(qe,-41,-20,0),gt(He,-18,0,0),ot.position.copy(He.position),ee.position.copy(He.position),gt(Y,49,30,17,vt),gt(le,27,25,4,vt),gt(O,5.5,8,-2,vt),gt(W,61,48,7,vt);let qt=Oi.clamp(Ae,0,1)*8,zt=Xe.map((Zt,f)=>Math.max(0,1-Math.abs(f+.5-qt)*2));yt.rotation.z=.102*(zt[0]-zt[2]),yt.rotation.x=.102*(zt[3]-zt[1]);for(let Zt=0;Zt<8;Zt++){let{patch:f,plunger:b}=Ce[Zt],I=zt[Zt];b.position.copy(Zt<4?Y.position:Zt<6?O.position:le.position),b.position.x+=Xe[Zt][0],b.position.z+=Xe[Zt][1],b.position.y+=.27,b.scale.y=1-.245*I,f.material=I>.5?k:X}pe[1].position.y=3.49-.75*zt[4],pe[0].position.y=3.49-.75*zt[5],pe[2].position.y=3.53-.75*zt[6],pe[3].position.y=3.53-.75*zt[7]}return tn(),Le(),{root:Qe,pose:Le,finish:tn,focus:[-6,3,-12],anchors:[ke,Ge]}}var va=new V;function Zn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;va.copy(e),va[n]=0,va.normalize();let l=.5*a/(a+o),h=1-va.angleTo(i)/c;return Math.sign(va[t])===1?h*l:o/(a+o)+l+l*(1-h)}var pr=class i extends rn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new V,l=new V,h=new V(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new V,x=.5/a;for(let m=0,T=0;m<u.length;m+=3,T+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,p[m+0]=l.x,p[m+1]=l.y,p[m+2]=l.z,Math.floor(m/g)){case 0:_.set(1,0,0),d[T+0]=Zn(_,l,"z","y",r,n),d[T+1]=1-Zn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[T+0]=1-Zn(_,l,"z","y",r,n),d[T+1]=1-Zn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[T+0]=1-Zn(_,l,"x","z",r,e),d[T+1]=Zn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[T+0]=1-Zn(_,l,"x","z",r,e),d[T+1]=1-Zn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[T+0]=1-Zn(_,l,"x","y",r,e),d[T+1]=1-Zn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[T+0]=Zn(_,l,"x","y",r,e),d[T+1]=1-Zn(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function ih(){let i=V,e=Math.PI*2,t=Math.PI,n=Math.sin,s=Math.cos,r=new Mn;r.name="N64 / optical stick";function a(R,B,de=0,we=0,xe=0){let $e=new Mn;return $e.name=B,$e.position.set(de,we,xe),R.add($e),$e}function o(R,B,de=.55,we=0,xe={}){return new Yn({name:R,color:B,roughness:de,metalness:we,...xe})}let c=(R,B,de=16251903)=>o(R,de,.27,.09,{transparent:!0,depthWrite:!1,opacity:B,side:an}),l=c("N64 / clear polycarbonate",.071),h=c("N64 / smoked edge",.18,14146784),u=c("N64 / frosted guide",.205),p=o("N64 / polished lip",16645114,.31,.12),d=o("N64 / pearl ABS",10920602,.39),g=o("N64 / thumb surface",14802123,.56),_=o("N64 / moulded heel",10197393,.51),x=o("N64 / carbon",1644829,.52),m=o("N64 / graphite",3420984,.41),T=o("N64 / elastomer",1776157,.78),S=o("N64 / lacquer",14694410,.34),A=o("N64 / marking",12395283,.45),L=o("N64 / mask",1907745,.67),E=o("N64 / copper",12142370,.43,.36),U=o("N64 / FPC",13323567,.41,.15),z=o("N64 / zinc",12106686,.32,.69),w=o("N64 / chrome",14869212,.28,.75),M=o("N64 / contact",14986584,.34,.53),F=o("N64 / A",1589690,.265),Z=o("N64 / B",33605,.29),H=o("N64 / C",16166407,.285),se=o("N64 / START",14159383,.29),ue=o("N64 / print blue",2503835,.5),ne=o("N64 / print red",13772350,.5);function Re(R,B){let de=new Uint8Array(R*R);for(let xe=0;xe<de.length;xe++)B=Math.imul(B,1664525)+1013904223>>>0,de[xe]=(B>>>23)+(B&255)+(B>>>8&255)>>>2;let we=new ii(de,R,R,or);return we.wrapS=we.wrapT=fi,we.magFilter=sn,we.minFilter=Un,we.generateMipmaps=!0,we.needsUpdate=!0,we}let $=Re(128,96),me=Re(128,731),fe=o("N64 / warm grey ABS",11381413,.48,.015,{bumpMap:$,bumpScale:.052}),Ue=o("N64 / shadow grey ABS",9605003,.52,.01,{bumpMap:$,bumpScale:.047}),Qe=o("N64 / joint shadow",2960175,.71),qe=o("N64 / satin shoulders",6710379,.35),He=o("N64 / raised bevel",13157821,.39),ot=o("N64 / warm elastomer",13420220,.69,0,{bumpMap:me,bumpScale:.086}),ee=o("N64 / knurled thumb rim",9868173,.64,0,{bumpMap:me,bumpScale:.067}),ve=o("N64 / rocker ABS",2368555,.35,0,{bumpMap:me,bumpScale:.025}),Y=o("N64 / embossed legend",4473675,.4),le=o("N64 / silk screen",3683901,.46),O=o("N64 / key insert",16053483,.38),W=a(r,"Lower case"),oe=a(r,"Mainboard"),ce=a(r,"D-pad"),q=a(r,"Optical joystick"),y=a(r,"Keycaps"),G=a(r,"Upper case"),re=a(r,"Cable"),te=[],ie=[];function Be(R,B){return(B?te:ie).push(R),R}let Me=Be(a(G,"Moulded upper housing"),!0),Ee=Be(a(W,"Moulded rear housing"),!0),C=Be(a(G,"Inspection shell"),!1),v=Be(a(W,"Inspection pan"),!1),X;function k(R=!0){if(R=!!R,X===R)return;X=R;let B=(de,we)=>{for(let xe of de)xe.visible=we,xe.traverse($e=>{$e.isMesh&&$e.layers.set(we?0:31)})};B(te,R),B(ie,!R)}function ae(R,B,de,we,xe=0,$e=0,We=0){let it=new Ft(de,we);return it.name=B,it.position.set(xe,$e,We),R.add(it),it.castShadow=!we.transparent,it.receiveShadow=!we.transparent,we.transparent&&(it.renderOrder=we===l?4:3),it}let j=new Map;function Ye(R,B){return j.has(R)||j.set(R,B()),j.get(R)}function Te(R,B,de,we,xe,$e,We,it,lt,wt=0){let Ht=Ye("b"+[We,it,lt,wt],()=>wt?new pr(We,it,lt,2,wt):new rn(We,it,lt));return ae(R,B,Ht,de,we,xe,$e)}function De(R,B,de,we,xe,$e,We,it,lt=We,wt=36){let Ht=Ye("c"+[We,it,lt,wt],()=>new Ui(lt,We,it,wt));return ae(R,B,Ht,de,we,xe,$e)}function Ve(R,B,de,we,xe,$e,We,it,lt=60){let wt=ae(R,B,Ye("r"+[We,it,lt],()=>new di(We,it,7,lt)),de,we,xe,$e);return wt.rotation.x=-t/2,wt}function Se(R,B,de,we,xe,$e,We,it=48){let lt=Ye("turned"+[it,...We],()=>new Ni(We.map(([wt,Ht])=>new Fe(wt,Ht)),it));return ae(R,B,lt,de,we,xe,$e)}function Pe(R){let B=R.geometry,de=B.getAttribute("position"),we=new Float32Array(de.count*2);for(let xe=0;xe<de.count;xe++)we[xe*2]=(de.getX(xe)+de.getY(xe)*.53)/13,we[xe*2+1]=(de.getZ(xe)-de.getY(xe)*.39)/13;return B.setAttribute("uv",new un(we,2)),R}function nt(R,B,de,we,xe,$e=40,We=9){return ae(R,B,new pi(new qn(we.map(it=>new i(...it))),$e,xe,We,!1),de)}function et(R,B=Gt){let de=new B;de.moveTo(R[0][0],-R[0][1]);for(let[we,xe]of R.slice(1))de.lineTo(we,-xe);return de.closePath(),de}let Oe=(R,B,de,we=48)=>Array.from({length:we},(xe,$e)=>[R+de*s($e*e/we),B+de*n($e*e/we)]);function je(R,B,de,we,xe,$e,We=0,it=[]){let lt=et(we);for(let Ht of it)lt.holes.push(et(Ht,Sn));let wt=new si(lt,{depth:$e-2*We,bevelEnabled:We>0,bevelSegments:3,bevelSize:We,bevelThickness:We,steps:1});return wt.rotateX(-t/2),ae(R,B,wt,de,0,xe+We,0)}function N(R,B,de,we,xe,$e,We,it,lt,wt=44){let Ht=et(Oe(0,0,We,wt));return Ht.holes.push(et(Oe(0,0,We-it,wt),Sn)),ae(R,B,Ye("s"+[We,it,lt,wt],()=>new si(Ht,{depth:lt,bevelEnabled:!1}).rotateX(-t/2)),de,we,xe,$e)}let Ge=[[0,-48],[24,-47],[48,-45.5],[61,-43],[72,-36],[79,-24],[82,-9],[81,9],[78,25],[74,36],[67,42],[59,42],[53,37],[48,26],[44,16],[40,10],[35,8],[28,9],[23,14],[20,26],[18.3,41],[15,53],[9,59],[0,60]],Ne=new qn(Ge.concat(Ge.slice(1,-1).reverse().map(([R,B])=>[-R,B])).map(([R,B])=>new i(R,0,B)),!0).getSpacedPoints(228).slice(0,-1);function Ce(R){return Ne.map((B,de,we)=>{let xe=we[(de+1)%we.length].clone().sub(we[(de+we.length-1)%we.length]).normalize();return[B.x-R*xe.z,B.z+R*xe.x]})}function pe(R,B,de,we){let xe=new Vt,$e=[],We=[],it=Ne.length;for(let lt=0;lt<we.length;lt++){let[wt,Ht]=we[lt];Ce(wt).forEach(([Dt,Jt],jt)=>{$e.push(Dt,Ht,Jt);let nn=jt+lt*it,$t=(jt+1)%it+lt*it,Qt=jt+(lt+1)%we.length*it,br=(jt+1)%it+(lt+1)%we.length*it;We.push(nn,Qt,$t,$t,Qt,br)})}return xe.setAttribute("position",new _t($e,3)),xe.setIndex(We),xe.computeVertexNormals(),ae(R,B,xe,de)}function Xe(R,B,de,we,xe,$e){let We=new qn(Ce(we).map(([it,lt])=>new i(it,xe,lt)),!0);return ae(R,B,new pi(We,240,$e,6,!0),de)}let st=11,yt=-49,bt=-15,Nt=[["START",0,-15,5.15,se],["B",34,-15,5.9,Z],["A",47,-7,6.1,F],["C up",59,-33,3.75,H],["C right",67,-25,3.75,H],["C down",59,-17,3.75,H],["C left",51,-25,3.75,H]],Pt=[[-7,32],[7,32],[7,44],[-7,44]];je(v,"Heel plate",_,Ce(3.9),-13,5.4,1.65,[Pt]),je(W,"Graphite liner",x,Ce(3.8),-7.6,1.3,.25,[Pt]),pe(v,"Heel perimeter",d,[[4,-12.6],[1.9,-11.5],[.7,-9.4],[.35,-6.3],[.56,-5.9],[1.9,-5.9],[2.5,-8.8],[5,-11.3]]),pe(v,"Vermilion seal",S,[[.48,-7.1],[.07,-6.9],[.03,-5.3],[.52,-4.9],[1.4,-5],[1.4,-6.6]]),pe(v,"Lower side wall",h,[[.47,-5],[.06,-.9],[0,.45],[1,.45],[1.72,-5]]),Xe(v,"Clear return rim",p,.5,.46,.25);let An=[Oe(0,st,16.1,72),Oe(yt,bt,14.7,64),...Nt.map(([,R,B,de])=>Oe(R,B,de+.45,36))];je(C,"Clear face / nine apertures",l,Ce(2.1),11.9,1.36,.11,An),pe(C,"Curved transparent skirt",l,[[.25,.7],[.03,3.2],[.28,7.5],[.78,10],[1.38,11.9],[2.17,13.24],[2.85,12.24],[2.18,10.8],[1.42,7],[1.22,.7]]),Xe(C,"Carmine face outline",A,2.01,13.01,.285),Xe(C,"Polished sidewall line",p,.54,.95,.34);function mn(R){let B=R?Me:Ee,de=R?fe:Ue,we=R?13.26:-13,xe=Ne.length,$e=R?1:-1,We=R?1.1:.34,it=St=>St<=0?0:St>=1?1:St*St*(3-2*St),lt=Ne.map((St,Cn,xn)=>{let Kn=xn[(Cn+1)%xe].clone().sub(xn[(Cn+xe-1)%xe]).normalize();return[-Kn.z,Kn.x]}),wt=Ne.map((St,Cn,xn)=>{let Kn=St.clone().sub(xn[(Cn+xe-1)%xe]),Dc=xn[(Cn+1)%xe].clone().sub(St),dh=Kn.angleTo(Dc),Mr=.77*Kn.length()/Math.max(.001,dh),Uc=it((St.z+5)/22),Is=1-it((Math.abs(St.x)-21)/17),Sr=4.25+1.52*it((St.z+41)/24)+Uc*(5.45-3.86*Is);return St.z<-40&&Math.abs(St.x)<26&&(Sr=3.2),Math.max(2.7,Math.min(Mr,Sr))});for(let St=0;St<3;St++)wt=wt.map((Cn,xn,Kn)=>.5*Cn+.25*(Kn[(xn+1)%xe]+Kn[(xn+xe-1)%xe]));let Ht=St=>Ne.map((Cn,xn)=>[Cn.x+lt[xn][0]*St(xn),Cn.z+lt[xn][1]*St(xn)]),Dt=Ht(St=>wt[St]),Jt=[[-20,-34],[20,-34],[21,-33],[21,-22],[20,-21],[-20,-21],[-21,-22],[-21,-33]];Pe(je(B,R?"Controller face":"Rear shell inset",de,Dt,R?we-1.44:we,1.44,0,R?An:[Pt,Jt]));let jt=[],nn=[],$t=11;for(let St=0;St<=2*$t+1;St++){let Cn=St>$t,xn=(Cn?2*$t+1-St:St)*t/(2*$t),Kn=Cn?1.32:.025,Dc=We+(we-We-$e*(Cn?1.44:0))*n(xn);Ht(Mr=>Kn+(wt[Mr]-Kn)*(1-s(xn))).forEach(([Mr,Uc],Is)=>{if(jt.push(Mr,Dc,Uc),St===$t)return;let Sr=St===$t*2+1?0:St+1,ph=St*xe+Is,wa=St*xe+(Is+1)%xe,Aa=Sr*xe+Is,mh=Sr*xe+(Is+1)%xe;R?nn.push(ph,Aa,wa,wa,Aa,mh):nn.push(ph,wa,Aa,wa,mh,Aa)})}let Qt=new Vt;Qt.setAttribute("position",new _t(jt,3)),Qt.setIndex(nn),Qt.computeVertexNormals();let br=Qt.getAttribute("normal");for(let St=0;St<xe;St++)br.setXYZ($t*xe+St,0,$e,0),br.setXYZ(($t+1)*xe+St,0,-$e,0),br.setXYZ(St,-lt[St][0],0,-lt[St][1]);Pe(ae(B,R?"Swept upper grips":"Swept lower grips",Qt,de))}mn(!0),mn(!1),pe(Ee,"Recessed shell joint",Qe,[[.29,.17],[.29,1.11],[1.28,1.11],[1.28,.17]]),Te(Ee,"Accessory connector cavity",x,0,-9.36,-27.5,42.5,2.91,13.48,.65),Te(Ee,"Socket tongue",m,0,-11.73,-27.5,37.8,2.08,3.4,.47);let Rt=[];for(let R=0;R<16;R++){let B=new rn(1.03,.18,2.36);B.translate((R-7.5)*2.12,-12.79,-27.5),Rt.push(B)}ae(Ee,"Accessory contacts",Es(Rt),M);for(let R of[-1,1]){for(let[B,de]of[[57,-23],[61,20],[10,19]])De(Ee,"Rear screw well",Qe,B*R,-13.06,de,2.47,.13,2.51,24),Ve(Ee,"Washer lip",_,B*R,-13.13,de,2.43,.16,28),Xt(Ee,B*R,-13.1,de,!0);for(let B=0;B<3;B++)Te(Ee,"Accessory retention rib",qe,R*(24+2.16*B),-13.12,-27.5,.87,.5,11.15,.22)}for(let[,R,B,de]of Nt)Se(Me,"Keyway",Qe,R,0,B,[[de+.41,11.7],[de+.46,12.93],[de+.49,13.3],[de+.32,13.38],[de+.18,13.23],[de+.18,11.72],[de+.41,11.7]],36),Se(Me,"Keyway fillet",He,R,0,B,[[de+.88,13.24],[de+.79,13.34],[de+.55,13.41],[de+.45,13.35],[de+.42,13.24]],40);function Xt(R,B,de,we,xe=!1){let $e=a(R,"Cross recess fastener",B,de,we);xe&&($e.rotation.x=t),De($e,"Countersink",x,0,0,0,1.86,.32,1.7,20),De($e,"Steel cap",z,0,.32,0,1.5,.37,1.31,20);for(let We=0;We<2;We++)Te($e,"Phillips recess",T,0,.51,0,1.67,.07,.32).rotation.y=We*t/2+.34}for(let[R,B]of[[-62,-39],[62,-39],[-37,-44],[37,-44],[-68,0],[68,0],[-18,-4],[18,-4]])Xt(C,R,13.21,B),Math.abs(R)>60&&(De(W,"Threaded standoff",_,R,-3.35,B,2.25,5.9,1.9,22),De(W,"Blind bore",T,R,-.35,B,.91,.18,.91,16),Xt(v,R,-13,B,!0));for(let R of[-1,1]){Xt(v,64*R,-13,27,!0),Xt(v,11*R,-13,22,!0);let B=a(G,R<0?"L bumper":"R bumper",R*52,10,-46.7);B.rotation.y=-R*.152,Te(B,"Shoulder pad",qe,0,0,0,23,6.8,8.9,2.4);for(let de=0;de<5;de++)Te(B,"Shoulder anti-slip ridge",Y,R*(2.5+1.4*de),.04,-4.44,.57,3.16,.34,.16);Te(B,"Shoulder plunger",_,0,-1,5.25,9,3,2.9,.64),Te(B,"Hinge pin",z,0,-2.7,3,16,1.05,1.1,.3)}let En={N:[[[0,4],[0,0],[3,4],[3,0]]],I:[[[1.5,0],[1.5,4]]],T:[[[0,0],[3,0]],[[1.5,0],[1.5,4]]],E:[[[3,0],[0,0],[0,4],[3,4]],[[0,2],[2.4,2]]],D:[[[0,0],[2,0],[3,1],[3,3],[2,4],[0,4],[0,0]]],O:[[[.6,0],[2.4,0],[3,.65],[3,3.35],[2.4,4],[.6,4],[0,3.35],[0,.65],[.6,0]]],6:[[[3,0],[.9,0],[0,1],[0,3.25],[.75,4],[2.4,4],[3,3.25],[3,2],[0,2]]],4:[[[2.4,4],[2.4,0],[0,2.75],[3,2.75]]],A:[[[0,4],[1.45,0],[3,4]],[[.8,2.5],[2.3,2.5]]],Z:[[[0,0],[3,0],[0,4],[3,4]]],B:[[[0,4],[0,0],[2,0],[3,1],[2,2],[0,2]],[[2,2],[3,3],[2,4],[0,4]]],S:[[[3,0],[.5,0],[0,.5],[0,1.5],[.5,2],[2.5,2],[3,2.5],[3,3.5],[2.5,4],[0,4]]],R:[[[0,4],[0,0],[2,0],[3,1],[2,2],[0,2]],[[1.5,2],[3,4]]]};function tn(R,B,de,we,xe,$e,We,it=.62){let lt=[];for(let wt=0;wt<B.length;wt++)for(let Ht of En[B[wt]])for(let Dt=1;Dt<Ht.length;Dt++){let[Jt,jt]=Ht[Dt-1],[nn,$t]=Ht[Dt],Qt=new rn((Math.hypot(nn-Jt,$t-jt)+it*.64)*We,.075,We*it);Qt.rotateY(-Math.atan2($t-jt,nn-Jt)),Qt.translate(We*((Jt+nn)/2-1.5+(wt-(B.length-1)/2)*4.45),0,We*((jt+$t)/2-2)),lt.push(Qt)}return ae(R,B,Es(lt),de,we,xe,$e)}let ln=a(G,"Maker mark",0,0,3.92);tn(ln,"NINTENDO",ue,-1.46,13.39,-43.8,.77,.87),tn(ln,"64",ne,13.5,13.4,-44.55,.55,.91),je(ln,"Emblem / green",Z,[[-4,-40],[-1.45,-40],[-1.45,-34.4],[-4,-34.4]],13.29,.18),je(ln,"Emblem / blue",F,[[1.45,-40],[4,-40],[4,-34.4],[1.45,-34.4]],13.29,.18),je(ln,"Emblem / red",ne,[[-3.8,-40],[-1.3,-40],[3.8,-34.4],[1.3,-34.4]],13.49,.14),je(ln,"Emblem / top",H,[[-4,-40],[-2.74,-40.78],[-.2,-40.78],[-1.45,-40]],13.3,.17),tn(Me,"START",le,0,13.32,-23.86,.52,.75);let Le=new di(1.87,.36,6,25,t*1.6);Le.rotateZ(t*.2),Le.rotateX(-t/2),ae(Me,"C key group",Le,le,59,13.29,-25);let J=[[-70,-28],[-61,-38],[61,-38],[71,-27],[71,-4],[67,4],[16,4]];for(let R=1;R<=32;R++){let B=.411+R*(t-.822)/32;J.push([17.46*s(B),st-17.46*n(B)])}J.push([-66,4],[-70,-5]),je(oe,"FR4 with stick recess",L,J,0,2.12,.25,[Oe(65,-6,1.8,18),Oe(-65,-6,1.8,18)]);function Ae(R,B=2.18,de=.42,we=E){for(let xe=1;xe<R.length;xe++){let[$e,We]=R[xe-1],[it,lt]=R[xe];Te(oe,"Etched bus",we,($e+it)/2,B,(We+lt)/2,Math.hypot($e-it,We-lt)+.11,.074,de).rotation.y=-Math.atan2(lt-We,it-$e)}}for(let R=0;R<4;R++){let B=R*1.16;Ae([[-52,-8-B],[-14,-8-B],[-10,-17-B],[10,-17-B],[13,-10-B],[33,-10-B],[36,-14-B],[59,-14-B]]),Ae([[46,-7-B],[27,-7-B],[23,-11-B],[18,-11-B]]),Ae([[22+B,-36],[22+B,-26],[12+B,-23],[12+B,-18]])}Ae([[-64,1],[-67,-5],[-67,-27],[-59,-35],[59,-35],[68,-26],[68,-5],[65,1],[20,1]],2.18,.24);for(let R=-9;R<=9;R++)for(let B=0;B<6;B++){let de=R*6.6,we=-33+B*6.6;B>3&&Math.abs(de)<18||(R*43+B*41+1e3)%11<5||Math.abs(de+49)<14&&we>-28||De(oe,"Plated via",E,de,2.195,we,.48,.16,.48,10)}let rt=a(oe,"Serial converter",-19,2.22,-27);Te(rt,"Controller IC",x,0,1.28,0,14,2.6,6.2,.35),De(rt,"Pin 1",_,-5.1,2.59,-1.8,.52,.1,.52,14);for(let R=0;R<8;R++)for(let B of[-1,1])Te(rt,"Gull wing leg",z,-5.74+R*1.64,.58,3.6*B,.61,1.11,1.42);for(let R=0;R<3;R++)Te(oe,"Cable contact",M,19+2.75*R,2.32,-35,1.9,.36,4.2);for(let R of[-1,1])Te(oe,"Shoulder switch",m,R*52,4.3,-36,8.3,4.2,5.2,.4);let pt=a(W,"Z return linkage",0,0,38);Te(pt,"Z button",d,0,-9.2,0,12.8,12.7,10.9,1.85),tn(pt,"Z",m,0,-2.81,0,.93),De(pt,"Pivot rod",z,0,-3.4,-4,.77,20.5).rotation.z=t/2;for(let R of[-1,1])De(pt,"Axle retaining clip",x,R*8.45,-3.4,-4,2.23,1.6,2.23,24).rotation.z=t/2;nt(pt,"Z spring",w,Array.from({length:117},(R,B)=>[1.46*s(B*e/12),-3.85+1.46*n(B*e/12),5.35+B*.081]),.28,145,6),Te(oe,"Z flex header",x,20,2.81,1.62,7.1,1.1,3.3,.29),Te(oe,"FPC fold",U,20,-1.58,4.88,5.12,8.58,.37,.08),Te(oe,"FPC flange",U,20,2.55,3.89,5.12,.34,2.28),je(oe,"Z flex circuit",U,[[17.44,4.85],[22.56,4.85],[22.56,9.65],[2.56,24.65],[2.56,33],[-2.56,33],[-2.56,22.05],[17.44,7.05]],-6.02,.27);for(let R=0;R<4;R++){let B=R*1.12-1.68;Ae([[20+B,5.04],[20+B,8.35+B*.51],[B,23.35+B*.51],[B,32.8]],-5.7,.21,S)}let vt=a(ce,"Directional well",yt,0,bt);Be(N(vt,"Acrylic guide",u,0,2.27,0,14.23,.91,12.24),!1),Be(Ve(vt,"Rim",p,0,14.46,0,13.8,.44),!1);let gt=a(Me,"Directional recess",yt,0,bt);function qt(R,B){return[[-B,-R],[-R,-R],[-R,-B],[R,-B],[R,-R],[B,-R],[B,R],[R,R],[R,B],[-R,B],[-R,R],[-B,R]]}je(gt,"Keyed shadow",Qe,Oe(0,0,14.62,64),10.61,1.45,.04,[qt(4.75,11.38)]),Pe(je(gt,"D-pad surround",fe,Oe(0,0,14.61,64),12.02,1.26,.08,[qt(5,11.69)])),Ve(gt,"Directional seat",He,0,13.27,0,14.6,.24),De(vt,"Central pivot",z,0,6.48,0,2,7.53,2.14);let zt=a(vt,"Rocker",0,10,0);je(zt,"Cruciform",ve,qt(3.95,10.6),0,6.48,.53),Se(zt,"Centre depression",m,0,0,0,[[0,6.475],[2.51,6.475],[2.65,6.515],[2.41,6.65],[1.97,6.57],[0,6.505]],40);for(let R=0;R<4;R++){let B=a(vt,"Directional membrane");B.rotation.y=R*t/2,De(B,"D-pad plunger",d,0,6.12,-8.25,2.24,6.65),De(B,"D-pad pad",T,0,2.61,-8.25,3.3,.84);let de=a(zt,"Embossing");de.rotation.y=R*t/2,je(de,"Arrow",Y,[[-1.83,-7.19],[0,-9.47],[1.83,-7.19]],6.45,.23,.068);for(let we=0;we<2;we++)Te(de,"Finger ridges",Y,0,6.5,-5.4-we*.73,4.14,.235,.31,.09)}for(let R=0;R<Nt.length;R++){let[B,de,we,xe,$e]=Nt[R],We=a(y,B,de,0,we);if(De(We,"Membrane",x,0,2.93,0,xe*.73,1.39,xe*.68),De(We,"Carbon pill",_,0,3.8,0,xe*.52,.55),De(We,"Key stem",d,0,8.52,0,xe*.48,8.88),Se(We,"Retainer",$e,0,0,0,[[0,10.37],[xe+.5,10.37],[xe+.64,10.53],[xe+.64,11.14],[xe+.42,11.32],[0,11.32]],40),Se(We,"Cap",$e,0,0,0,[[0,11.25],[xe,11.25],[xe,15.98],[xe-.05,16.46],[xe-.17,16.85],[xe-.42,17.13],[xe-.74,17.29],[xe-1.08,17.34],[xe-1.47,17.25],[xe*.5,17.19],[0,17.19]],48),R===0)Be(tn(We,B,O,0,17.24,0,.32,.68),!1);else if(R<3)tn(We,B,O,0,17.24,0,1.06,.74);else{let it=a(We,"C direction");it.rotation.y=-(R-3)*t/2,je(it,"Arrow",le,[[-1.72,.91],[0,-1.58],[1.72,.91]],17.18,.17,.04)}}let b=a(q,"Stick cartridge",0,0,st),I=a(b,"Gimbal frame",0,5.76,0);Be(N(b,"Clear cartridge",u,0,-4,0,15.6,1.02,18.15,64),!1),Be(Ve(b,"Top edge",p,0,14.1,0,15.11,.45),!1);let D=Be(a(b,"Octagonal guide"),!0);N(D,"Grey cartridge",qe,0,-4,0,15.6,.97,16.18,64);let P=Oe(0,0,10.95,8);je(D,"Octagonal bezel",He,Oe(0,0,15.34,64),12.08,2.68,.29,[P]),je(D,"Guide shadow",Qe,Oe(0,0,13.2,64),11.39,.77,.09,[Oe(0,0,9.32,8)]),Ve(D,"Bezel highlight",He,0,14.73,0,14.53,.22,64),Ve(Me,"Bezel joint",qe,0,13.24,st,15.95,.25,64);let K=new Vt,Q=[[11.08,14.49,0],[10.64,14.68,0],[9.56,14.96,.09],[6.7,15.1,.43],[4.13,15.18,.88],[2.87,15.24,1],[2.6,15.2,1],[2.53,15.03,1]],_e=48,he=[],Ie=[],ge=[];for(let R=0;R<Q.length;R++)for(let B=0;B<_e;B++){let[de,we]=Q[R],xe=e*B/_e,$e=de*(R<3?s(t/8)/s(xe%(t/4)-t/8):1);if(ge.push($e*s(xe),we,$e*n(xe)),Ie.push(s(xe)*$e/16,n(xe)*$e/16),R>0){let We=R*_e+B,it=R*_e+(B+1)%_e;he.push(We-_e,We,it-_e,We,it,it-_e)}}let ye=new _t(ge,3);K.setAttribute("position",ye),K.setAttribute("uv",new _t(Ie,2)),K.setIndex(he),ae(D,"Floating dust boot",K,o("N64 / pivot diaphragm",3881278,.64,0,{side:an}),0,0,0),De(b,"Cartridge floor",_,0,-4.61,0,15.6,1.49,15.6,56),De(b,"Socket",T,0,-2,0,14.44,2.94,13.68,56),De(b,"Bearing",m,0,.4,0,6.83,2.1,6.32,44),De(b,"Ball race",z,0,1.83,0,5.16,1.04,4.62);let be=a(I,"Analogue shaft");ae(be,"Spherical pivot",new gs(4.25,36,20),x),De(be,"Shaft",_,0,7.38,0,2.28,10.77,2.1),Se(be,"Stem taper",d,0,0,0,[[0,10.94],[2.42,10.94],[2.66,11.45],[3.27,12.32],[4.56,13.09],[6.87,13.86],[7.21,14.38],[0,14.38]],48);let ze=[[0,14.26],[6.86,14.26],[7.46,14.52],[7.83,14.93],[7.98,15.49],[7.93,16.15],[7.66,16.69],[7.27,17.07],[6.83,17.16],[6.55,17.1]];for(let R of[6.04,4.58,3.12,1.66]){let B=16.43+.0134*R*R;ze.push([R+.41,B+.06],[R+.24,B+.16],[R+.13,B+.28],[R,B+.32],[R-.14,B+.26],[R-.28,B+.072],[R-.44,B-.025])}ze.push([.8,16.44],[0,16.43]),Se(be,"Thumb cap",ot,0,0,0,ze,64),Ve(be,"Rolled perimeter",ee,0,14.89,0,7.75,.15,64);let ct=[];for(let R=0;R<72;R++){let B=R*e/72,de=new rn(.21,.8,.145);de.rotateZ(.23),de.translate(0,15.62,7.954),de.rotateY(B),ct.push(de)}ae(be,"Fluted edge",Es(ct),ee);let dt=[],mt=9.68,Ze=24;for(let R=0;R<2;R++){let B=a(I,R?"Pitch counter":"Roll counter");R&&(B.rotation.y=t/2);let de=a(B,R?"Pitch bearing":"Slotted wheels",0,0,mt),we=a(de,R?"Pitch wheel":"Roll wheel"),xe=[];for(let Dt=0;Dt<Ze;Dt++){let Jt=Dt*e/Ze,jt=.303*e/Ze,nn=($t,Qt)=>[$t*s(Qt),$t*n(Qt)];xe.push([nn(2.62,Jt-jt),nn(4.14,Jt-jt),nn(4.14,Jt+jt),nn(2.62,Jt+jt)])}let $e=je(we,"24 slotted apertures",x,Oe(0,0,4.69,96),-.39,.78,0,xe);$e.rotation.x=t/2,$e.position.set(0,0,-.39),Ve(we,"Plated perimeter",z,0,0,.41,4.48,.12,56).rotation.x=0,De(we,"Encoder centre",M,0,0,.11,1.82,1.24,1.76,24).rotation.x=t/2,De(we,"Recessed pin",x,0,0,.91,.93,.72,.93,18).rotation.x=t/2,Te(we,"Index",S,0,1.89,.46,.46,1.16,.18),De(B,"Output spindle",z,0,0,6.93,.79,4.9,.79,22).rotation.x=t/2;let We=a(B,R?"Pitch yoke":"Roll yoke"),it=R?7.81:5.32,lt=R?6.75:5.58;for(let Dt of[-1,1])Te(We,"Fork rail",R?_:m,Dt*3.02,it,0,.93,.88,lt*2,.19),Te(We,"End bridge",R?_:m,0,it,lt*Dt,6.86,.87,.98,.19),Te(We,"Yoke arm",R?_:m,0,it*.5,lt*Dt,1.54,it,1.01,.19),De(We,"Follower",M,0,0,Dt*lt,1.33,1.72,1.23,18).rotation.x=t/2;let wt=a(B,R?"LED and sensor":"Roll photocell",R?-3.42:3.42,0,mt),Ht=o(R?"N64 / pitch LED":"N64 / roll LED",16738852,.22,.03,{emissive:16732928,emissiveIntensity:.76});Te(wt,"Carrier",m,0,-4.68,0,2.33,2.6,5.32,.12);for(let Dt of[-1,1]){let Jt=a(wt,Dt>0?"Receiver":"Emitter",0,0,Dt*1.86);Te(Jt,"Insulator",x,0,-1.91,0,2.17,5.87,1.62,.21),Te(Jt,"Anode",M,0,-3.21,Dt*.9,.53,5.71,.25),De(Jt,"Lens",Dt<0?Ht:M,0,0,-Dt*.91,.77,.66,.71,18).rotation.x=t/2}dt.push({fork:We,wheel:we,lamp:Ht})}let at=a(re,"Three-wire lead",22,4,-44);De(at,"Strain relief",T,0,0,-.6,3.41,9.53,2.91,28).rotation.x=t/2;for(let R=0;R<4;R++)Ve(at,"Cord rib",m,0,0,-1.5-R*1.5,3.16,.36,24).rotation.x=0;nt(at,"Lead",T,[[0,0,-3],[0,2,-9],[7,2,-14],[28,1,-14],[47,0,-9],[51,0,-4],[48,0,-1],[32,0,-3],[22,3,-11],[31,5,-20],[43,5,-21],[59,5,-20]],1.85,88,11),De(at,"Plug barrel",d,65,5,-20,4.1,14.6,5.62,36).rotation.z=-t/2,De(at,"Plug opening",x,72.4,5,-20,4.73,.43,4.73,36).rotation.z=-t/2;for(let R=-1;R<=1;R++)De(at,"Plug terminal",M,72.65,5,-20+R*2.12,.54,.57,.54,12).rotation.z=-t/2;let Je=R=>Math.min(1,Math.max(0,R)),ht=R=>(R=Je(R),R*R*(3-2*R));function Bt(R=0,B=.5,de=0){R=Je(R),B=Je(B);let we=ht(R/.55),xe=ht((R-.39)/.61),$e=ht((R-.16)/.84);W.position.set(-76*xe,-19*we,4*xe),pt.position.set(12*xe,7*xe,38),oe.position.set(-39*xe,0,5*xe),ce.position.set(-15*xe,9*$e,4*xe),q.position.set(21*xe,11*ht((R-.105)/.348),-5*xe),y.position.set(0,17*$e,2*xe),G.position.set(52*xe,36*we,-2*xe);let We=1-.999*ht(R/.26);at.scale.setScalar(We),re.position.copy(oe.position);let it=2*B-1,lt=.222*it*n(3.62*de),wt=-.354*it;be.rotation.set(lt,0,wt,"ZXY");for(let Dt=0;Dt<Q.length;Dt++){let Jt=(Q[Dt][1]-5.76)*Q[Dt][2],jt=-Jt*Math.tan(wt),nn=Jt*Math.tan(lt)/s(wt);for(let $t=0;$t<_e;$t++){let Qt=Dt*_e+$t;ye.setXYZ(Qt,ge[3*Qt]+jt,ge[3*Qt+1],ge[3*Qt+2]+nn)}}ye.needsUpdate=!0,K.computeVertexNormals();let Ht=[wt,lt];dt.forEach(({fork:Dt,wheel:Jt,lamp:jt},nn)=>{Dt.rotation.z=Ht[nn],Jt.rotation.z=-Ht[nn]*4.5,jt.emissiveIntensity=Math.cos(Jt.rotation.z*Ze)>Math.cos(.606*t)?1.3:.08}),zt.rotation.set(-.025*lt,0,.025*wt),r.updateMatrixWorld(!0)}return Bt(0,.5,0),k(!1),{root:r,pose:Bt,finish:k,focus:[21,16.76,6]}}function sh(){let i=Math.PI,e=2*i,t=V,n=new Mn;n.name="2020 DualSense";let s=[],r=[],a=[],o=new Map,c=(f,b,I=.44,D=.06,P=1,K=0)=>{let Q=new Yn({name:f,color:b,roughness:I,metalness:D});return P<1&&(Q.opacity=P,Q.transparent=!0,Q.depthWrite=!1,Q.side=an,Q.forceSinglePass=!0),K&&(Q.emissive.set(b),Q.emissiveIntensity=K),Q},l=c("Pearl white ABS",14869995,.41,.025),h=c("White resin edge",16645369,.29),u=c("Anodised charcoal",2368810,.45,.39),p=c("Grip elastomer",1447447,.75,.03),d=c("Graphite thermoplastic",2105638,.39,.13),g=c("Carbon contact",855314,.44),_=c("Slate solder mask",1645601,.66),x=c("Tinned leads",8882832,.36,.7),m=c("Brushed steel",9804187,.28,.78),T=c("Brass reduction gears",13801788,.34,.61),S=c("Copper tracks",11813941,.42,.36),A=c("Vermilion retaining rings",14891541,.37,.16,1,.02),L=c("Status light",16729362,.32,.09,1,.8),E=c("Clear injection moulding",13489374,.33,.1,.045),U=c("Cut polycarbonate edge",15133682,.23,.09,.48),z=c("Optical diffuser",11450308,.35,.21,.15),w=c("Frosted key cap",14934746,.34,.16,.61),M=c("Smoked actuator cover",7500405,.39,.16,.64),F=c("Microtextured thumb grip",2369068,.69,.01),Z=c("Knurled thumb rim",2040361,.53,.04),H=c("Midnight satin inlay",1513762,.43,.09),se=c("Satin nickel accent",6778496,.33,.55),ue=c("Polar white ABS",15330546,.39,.035),ne=c("Opal key inserts",11778766,.32,.12),Re=c("Recessed key marking",3356999,.42,.09),$=c("Blue light guide",1671423,.21,.15,1,1.1),me=c("Pearlescent capacitive surface",14541289,.42,.035),fe=c("Optical resin",15267839,.13,.08,.22),Ue=c("Trigger satin graphite",2106156,.3,.14),Qe=new Uint8Array(9216*4),qe=123069;for(let f=0;f<Qe.length;f+=4)qe=Math.imul(1664525,qe)+1013904223>>>0,Qe[f]=Qe[f+1]=Qe[f+2]=qe>>>24,Qe[f+3]=255;function He(f,b,I){let D=new ii(Qe,96,96,vn);D.wrapS=D.wrapT=fi,D.repeat.set(...I),D.magFilter=sn,D.minFilter=Un,D.generateMipmaps=!0,D.needsUpdate=!0,f.bumpMap=D,f.bumpScale=b}He(F,.064,[5,1.75]),He(ue,.017,[1,1]),He(me,.021,[.09,.09]),He(H,.024,[1,1]);function ot(f,b,I,D,P=56){return le(f,b,Y("turn "+[P,...I.flat()],()=>new Ni(I.map(([K,Q])=>new Fe(K,Q)),P)),D)}function ee(f,b,I=0,D=0,P=0){let K=new Mn;return K.name=b,K.position.set(I,D,P),f.add(K),K}function ve(f,b,I,D){let P=ee(n,f);return s.push([P,b,I,D]),P}function Y(f,b){return o.has(f)||o.set(f,b()),o.get(f)}function le(f,b,I,D,P=0,K=0,Q=0){let _e=new Ft(I,D);return _e.name=b,_e.position.set(P,K,Q),_e.castShadow=!D.transparent,_e.receiveShadow=!D.transparent,D.transparent&&(_e.renderOrder=D===E?4:D===U?3:D===w?2:1),f.add(_e),_e}function O(f,b,I,D,P,K,Q,_e,he,Ie=0){return le(f,b,Y("box "+[K,Q,_e,Ie],()=>Ie?new pr(K,Q,_e,1,Ie):new rn(K,Q,_e)),he,I,D,P)}function W(f,b,I,D,P,K,Q,_e,he=32,Ie=K){return le(f,b,Y("can "+[K,Q,he,Ie],()=>new Ui(Ie,K,Q,he)),_e,I,D,P)}function oe(f,b,I,D,P,K,Q,_e,he=40,Ie=6){return le(f,b,Y("ring "+[K,Q,he,Ie],()=>new di(K,Q,Ie,he).rotateX(-i/2)),_e,I,D,P)}function ce(f,b,I,D,P,K=!0,Q=!1,_e=0){let he=I.map(ge=>new t(...ge)),Ie=new qn(he,Q,K?"centripetal":"catmullrom",0);return le(f,b,new pi(Ie,_e||(he.length-(Q?0:1))*(K?4:1),D,5,Q),P)}function q(f){return new Gt(f.map(([b,I])=>new Fe(b,I)))}function y(f,b,I,D){let P=new Sn;P.absarc(b,I,D,0,e,!0),f.holes.push(P)}function G(f,b,I,D,P,K,Q,_e,he=0,Ie=12){let ge=new si(I,{depth:_e,curveSegments:Ie,bevelEnabled:!!he,bevelSegments:2,bevelSize:he,bevelThickness:he});return ge.rotateX(i/2).translate(0,_e/2,0),le(f,b,ge,D,P,K,Q)}function re(f,b,I,D,P=1){W(f,"Captive screw",b,I,D,P,.45,x,12),O(f,"Cross recess",b,I+.234,D,1.4*P,.04,.23*P,g),O(f,"Recess stem",b,I+.235,D,.23*P,.042,1.3*P,g)}function te(f,b,I=0,D=0){let P=new Gt;return P.moveTo(I-24*b,D-15*b),P.bezierCurveTo(I-26*b,D-15*b,I-26*b,D-13*b,I-26*b,D-11*b),P.lineTo(I-21*b,D+10*b),P.bezierCurveTo(I-20*b,D+14*b,I-18*b,D+15*b,I-14*b,D+15*b),P.lineTo(I+14*b,D+15*b),P.bezierCurveTo(I+18*b,D+15*b,I+20*b,D+14*b,I+21*b,D+10*b),P.lineTo(I+26*b,D-11*b),P.bezierCurveTo(I+26*b,D-13*b,I+26*b,D-15*b,I+24*b,D-15*b),P.lineTo(I-24*b,D-15*b),P}let ie=ve("01 \xB7 White rear housing",-79,-24,35),Be=ve("02 \xB7 Dual wing circuits",-79,-24,35),Me=ve("03 \xB7 Haptic actuators",-57,-11,29),Ee=ve("04 \xB7 Logic board and grille",-34,-8,27),C=ve("05 \xB7 Stick gimbals",41,29,14),v=ve("06 \xB7 Adaptive feedback units",-8,26,11),X=ve("07 \xB7 Trigger paddles",19,38,11),k=ve("08 \xB7 Elastomer keys and lenses",86,49,-31),ae=ve("09 \xB7 Polycarbonate face and pad",91,49,-20),j=new Gt;j.moveTo(0,-49.2),j.bezierCurveTo(12,-49.2,26,-50,38,-50),j.bezierCurveTo(53,-50,60,-41,65.8,-24),j.bezierCurveTo(73,-4,79.7,17,79.8,35),j.bezierCurveTo(80,51,74,59,65,59),j.bezierCurveTo(55,59,51,53,47,42),j.bezierCurveTo(42,28,40,23,29,21.8),j.bezierCurveTo(21,21,9,21,0,21);let Ye=j.getPoints(10),Te=Ye.concat(Ye.slice(1,-1).reverse().map(f=>new Fe(-f.x,f.y))),De=Te.length,Ve=Te.map((f,b)=>{let I=Te[(b+1)%De].clone().sub(Te[(b+De-1)%De]).normalize();return new Fe(-I.y,I.x)}),Se=f=>Te.map((b,I)=>[b.x+Ve[I].x*f,b.y+Ve[I].y*f]),Pe=(f,b)=>-8*Math.pow(Math.max(0,b-5)/54,1.55);function nt(f,b,I){let D=[],P=[];b.forEach(([Q,_e],he)=>Se(Q).forEach(([Ie,ge],ye)=>{if(D.push(Ie,_e+Pe(Ie,ge),ge),he){let be=(he-1)*De+ye,ze=(he-1)*De+(ye+1)%De;P.push(be,be+De,ze,ze,be+De,ze+De)}}));let K=new Vt;return K.setAttribute("position",new _t(D,3)),K.setIndex(P),K.computeVertexNormals(),le(ie,f,K,I)}function et(f,b,I,D,P,K){let Q=G(f,b,q(Se(I)),D,0,P,0,K),_e=Q.geometry.getAttribute("position");for(let he=0;he<_e.count;he++)_e.setY(he,_e.getY(he)+Pe(_e.getX(he),_e.getZ(he)));return Q.geometry.computeVertexNormals(),Q}nt("Swept rear cup",[[9,-16],[5.6,-15.45],[3.6,-14.1],[2,-11.7],[.8,-8.4],[.12,-4],[0,1],[.32,5],[.95,7.5],[1.6,8.7],[2.4,9],[3,8.8],[3.5,8],[3.6,5],[3.6,0],[4,-5],[5.5,-10],[7,-12],[9,-12.3]],l);let Oe=et(ie,"Lower shell web",8.85,l,-14.16,3.68);Oe.updateMatrixWorld(!0),nt("Half-shell joint",[[.055,-1],[-.05,-.85],[-.07,-.45],[.04,-.35]],u),nt("Top sealing land",[[2.3,8.98],[2.5,9.12],[3.15,8.95],[3.6,8]],h);let je=Se(4.1);ce(ie,"Inside lip",je.map(([f,b])=>[f,7.5+Pe(f,b),b]),.36,u,!1,!0);for(let f=0;f<De;f+=4){let[b,I]=je[f];if(Math.abs(b)<30)continue;let D=O(ie,"Moulded strengthening web",b,-3.8+Pe(b,I),I,2.6,14,.64,l);D.rotation.y=-Math.atan2(Ve[f].y,Ve[f].x)}for(let f of[-1,1]){for(let[b,I]of[[29,-45],[61,-23],[69,7],[48,30],[71,49],[29,17]]){let D=Pe(b,I);W(ie,"Tapped spacer",f*b,D-2,I,1.46,20,h,18),re(ie,f*b,D+8,I,.94)}for(let[b,I]of[[29,-37],[53,-19],[57,12],[61,39]]){let P=new ss(new t(f*b,-40,I),new t(0,1,0)).intersectObject(Oe,!1)[0];if(!P)continue;let K=ee(ie,"Rear fastener",f*b,P.point.y,I);K.quaternion.setFromUnitVectors(new t(0,1,0),P.face.normal),W(K,"Rear screw socket",0,0,0,1.79,.26,u,18),W(K,"Rear recessed fastener",0,.13,0,1.12,.17,x,12),O(K,"Drive slot",0,.224,0,1.6,.042,.33,g)}}O(ie,"Rear compliance plate",0,-16.08,-8,41,.3,19,z);for(let f=0;f<8;f++)O(ie,"Rear etch",0,-16.29,-13+1.28*f,14+10*Math.abs(Math.cos(2*f)),.08,.31,x);O(ie,"USB surround",0,0,-49.2,14,6.8,2,u,1),O(ie,"USB opening",0,0,-50.15,11,4.7,1.2,g,.6),O(ie,"Type C tongue",0,0,-50.81,7.6,.8,.91,x),O(ie,"Bottom microphone switch",0,7.7,19.4,10,3.6,4.35,u,1.5),O(ie,"Mute key",0,9.5,19.15,9.5,1.6,4.2,x,.7),W(ie,"Headset ring",0,-3,21,3.05,2,x).rotation.x=i/2,W(ie,"TRRS socket",0,-3,22,1.87,1,g).rotation.x=i/2;let N=[[27,-44],[43,-44],[52,-40],[59,-28],[64,-12],[68,-2],[73,19],[74,33],[73,45],[69,51],[64,53],[57,49],[53,41],[47,27],[39,16],[26,12],[23,-5],[24,-20]];for(let f of[-1,1]){let b=f<0?"Left ":"Right ",I=ee(Be,b+"controller PCB"),D=q(N.map(([ge,ye])=>[f*ge,ye]));for(let[ge,ye]of[[61,1],[53,18],[56,-25],[46,-38],[65,49]])y(D,f*ge,ye,1.15);let P=G(I,"PCB wing",D,_,0,-9.9,0,1.24),K=P.geometry.attributes.position;for(let ge=0;ge<K.count;ge++)K.setY(ge,K.getY(ge)+Pe(K.getX(ge),K.getZ(ge)));P.geometry.computeVertexNormals();let Q=ee(I,"Shoulder and front daughterboard",f*47,-1,-18);W(Q,"Contact datum",0,-1,0,17.8,2.1,g,48),W(Q,"Peripheral disk",0,1,0,16.6,2.2,u,48),oe(Q,"Key membrane lip",0,2.45,0,15.9,.61,x,48),W(Q,"Membrane",0,3,0,15.35,1.2,M,48);for(let ge=0;ge<4;ge++){let ye=ge*i/2,be=10*Math.sin(ye),ze=-10*Math.cos(ye);W(Q,"Switch pocket",be,3.74,ze,f<0?4.2:5.68,.6,g,20),oe(Q,"Switch collar",be,4.48,ze,f<0?3.84:5.52,.34,x,24),W(Q,"Switch dome",be,4.2,ze,2.31,.82,u,18),W(Q,"Conductive carbon pill",be,4.8,ze,1.6,.4,f<0?T:g,16),W(Q,"Switch closure",be,5.13,ze,.83,.28,f<0?m:x,12)}let _e=[[[34,-42],[34,-34],[46,-34],[51,-29],[51,-23]],[[37,-11],[46,-11],[46,2],[54,2],[54,11],[49,11],[49,17],[56,17]],[[58,-24],[62,-24],[62,-10],[64,-10],[64,0],[67,0],[67,15],[70,15],[70,38],[68,38],[68,48],[63,48]],[[56,-12],[56,-3],[60,-3],[60,15],[57,15],[57,22]],[[33,-8],[33,-15],[29,-15],[29,-26]]];for(let ge=0;ge<_e.length;ge++){let ye=_e[ge],be=(ze,ct)=>Math.max(-4.4,1.1+Pe(ze,ct));for(let ze=0;ze<ye.length-1;ze++){let[ct,dt]=ye[ze],[mt,Ze]=ye[ze+1],at=be(ct,dt),Je=be(mt,Ze),ht=O(I,"Laminated copper track",f*(ct+mt)/2,(at+Je)/2,(dt+Ze)/2,dt===Ze?Math.abs(mt-ct)+.95:.98,.42,ct===mt?Math.hypot(Ze-dt,Je-at)+.95:.98,S);dt!==Ze&&(ht.rotation.x=-Math.atan((Je-at)/(Ze-dt)))}for(let[ze,ct]of[ye[0],ye[ye.length-1]])W(I,"Track via",f*ze,be(ze,ct),ct,.79,.6,T,12)}for(let ge=0;ge<13;ge++){let ye=52+4.7*(ge%3),be=-1+3.4*Math.floor(ge/3);O(I,"SMD capacitor",f*ye,-3.5,be,3.1,1.3,1.48,d);for(let ze of[-1,1])O(I,"SMD solder",f*ye+ze*1.4,-3.4,be,.52,1.34,1.5,x)}O(I,"Haptics driver tray",f*57,-4,6.8,15,7.5,17.2,u,.68),O(I,"Haptics IC",f*57,.4,6.8,7.1,2.4,7.6,g,.61);for(let ge of[-1,1]){for(let ye=0;ye<6;ye++)O(I,"Haptics driver pin",f*57+ge*4,.82,3.85+ye*1.08,1.47,.51,.39,x);O(I,"Stiffening rail",f*57+ge*7.62,1,7.6,.78,2.1,16,x),re(I,f*57+ge*7.62,2.1,12.87,.81)}O(I,"Motor bridge",f*58,1.5,15.3,17.5,1.8,1.45,m,.39),O(I,"Driver inspection window",f*57,2.35,7,15,.6,15,z),O(I,"Pulse diode",f*60,2.86,2.45,1.48,.53,1.19,L);for(let[ge,ye]of[[36,-41],[64,-8],[69,13],[42,16],[63,49],[48,17]]){let be=3+Pe(ge,ye);W(I,"PCB standoff",f*ge,be-6,ye,1.27,11.6,u,12),re(I,f*ge,be,ye,.81)}for(let[ge,ye,be,ze]of[[30,-41,33,-28],[48,16,51,29],[66,-10,68,4]])ce(I,"Wire sleeve",[[f*ge,3,ye],[f*be,3+Pe(be,ze),ze]],.84,x,!1),ce(I,"Return path",[[f*(ge-.72),2.71,ye],[f*(be-.72),2.71+Pe(be,ze),ze]],.39,g,!1);let he=ee(Me,b+"linear resonant actuator",f*61.7,-4.5,31.2);he.rotation.order="YXZ",he.rotation.y=f*.196,he.rotation.x=.213;let Ie=(ge,ye,be,ze,ct)=>{let dt=W(he,ct,0,0,ge,ye,be,ze,32);return dt.rotation.x=i/2,dt};Ie(0,8.51,16.16,m,"Steel actuator sleeve");for(let ge of[-1,1]){Ie(ge*7.8,8.78,.77,x,"Swaged end seam"),Ie(ge*8.98,8.95,1.71,u,"Elastomer cradle"),Ie(ge*9.82,7.5,.97,m,"End plate"),Ie(ge*10.38,5.2,.73,u,"Moving magnet assembly"),Ie(ge*11.1,1.27,1.8,x,"Guide pin");for(let ye of[-1,1])O(he,"Retaining lug",ye*8.38,1,ge*8.69,2.77,3.24,1.71,u,.43),re(he,ye*8.38,2.66,ge*8.69,.68)}O(he,"Coil connector",0,0,13.5,10,4.9,3.72,d,.6),W(he,"Haptic feedback LED",0,2.84,13.6,.82,.79,L,12),ce(I,"Actuator winding",[[f*57,1,14],[f*52.7,.43,20],[f*54,-2,35],[f*60,-4,45]],.46,S),ce(I,"Actuator ground",[[f*60,1,14],[f*62,1,18],[f*70,-2,29],[f*70,-4,45]],.55,g),O(ie,"L1 / R1 shoulder bumper",f*46,6,-47.65,18,4.86,4.3,d,1.18),O(ie,"Shoulder bearing",f*46,3,-46.4,15,2.1,2.7,m,.6)}let Ge=te(0,1.003,0,-31.7);G(Be,"Touch digitizer backing",Ge,d,0,4.8,0,2.7,.38),ce(Be,"Copper touch electrode",te(0,1.011,0,-31.7).getPoints(6).slice(0,-1).map(f=>[f.x,6.26,f.y]),.55,A,!1,!0),O(Be,"FFC plug",0,-3,-14,15,1.2,5,u,.36);for(let f=0;f<13;f++)O(Be,"Flexible contact",f-6,-2.23,-13.6,.41,.36,3.61,T);for(let f of[-1,1]){for(let[b,I]of[[3,-6],[9,11],[19,13],[16,-1],[13,-10]])W(Be,"Central board support",f*b,-9.6,I,1.08,5.4,l,12),re(Be,f*b,-6.87,I,.72);ce(Be,"Antenna return",[[4*f,-10,17.6],[11*f,-10.5,18.1],[21*f,-11,17.6],[28*f,-9,13.6]],.39,x)}O(Ee,"Audio and microphone controller",0,-3.75,2,17,6.2,31,d,.83),O(Ee,"Microcontroller",0,.1,6,11,1.71,10,g,.31);for(let f=0;f<8;f++)for(let b of[-1,1])O(Ee,"Castellated pin",b*5.94,.35,2+f*1.17,1.62,.48,.46,x);for(let f=0;f<4;f++)O(Ee,"Power bus",0,1.01,12+f,7,.25,.28,S);for(let f of[-1,1])W(Ee,"Status diode",f*3.8,2.8,-1.51,1.05,.88,L,16);O(Ee,"Speaker surround",0,4.85,-9,19,4.4,9.73,g,.96);let ke=q([[-8.7,-4],[-8.7,4],[8.7,4],[8.7,-4]]);for(let f=0;f<2;f++)for(let b=0;b<5-f;b++)y(ke,(b-2+f*.5)*2.91,(f-.5)*3.2,.87);G(Ee,"Perforated speaker grille",ke,x,0,7.54,-9,.89,.065,7);for(let f of[-1,1]){let b=ee(C,f<0?"Left analogue module":"Right analogue module",f*24.7,0,3.43);O(b,"Gimbal carrier",0,-6.7,0,24,5.44,24,u,1.4),O(b,"Module flex",0,-3.42,0,27,.89,24,S,.57);for(let D=0;D<4;D++){let P=ee(b,"Encoder bearing");P.rotation.y=D*i/2,O(P,"Bushing",0,1,13,6.55,6.75,2.15,x,.71),O(P,"Potentiometer",0,.24,13.7,4.8,4.5,2.42,u,.39),re(P,10.63,-2.7,10.63,.9)}W(b,"Gimbal ring",0,1,0,14.12,4.83,d,48),W(b,"Gimbal shield",0,4.31,0,15.61,1.22,z,48),oe(b,"O-ring",0,5.35,0,15.49,.48,U),oe(b,"Outer retaining ring",0,6.4,0,13.68,.88,A,48),W(b,"Thumbstick gaiter",0,7.23,0,12.85,4.55,g,48,9.97),W(b,"Pivot spindle",0,11.58,0,6.6,6.36,d),ot(b,"Thumb pad collar",[[0,12.25],[6.8,12.25],[8.3,12.76],[9.83,13.25],[10.14,13.84],[10.05,14.22],[8.82,15.15],[0,15.15]],d),ot(b,"Concave grip",[[0,13.91],[9.64,13.91],[10.41,14.27],[10.86,14.86],[10.93,16.22],[10.74,17.22],[10.22,17.96],[9.38,18.22],[8.6,18.21],[8.1,17.98],[7.65,17.47],[7.36,17.04],[6.85,16.8],[6,16.68],[4.5,16.49],[3,16.35],[1.5,16.29],[0,16.28]],F,64),oe(b,"Recessed seat",0,13.65,0,9.96,.126,p,56),oe(b,"Inner rubber roll",0,17.2,0,7.4,.139,Z,64);let I=Y("grip band",()=>{let D=[],P=[],Q=[[10.82,14.87],[10.96,15.2],[10.974,15.68],[10.965,16.1],[10.92,16.61],[10.79,17.12],[10.51,17.59],[10.24,17.94],[9.96,18.1],[9.55,18.22],[9.1,18.25],[8.68,18.24],[8.4,18.15]];for(let he=0;he<Q.length;he++){let[Ie,ge]=Q[he],ye=1.57*Math.min(1,Math.max(0,(he-3)/6));for(let be=0;be<144;be++){let ze=be*e/144,ct=he!==0&&he!==Q.length-1&&(be+he)%2===1?.158:.012,dt=Ie+Math.cos(ye)*ct;if(D.push(Math.sin(ze)*dt,ge+Math.sin(ye)*ct,Math.cos(ze)*dt),he>0){let mt=(he-1)*144+be,Ze=(he-1)*144+(be+1)%144;(be+he)%2?P.push(mt,Ze,mt+144,Ze,Ze+144,mt+144):P.push(mt,Ze,Ze+144,mt,Ze+144,mt+144)}}}let _e=new Vt;return _e.setAttribute("position",new _t(D,3)),_e.setIndex(P),_e.computeVertexNormals(),_e.toNonIndexed().deleteAttribute("normal")});I.attributes.normal||I.computeVertexNormals(),le(b,"Moulded diamond knurl",I,Z);for(let D of[-1,1]){let P=Array.from({length:21},(K,Q)=>[16.7*Math.cos(Q*i/20),4+D*.5,16.7*Math.sin(Q*i/20)]);ce(b,"Semicircular brace",P,.39,D===1?U:x,!1),O(b,"Pivot fork",16.8*D,4.1,0,1.8,2.59,3.1,x,.4)}}function Ne(f,b,I,D,P,K,Q,_e){let he=.2*K,Ie=[];for(let be=0;be<K;be++)for(let[ze,ct]of[[-.5,-.36],[-.315,-.36],[-.135,.31],[.135,.31],[.315,-.36]]){let dt=(be+ze)*e/K;Ie.push([Math.cos(dt)*(he+ct),Math.sin(dt)*(he+ct)])}let ge=ee(f,b,I,D,P),ye=q(Ie);if(y(ye,0,0,.74),_e)for(let be=0;be<6;be++)y(ye,Math.sin(be*i/3)*he*.57,Math.cos(be*i/3)*he*.57,.49);return G(ge,K+"T spur gear",ye,T,0,0,0,1.53,0,5),W(ge,"Spindle",0,0,0,.67,3.91,m,16),oe(ge,"Axle boss",0,.9,0,.84,.21,T,18),ge.rotation.y=Q,ge}for(let f of[-1,1]){let b=f<0?"L2":"R2",I=ee(v,b+" servo assembly",f*40.8,0,-38.12);O(I,"Bearing web",-f*5.6,1,0,17,1.3,7.34,u,.67),O(I,"Feed-through connector",-f*9.9,-1.5,5.1,6.7,4,2.7,x,.39);let D=ee(I,b+" DC motor"),P=new t(0,1,0);a.push(R=>{let B=new t(f*(.16+.54*R),.32,-.95).normalize();D.quaternion.setFromUnitVectors(P,B),D.position.set(-f*11+9*f*R,.56+R,4.8*R).addScaledVector(B,-5.02)}),W(D,"Motor housing",0,-2,0,3.29,9.2,m,24);for(let R of[-1,1])W(D,"End bearing",0,-2+4.54*R,0,3.56,1.02,u,24);for(let R of[-1,1])oe(D,"Crimped cover",0,-2+3.65*R,0,3.25,.17,m,24);for(let R=0;R<8;R++){let B=R*i/4;O(D,"Motor vent",3.26*Math.sin(B),-4.14,3.26*Math.cos(B),.61,1.72,.24,u).rotation.y=B}W(I,"Bevel spindle",-f*11,1.23,0,.74,2.71,x,16),W(I,"Mitre drive",-f*11,.4,0,1.46,1.42,T,16,.64),W(D,"Rotor shaft",0,3.12,0,.64,3.8,T,12);let K=Ne(I,b+" gear train",0,3.36,0,18,0,!0),Q=Ne(I,b+" idler",-f*6.4,3.36,0,14,i/14,!1),_e=Ne(I,b+" pinion",-f*11,3.36,0,9,f<0?i/9:0,!1);O(I,"Resistance lever",0,2.51,-4.63,3.15,1.16,4.42,x,.36);let he=ee(I,"Eccentric cam",0,5.1,0);O(he,"Cam follower",0,.04,-2.54,1.62,1.3,5.32,T,.29),W(he,"Follower bearing",0,.43,-4.61,1.01,1.54,x,18),ce(I,"Trigger signal line",[[-f*10,-5,1],[-f*13,-3,4],[-f*10,-1,9],[-f*7,-1,8]],.47,S);let Ie=ee(X,b+" adaptive trigger",f*43.9,6.26,-45.37);a.push(R=>{Ie.position.x=f*(43.9+5*R)});let ge=W(Ie,"Trigger pivot",0,0,0,1.58,22.85,x,18);ge.rotation.z=i/2;for(let R of[-1,1]){let B=W(Ie,"Trigger trunnion",R*9.33,0,0,2.96,2.8,u,24);B.rotation.z=i/2}let ye=new Gt;ye.moveTo(2.85,1.55),ye.bezierCurveTo(1.35,6.7,-3.8,8.1,-10.3,7.66),ye.bezierCurveTo(-14,7.41,-16,6.9,-16.84,4.5),ye.bezierCurveTo(-18.8,.35,-17.8,-4.81,-15.51,-8.23),ye.bezierCurveTo(-14.86,-8.91,-13.4,-8.62,-13.51,-7.44),ye.bezierCurveTo(-14.22,-2.45,-14.4,2.21,-10,3.3),ye.bezierCurveTo(-6,4.2,-3.5,2.8,-2.12,-.62),ye.lineTo(2.85,1.55);let be=new si(ye,{depth:19.6,bevelEnabled:!0,bevelSegments:5,bevelThickness:1.16,bevelSize:.58,curveSegments:15});be.translate(0,0,-9.8).rotateY(-i/2);let ze=be.attributes.position;for(let R=0;R<ze.count;R++){let B=ze.getX(R),de=ze.getY(R),we=ze.getZ(R),xe=B/11;ze.setXYZ(R,B*(1-.065*Math.max(0,Math.min(1,(-we-5)/11))),de-.82*xe*xe,we+1.28*xe*xe)}be.deleteAttribute("uv"),be.deleteAttribute("normal");let ct=pf(be,1e-4);ct.computeVertexNormals();let dt=le(Ie,"Crowned adaptive paddle",ct,Ue),mt=new ss,Ze=(R,B,de=!1)=>{mt.set(de?new t(R,B,-32):new t(R,28,B),de?new t(0,0,1):new t(0,-1,0));let we=mt.intersectObject(dt,!1)[0];return we?we.point.toArray():de?[R,B,-17]:[R,8.15,B]};for(let R=0;R<5;R++){let B=-4.51+1.47*R,de=Array.from({length:15},(we,xe)=>Ze((xe-7)*1.07,B,!0));ce(Ie,"Finger contact rib",de,.146,d,!1)}let at=ee(Ie,b+" legend"),Je=R=>ce(at,"Raised white inlay",R.map(([B,de])=>Ze(B*1.16,de*1.1-7.59)),.221,h,!1);f<0?Je([[-3,-1.54],[-3,1.44],[-.5,1.44]]):(Je([[-3,1.51],[-3,-1.5],[-1.23,-1.5],[-.71,-.93],[-.71,-.32],[-1.23,.21],[-3,.21]]),Je([[-1.97,.21],[-.61,1.53]])),Je([[.23,-.78],[.63,-1.44],[2.33,-1.44],[2.88,-.83],[2.88,-.11],[.33,1.44],[3.04,1.44]]);let ht=O(Ie,"Spring seat",-f*3.5,-1,-3.1,3.26,3.75,4.8,u,.47),Bt=Array.from({length:65},(R,B)=>[-5.6+B*.16,2.11*Math.sin(B*i/4),2.11*Math.cos(B*i/4)]);ce(Ie,"Torsion return spring",Bt,.25,m,!1),r.push(R=>{let B=f*1.46*R;Ie.rotation.x=-.24*R,K.rotation.y=B,Q.rotation.y=i/14-B*18/14,_e.rotation.y=(f<0?i/9:0)+2*B,he.rotation.y=B*.24})}let Ce=ee(ae,"Transparent inspection moulding"),pe=ee(ae,"Ceramic finish moulding"),Xe=[pe],st=[Ce,ie.getObjectByName("Mute key"),ie.getObjectByName("Bottom microphone switch")];function yt(f=!1){for(let b of Xe)b.visible=!!f;for(let b of st)b.visible=!f;ft.scale.setScalar(f?.682:1),ft.position.set(0,f?12.21:12.52,f?3.1:-30.4);for(let b of ft.children)b.material=f?se:u}let bt=Se(1.04),Nt=new Float32Array(27648).fill(100);for(let f=0;f<De;f++){let[b,I]=bt[f],[D,P]=bt[(f+1)%De],K=D-b,Q=P-I,_e=1/(K*K+Q*Q||1),he=Math.ceil(Math.max(b,D)+10),Ie=Math.ceil(Math.max(I,P)+10);for(let ge=Math.floor(Math.min(I,P)-10);ge<=Ie;ge++)for(let ye=Math.floor(Math.min(b,D)-10);ye<=he;ye++){let be=Math.min(1,Math.max(0,((ye-b)*K+(ge-I)*Q)*_e)),ze=(ge+71)*192+ye+94;Nt[ze]=Math.min(Nt[ze],(ye-b-be*K)**2+(ge-I-be*Q)**2)}}function Pt(f,b){let I=Math.floor(f),D=Math.floor(b),P=f-I,K=b-D,Q=(D+71)*192+I+94,_e=(1-K)*((1-P)*Nt[Q]+P*Nt[Q+1])+K*((1-P)*Nt[Q+192]+P*Nt[Q+193]),he=Math.min(1,Math.sqrt(_e)/8.7);return 8.78+Pe(f,b)+2.63*he*(2-he)}function An(f,b,I,D,P){let K=I.extractPoints(14),Q=On.triangulateShape(K.shape,K.holes),_e=[K.shape,...K.holes],he=_e.flat(),Ie=[],ge=[],ye=[],be=[],ze=new Map,ct=(at,Je=!0)=>{let{x:ht,y:Bt}=at,R=Math.round((ht+100)*400)*1e5+Math.round((Bt+90)*400)+(Je?0:1e11);if(ze.has(R))return ze.get(R);let B=Ie.length/3;if(Ie.push(ht,Pt(ht,Bt)+P-(Je?0:1.35),Bt),Je){let we=new t(Pt(ht-.17,Bt)-Pt(ht+.17,Bt),.34,Pt(ht,Bt-.17)-Pt(ht,Bt+.17)).normalize();ye.push(we.x,we.y,we.z)}else ye.push(0,-1,0);return be.push(ht*.082,Bt*.082),ze.set(R,B),B},dt=(at,Je,ht,Bt=0)=>{let R=at.distanceToSquared(Je),B=Je.distanceToSquared(ht),de=ht.distanceToSquared(at);if(Math.max(R,B,de)>23&&Bt<16){B>=de&&B>=R?[at,Je,ht]=[Je,ht,at]:de>=R&&([at,Je,ht]=[ht,at,Je]);let we=at.clone().lerp(Je,.5);dt(at,we,ht,Bt+1),dt(we,Je,ht,Bt+1);return}ge.push(ct(ht),ct(Je),ct(at),ct(at,!1),ct(Je,!1),ct(ht,!1))};for(let[at,Je,ht]of Q)dt(he[at],he[Je],he[ht]);function mt(at,Je){if(at.distanceToSquared(Je)>23){let R=at.clone().lerp(Je,.5);mt(at,R),mt(R,Je);return}let ht=Ie.length/3,Bt=new t(Je.y-at.y,0,at.x-Je.x).normalize();for(let R of[at,Je]){let B=Pt(R.x,R.y)+P;Ie.push(R.x,B,R.y,R.x,B-1.35,R.y),ye.push(Bt.x,0,Bt.z,Bt.x,0,Bt.z),be.push(R.x*.09,R.y*.09,R.x*.09,R.y*.09+.1)}ge.push(ht,ht+2,ht+1,ht+1,ht+2,ht+3)}for(let[at,Je]of _e.entries()){On.isClockWise(Je)!==at>0&&Je.reverse();for(let ht=0;ht<Je.length;ht++)mt(Je[ht],Je[(ht+1)%Je.length])}let Ze=new Vt;return Ze.setAttribute("position",new _t(Ie,3)),Ze.setAttribute("normal",new _t(ye,3)),Ze.setAttribute("uv",new _t(be,2)),Ze.setIndex(ge),le(f,b,Ze,D)}let mn=q(bt),Rt=new Gt;Rt.moveTo(0,-47.86),Rt.bezierCurveTo(11,-48,21,-48.4,26.92,-47.94),Rt.bezierCurveTo(27.46,-43,23.46,-27.18,25.21,-21.38),Rt.bezierCurveTo(26.26,-16.08,31.91,-13.51,36.81,-8.05),Rt.bezierCurveTo(41.79,-2.37,42.82,3.82,44.08,10.81),Rt.bezierCurveTo(46.41,23.76,50.93,36.41,59.6,54.91),Rt.bezierCurveTo(51.08,50.95,50.01,41.91,45.6,33.14),Rt.bezierCurveTo(42.31,26.13,38.26,20.9,30.74,20.1),Rt.bezierCurveTo(22.13,19.2,8.19,19.36,0,19.36);let Xt=Rt.getPoints(10),En=q(Xt.concat(Xt.slice(1,-1).reverse().map(f=>new Fe(-f.x,f.y))).map(f=>[f.x,f.y]));for(let f of[-1,1])y(mn,f*24.7,3.43,12.88),y(En,f*24.7,3.43,12.11);for(let f=0;f<4;f++){y(mn,47+10*Math.sin(f*i/2),-18-10*Math.cos(f*i/2),5.97);let b=new Sn,I=f*i/2;[[-4.69,-12.46],[-3.88,-13.92],[3.88,-13.92],[4.69,-12.46],[4.69,-4.99],[0,-.89],[-4.69,-4.99]].forEach(([P,K],Q)=>b[Q?"lineTo":"moveTo"](-47+P*Math.cos(I)+K*Math.sin(I),-18-P*Math.sin(I)+K*Math.cos(I))),b.closePath(),mn.holes.push(b)}An(pe,"Twin sculpted grip panels",mn,ue,0),An(pe,"Satin centre housing",En,H,.49);for(let f of[-1,1]){let b=Xt.slice(9,71).map(P=>[f*P.x,Pt(f*P.x,P.y)+.402,P.y]);ce(pe,"Wing seam",b,.216,g,!1);let I=ee(pe,"Thumbstick seat",f*24.7,0,3.43);ot(I,"Gimbal bellows",[[6.22,8.8],[11.77,8.8],[12.61,9.62],[12.88,10.63],[12.72,11.86],[12.4,12.08],[12.11,12.02],[11.91,11.77],[11.5,11.3],[10.3,10.7],[9.2,10.45],[7.64,10.91],[6.22,11.74],[6.22,8.8]],p),oe(I,"Polished thumb bezel",0,12.02,0,12.46,.182,u,64);let D=ee(pe,f<0?"Create key well":"Menu key well",f*28.71,0,-32.17);D.rotation.y=-f*.16,O(D,"Key seat",0,11.44,0,4.16,.63,7.43,u,.31),O(D,"Satin menu key",0,12.08,0,3.54,1.78,6.85,ne,.82);for(let P=-1;P<=1;P++)O(D,"Menu glyph",f<0?P*1.44:0,11.54,-6.15+(f>0?P:0),f<0?.4:3.35,.29,f<0?1.59:.31,Re).rotation.y=f<0?P*.31:0}let tn=te(0,.994);G(pe,"Touch surface gasket",tn,g,0,11.79,-31.7,.72,.13);let ln=te(0,.985).getPoints(10).slice(0,-1).map(f=>[f.x,12.23,f.y-31.7]);ce(pe,"Cobalt light guide",ln,.423,$,!1,!0),G(pe,"Ceramic touchpad",te(0,.951),me,0,12.39,-31.7,1.24,.48);let Le=ee(pe,"Speaker matrix",0,11.91,-9.41);for(let f=0;f<3;f++)for(let b=0;b<7-f;b++){let I=(b-3+f*.5)*2.39,D=2.03*(f-1);W(Le,"Speaker perforation",I,.018,D,.684,.128,g,12,.574),oe(Le,"Port chamfer",I,.071,D,.628,.072,u,12,4)}O(pe,"Microphone surround",0,11.8,13.41,10.9,.89,3.56,g,.43),O(pe,"Microphone rocker",0,12.22,13.36,9.73,.87,2.84,se,.43),O(pe,"Indicator slash",0,12.77,13.35,5.9,.14,.49,L,.06);for(let f=0;f<5;f++)O(pe,"Player indicator",f*2.05-4.1,12.02,-15.17,1.02,.22,.51,f===2?$:se,.09);let J=q(Se(2.1));for(let f of[-1,1])if(y(J,f*24.7,3.43,15.57),f<0)y(J,-47,-18,14.87);else for(let b=0;b<4;b++)y(J,47+10*Math.sin(b*i/2),-18-10*Math.cos(b*i/2),6.22);J.holes.push(te(0,1,0,-31.7));let Ae=G(Ce,"Clear upper moulding with control openings",J,E,0,9.45,0,1.19),rt=Ae.geometry.attributes.position;for(let f=0;f<rt.count;f++)rt.setY(f,rt.getY(f)+Pe(rt.getX(f),rt.getZ(f)));Ae.geometry.computeVertexNormals(),ce(Ce,"Polished clear perimeter",Se(2.1).map(([f,b])=>[f,9.86+Pe(f,b),b]),.48,U,!1,!0);for(let f of[-1,1]){oe(Ce,"Analogue stick cut-out",f*24.7,10,3.43,15.54,.46,U,46),O(Ce,f<0?"Create":"Options",f*28.31,10.48,-31.63,3.25,2.39,6.27,u,1.1).rotation.y=-f*.13;for(let b=0;b<3;b++)O(Ce,"Menu tick",f*28.31,11.76,-32.7+b,1.64,.1,.24,l)}let pt=G(Ce,"White multi-touch surface",te(0,.975),h,0,10.58,-31.7,2.72,.45),ft=ee(ae,"Graphite emblem",0,12.52,-30.4),vt=new Gt;vt.moveTo(-2.1,-6.6),vt.lineTo(-2.1,5.62),vt.lineTo(.84,6.54),vt.lineTo(.84,-3.86),vt.bezierCurveTo(3.05,-3.49,1.92,-1.47,2.24,.57),vt.bezierCurveTo(5.02,1.81,5.9,-.7,5.21,-3.07),vt.bezierCurveTo(4.77,-4.9,1.12,-5.95,-2.1,-6.6),G(ft,"P stem",vt,u,0,.14,0,.27,.05);let gt=new Gt;gt.moveTo(-2.61,-.91),gt.lineTo(-6.48,.47),gt.bezierCurveTo(-9.32,1.36,-8.43,3.26,-2.56,4.09),gt.lineTo(-2.56,2.78),gt.bezierCurveTo(-6.12,2.34,-5.92,2.06,-2.61,.91),gt.lineTo(-2.61,-.91),G(ft,"Left sweep",gt,u,0,.12,0,.29);let qt=new Gt;qt.moveTo(1.32,2.34),qt.bezierCurveTo(3.58,1.43,5.76,.98,7.94,2.24),qt.bezierCurveTo(10.06,3.54,8.31,4.09,1.32,6.48),qt.lineTo(1.32,5.03),qt.bezierCurveTo(7.91,2.97,6.82,2.04,1.32,3.82),qt.lineTo(1.32,2.34),G(ft,"Right sweep",qt,u,0,.1,0,.29);let zt=ee(k,"Directional cluster",-47,0,-18);a.push(f=>{zt.position.x=-47-15*f,zt.position.z=-18-1*f}),W(zt,"Silicone membrane",0,6.7,0,14.61,2.19,z,44),Xe.push(W(zt,"Directional socket liner",0,8.33,0,14.95,1.29,u,44)),st.push(oe(zt,"D-pad bezel",0,9.8,0,14.76,.46,U,48));for(let f=0;f<4;f++){let b=ee(zt,"Directional key");b.rotation.y=f*i/2;let I=[[-4.1,-12.34],[-3.46,-13.22],[3.46,-13.22],[4.1,-12.34],[4.1,-5.06],[0,-1.89],[-4.1,-5.06]],D=ee(b,"Smoked direction cap"),P=ee(b,"Opal direction cap");Xe.push(P),st.push(D),G(D,"Direction cap",q(I),M,0,10.62,0,4.85,.33),ce(D,"White cap trim",I.map(([be,ze])=>[be,13.37,ze]),.53,h,!1,!0);for(let be of[-1,1])ce(D,"Engraved chevron",[[be*1.12,13.42,-8.41],[0,13.42,-9.64]],.16,x,!1);G(P,"Switch boot",q(I),u,0,9.45,0,2.26,.48);let K=G(P,"Dished cap",q(I),ne,0,11.95,0,2.91,.38),Q=K.geometry.attributes.position;for(let be=0;be<Q.count;be++){let ze=Q.getX(be),ct=Q.getZ(be),dt=Q.getY(be);Q.setY(be,dt+(dt>0?1:.22)*(-.28+(ct+7.35)**2*.019+.009*ze*ze))}K.geometry.computeVertexNormals();let _e=K.geometry.attributes.normal;for(let be=0;be<Q.count;be++)if(_e.getY(be)>.92){let ze=new t(-.018*Q.getX(be),1,-.038*(Q.getZ(be)+7.35)).normalize();_e.setXYZ(be,ze.x,ze.y,ze.z)}G(P,"Inlaid direction arrow",q([[-1.4,-9.68],[0,-11.94],[1.4,-9.68]]),Re,0,14.11,0,.12,.036);let he=ee(k,["Triangle button","Circle button","Cross button","Square button"][f],47+10*Math.sin(f*i/2),0,-18-10*Math.cos(f*i/2));W(he,"Carbon plunger",0,6.7,0,4.11,2.46,u,24);let Ie=ee(he,"Sectioned button"),ge=ee(he,"Sealed button");Xe.push(ge),st.push(Ie),W(Ie,"Clear switch body",0,10.13,0,5.44,5.84,z,32),oe(Ie,"Polished lip",0,11.08,0,5.77,.56,m,32),W(Ie,"Frosted switch cap",0,13.32,0,5.18,1.53,w,32,4.98),oe(Ie,"Key edging",0,14.03,0,4.8,.3,h,32),ot(ge,"Keycup gasket",[[0,7.05],[5.92,7.05],[6.19,8.3],[6.19,10.61],[5.98,11.36],[5.65,11.51],[5.34,11.32],[5.28,8.29],[0,8.29]],u,40),ot(ge,"Frosted switch body",[[0,8.21],[5.21,8.21],[5.39,10.6],[5.35,12.32],[5.18,13.23],[4.83,13.74],[4.34,14.04],[3,14.12],[0,14.13]],ne,48),ot(ge,"Outer meniscus",[[5.22,10.94],[5.55,11.39],[5.59,12.49],[5.41,13.45],[4.96,14.08],[4.32,14.37],[3.24,14.56],[0,14.68]],fe,48),oe(ge,"Clear cap edge",0,13.73,0,4.96,.135,h,40),oe(ge,"Cast seam",0,11.61,0,5.53,.12,se,40);let ye=(be,ze)=>{let ct=q(be);ct.holes.push(new Sn(be.map(([dt,mt])=>new Fe(dt*ze,mt*ze)))),G(he,"Inlaid key marking",ct,Re,0,14.25,0,.26,.046)};if(f===0&&ye([[0,-3.69],[3.42,2.49],[-3.42,2.49]],.61),f===1&&oe(he,"Graphite circle",0,14.26,0,2.77,.414,Re,32),f===2)for(let be of[-1,1])O(he,"Graphite cross",0,14.23,0,.85,.46,7.18,Re,.13).rotation.y=be*i/4;f===3&&ye([[-2.78,-2.78],[2.78,-2.78],[2.78,2.78],[-2.78,2.78]],.73)}function Zt(f=0,b=0,I=0){for(let[D,P,K,Q]of s)D.position.set(P*f,K*f,Q*f);for(let D of r)D(b);for(let D of a)D(f)}return Zt(),yt(!1),{root:n,pose:Zt,finish:yt,focus:[32.8,29.36,-27.12]}}var xf=[th,nh,ih,sh];var rh=[1977,1985,1996,2020],Tn=[0,5.84,12.34,18.88],ya=[2.14,9.17,15.59,22.39];var Ug=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Vn=(i,e,t)=>{let n=Ug((i-e)/(t-e));return n*n*(3-2*n)},mr=(i,e,t)=>i+(e-i)*t;function Ng(i,e){let t=e-Tn[i];if(i===0||i===1){let n=i===0?[-1,0,1,1,-1,1,0,0,0,-1,0,1,1,0,-1]:[0,0,0,-1,0,1,0,1,0,1,0,-1,0,0,0,0],s=t*2.85,r=Math.floor(s);return mr(n[r-1]||0,n[r]||0,Vn(s-r,0,.1))}return i===2?Math.sin(t*5.65)*.84*Vn(t,.98,1.32)*(1-Vn(t,5.92,6.38)):.81*(.5-.5*Math.cos(t*5.54))*Vn(t,.9,1.23)*(1-Vn(t,7.48,8.11))}function ah(i,e){if(i===1)return(e-Tn[1])*.84%1;let t=Ng(i,e);return i===3?t:.5+.5*t}function Fg(i,e){return(i?1-Vn(e,Tn[i]+.52,Tn[i]+1.48):0)+Vn(e,ya[i],ya[i]+.99)*(i===3?1-Vn(e,25.14,26.27):1)}function gf(i){let e=Tn.findLastIndex(s=>s<=i),t=Tn.findIndex((s,r)=>r>0&&Math.abs(i-s)<.56),n=t>0?Vn(i,Tn[t]-.56,Tn[t]+.56):0;return{i:e,j:t,blend:n,e:Fg(e,i),u:ah(e,i),year:t>0?Math.round(mr(rh[t-1],rh[t],n)):rh[e]}}var oh=V,_f=[[[-.66,.51,222,0,33,0],[-.53,.51,301,6,20,-2]],[[-.405,.57,116,1,0,-10],[-.32,.57,210,10,4,-8]],[[-.18,.94,196,0,0,-4],[.17,.89,257,-5,1,-3]],[[.06,1.23,204,6,0,-4],[.22,1.19,306,21,-7,-8]]];function Ac(i,e,t){let n=Vn(t,0,1),s=_f[i][0].map((g,_)=>mr(g,_f[i][1][_],n)),r=Vn(e,ya[i]+.5,ya[i]+1.5)*(1-Vn(e,Tn[i+1]?Tn[i+1]-1.17:24.99,Tn[i+1]?Tn[i+1]-.52:25.65));s[0]+=Math.sin((e-Tn[i])*.83-.65)*[.063,.05,.095,.068][i],s[1]+=.024*Math.sin(e*1.18),s[2]*=1-[.104,.115,.105,.024][i]*r,s[3]+=[0,1,0,1][i]*r,s[4]+=[5,1,3,2][i]*r;let a=[[[1.018,3,14],[1.021,-3,7]],[[1.028,-8,-13],[1.012,-2,6]],[[1.016,-1,6],[1.056,-8,10]],[[1.077,10,-12],[1,-3,-6]]],[o,c,l]=a[i][0].map((g,_)=>mr(g,a[i][1][_],n));s[2]/=o;let[h,u,p]=s,d=p/537;return s[3]+=d*(-c*Math.cos(h)-l*Math.sin(h)*Math.sin(u)),s[4]+=d*l*Math.cos(u),s[5]+=d*(c*Math.sin(h)-l*Math.cos(h)*Math.sin(u)),s}function vf(i){let e=new bc({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});e.setClearColor(0,0),e.toneMapping=Do,e.toneMappingExposure=.86,e.shadowMap.enabled=!0,e.shadowMap.type=To,e.shadowMap.autoUpdate=!1;let t=new Qi,n=new dn(20,1,1,5e3),s=new oh,r=new hr(e),a=new Tc;t.environment=r.fromScene(a,.023).texture,t.environmentIntensity=.395,a.dispose(),r.dispose(),t.add(new oa(16776183,12044001,.3));for(let[$,me,fe,Ue,Qe]of[[-208,182,53,16775411,2.32],[-95,87,-175,14542847,2.45],[170,45,77,16768197,.5]]){let qe=new la(Ue,Qe);qe.position.set($,me,fe),me===182&&(qe.castShadow=!0,Object.assign(qe.shadow.camera,{near:5,far:560,left:-210,right:210,bottom:-210,top:210}),qe.shadow.mapSize.set(1536,1536),qe.shadow.bias=-18e-5,qe.shadow.normalBias=.22,qe.shadow.intensity=.76),t.add(qe)}let o=0,c=0,l=1,h=new ss,u=!1,p=[];function d($){if(p[$])return p[$];let me=xf[$],fe=me();t.add(fe.root),fe.root.visible=!1,fe.sweep={value:new Ut(0,0,1,1)};let Ue=new Set;function Qe(qe){if(!qe.isMesh||(qe.material.wireframe=u,qe.castShadow=!qe.material.transparent,qe.receiveShadow=qe.castShadow,Ue.has(qe.material)))return;let He=qe.material;Ue.add(He),He.onBeforeCompile=ot=>{ot.uniforms.cutLine=fe.sweep,ot.fragmentShader=`uniform vec4 cutLine;
`+ot.fragmentShader.replace("#include <clipping_planes_fragment>",`
    #include <clipping_planes_fragment>
    float band=100.0;
    if(cutLine.y!=0.0){
      vec2 xy=gl_FragCoord.xy/cutLine.zw;
      float jitter=fract(sin(dot(floor(xy*vec2(160.,100.)),vec2(21.5,57.7)))*4137.34);
      float u = (xy.x-.22*(xy.y-.5)-cutLine.x+.011*(jitter-.5))*cutLine.y;
      if (u<0.) discard;
      band=u;
    }`).replace("#include <dithering_fragment>",`
     #include <dithering_fragment>
     if(band<.009){gl_FragColor=vec4(1.,.30+band*47.,.055+band*27.,1.);}
    `)}}return fe.bind=()=>fe.root.traverse(Qe),fe.bind(),fe.layers=fe.root.children.slice(),p[$]=fe}let g=new is(-245,245,245,-245,.1,520);g.position.set(0,290,0),g.up.set(0,0,-1),g.lookAt(0,0,0);let _=()=>new Wn(512,512,{depthBuffer:!0}),x=_(),m=_(),T=new ji({color:16777215,side:an}),S=new Qi,A=new is(-1,1,1,-1,0,2),L=new Dn({depthWrite:!1,uniforms:{src:{value:null},dir:{value:new Fe}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D src;uniform vec2 dir; void main(){float a=0.,d=0.;for(int k=-12;k<=12;k++){float q=float(k);float b=exp(-q*q*.022);d+=b;a+=texture2D(src,v+dir*q).a*b;}gl_FragColor=vec4(0.,0.,0.,a/d);}"});S.add(new Ft(new es(2,2),L));let E=new Ft(new es(490,490),new ji({color:5652528,transparent:!0,map:x.texture,opacity:.24,depthWrite:!1,toneMapped:!1}));E.rotation.x=-Math.PI/2,E.renderOrder=-10,t.add(E);function U($,me){let fe=(.95+1.6*$+(me===3?1.4:0))/512;E.visible=!1,t.overrideMaterial=T,e.setRenderTarget(x),e.render(t,g),t.overrideMaterial=null;for(let Ue=0;Ue<2;Ue++)L.uniforms.src.value=Ue?m.texture:x.texture,L.uniforms.dir.value.set(Ue?0:fe,Ue?fe:0),e.setRenderTarget(Ue?x:m),e.render(S,A);e.setRenderTarget(null),E.visible=!0,E.material.opacity=.194-$*.046,E.position.y=[-22,-13,-21,-70][me]-$*[52,42,55,9][me]}let z=null,w=-1,M,F,Z,H=($=1)=>{o=i.clientWidth,c=i.clientHeight,l=$,e.setSize(Math.round(o*$),Math.round(c*$),!1),n.aspect=o/c,n.updateProjectionMatrix()};function se($,me=null){let fe=me||gf($),{i:Ue,e:Qe,u:qe,j:He,blend:ot}=fe;F=fe,M=d(Ue),M.finish(!!me?.solid);let ee=Ac(Ue,$,Qe);if(me?.view&&(ee=me.view.slice()),!me&&He>0){let y=Ac(He-1,$,1),G=Ac(He,$,1);ee=y.map((re,te)=>mr(re,G[te],ot))}let[ve,Y,le,O,W,oe]=ee;if(Z=ee,p.forEach((y,G)=>{let re=!me&&He>0&&(G===He-1||G===He);if(y.root.visible=G===Ue||re,!y.root.visible)return;let te=me?.part;y.layers.forEach((ie,Be)=>ie.visible=te==null||te<0||te===Be),y.pose(Ue===2&&te===6?0:re?1:Qe,re?ah(G,$):qe,me?.driveTime??$,me?.axis),y.root.updateMatrixWorld(!0),y.bind(),y.sweep.value.set(1.22-1.44*ot,re?G===He?1:-1:0,i.width,i.height)}),me?.part>=0){let y=new Ln().setFromObject(M.layers[me.part],!1);y.isEmpty()||([O,W,oe]=y.getCenter(s).toArray(),le=(y.getSize(s).length()*1.09+3)*me.scale)}le*=Math.max(1,(me?.part>=0?1.1:[1,1.57,1.35,1.285][Ue])/n.aspect);let ce=new oh(O,W,oe),q=le/(2*Math.tan(Math.PI*n.fov/360));return n.position.set(Math.sin(ve)*Math.cos(Y),Math.sin(Y),Math.cos(ve)*Math.cos(Y)).multiplyScalar(q).add(ce),n.lookAt(ce),n.updateMatrixWorld(),E.visible=!1,Y>.1&&!(me?.part>=0)&&!me?.wire&&(!me||me.shadows!==!1)&&U(Qe,Ue),e.shadowMap.needsUpdate=w!==Ue||!me||!z||z.some((y,G)=>y!==[fe.e,fe.u,fe.part,fe.solid,fe.wire,fe.axis][G]),z=[fe.e,fe.u,fe.part,fe.solid,fe.wire,fe.axis],e.render(t,n),w=Ue,fe}function ue(){let $=M.root;return(M.anchors||(w===2?["Slotted wheels","LED and sensor"]:["R2 adaptive trigger","R2 gear train"]).map(fe=>$.getObjectByName(fe))).filter(Boolean).map(fe=>{let Ue=fe.getWorldPosition(new oh).project(n);return[251+(1+Ue.x)*389,70+(1-Ue.y)*268.5]})}function ne($,me){h.setFromCamera({x:$,y:me},n);let fe=h.intersectObjects(M.layers.filter(He=>He.visible),!0),Ue=He=>{for(let ot=He;ot;ot=ot.parent)if(!ot.visible)return!1;return!0},Qe=fe.filter(He=>Ue(He.object)),qe=Qe.find(He=>He.object.material.opacity>.26)?.object||Qe[0]?.object;for(;qe&&qe.parent!==M.root;)qe=qe.parent;return M.layers.indexOf(qe)}function Re($){u=$,p.forEach(me=>me.root.traverse(fe=>{fe.isMesh&&(fe.material.wireframe=$)}))}return{scene:t,cam:n,r:e,models:p,render:se,resize:H,points:ue,pick:ne,mesh:Re,view:()=>Z.slice(),getRatio:()=>l,defaultView:($,me)=>Ac($,Tn[$]+1.8,me)}}var oi=[{title:"Atari CX40",short:"CX40",brand:"ATARI",date:1977,action:"\u6447\u6746",q:"\u4E00\u6839\u6447\u6746\uFF0C\u600E\u6837\u5206\u8FA8\u56DB\u4E2A\u65B9\u5411\uFF1F",core:3,second:2,layers:["\u5E95\u58F3","\u7535\u8DEF\u677F","\u91D1\u5C5E\u5F39\u7247","\u5341\u5B57\u62E8\u67B6","\u63E1\u6746\u4E0E\u9632\u5C18\u7F69","\u900F\u660E\u4E0A\u76D6","\u5F00\u706B\u6309\u94AE","\u8FDE\u63A5\u7EBF"],steps:[["\u67E5\u770B\u6574\u673A","\u673A\u68B0\u56DB\u5411\u6447\u6746","4 + 1","\u63E1\u6746\u5411\u4E00\u4FA7\u503E\u659C\uFF0C\u5E95\u4E0B\u7684\u5341\u5B57\u62E8\u67B6\u8DDF\u7740\u6446\u52A8\u3002\u72EC\u7ACB\u7684\u7EA2\u8272\u6309\u94AE\u8D1F\u8D23\u5F00\u706B\u3002"],["\u5206\u79BB\u5916\u58F3","\u6CBF\u7AD6\u8F74\u62C6\u5F00","8 \u5C42","\u62C9\u5F00\u5916\u58F3\uFF0C\u627E\u5230\u9632\u5C18\u7F69\u4E0B\u9762\u7684\u91D1\u5C5E\u652F\u70B9\u3002\u5341\u5B57\u62E8\u67B6\u7684\u56DB\u7AEF\u5206\u522B\u5BF9\u51C6\u7535\u8DEF\u677F\u4E0A\u7684\u56DB\u679A\u5F39\u7247\u3002"],["\u62E8\u52A8\u652F\u67B6","\u4ECE\u6447\u6746\u5230\u62E8\u67B6","4 \u5411","\u62D6\u52A8\u6447\u6746\u6ED1\u5757\uFF0C\u89C2\u5BDF\u91D1\u5C5E\u652F\u67B6\u5982\u4F55\u7ED5\u4E2D\u5FC3\u94DC\u7403\u503E\u659C\u3002"],["\u63A5\u901A\u4FE1\u53F7","\u6309\u4E0B\u91D1\u5C5E\u5F39\u7247","4 \u7247","\u62E8\u52A8\u5230\u6781\u9650\u65F6\uFF0C\u53D7\u538B\u5F39\u7247\u4EAE\u8D77\u3002\u677E\u5F00\u65B9\u5411\u952E\uFF0C\u652F\u67B6\u56DE\u4E2D\uFF0C\u5F39\u7247\u6062\u590D\u539F\u4F4D\u3002"]]},{title:"NES Controller",short:"NES",brand:"NINTENDO",date:1985,action:"\u6309\u952E",q:"\u516B\u4E2A\u6309\u952E\uFF0C\u5982\u4F55\u5171\u7528\u4E00\u6839\u6570\u636E\u7EBF\uFF1F",core:1,second:2,layers:["\u5E95\u58F3","\u7535\u8DEF\u677F","\u79FB\u4F4D\u5BC4\u5B58\u5668","\u6570\u636E\u7EBF","\u5BFC\u7535\u80F6\u57AB","\u5341\u5B57\u952E","\u52A8\u4F5C\u952E","\u83DC\u5355\u952E","\u900F\u660E\u4E0A\u76D6"],steps:[["\u67E5\u770B\u6574\u673A","\u516B\u4F4D\u6309\u952E\u626B\u63CF","8 \u952E","\u5341\u5B57\u952E\u5360\u56DB\u4E2A\u65B9\u5411\uFF0CSelect\u3001Start \u548C\u4E24\u9897\u7EA2\u8272\u52A8\u4F5C\u952E\u518D\u5360\u56DB\u4E2A\u8F93\u5165\u3002"],["\u62C6\u5F00\u6309\u952E","\u6309\u952E\u4E0B\u7684\u89E6\u70B9","9 \u5C42","\u6309\u952E\u3001\u80F6\u57AB\u548C\u7535\u8DEF\u677F\u5206\u5F00\u540E\uFF0C\u53EF\u4EE5\u770B\u5230\u6BCF\u4E00\u7EC4\u6309\u952E\u4E0B\u65B9\u72EC\u7ACB\u7684\u5BFC\u7535\u89E6\u70B9\u3002"],["\u89C2\u5BDF\u89E6\u70B9","\u63A5\u89E6\u7535\u8DEF\u677F","8 \u7EC4","\u62D6\u52A8\u6309\u952E\u6ED1\u5757\uFF0C\u8BA9\u516B\u4E2A\u89E6\u70B9\u4F9D\u6B21\u4EAE\u8D77\u3002\u987A\u7740\u94DC\u8272\u8D70\u7EBF\u770B\uFF0C\u5B83\u4EEC\u901A\u5411\u540C\u4E00\u7247\u9ED1\u8272\u82AF\u7247\u3002"],["\u653E\u5927\u82AF\u7247","\u5E76\u884C\u8BFB\u5165\uFF0C\u4E32\u884C\u9001\u51FA","8 BIT","\u79FB\u4F4D\u5BC4\u5B58\u5668\u5148\u8BB0\u4F4F\u516B\u4E2A\u6309\u952E\u7684\u72B6\u6001\uFF0C\u518D\u6309\u987A\u5E8F\u9001\u51FA\u3002"]]},{title:"Nintendo 64",short:"N64",brand:"NINTENDO",date:1996,action:"\u6447\u6746",q:"\u6447\u6746\u503E\u659C\u4E86\u591A\u5C11\uFF0C\u5149\u80FD\u8BFB\u51FA\u6765\u5417\uFF1F",core:3,second:3,layers:["\u4E09\u53C9\u5E95\u58F3","\u4E3B\u7535\u8DEF\u677F","\u5341\u5B57\u952E","\u5149\u5B66\u6447\u6746","\u5F69\u8272\u6309\u952E","\u900F\u660E\u4E0A\u76D6","\u8FDE\u63A5\u7EBF"],steps:[["\u67E5\u770B\u6574\u673A","\u5149\u5B66\u6A21\u62DF\u6447\u6746","2 \u8F74","\u63E1\u4F4F\u4E2D\u95F4\u7684\u624B\u67C4\uFF0C\u62C7\u6307\u5C31\u843D\u5728\u6447\u6746\u4E0A\u3002\u8F7B\u62E8\u4E0E\u63A8\u5230\u5E95\uFF0C\u6E38\u620F\u80FD\u8BFB\u5230\u4E0D\u540C\u7684\u79FB\u52A8\u91CF\u3002"],["\u5206\u79BB\u4E3B\u677F","\u627E\u5230\u6447\u6746\u4ED3","7 \u5C42","\u62AC\u8D77\u900F\u660E\u5916\u58F3\uFF0C\u4E3B\u677F\u4E2D\u95F4\u7684\u5F00\u53E3\u9732\u51FA\u6447\u6746\u4ED3\u3002\u4ED3\u5185\u4E24\u7EC4\u673A\u6784\u5206\u522B\u8BFB\u53D6\u4E24\u4E2A\u65B9\u5411\u7684\u8FD0\u52A8\u3002"],["\u89C2\u5BDF\u62E8\u53C9","\u628A\u503E\u659C\u53D8\u6210\u8F6C\u52A8","2 \u7EC4","\u62E8\u52A8\u6447\u6746\uFF0C\u89C2\u5BDF\u4E24\u6839\u4E92\u76F8\u5782\u76F4\u7684\u62E8\u53C9\u3002\u5B83\u4EEC\u5E26\u52A8\u5404\u81EA\u7684\u5149\u6805\u8F6E\u8F6C\u52A8\u3002"],["\u4FA7\u770B\u5149\u6805","\u628A\u5149\u5207\u6210\u8109\u51B2","2 \xD7 24 \u69FD","\u4ECE\u4FA7\u9762\u89C2\u5BDF\u8F6E\u7F18\u7684\u69FD\u53E3\u3002\u5149\u7EBF\u4EA4\u66FF\u901A\u8FC7\u548C\u88AB\u6321\u4F4F\uFF0C\u63A5\u6536\u5668\u7531\u6B64\u611F\u77E5\u8F6C\u52A8\u3002\u69FD\u6570\u4E3A\u672C\u6A21\u578B\u7684\u793A\u610F\u503C\u3002"]]},{title:"DualSense",short:"DualSense",brand:"SONY",date:2020,action:"\u6273\u673A",q:"\u6273\u673A\u4E3A\u4EC0\u4E48\u80FD\u628A\u624B\u6307\u63A8\u56DE\u6765\uFF1F",core:5,second:6,layers:["\u767D\u8272\u5E95\u58F3","\u4FA7\u7FFC\u7535\u8DEF","\u89E6\u89C9\u6267\u884C\u5668","\u4E3B\u677F\u4E0E\u626C\u58F0\u5B54","\u53CC\u6447\u6746","\u81EA\u9002\u5E94\u4F20\u52A8","\u5DE6\u53F3\u6273\u673A","\u6309\u952E\u7EC4\u4EF6","\u900F\u660E\u9762\u677F"],steps:[["\u67E5\u770B\u6574\u673A","\u81EA\u9002\u5E94\u6273\u673A","L2 + R2","\u63E1\u628A\u91CC\u7684\u6267\u884C\u5668\u8BA9\u624B\u638C\u611F\u5230\u632F\u52A8\u3002\u6273\u673A\u4E0B\u65B9\u8FD8\u6709\u72EC\u7ACB\u7684\u7535\u673A\uFF0C\u8D1F\u8D23\u6539\u53D8\u624B\u6307\u6309\u4E0B\u65F6\u7684\u963B\u529B\u3002"],["\u62C6\u5F00\u624B\u67C4","\u4ECE\u5916\u58F3\u5230\u4F20\u52A8\u673A\u6784","9 \u5C42","\u62C6\u5F00\u9762\u677F\u548C\u6309\u952E\uFF0C\u6CBF\u7740 L2\u3001R2 \u5F80\u4E0B\u770B\u3002\u4E24\u4FA7\u5404\u6709\u4E00\u7EC4\u5C0F\u7535\u673A\u548C\u91D1\u8272\u9F7F\u8F6E\u3002"],["\u653E\u5927\u9F7F\u8F6E","\u8BA9\u7535\u673A\u7684\u529B\u4F20\u5230\u6307\u5C16","2 \u7EC4","\u62D6\u52A8\u6273\u673A\u6ED1\u5757\u6216\u70B9\u300C\u8054\u52A8\u300D\uFF0C\u89C2\u5BDF\u76F8\u90BB\u9F7F\u8F6E\u53CD\u5411\u8F6C\u52A8\u3002\u9F7F\u8F6E\u7EC4\u628A\u7535\u673A\u7684\u626D\u77E9\u4F20\u5230\u6273\u673A\u3002"],["\u6309\u4E0B\u6273\u673A","\u963B\u529B\u5982\u4F55\u6539\u53D8\u624B\u611F","L2 + R2","\u4E24\u53EA\u6273\u673A\u5206\u522B\u7ED5\u81EA\u5DF1\u7684\u8F6C\u8F74\u6446\u52A8\u3002\u6539\u53D8\u4F20\u52A8\u673A\u6784\u65BD\u529B\u7684\u4F4D\u7F6E\uFF0C\u5C31\u80FD\u6A21\u62DF\u5F13\u5F26\u9010\u6E10\u7EF7\u7D27\u7684\u624B\u611F\u3002"]]}];var tt=i=>document.getElementById(i),vi=(i,e,t)=>Math.min(t,Math.max(e,i)),Rc=(i,e,t)=>i+(e-i)*t,Gn=tt("gl"),gr=tt("stage"),Vi;try{Vi=vf(Gn)}catch(i){throw tt("loading").textContent="\u9700\u8981 WebGL 2\u3002\u8BF7\u5728\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u3002",i}var Lc=!0,Cs=!1,Ic=!1,Ct=3,ci=0,Si=!1,li=!1,lh=0,yf=0,Ma=0,$n=!0,yi=1,bi=0,_i=0,os=null,_r,ba=!1,ut={i:Ct,e:0,u:0,part:-1,view:Vi.defaultView(Ct,0),wire:!1},Jn=null,xr=null,Mi=new Map,Bg=matchMedia("(prefers-reduced-motion: reduce)").matches,bf=i=>i*i*(3-2*i),Cc=i=>String(i).padStart(2,"0");function uh(){let i=gr.clientWidth<620;Vi.resize(Math.min(devicePixelRatio*(i?1.05:1.15),i?1.8:1.65,1900/gr.clientWidth)),$n=!0}new ResizeObserver(uh).observe(gr);uh();function Ti(){Af(),tt("auto").setAttribute("aria-pressed",String(Si)),tt("auto").querySelector("span").textContent=Si?"\u6682\u505C\u5BFC\u89C8":"\u81EA\u52A8\u6F14\u793A",tt("motion").setAttribute("aria-pressed",String(li)),tt("motion").title=li?"\u505C\u6B62\u673A\u6784\u8FD0\u52A8":"\u4FDD\u7559\u5F53\u524D\u955C\u5934\uFF0C\u5FAA\u73AF\u6F14\u793A\u673A\u6784",tt("return").hidden=ut.part<0,tt("layers").value=ut.part,tt("viewname").textContent=ut.part>=0?oi[Ct].layers[ut.part]:ut.e>.01?"\u62C6\u89E3\u89C6\u56FE":"\u88C5\u914D\u89C6\u56FE",Array.from(tt("steps").children).forEach((s,r)=>{s.classList.toggle("active",r===ci),s.setAttribute("aria-current",r===ci?"step":"false")});let[i,e,t,n]=oi[Ct].steps[ci];tt("hint").textContent=e,tt("measure").textContent=t,tt("note").textContent=n,$n=!0}function vr(){Si=!1,tt("steps").style.setProperty("--progress","0%"),Ti()}function wn(){Cs=!1,vr(),os=null,$n=!0}function Rs(i){Cs=!1,ut.part=i,yi=1,bi=_i=0,tt("angle").value=0,(i===oi[Ct].core||i===oi[Ct].second)&&(bi=[.26,-.25,.67,.22][Ct],_i=[.32,.68,-.32,.06][Ct],Ct===2&&ci===3&&(bi=1.44,_i=-.66,yi=1.31),Ct===3&&i===6&&(_i=-.54)),Ti()}function Gi(i,e=!1){ci=i,Lc=i===0,Cs=!1,lh=performance.now();let t=oi[Ct],n=[-1,-1,t.core,t.second][i],s=i===0?0:1,r=ut.e;li=i>1&&(Ct!==1||i===2),_r=void 0,i===0&&(ut.u=Ct===3?0:.5),e||Bg||n>=0?(ut.e=s,os=null):os={start:lh,from:r,to:s},Rs(n)}function yr(i,e=!1){e||(Si=!1),Ct=(i+4)%4,ut.i=Ct;let t=oi[Ct];for(let n of["make","name","watermark","date","action"])tt(n).textContent={make:t.brand,name:t.title,watermark:t.date,date:t.date,question:t.q,action:t.action}[n];tt("name").classList.toggle("long",Ct===1||Ct===2),tt("figure").textContent="FIG. "+Cc(Ct+1),tt("count").textContent=Cc(Ct+1)+"\u3000/\u300004",Array.from(tt("eras").children).forEach((n,s)=>{n.classList.toggle("active",Ct===s),n.setAttribute("aria-pressed",String(Ct===s))}),tt("steps").innerHTML=t.steps.map(([n],s)=>'<button class="step"><strong>'+Cc(s+1)+"</strong>"+n+"</button>").join(""),Array.from(tt("steps").children).forEach((n,s)=>n.onclick=()=>{vr(),Gi(s)}),tt("layers").innerHTML='<option value="-1">\u5168\u90E8\u96F6\u4EF6</option>'+t.layers.map((n,s)=>'<option value="'+s+'">'+n+"</option>").join(""),Gi(0,!0)}tt("eras").innerHTML=oi.map((i,e)=>'<button class="era" aria-label="'+i.date+" "+i.title+'"><img alt="" src="'+Rn[e]+'"><span><small>'+i.date+"</small><b>"+["Atari CX40","NES","Nintendo 64","DualSense"][e]+"</b></span></button>").join("");Array.from(tt("eras").children).forEach((i,e)=>i.onclick=()=>yr(e));tt("auto").onclick=()=>{Si?(li=!1,wn()):(Si=!0,Gi(ci))};tt("motion").onclick=()=>{vr(),li=!li,Ti()};tt("layers").onchange=()=>{let i=+tt("layers").value;wn(),Rs(i),i<0&&Gi(ut.e>.5?1:0,!0)};tt("spread").oninput=()=>{wn(),ut.e=+tt("spread").value/100,ci=ut.e>.005?1:0,ut.part>=0&&Rs(-1),Ti()};tt("input").oninput=()=>{wn(),li=!1,_r=void 0,ut.u=+tt("input").value/100,Ti()};function Ta(){vr(),Gi(ut.e>.5?1:0,!0)}tt("return").onclick=Ta;function Pc(){wn();let i=ut.part;Rs(i)}tt("home").onclick=Pc;function Sa(i){wn(),yi=vi(yi*i,.5,4.7)}tt("more").onclick=()=>Sa(1.22);tt("less").onclick=()=>Sa(1/1.22);function hh(){ba=!ba,document.body.classList.toggle("max",ba),tt("full").setAttribute("aria-label",ba?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F\u67E5\u770B"),uh()}tt("full").onclick=hh;tt("help").onclick=()=>{vr(),tt("guide").showModal()};tt("dismiss").onclick=()=>tt("guide").close();function Mf(){let[i,e]=Array.from(Mi.values());return Math.hypot(i.x-e.x,i.y-e.y)}Gn.onpointerdown=i=>{i.button>0||(wn(),Gn.setPointerCapture(i.pointerId),Mi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Mi.size===1?Jn={x:i.clientX,y:i.clientY,spin:bi,tilt:_i,moved:!1}:Mi.size===2&&(xr={d:Math.max(1,Mf()),z:yi},Jn=null))};Gn.onpointermove=i=>{if(Mi.has(i.pointerId)){if(Mi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Mi.size===2&&xr)yi=vi(xr.z*Mf()/xr.d,.5,4.7);else if(Jn){let e=i.clientX-Jn.x,t=i.clientY-Jn.y;Math.hypot(e,t)>4&&(Jn.moved=!0),bi=Jn.spin-e*.009;let n=fh()[1];_i=vi(Jn.tilt+t*.009,-1.568-n,1.568-n)}$n=!0}};Gn.onpointerup=i=>{if(Jn&&!Jn.moved&&Mi.size===1){let e=Gn.getBoundingClientRect(),t=Vi.pick(2*(i.clientX-e.left)/e.width-1,1-2*(i.clientY-e.top)/e.height);ut.part>=0?Ta():t>=0&&Rs(t)}Mi.delete(i.pointerId),Jn=null,xr=null};Gn.onpointercancel=i=>{Mi.delete(i.pointerId),xr=null,Jn=null};Gn.addEventListener("wheel",i=>{i.preventDefault(),Sa(Math.exp(-vi(i.deltaY,-140,140)*.00165))},{passive:!1});function Sf(){ci===3?yr(Ct+1,Si):Gi(ci+1)}addEventListener("keydown",i=>{let e=i.key.toLowerCase();if(!tt("guide").open){if(e==="escape"){ba?hh():ut.part>=0?Ta():Pc();return}i.target.matches("select,input")||(e==="r"&&Pc(),e==="f"&&hh(),e===" "&&!i.target.matches("button")&&(i.preventDefault(),vr(),Sf()),(e==="+"||e==="=")&&Sa(1.2),e==="-"&&Sa(.83),e.startsWith("arrow")&&(i.preventDefault(),Ct===0&&i.target===Gn?(wn(),li=!1,_r=["arrowup","arrowdown"].includes(e)?Math.PI/2:0,ut.u=["arrowup","arrowleft"].includes(e)?0:1,Ti()):(e==="arrowleft"||e==="arrowright")&&yr(Ct+(e==="arrowleft"?-1:1))))}});addEventListener("keyup",i=>{_r!==void 0&&i.key.startsWith("Arrow")&&(ut.u=.5,_r=void 0,$n=!0)});function Tf(){let i=fh();i[0]+=bi,i[1]=vi(i[1]+_i,-1.568,1.568);let e=i[0],t=i[1],n=1;i[2]*=Rc(n,1.035,ut.e)/yi,Ct===1&&(i[2]*=1+.35*Math.abs(Math.sin(bi))),Ct===0&&ut.e<.4&&(i[4]-=Math.min(1,Math.abs(_i))*23),Si&&(i[0]+=.09*Math.sin(Ma*.84)),ut.solid=Lc&&ut.e<.02&&ut.part<0,ut.shadows=!1,ut.view=i,ut.scale=1/yi,ut.axis=_r,ut.driveTime=Ma,Vi.render(Ma,ut),kg(),Gn.dataset.zoom=yi.toFixed(3),Gn.dataset.rotation=(bi+_i).toFixed(3);for(let[s,r,a]of[["spread","eout",ut.e],["input","uout",ut.u]]){let o=Math.round(a*100);tt(s).value=o,tt(s).style.setProperty("--fill",o+"%"),tt(r).textContent=o+"%"}tt("viewname").textContent=ut.part>=0?oi[Ct].layers[ut.part]:ut.e>.01?"\u62C6\u89E3\u89C6\u56FE":"\u88C5\u914D\u89C6\u56FE",$n=!1}function wf(i){let e=vi((i-(yf||i))*.001,0,.06);if(yf=i,Si){let t=(i-lh)/5100;t>1&&Sf(),tt("steps").style.setProperty("--progress",vi(t,0,1)*100+"%"),$n=!0}if(os){let t=vi((i-os.start)/990,0,1);ut.e=Rc(os.from,os.to,bf(t)),$n=!0,t===1&&(os=null)}(li||Si)&&(Ma+=e),Cs&&(bi+=e*.65,$n=!0),li&&(ut.u=.5+.5*Math.sin(Ma*3.1),$n=!0),$n&&Tf(),requestAnimationFrame(wf)}var Ec=(i,e)=>tt(i).setAttribute("aria-pressed",String(e)),Og=[[-.54,.49,178,0,28,0],[-.34,.75,110,0,-10,-10],[-.19,.82,165,0,-11,0],[.245,.725,151,-1,-18,-2]];function fh(){let i=Vi.defaultView(Ct,ut.e),e=Og[Ct];return ut.part<0&&(i=i.map((t,n)=>Rc(e[n],t,bf(ut.e)))),gr.clientWidth<760&&ut.part<0&&(i[2]*=Rc([1.01,1.07,1,1.08][Ct],1.075,ut.e)),i}function Af(){let i=ut.part>=0||ci===1?2:Lc?0:1;["product","clear","open"].forEach((e,t)=>Ec(e,t===i)),tt("count").textContent=Cc(ci+1)+" / 04",Ec("pins",Ic),Ec("rotate",Cs),Ec("mesh",ut.wire),tt("ground").style.opacity=ut.part>=0?".16":i===2?".45":"1",tt("zoomHint").textContent=innerWidth>840?"\u6EDA\u8F6E\u7F29\u653E":"\u53CC\u6307\u7F29\u653E"}var Ef=[[6,4,2],[5,6,2],[2,3,4],[2,5,7]],zg=Array.from({length:3},(i,e)=>{let t=document.createElement("button");return t.className="pin",t.hidden=!0,t.onclick=()=>{wn(),li=!1,Rs(Ef[Ct][e])},tt("tags").appendChild(t),t}),ch=new Ln,ki=new V;function kg(){let i=[],e=gr.clientWidth,t=gr.clientHeight;for(let n=0;n<3;n++){let s=zg[n];if(s.hidden=!Ic||ut.part>=0,s.hidden)continue;let r=Ef[Ct][n],a=Vi.models[Ct].layers[r];if(ch.setFromObject(a).getCenter(ki),Ct===3&&(ki.x=n===1?ch.max.x*.76:ch.min.x*(n===0?.69:.9)),ki.project(Vi.cam),!Number.isFinite(ki.x+ki.y)||Math.abs(ki.x)>1.12||Math.abs(ki.y)>1.12){s.hidden=!0;continue}s.textContent=oi[Ct].layers[r];let o=vi((1+ki.x)*e/2+Gn.offsetLeft,53,e-(innerWidth<851?61:103)),c=vi((1-ki.y)*t/2-12,44,t-56);for(let l=0;l<5&&i.some(([h,u])=>Math.abs(o-h)<107&&Math.abs(c-u)<37);l++)c=c+42>t-40?61:c+42;i.push([o,c]),s.style.left=o+"px",s.style.top=c+"px"}}tt("product").onclick=()=>{wn(),Gi(0)};tt("clear").onclick=()=>{wn(),Gi(0,!0),Lc=!1,Ti()};tt("open").onclick=()=>{wn(),Gi(1)};tt("pins").onclick=()=>{ut.part>=0&&Ta(),Ic=!Ic,Ti()};tt("rotate").onclick=()=>{let i=!Cs;wn(),Cs=i,Ti()};tt("mesh").onclick=()=>{ut.wire=!ut.wire,Vi.mesh(ut.wire),Ti()};tt("angle").onchange=()=>{let i=+tt("angle").value;wn(),yi=1;let e=fh(),t=[[e[0],e[1]],[0,1.55],[1.52,.19],[.01,-1.26]][i];bi=t[0]-e[0],_i=t[1]-e[1],$n=!0};tt("next").onclick=()=>yr(Ct+1);tt("prev").onclick=()=>yr(Ct-1);Gn.addEventListener("dblclick",()=>{ut.part>=0&&Ta(),Pc()});window.addEventListener("keydown",i=>{if(i.repeat||i.ctrlKey||i.metaKey||i.altKey||tt("guide").open||i.target.matches("input,select"))return;let e=i.key.toLowerCase();e==="e"&&tt(ut.e>.4?"product":"open").click(),e==="t"&&tt("auto").click(),/^[1-9]$/.test(e)&&+e<=oi[Ct].layers.length&&(wn(),Rs(ut.part===+e-1?-1:+e-1))});window.addEventListener("resize",Af);yr(3);Tf();tt("loading").hidden=!0;requestAnimationFrame(wf);})();

}));
/* The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */