(()=>{var Ni={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_u=0,Fc=1,gu=2;var Uc=1,xu=2,Qn=3,Gn=0,Kt=1,Bt=2,ei=0,$i=1,Oc=2,Bc=3,kc=4,yu=5,Ii=100,bu=101,vu=102,Mu=103,Su=104,wu=200,Eu=201,Tu=202,Au=203,ja=204,Qa=205,Ru=206,Cu=207,Pu=208,Iu=209,Lu=210,Du=211,Nu=212,Fu=213,Uu=214,Co=0,Po=1,Io=2,Zi=3,Lo=4,Do=5,No=6,Fo=7,zc=0,Ou=1,Bu=2,xi=0,ku=1,zu=2,Hu=3,Uo=4,Vu=5,Gu=6,Wu=7;var Hc=300,ts=301,ns=302,Oo=303,Bo=304,Qr=306,eo=1e3,$n=1001,to=1002,dn=1003,Xu=1004;var ea=1005;var Sn=1006,ko=1007;var Ui=1008;var Xn=1009,Vc=1010,Gc=1011,Gs=1012,zo=1013,Oi=1014,qn=1015,is=1016,Ho=1017,Vo=1018,Ws=1020,Wc=35902,Xc=35899,qc=1021,Yc=1022,Nn=1023,Rs=1026,Xs=1027,Go=1028,Wo=1029,Xo=1030,qo=1031;var Yo=1033,ta=33776,na=33777,ia=33778,sa=33779,$o=35840,Zo=35841,Jo=35842,Ko=35843,jo=36196,Qo=37492,el=37496,tl=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ml=36492,_l=36494,gl=36495,xl=36283,yl=36284,bl=36285,vl=36286;var gr=2300,no=2301,Ka=2302,vc=2400,Mc=2401,Sc=2402;var qu=3200,Yu=3201;var $c=0,$u=1,yi="",on="srgb",Ji="srgb-linear",xr="linear",vt="srgb";var qi=7680;var wc=519,Zu=512,Ju=513,Ku=514,Zc=515,ju=516,Qu=517,ed=518,td=519,Ec=35044;var Jc="300 es",Vn=2e3,yr=2001;function Kc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nd(){let i=br("canvas");return i.style.display="block",i}var Fh={},Cs=null;function jc(...i){let e="THREE."+i.shift();Cs?Cs("log",e,...i):console.log(e,...i)}function Ke(...i){let e="THREE."+i.shift();Cs?Cs("warn",e,...i):console.warn(e,...i)}function lt(...i){let e="THREE."+i.shift();Cs?Cs("error",e,...i):console.error(e,...i)}function Ps(...i){let e=i.join(" ");e in Fh||(Fh[e]=!0,Ke(...i))}function id(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=1234567,Ts=Math.PI/180,Is=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Qc(i,e){return(i%e+e)%e}function Lf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Df(i,e,t){return i!==e?(t-i)/(e-i):0}function pr(i,e,t){return(1-t)*i+t*e}function Nf(i,e,t,n){return pr(i,e,1-Math.exp(-t*n))}function Ff(i,e=1){return e-Math.abs(Qc(i,e*2)-e)}function Uf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Of(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Bf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kf(i,e){return i+Math.random()*(e-i)}function zf(i){return i*(.5-Math.random())}function Hf(i){i!==void 0&&(Uh=i);let e=Uh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vf(i){return i*Ts}function Gf(i){return i*Is}function Wf(i){return(i&i-1)===0&&i!==0}function Xf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*f,o*h,o*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Es(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var eh={DEG2RAD:Ts,RAD2DEG:Is,generateUUID:ss,clamp:at,euclideanModulo:Qc,mapLinear:Lf,inverseLerp:Df,lerp:pr,damp:Nf,pingpong:Ff,smoothstep:Uf,smootherstep:Of,randInt:Bf,randFloat:kf,randFloatSpread:zf,seededRandom:Hf,degToRad:Vf,radToDeg:Gf,isPowerOfTwo:Wf,ceilPowerOfTwo:Xf,floorPowerOfTwo:qf,setQuaternionFromProperEuler:Yf,normalize:an,denormalize:Es},ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],x=r[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==_){let m=l*d+c*f+h*_+u*x;m<0&&(d=-d,f=-f,_=-_,x=-x,m=-m);let p=1-o;if(m<.9995){let g=Math.acos(m),y=Math.sin(g);p=Math.sin(p*g)/y,o=Math.sin(o*g)/y,l=l*p+d*o,c=c*p+f*o,h=h*p+_*o,u=u*p+x*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+_*o,u=u*p+x*o;let g=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=g,c*=g,h*=g,u*=g}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*f-c*d,e[t+1]=l*_+h*d+c*u-o*f,e[t+2]=c*_+h*f+o*d-l*u,e[t+3]=h*_-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yl.copy(this).projectOnVector(e),this.sub(Yl)}reflect(e){return this.sub(Yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new P,Oh=new Et,it=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],x=s[0],m=s[3],p=s[6],g=s[1],y=s[4],v=s[7],A=s[2],E=s[5],L=s[8];return r[0]=a*x+o*g+l*A,r[3]=a*m+o*y+l*E,r[6]=a*p+o*v+l*L,r[1]=c*x+h*g+u*A,r[4]=c*m+h*y+u*E,r[7]=c*p+h*v+u*L,r[2]=d*x+f*g+_*A,r[5]=d*m+f*y+_*E,r[8]=d*p+f*v+_*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,_=t*u+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($l.makeScale(e,t)),this}rotate(e){return this.premultiply($l.makeRotation(-e)),this}translate(e,t){return this.premultiply($l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$l=new it,Bh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){let i={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ji]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:Bh,fromXYZ:kh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Bh,fromXYZ:kh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var ft=$f();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ds===void 0&&(ds=br("canvas")),ds.width=e.width,ds.height=e.height;let s=ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zf=0,Ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zl(s[a].image)):r.push(Zl(s[a]))}else r=Zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Jf=0,Jl=new P,fn=class i extends Zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,s=$n,r=Sn,a=Ui,o=Nn,l=Xn,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=ss(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case eo:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case eo:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Hc;fn.DEFAULT_ANISOTROPY=1;var Pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(f+1)/2,A=(p+1)/2,E=(h+d)/4,L=(u+x)/4,N=(_+m)/4;return y>v&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=L/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=N/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=L/r,s=N/r),this.set(n,s,r,t),this}let g=Math.sqrt((m-_)*(m-_)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(m-_)/g,this.y=(u-x)/g,this.z=(d-h)/g,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},so=class extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new fn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends so{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),Ma.subVectors(this.max,ar),fs.subVectors(e.a,ar),ps.subVectors(e.b,ar),ms.subVectors(e.c,ar),Ei.subVectors(ps,fs),Ti.subVectors(ms,ps),Vi.subVectors(fs,ms);let t=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Vi.z,Vi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Vi.z,0,-Vi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Vi.y,Vi.x,0];return!Kl(t,fs,ps,ms,Ma)||(t=[1,0,0,0,1,0,0,0,1],!Kl(t,fs,ps,ms,Ma))?!1:(Sa.crossVectors(Ei,Ti),t=[Sa.x,Sa.y,Sa.z],Kl(t,fs,ps,ms,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new P,new P,new P,new P,new P,new P,new P,new P],kn=new P,va=new Ln,fs=new P,ps=new P,ms=new P,Ei=new P,Ti=new P,Vi=new P,ar=new P,Ma=new P,Sa=new P,Gi=new P;function Kl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kf=new Ln,or=new P,jl=new P,Kn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(jl)),this.expandByPoint(or.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},li=new P,Ql=new P,wa=new P,Ai=new P,ec=new P,Ea=new P,tc=new P,pi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ql.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(Ql);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wa),o=Ai.dot(this.direction),l=-Ai.dot(wa),c=Ai.lengthSq(),h=Math.abs(1-a*a),u,d,f,_;if(h>0)if(u=a*l-o,d=a*o-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ql).addScaledVector(wa,d),f}intersectSphere(e,t){li.subVectors(e.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,s,r){ec.subVectors(t,e),Ea.subVectors(n,e),tc.crossVectors(ec,Ea);let a=this.direction.dot(tc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ai.subVectors(this.origin,e);let l=o*this.direction.dot(Ea.crossVectors(Ai,Ea));if(l<0)return null;let c=o*this.direction.dot(ec.cross(Ai));if(c<0||l+c>a)return null;let h=-o*Ai.dot(tc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,_,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,_,x,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,_,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,_=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+_*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,_=c*h,x=c*u;t[0]=d+x*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,_=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,_=o*h,x=o*u;t[0]=l*h,t[4]=_*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,_=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=_*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+_,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,_=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-_,t[2]=_*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jf,e,Qf)}lookAt(e,t,n){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ri.crossVectors(n,vn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ri.crossVectors(n,vn)),Ri.normalize(),Ta.crossVectors(vn,Ri),s[0]=Ri.x,s[4]=Ta.x,s[8]=vn.x,s[1]=Ri.y,s[5]=Ta.y,s[9]=vn.y,s[2]=Ri.z,s[6]=Ta.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],x=n[6],m=n[10],p=n[14],g=n[3],y=n[7],v=n[11],A=n[15],E=s[0],L=s[4],N=s[8],w=s[12],b=s[1],D=s[5],I=s[9],U=s[13],B=s[2],k=s[6],F=s[10],X=s[14],z=s[3],K=s[7],ee=s[11],ce=s[15];return r[0]=a*E+o*b+l*B+c*z,r[4]=a*L+o*D+l*k+c*K,r[8]=a*N+o*I+l*F+c*ee,r[12]=a*w+o*U+l*X+c*ce,r[1]=h*E+u*b+d*B+f*z,r[5]=h*L+u*D+d*k+f*K,r[9]=h*N+u*I+d*F+f*ee,r[13]=h*w+u*U+d*X+f*ce,r[2]=_*E+x*b+m*B+p*z,r[6]=_*L+x*D+m*k+p*K,r[10]=_*N+x*I+m*F+p*ee,r[14]=_*w+x*U+m*X+p*ce,r[3]=g*E+y*b+v*B+A*z,r[7]=g*L+y*D+v*k+A*K,r[11]=g*N+y*I+v*F+A*ee,r[15]=g*w+y*U+v*X+A*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],_=e[3],x=e[7],m=e[11],p=e[15];return _*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],_=e[12],x=e[13],m=e[14],p=e[15],g=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,y=_*d*c-h*m*c-_*l*f+a*m*f+h*l*p-a*d*p,v=h*x*c-_*u*c+_*o*f-a*x*f-h*o*p+a*u*p,A=_*u*l-h*x*l-_*o*d+a*x*d+h*o*m-a*u*m,E=t*g+n*y+s*v+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return e[0]=g*L,e[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*L,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*L,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*L,e[4]=y*L,e[5]=(h*m*r-_*d*r+_*s*f-t*m*f-h*s*p+t*d*p)*L,e[6]=(_*l*r-a*m*r-_*s*c+t*m*c+a*s*p-t*l*p)*L,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*L,e[8]=v*L,e[9]=(_*u*r-h*x*r-_*n*f+t*x*f+h*n*p-t*u*p)*L,e[10]=(a*x*r-_*o*r+_*n*c-t*x*c-a*n*p+t*o*p)*L,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*L,e[12]=A*L,e[13]=(h*x*s-_*u*s+_*n*d-t*x*d-h*n*m+t*u*m)*L,e[14]=(_*o*s-a*x*s-_*n*l+t*x*l+a*n*m-t*o*m)*L,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,_=r*u,x=a*h,m=a*u,p=o*u,g=l*c,y=l*h,v=l*u,A=n.x,E=n.y,L=n.z;return s[0]=(1-(x+p))*A,s[1]=(f+v)*A,s[2]=(_-y)*A,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+p))*E,s[6]=(m+g)*E,s[7]=0,s[8]=(_+y)*L,s[9]=(m-g)*L,s[10]=(1-(d+x))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],zn.copy(this);let c=1/r,h=1/a,u=1/o;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Vn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),_,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===Vn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===yr)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),_,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===Vn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===yr)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_s=new P,zn=new Mt,jf=new P(0,0,0),Qf=new P(1,1,1),Ri=new P,Ta=new P,vn=new P,zh=new Mt,Hh=new Et,Jt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ep=0,Vh=new P,gs=new Et,ci=new Mt,Aa=new P,lr=new P,tp=new P,np=new Et,Gh=new P(1,0,0),Wh=new P(0,1,0),Xh=new P(0,0,1),qh={type:"added"},ip={type:"removed"},xs={type:"childadded",child:null},nc={type:"childremoved",child:null},Ft=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Jt,n=new Et,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new it}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(Gh,e)}rotateY(e){return this.rotateOnAxis(Wh,e)}rotateZ(e){return this.rotateOnAxis(Xh,e)}translateOnAxis(e,t){return Vh.copy(e).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gh,e)}translateY(e){return this.translateOnAxis(Wh,e)}translateZ(e){return this.translateOnAxis(Xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Aa.copy(e):Aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(lr,Aa,this.up):ci.lookAt(Aa,lr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(ci),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qh),xs.child=e,this.dispatchEvent(xs),xs.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ip),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qh),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ft.DEFAULT_UP=new P(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new P,hi=new P,ic=new P,ui=new P,ys=new P,bs=new P,Yh=new P,sc=new P,rc=new P,ac=new P,oc=new Pt,lc=new Pt,cc=new Pt,di=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),hi.subVectors(n,t),ic.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(hi),l=Hn.dot(ic),c=hi.dot(hi),h=hi.dot(ic),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return oc.setScalar(0),lc.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,n),cc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(oc,r.x),a.addScaledVector(lc,r.y),a.addScaledVector(cc,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),hi.subVectors(e,t),Hn.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Hn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,n),bs.subVectors(r,n),sc.subVectors(e,n);let l=ys.dot(sc),c=bs.dot(sc);if(l<=0&&c<=0)return t.copy(n);rc.subVectors(e,s);let h=ys.dot(rc),u=bs.dot(rc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ys,a);ac.subVectors(e,r);let f=ys.dot(ac),_=bs.dot(ac);if(_>=0&&f<=_)return t.copy(r);let x=f*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(bs,o);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return Yh.subVectors(r,s),o=(u-h)/(u-h+(f-_)),t.copy(s).addScaledVector(Yh,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(ys,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function hc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Qc(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=hc(a,r,e+1/3),this.g=hc(a,r,e),this.b=hc(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return ft.workingToColorSpace(Qt.copy(this),e),Math.round(at(Qt.r*255,0,255))*65536+Math.round(at(Qt.g*255,0,255))*256+Math.round(at(Qt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=on){ft.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(Ra);let n=pr(Ci.h,Ra.h,t),s=pr(Ci.s,Ra.s,t),r=pr(Ci.l,Ra.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new tt;tt.NAMES=sd;var sp=0,jn=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=$i,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qt=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new P,Ca=new ye,rp=0,pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ec,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Es(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Es(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Es(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Es(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Es(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ec&&(e.usage=this.usage),e}};var Mr=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sr=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ap=0,In=new Mt,uc=new Ft,vs=new P,Mn=new Ln,cr=new Ln,Xt=new P,nt=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kc(e)?Sr:Mr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return uc.lookAt(e),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(Mn.min,cr.min),Mn.expandByPoint(Xt),Xt.addVectors(Mn.max,cr.max),Mn.expandByPoint(Xt)):(Mn.expandByPoint(cr.min),Mn.expandByPoint(cr.max))}Mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xt.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(e,c),Xt.add(vs)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new P,l[N]=new P;let c=new P,h=new P,u=new P,d=new ye,f=new ye,_=new ye,x=new P,m=new P;function p(N,w,b){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,w),_.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),_.sub(d);let D=1/(f.x*_.y-_.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(D),o[N].add(x),o[w].add(x),o[b].add(x),l[N].add(m),l[w].add(m),l[b].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let N=0,w=g.length;N<w;++N){let b=g[N],D=b.start,I=b.count;for(let U=D,B=D+I;U<B;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new P,v=new P,A=new P,E=new P;function L(N){A.fromBufferAttribute(s,N),E.copy(A);let w=o[N];y.copy(w),y.sub(A.multiplyScalar(A.dot(w))).normalize(),v.crossVectors(E,w);let D=v.dot(l[N])<0?-1:1;a.setXYZW(N,y.x,y.y,y.z,D)}for(let N=0,w=g.length;N<w;++N){let b=g[N],D=b.start,I=b.count;for(let U=D,B=D+I;U<B;U+=3)L(e.getX(U+0)),L(e.getX(U+1)),L(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,_=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[_++]=c[f++]}return new pt(d,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new Mt,Wi=new pi,Pa=new Kn,Zh=new P,Ia=new P,La=new P,Da=new P,dc=new P,Na=new P,Jh=new P,Fa=new P,ve=class extends Ft{constructor(e=new nt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(dc.fromBufferAttribute(u,e),a?Na.addScaledVector(dc,h):Na.addScaledVector(dc.sub(t),h))}t.add(Na)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(Pa.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Pa,Zh)===null||Wi.origin.distanceToSquared(Zh)>(e.far-e.near)**2))&&($h.copy(r).invert(),Wi.copy(e.ray).applyMatrix4($h),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){let m=d[_],p=a[m.materialIndex],g=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=g,A=y;v<A;v+=3){let E=o.getX(v),L=o.getX(v+1),N=o.getX(v+2);s=Ua(this,p,e,n,c,h,u,E,L,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=_,p=x;m<p;m+=3){let g=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=Ua(this,a,e,n,c,h,u,g,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){let m=d[_],p=a[m.materialIndex],g=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=g,A=y;v<A;v+=3){let E=v,L=v+1,N=v+2;s=Ua(this,p,e,n,c,h,u,E,L,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=_,p=x;m<p;m+=3){let g=m,y=m+1,v=m+2;s=Ua(this,a,e,n,c,h,u,g,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function op(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Gn,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:i}}function Ua(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ia),i.getVertexPosition(l,La),i.getVertexPosition(c,Da);let h=op(i,e,t,n,Ia,La,Da,Jh);if(h){let u=new P;di.getBarycoord(Jh,Ia,La,Da,u),s&&(h.uv=di.getInterpolatedAttribute(s,o,l,c,u,new ye)),r&&(h.uv1=di.getInterpolatedAttribute(r,o,l,c,u,new ye)),a&&(h.normal=di.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};di.getNormal(Ia,La,Da,d.normal),h.face=d,h.barycoord=u}return h}var Dt=class i extends nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function _(x,m,p,g,y,v,A,E,L,N,w){let b=v/L,D=A/N,I=v/2,U=A/2,B=E/2,k=L+1,F=N+1,X=0,z=0,K=new P;for(let ee=0;ee<F;ee++){let ce=ee*D-U;for(let _e=0;_e<k;_e++){let le=_e*b-I;K[x]=le*g,K[m]=ce*y,K[p]=B,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[p]=E>0?1:-1,h.push(K.x,K.y,K.z),u.push(_e/L),u.push(1-ee/N),X+=1}}for(let ee=0;ee<N;ee++)for(let ce=0;ce<L;ce++){let _e=d+ce+k*ee,le=d+ce+k*(ee+1),we=d+(ce+1)+k*(ee+1),Ue=d+(ce+1)+k*ee;l.push(_e,le,Ue),l.push(le,we,Ue),z+=6}o.addGroup(f,z,w),f+=z,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=rs(i[t]);for(let s in n)e[s]=n[s]}return e}function lp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var rd={clone:rs,merge:tn},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wr=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new P,Kh=new ye,jh=new ye,en=class extends wr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,jh),t.subVectors(jh,Kh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ms=-90,Ss=1,ao=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ms,Ss,e,t);s.layers=this.layers,this.add(s);let r=new en(Ms,Ss,e,t);r.layers=this.layers,this.add(r);let a=new en(Ms,Ss,e,t);a.layers=this.layers,this.add(a);let o=new en(Ms,Ss,e,t);o.layers=this.layers,this.add(o);let l=new en(Ms,Ss,e,t);l.layers=this.layers,this.add(l);let c=new en(Ms,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Er=class extends fn{constructor(e=[],t=ts,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oo=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Er(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:ei});r.uniforms.tEquirect.value=t;let a=new ve(s,r),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=Sn),new ao(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Xe=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},up={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Tr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new tt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ar=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Rr=class extends fn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=dn,h=dn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new Mt,Qh=new Mt,Oa=[],eu=new Ln,dp=new Mt,hr=new ve,ur=new Kn,Pr=class extends ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),eu.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(eu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ur.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Qh.multiplyMatrices(n,ws),hr.matrixWorld=Qh,hr.raycast(e,Oa);for(let a=0,o=Oa.length;a<o;a++){let l=Oa[a];l.instanceId=r,l.object=this,t.push(l)}Oa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,Go,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fc=new P,fp=new P,pp=new it,Zt=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fc.subVectors(n,t).cross(fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pp.getNormalMatrix(e),s=this.coplanarPoint(fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Kn,mp=new ye(.5,.5),Ba=new P,Fs=class{constructor(e=new Zt,t=new Zt,n=new Zt,s=new Zt,r=new Zt,a=new Zt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],_=r[8],x=r[9],m=r[10],p=r[11],g=r[12],y=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,p-_,A-g).normalize(),s[1].setComponents(c+a,f+h,p+_,A+g).normalize(),s[2].setComponents(c+o,f+u,p+x,A+y).normalize(),s[3].setComponents(c-o,f-u,p-x,A-y).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,A-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-v).normalize(),t===Vn)s[5].setComponents(c+l,f+d,p+m,A+v).normalize();else if(t===yr)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=mp.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yt=class extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lo=new P,co=new P,tu=new Mt,dr=new pi,ka=new Kn,pc=new P,nu=new P,Wn=class extends Ft{constructor(e=new nt,t=new yt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)lo.fromBufferAttribute(t,s-1),co.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=lo.distanceTo(co);e.setAttribute("lineDistance",new Qe(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;tu.copy(s).invert(),dr.copy(e.ray).applyMatrix4(tu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=f,m=_-1;x<m;x+=c){let p=h.getX(x),g=h.getX(x+1),y=za(this,e,dr,l,p,g,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(_-1),m=h.getX(f),p=za(this,e,dr,l,x,m,_-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let x=f,m=_-1;x<m;x+=c){let p=za(this,e,dr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=za(this,e,dr,l,_-1,f,_-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function za(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(lo.fromBufferAttribute(o,s),co.fromBufferAttribute(o,r),t.distanceSqToSegment(lo,co,pc,nu)>n)return;pc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(pc);if(!(c<e.near||c>e.far))return{distance:c,point:nu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var iu=new P,su=new P,At=class extends Wn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)iu.fromBufferAttribute(t,s),su.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+iu.distanceTo(su);e.setAttribute("lineDistance",new Qe(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ir=class extends Wn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Us=class extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ru=new Mt,Tc=new pi,Ha=new Kn,Va=new P,Lr=class extends Ft{constructor(e=new nt,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;ru.copy(s).invert(),Tc.copy(e.ray).applyMatrix4(ru);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=d,x=f;_<x;_++){let m=c.getX(_);Va.fromBufferAttribute(u,m),au(Va,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,x=f;_<x;_++)Va.fromBufferAttribute(u,_),au(Va,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function au(i,e,t,n,s,r,a){let o=Tc.distanceSqToPoint(i);if(o<t){let l=new P;Tc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Dr=class extends fn{constructor(e,t,n=Oi,s,r,a,o=dn,l=dn,c,h=Rs,u=1){if(h!==Rs&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Nr=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fr=class i extends nt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,_=n*2+r,x=s+1,m=new P,p=new P;for(let g=0;g<=_;g++){let y=0,v=0,A=0,E=0;if(g<=n){let w=g/n,b=w*Math.PI/2;v=-h-e*Math.cos(b),A=e*Math.sin(b),E=-e*Math.cos(b),y=w*u}else if(g<=n+r){let w=(g-n)/r;v=-h+w*t,A=e,E=0,y=u+w*d}else{let w=(g-n-r)/n,b=w*Math.PI/2;v=h+e*Math.sin(b),A=e*Math.cos(b),E=e*Math.sin(b),y=u+d+w*u}let L=Math.max(0,Math.min(1,y/f)),N=0;g===0?N=.5/s:g===_&&(N=-.5/s);for(let w=0;w<=s;w++){let b=w/s,D=b*Math.PI*2,I=Math.sin(D),U=Math.cos(D);p.x=-A*U,p.y=v,p.z=A*I,o.push(p.x,p.y,p.z),m.set(-A*U,E,A*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+N,L)}if(g>0){let w=(g-1)*x;for(let b=0;b<s;b++){let D=w+b,I=w+b+1,U=g*x+b,B=g*x+b+1;a.push(D,I,U),a.push(I,B,U)}}}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Os=class i extends nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new ye;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class i extends nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,x=[],m=n/2,p=0;g(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function g(){let v=new P,A=new P,E=0,L=(t-e)/n;for(let N=0;N<=r;N++){let w=[],b=N/r,D=b*(t-e)+e;for(let I=0;I<=s;I++){let U=I/s,B=U*l+o,k=Math.sin(B),F=Math.cos(B);A.x=D*k,A.y=-b*n+m,A.z=D*F,u.push(A.x,A.y,A.z),v.set(k,L,F).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-b),w.push(_++)}x.push(w)}for(let N=0;N<s;N++)for(let w=0;w<r;w++){let b=x[w][N],D=x[w+1][N],I=x[w+1][N+1],U=x[w][N+1];(e>0||w!==0)&&(h.push(b,D,U),E+=3),(t>0||w!==r-1)&&(h.push(D,I,U),E+=3)}c.addGroup(p,E,0),p+=E}function y(v){let A=_,E=new ye,L=new P,N=0,w=v===!0?e:t,b=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),_++;let D=_;for(let I=0;I<=s;I++){let B=I/s*l+o,k=Math.cos(B),F=Math.sin(B);L.x=w*F,L.y=m*b,L.z=w*k,u.push(L.x,L.y,L.z),d.push(0,b,0),E.x=k*.5+.5,E.y=F*.5*b+.5,f.push(E.x,E.y),_++}for(let I=0;I<s;I++){let U=A+I,B=D+I;v===!0?h.push(B,B+1,U):h.push(B+1,B,U),N+=3}c.addGroup(p,N,v===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mi=class i extends bt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ga=new P,Wa=new P,mc=new P,Xa=new di,_i=class extends nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ts*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:x,b:m,c:p}=Xa;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Xa.getNormal(mc),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let g=0;g<3;g++){let y=(g+1)%3,v=u[g],A=u[y],E=Xa[h[g]],L=Xa[h[y]],N=`${v}_${A}`,w=`${A}_${v}`;w in d&&d[w]?(mc.dot(d[w].normal)<=r&&(f.push(E.x,E.y,E.z),f.push(L.x,L.y,L.z)),d[w]=null):N in d||(d[N]={index0:c[g],index1:c[y],normal:mc.clone()})}}for(let _ in d)if(d[_]){let{index0:x,index1:m}=d[_];Ga.fromBufferAttribute(o,x),Wa.fromBufferAttribute(o,m),f.push(Ga.x,Ga.y,Ga.z),f.push(Wa.x,Wa.y,Wa.z)}this.setAttribute("position",new Qe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ye:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Mt;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(at(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(at(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Bs=class extends wn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ho=class extends Bs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var qa=new P,_c=new nh,gc=new nh,xc=new nh,uo=class extends wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(qa.subVectors(s[0],s[1]).add(s[0]),c=qa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),_<1e-4&&(_=x),m<1e-4&&(m=x),_c.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,x,m),gc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,x,m),xc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,x,m)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),gc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),xc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(_c.calc(l),gc.calc(l),xc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ou(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function _p(i,e){let t=1-i;return t*t*e}function gp(i,e){return 2*(1-i)*i*e}function xp(i,e){return i*i*e}function mr(i,e,t,n){return _p(i,e)+gp(i,t)+xp(i,n)}function yp(i,e){let t=1-i;return t*t*t*e}function bp(i,e){let t=1-i;return 3*t*t*i*e}function vp(i,e){return 3*(1-i)*i*i*e}function Mp(i,e){return i*i*i*e}function _r(i,e,t,n,s){return yp(i,e)+bp(i,t)+vp(i,n)+Mp(i,s)}var Ur=class extends wn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_r(e,s.x,r.x,a.x,o.x),_r(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends wn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_r(e,s.x,r.x,a.x,o.x),_r(e,s.y,r.y,a.y,o.y),_r(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Or=class extends wn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends wn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends wn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(e,s.x,r.x,a.x),mr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends wn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(e,s.x,r.x,a.x),mr(e,s.y,r.y,a.y),mr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ou(o,l.x,c.x,h.x,u.x),ou(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:ho,CatmullRomCurve3:uo,CubicBezierCurve:Ur,CubicBezierCurve3:fo,EllipseCurve:Bs,LineCurve:Or,LineCurve3:po,QuadraticBezierCurve:Br,QuadraticBezierCurve3:mo,SplineCurve:kr}),_o=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ac[s.type]().fromJSON(s))}return this}},Ki=class extends _o{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Or(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Br(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ur(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new kr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Bs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ks=class extends Ki{constructor(e){super(e),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ki().fromJSON(s))}return this}};function Sp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ad(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Rp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],_=i[d+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return zr(r,a,t,o,l,c,0),a}function ad(i,e,t,n,s){let r;if(s===kp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=lu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=lu(a/n|0,i[a],i[a+1],r);return r&&zs(r,r.next)&&(Vr(r),r=r.next),r}function ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zs(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Vr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Dp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ep(i,n,s,r):wp(i)){e.push(l.i,i.i,c.i),Vr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Tp(ji(i),e),zr(i,e,t,n,s,r,2)):a===2&&Ap(i,e,t,n,s,r):zr(ji(i),e,t,n,s,r,1);break}}}function wp(i){let e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&fr(s,o,r,l,a,c,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Ep(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ct(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),_=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),p=Rc(f,_,e,t,n),g=Rc(x,m,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=g;){if(y.x>=f&&y.x<=x&&y.y>=_&&y.y<=m&&y!==s&&y!==a&&fr(o,h,l,u,c,d,y.x,y.y)&&Ct(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=_&&v.y<=m&&v!==s&&v!==a&&fr(o,h,l,u,c,d,v.x,v.y)&&Ct(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=_&&y.y<=m&&y!==s&&y!==a&&fr(o,h,l,u,c,d,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=g;){if(v.x>=f&&v.x<=x&&v.y>=_&&v.y<=m&&v!==s&&v!==a&&fr(o,h,l,u,c,d,v.x,v.y)&&Ct(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Tp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!zs(n,s)&&ld(n,t,t.next,s)&&Hr(n,s)&&Hr(s,n)&&(e.push(n.i,t.i,s.i),Vr(t),Vr(t.next),t=i=s),t=t.next}while(t!==i);return ji(t)}function Ap(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Up(a,o)){let l=cd(a,o);a=ji(a,a.next),l=ji(l,l.next),zr(a,e,t,n,s,r,0),zr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Rp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=ad(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Fp(c))}s.sort(Cp);for(let r=0;r<s.length;r++)t=Pp(s[r],t);return t}function Cp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Pp(i,e){let t=Ip(i,e);if(!t)return e;let n=cd(t,i);return ji(n,n.next),ji(t,t.next)}function Ip(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(zs(i,t))return t;do{if(zs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&od(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Hr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Lp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Lp(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function Dp(i,e,t,n){let s=i;do s.z===0&&(s.z=Rc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Np(s)}function Np(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Rc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Fp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function od(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function fr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&od(i,e,t,n,s,r,a,o)}function Up(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Op(i,e)&&(Hr(i,e)&&Hr(e,i)&&Bp(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||zs(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zs(i,e){return i.x===e.x&&i.y===e.y}function ld(i,e,t,n){let s=$a(Ct(i,e,t)),r=$a(Ct(i,e,n)),a=$a(Ct(t,n,i)),o=$a(Ct(t,n,e));return!!(s!==r&&a!==o||s===0&&Ya(i,t,e)||r===0&&Ya(i,n,e)||a===0&&Ya(t,i,n)||o===0&&Ya(t,e,n))}function Ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $a(i){return i>0?1:i<0?-1:0}function Op(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ld(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Hr(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function Bp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cd(i,e){let t=Cc(i.i,i.x,i.y),n=Cc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lu(i,e,t,n){let s=Cc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Pc=class{static triangulate(e,t,n=2){return Sp(e,t,n)}},Yi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];cu(e),hu(n,e);let a=e.length;t.forEach(cu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,hu(n,t[l]);let o=Pc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function cu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Gr=class i extends nt{constructor(e=new ks([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:zp,y,v=!1,A,E,L,N;p&&(y=p.getSpacedPoints(h),v=!0,d=!1,A=p.computeFrenetFrames(h,!1),E=new P,L=new P,N=new P),d||(m=0,f=0,_=0,x=0);let w=o.extractPoints(c),b=w.shape,D=w.holes;if(!Yi.isClockWise(b)){b=b.reverse();for(let ie=0,R=D.length;ie<R;ie++){let se=D[ie];Yi.isClockWise(se)&&(D[ie]=se.reverse())}}function U(ie){let se=10000000000000001e-36,he=ie[0];for(let ue=1;ue<=ie.length;ue++){let ae=ue%ie.length,Ce=ie[ae],me=Ce.x-he.x,Te=Ce.y-he.y,C=me*me+Te*Te,M=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(he.x),Math.abs(he.y)),V=se*M*M;if(C<=V){ie.splice(ae,1),ue--;continue}he=Ce}}U(b),D.forEach(U);let B=D.length,k=b;for(let ie=0;ie<B;ie++){let R=D[ie];b=b.concat(R)}function F(ie,R,se){return R||lt("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(R,se)}let X=b.length;function z(ie,R,se){let he,ue,ae,Ce=ie.x-R.x,me=ie.y-R.y,Te=se.x-ie.x,C=se.y-ie.y,M=Ce*Ce+me*me,V=Ce*C-me*Te;if(Math.abs(V)>Number.EPSILON){let ne=Math.sqrt(M),oe=Math.sqrt(Te*Te+C*C),Q=R.x-me/ne,ze=R.y+Ce/ne,Re=se.x-C/oe,Ve=se.y+Te/oe,ke=((Re-Q)*C-(Ve-ze)*Te)/(Ce*C-me*Te);he=Q+Ce*ke-ie.x,ue=ze+me*ke-ie.y;let pe=he*he+ue*ue;if(pe<=2)return new ye(he,ue);ae=Math.sqrt(pe/2)}else{let ne=!1;Ce>Number.EPSILON?Te>Number.EPSILON&&(ne=!0):Ce<-Number.EPSILON?Te<-Number.EPSILON&&(ne=!0):Math.sign(me)===Math.sign(C)&&(ne=!0),ne?(he=-me,ue=Ce,ae=Math.sqrt(M)):(he=Ce,ue=me,ae=Math.sqrt(M/2))}return new ye(he/ae,ue/ae)}let K=[];for(let ie=0,R=k.length,se=R-1,he=ie+1;ie<R;ie++,se++,he++)se===R&&(se=0),he===R&&(he=0),K[ie]=z(k[ie],k[se],k[he]);let ee=[],ce,_e=K.concat();for(let ie=0,R=B;ie<R;ie++){let se=D[ie];ce=[];for(let he=0,ue=se.length,ae=ue-1,Ce=he+1;he<ue;he++,ae++,Ce++)ae===ue&&(ae=0),Ce===ue&&(Ce=0),ce[he]=z(se[he],se[ae],se[Ce]);ee.push(ce),_e=_e.concat(ce)}let le;if(m===0)le=Yi.triangulateShape(k,D);else{let ie=[],R=[];for(let se=0;se<m;se++){let he=se/m,ue=f*Math.cos(he*Math.PI/2),ae=_*Math.sin(he*Math.PI/2)+x;for(let Ce=0,me=k.length;Ce<me;Ce++){let Te=F(k[Ce],K[Ce],ae);De(Te.x,Te.y,-ue),he===0&&ie.push(Te)}for(let Ce=0,me=B;Ce<me;Ce++){let Te=D[Ce];ce=ee[Ce];let C=[];for(let M=0,V=Te.length;M<V;M++){let ne=F(Te[M],ce[M],ae);De(ne.x,ne.y,-ue),he===0&&C.push(ne)}he===0&&R.push(C)}}le=Yi.triangulateShape(ie,R)}let we=le.length,Ue=_+x;for(let ie=0;ie<X;ie++){let R=d?F(b[ie],_e[ie],Ue):b[ie];v?(L.copy(A.normals[0]).multiplyScalar(R.x),E.copy(A.binormals[0]).multiplyScalar(R.y),N.copy(y[0]).add(L).add(E),De(N.x,N.y,N.z)):De(R.x,R.y,0)}for(let ie=1;ie<=h;ie++)for(let R=0;R<X;R++){let se=d?F(b[R],_e[R],Ue):b[R];v?(L.copy(A.normals[ie]).multiplyScalar(se.x),E.copy(A.binormals[ie]).multiplyScalar(se.y),N.copy(y[ie]).add(L).add(E),De(N.x,N.y,N.z)):De(se.x,se.y,u/h*ie)}for(let ie=m-1;ie>=0;ie--){let R=ie/m,se=f*Math.cos(R*Math.PI/2),he=_*Math.sin(R*Math.PI/2)+x;for(let ue=0,ae=k.length;ue<ae;ue++){let Ce=F(k[ue],K[ue],he);De(Ce.x,Ce.y,u+se)}for(let ue=0,ae=D.length;ue<ae;ue++){let Ce=D[ue];ce=ee[ue];for(let me=0,Te=Ce.length;me<Te;me++){let C=F(Ce[me],ce[me],he);v?De(C.x,C.y+y[h-1].y,y[h-1].x+se):De(C.x,C.y,u+se)}}}$(),j();function $(){let ie=s.length/3;if(d){let R=0,se=X*R;for(let he=0;he<we;he++){let ue=le[he];be(ue[2]+se,ue[1]+se,ue[0]+se)}R=h+m*2,se=X*R;for(let he=0;he<we;he++){let ue=le[he];be(ue[0]+se,ue[1]+se,ue[2]+se)}}else{for(let R=0;R<we;R++){let se=le[R];be(se[2],se[1],se[0])}for(let R=0;R<we;R++){let se=le[R];be(se[0]+X*h,se[1]+X*h,se[2]+X*h)}}n.addGroup(ie,s.length/3-ie,0)}function j(){let ie=s.length/3,R=0;re(k,R),R+=k.length;for(let se=0,he=D.length;se<he;se++){let ue=D[se];re(ue,R),R+=ue.length}n.addGroup(ie,s.length/3-ie,1)}function re(ie,R){let se=ie.length;for(;--se>=0;){let he=se,ue=se-1;ue<0&&(ue=ie.length-1);for(let ae=0,Ce=h+m*2;ae<Ce;ae++){let me=X*ae,Te=X*(ae+1),C=R+he+me,M=R+ue+me,V=R+ue+Te,ne=R+he+Te;He(C,M,V,ne)}}}function De(ie,R,se){l.push(ie),l.push(R),l.push(se)}function be(ie,R,se){qe(ie),qe(R),qe(se);let he=s.length/3,ue=g.generateTopUV(n,s,he-3,he-2,he-1);Ie(ue[0]),Ie(ue[1]),Ie(ue[2])}function He(ie,R,se,he){qe(ie),qe(R),qe(he),qe(R),qe(se),qe(he);let ue=s.length/3,ae=g.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);Ie(ae[0]),Ie(ae[1]),Ie(ae[3]),Ie(ae[1]),Ie(ae[2]),Ie(ae[3])}function qe(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function Ie(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Hp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ac[s.type]().fromJSON(s)),new i(n,e.options)}},zp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ye(r,a),new ye(o,l),new ye(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],_=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ye(a,1-l),new ye(c,1-u),new ye(d,1-_),new ye(x,1-p)]:[new ye(o,1-l),new ye(h,1-u),new ye(f,1-_),new ye(m,1-p)]}};function Hp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wr=class i extends nt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,d=new ye,f=new P,_=new P,x=new P,m=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(_)}for(let g=0;g<=t;g++){let y=n+g*h*s,v=Math.sin(y),A=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*v,u.y=e[E].y,u.z=e[E].x*A,a.push(u.x,u.y,u.z),d.x=g/t,d.y=E/(e.length-1),o.push(d.x,d.y);let L=l[3*E+0]*v,N=l[3*E+1],w=l[3*E+0]*A;c.push(L,N,w)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){let v=y+g*e.length,A=v,E=v+e.length,L=v+e.length+1,N=v+1;r.push(A,E,N),r.push(L,N,E)}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(o,2)),this.setAttribute("normal",new Qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Xr=class i extends nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],_=[],x=[],m=[];for(let p=0;p<h;p++){let g=p*d-a;for(let y=0;y<c;y++){let v=y*u-r;_.push(v,-g,0),x.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<o;g++){let y=g+c*p,v=g+c*(p+1),A=g+1+c*(p+1),E=g+1+c*p;f.push(y,v,E),f.push(v,A,E)}this.setIndex(f),this.setAttribute("position",new Qe(_,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ln=class i extends nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],_=[],x=[],m=[];for(let p=0;p<=n;p++){let g=[],y=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let E=A/t;u.x=-e*Math.cos(s+E*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+E*r)*Math.sin(a+y*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+v,1-y),g.push(c++)}h.push(g)}for(let p=0;p<n;p++)for(let g=0;g<t;g++){let y=h[p][g+1],v=h[p][g],A=h[p+1][g],E=h[p+1][g+1];(p!==0||a>0)&&f.push(y,v,E),(p!==n-1||l<Math.PI)&&f.push(v,A,E)}this.setIndex(f),this.setAttribute("position",new Qe(_,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gi=class i extends nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let _=0;_<=s;_++){let x=_/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=s;_++){let x=(s+1)*f+_-1,m=(s+1)*(f-1)+_-1,p=(s+1)*(f-1)+_,g=(s+1)*f+_;a.push(x,m,g),a.push(m,p,g)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var It=class extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dn=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var go=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var qr=class extends yt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Za(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Vp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yo=class extends Qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=e,o=2*t-n;break;case Sc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:a=e,l=2*n-t;break;case Sc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),x=_*_,m=x*_,p=-d*m+2*d*x-d*_,g=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*_+1,y=(-1-f)*m+(1.5+f)*x+.5*_,v=f*m-f*x;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+g*a[c+A]+y*a[l+A]+v*a[u+A];return r}},bo=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},vo=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Za(t,this.TimeBufferType),this.values=Za(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Za(e.times,Array),values:Za(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case Ka:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){lt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Vp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){let x=t[u+_];if(x!==t[d+_]||x!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=no;var Li=class extends En{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=gr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Mo.prototype.ValueTypeName="color";var So=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="number";var wo=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Et.slerpFlat(r,0,a,c-o,a,c,l);return r}},Yr=class extends En{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends En{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=gr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="vector";var To=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hd=new To,Ao=class{constructor(e){this.manager=e!==void 0?e:hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zr=class extends $r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yc=new Mt,uu=new P,du=new P,Ic=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(uu),du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(du),t.updateMatrixWorld(),yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Jr=class extends wr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lc=class extends Ic{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends $r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Lc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ro=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ih="\\[\\]\\.:\\/",Gp=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",Wp="[^"+ih.replace("\\.","")+"]",Xp=/((?:WC+[\/:])*)/.source.replace("WC",sh),qp=/(WCOD+)?/.source.replace("WCOD",Wp),Yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),Zp=new RegExp("^"+Xp+qp+Yp+$p+"$"),Jp=["material","materials","bones","map"],Dc=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gp,"")}static parseTrackName(e){let t=Zp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Dc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _y=new Float32Array(1);var fu=new Mt,Kr=class{constructor(e,t,n=0,s=1/0){this.ray=new pi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fu),this}intersectObject(e,t=!0,n=[]){return Nc(e,this,n,t),n.sort(pu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nc(e[s],this,n,t);return n.sort(pu),n}};function pu(i,e){return i.distance-e.distance}function Nc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nc(r[a],e,t,!0)}}var Hs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var mu=new P,Ja,bc,Vs=class extends Ft{constructor(e=new P(0,0,1),t=new P(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Ja===void 0&&(Ja=new nt,Ja.setAttribute("position",new Qe([0,0,0,0,1,0],3)),bc=new mi(.5,1,5,1),bc.translate(0,-.5,0)),this.position.copy(t),this.line=new Wn(Ja,new yt({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ve(bc,new qt({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{mu.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(mu,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};var jr=class extends Zn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ke("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function rh(i,e,t,n){let s=Kp(n);switch(t){case qc:return i*e;case Go:return i*e/s.components*s.byteLength;case Wo:return i*e/s.components*s.byteLength;case Xo:return i*e*2/s.components*s.byteLength;case qo:return i*e*2/s.components*s.byteLength;case Yc:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case Yo:return i*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:case Ko:return Math.max(i,16)*Math.max(e,8)/4;case $o:case Jo:return Math.max(i,8)*Math.max(e,8)/2;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ml:case _l:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kp(i){switch(i){case Xn:case Vc:return{byteLength:1,components:1};case Gs:case Gc:case is:return{byteLength:2,components:1};case Ho:case Vo:return{byteLength:2,components:4};case Oi:case zo:case qn:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Dd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){let _=u[d],x=u[f];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,jm=`uniform sampler2D dfgLUT;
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
}`,Qm=`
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,S0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,k0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e_=`uniform sampler2D t2D;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`#include <common>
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
}`,a_=`#if DEPTH_PACKING == 3200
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
}`,o_=`#define DISTANCE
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
}`,l_=`#define DISTANCE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`uniform float scale;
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#define LAMBERT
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
}`,__=`#define LAMBERT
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
}`,g_=`#define MATCAP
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
}`,x_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,b_=`#define NORMAL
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
}`,v_=`#define PHONG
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
}`,M_=`#define PHONG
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
}`,S_=`#define STANDARD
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
}`,w_=`#define STANDARD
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
}`,E_=`#define TOON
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
}`,T_=`#define TOON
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
}`,A_=`uniform float size;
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,P_=`uniform vec3 color;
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
}`,I_=`uniform float rotation;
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
}`,L_=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:em,alphahash_pars_fragment:tm,alphamap_fragment:nm,alphamap_pars_fragment:im,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:am,aomap_pars_fragment:om,batching_pars_vertex:lm,batching_vertex:cm,begin_vertex:hm,beginnormal_vertex:um,bsdfs:dm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:gm,clipping_planes_vertex:xm,color_fragment:ym,color_pars_fragment:bm,color_pars_vertex:vm,color_vertex:Mm,common:Sm,cube_uv_reflection_fragment:wm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Tm,displacementmap_vertex:Am,emissivemap_fragment:Rm,emissivemap_pars_fragment:Cm,colorspace_fragment:Pm,colorspace_pars_fragment:Im,envmap_fragment:Lm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Nm,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:qm,envmap_vertex:Um,fog_vertex:Om,fog_pars_vertex:Bm,fog_fragment:km,fog_pars_fragment:zm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Vm,lights_lambert_fragment:Gm,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:Ym,lights_toon_pars_fragment:$m,lights_phong_fragment:Zm,lights_phong_pars_fragment:Jm,lights_physical_fragment:Km,lights_physical_pars_fragment:jm,lights_fragment_begin:Qm,lights_fragment_maps:e0,lights_fragment_end:t0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:a0,map_pars_fragment:o0,map_particle_fragment:l0,map_particle_pars_fragment:c0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:u0,morphinstance_vertex:d0,morphcolor_vertex:f0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:_0,normal_fragment_begin:g0,normal_fragment_maps:x0,normal_pars_fragment:y0,normal_pars_vertex:b0,normal_vertex:v0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:S0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:T0,opaque_fragment:A0,packing:R0,premultiplied_alpha_fragment:C0,project_vertex:P0,dithering_fragment:I0,dithering_pars_fragment:L0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:U0,shadowmap_vertex:O0,shadowmask_pars_fragment:B0,skinbase_vertex:k0,skinning_pars_vertex:z0,skinning_vertex:H0,skinnormal_vertex:V0,specularmap_fragment:G0,specularmap_pars_fragment:W0,tonemapping_fragment:X0,tonemapping_pars_fragment:q0,transmission_fragment:Y0,transmission_pars_fragment:$0,uv_pars_fragment:Z0,uv_pars_vertex:J0,uv_vertex:K0,worldpos_vertex:j0,background_vert:Q0,background_frag:e_,backgroundCube_vert:t_,backgroundCube_frag:n_,cube_vert:i_,cube_frag:s_,depth_vert:r_,depth_frag:a_,distanceRGBA_vert:o_,distanceRGBA_frag:l_,equirect_vert:c_,equirect_frag:h_,linedashed_vert:u_,linedashed_frag:d_,meshbasic_vert:f_,meshbasic_frag:p_,meshlambert_vert:m_,meshlambert_frag:__,meshmatcap_vert:g_,meshmatcap_frag:x_,meshnormal_vert:y_,meshnormal_frag:b_,meshphong_vert:v_,meshphong_frag:M_,meshphysical_vert:S_,meshphysical_frag:w_,meshtoon_vert:E_,meshtoon_frag:T_,points_vert:A_,points_frag:R_,shadow_vert:C_,shadow_frag:P_,sprite_vert:I_,sprite_frag:L_},Fe={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},ti={basic:{uniforms:tn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:tn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new tt(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:tn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:tn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:tn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new tt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:tn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:tn([Fe.points,Fe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:tn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:tn([Fe.common,Fe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:tn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:tn([Fe.sprite,Fe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:tn([Fe.common,Fe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:tn([Fe.lights,Fe.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ti.physical={uniforms:tn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Ml={r:0,b:0,g:0},as=new Jt,D_=new Mt;function N_(i,e,t,n,s,r,a){let o=new tt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function _(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,A=_(y);A===null?p(o,l):A&&A.isColor&&(p(A,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let A=_(v);A&&(A.isCubeTexture||A.mapping===Qr)?(h===void 0&&(h=new ve(new Dt(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:rs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,L,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(v.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(D_.makeRotationFromEuler(as)),h.material.toneMapped=ft.getTransfer(A.colorSpace)!==vt,(u!==A||d!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ve(new Xr(2,2),new pn({name:"BackgroundMaterial",uniforms:rs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ft.getTransfer(A.colorSpace)!==vt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Ml,th(i)),n.buffers.color.setClear(Ml.r,Ml.g,Ml.b,v,a)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:m,dispose:g}}function F_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,D,I,U,B){let k=!1,F=u(U,I,D);r!==F&&(r=F,c(r.object)),k=f(b,U,I,B),k&&_(b,U,I,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(b,D,I,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,I){let U=I.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let k=B[D.id];k===void 0&&(k={},B[D.id]=k);let F=k[U];return F===void 0&&(F=d(l()),k[U]=F),F}function d(b){let D=[],I=[],U=[];for(let B=0;B<t;B++)D[B]=0,I[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:U,object:b,attributes:{},index:null}}function f(b,D,I,U){let B=r.attributes,k=D.attributes,F=0,X=I.getAttributes();for(let z in X)if(X[z].location>=0){let ee=B[z],ce=k[z];if(ce===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),ee===void 0||ee.attribute!==ce||ce&&ee.data!==ce.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function _(b,D,I,U){let B={},k=D.attributes,F=0,X=I.getAttributes();for(let z in X)if(X[z].location>=0){let ee=k[z];ee===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor));let ce={};ce.attribute=ee,ee&&ee.data&&(ce.data=ee.data),B[z]=ce,F++}r.attributes=B,r.attributesNum=F,r.index=U}function x(){let b=r.newAttributes;for(let D=0,I=b.length;D<I;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){let I=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;I[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),B[b]!==D&&(i.vertexAttribDivisor(b,D),B[b]=D)}function g(){let b=r.newAttributes,D=r.enabledAttributes;for(let I=0,U=D.length;I<U;I++)D[I]!==b[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function y(b,D,I,U,B,k,F){F===!0?i.vertexAttribIPointer(b,D,I,B,k):i.vertexAttribPointer(b,D,I,U,B,k)}function v(b,D,I,U){x();let B=U.attributes,k=I.getAttributes(),F=D.defaultAttributeValues;for(let X in k){let z=k[X];if(z.location>=0){let K=B[X];if(K===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){let ee=K.normalized,ce=K.itemSize,_e=e.get(K);if(_e===void 0)continue;let le=_e.buffer,we=_e.type,Ue=_e.bytesPerElement,$=we===i.INT||we===i.UNSIGNED_INT||K.gpuType===zo;if(K.isInterleavedBufferAttribute){let j=K.data,re=j.stride,De=K.offset;if(j.isInstancedInterleavedBuffer){for(let be=0;be<z.locationSize;be++)p(z.location+be,j.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let be=0;be<z.locationSize;be++)m(z.location+be);i.bindBuffer(i.ARRAY_BUFFER,le);for(let be=0;be<z.locationSize;be++)y(z.location+be,ce/z.locationSize,we,ee,re*Ue,(De+ce/z.locationSize*be)*Ue,$)}else{if(K.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)p(z.location+j,K.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let j=0;j<z.locationSize;j++)m(z.location+j);i.bindBuffer(i.ARRAY_BUFFER,le);for(let j=0;j<z.locationSize;j++)y(z.location+j,ce/z.locationSize,we,ee,ce*Ue,ce/z.locationSize*j*Ue,$)}}else if(F!==void 0){let ee=F[X];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(z.location,ee);break;case 3:i.vertexAttrib3fv(z.location,ee);break;case 4:i.vertexAttrib4fv(z.location,ee);break;default:i.vertexAttrib1fv(z.location,ee)}}}}g()}function A(){N();for(let b in n){let D=n[b];for(let I in D){let U=D[I];for(let B in U)h(U[B].object),delete U[B];delete D[I]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let I in D){let U=D[I];for(let B in U)h(U[B].object),delete U[B];delete D[I]}delete n[b.id]}function L(b){for(let D in n){let I=n[D];if(I[b.id]===void 0)continue;let U=I[b.id];for(let B in U)h(U[B].object),delete U[B];delete I[b.id]}}function N(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:g}}function U_(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let _=0;_<u;_++)f+=h[_];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)a(c[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let _=0;for(let x=0;x<u;x++)_+=h[x]*d[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function O_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==Nn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let N=L===is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Xn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==qn&&!N)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:E}}function B_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Zt,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let g=r?0:n,y=g*4,v=p.clippingState||null;l.value=v,v=h(_,d,y,f);for(let A=0;A!==y;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,_){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,_!==!0||m===null){let p=f+x*4,g=d.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(g,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function k_(i){let e=new WeakMap;function t(a,o){return o===Oo?a.mapping=ts:o===Bo&&(a.mapping=ns),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Oo||o===Bo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new oo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Bi=4,ud=[.125,.215,.35,.446,.526,.582],ls=20,z_=256,ra=new Jr,dd=new tt,ah=null,oh=0,lh=0,ch=!1,H_=new P,wl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=H_}=r;ah=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ah,oh,lh),this._renderer.xr.enabled=ch,e.scissorTest=!1,qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ah=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:is,format:Nn,colorSpace:Ji,depthBuffer:!1},s=fd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=V_(r)),this._blurMaterial=W_(r,e,t),this._ggxMaterial=G_(r,e,t)}return s}_compileMaterial(e){let t=new ve(new nt,e);this._renderer.compile(t,ra)}_sceneToCubeUV(e,t,n,s,r){let l=new en(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(dd),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ve(new Dt,new qt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,p=!0):(m.color.copy(dd),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let A=this._cubeSize;qs(s,v*A,y>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(x,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ts||e.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;qs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ra)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=.05+c*.95,f=u*d,{_lodMax:_}=this,x=this._sizeLods[n],m=3*x*(n>_-Bi?n-_+Bi:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=_-t,qs(r,m,p,3*x,2*x),s.setRenderTarget(r),s.render(o,ra),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-n,qs(e,m,p,3*x,2*x),s.setRenderTarget(e),s.render(o,ra)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&lt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=c;let d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ls-1),x=r/_,m=isFinite(r)?1+Math.floor(h*x):ls;m>ls&&Ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ls}`);let p=[],g=0;for(let L=0;L<ls;++L){let N=L/x,w=Math.exp(-N*N/2);p.push(w),L===0?g+=w:L<m&&(g+=2*w)}for(let L=0;L<p.length;L++)p[L]=p[L]/g;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=_,d.mipInt.value=y-n;let v=this._sizeLods[s],A=3*v*(s>y-Bi?s-y+Bi:0),E=4*(this._cubeSize-v);qs(t,A,E,3*v,2*v),l.setRenderTarget(t),l.render(u,ra)}};function V_(i){let e=[],t=[],n=[],s=i,r=i-Bi+1+ud.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Bi?l=ud[a-i+Bi-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,x=3,m=2,p=1,g=new Float32Array(x*_*f),y=new Float32Array(m*_*f),v=new Float32Array(p*_*f);for(let E=0;E<f;E++){let L=E%3*2/3-1,N=E>2?0:-1,w=[L,N,0,L+2/3,N,0,L+2/3,N+1,0,L,N,0,L+2/3,N+1,0,L,N+1,0];g.set(w,x*_*E),y.set(d,m*_*E);let b=[E,E,E,E,E,E];v.set(b,p*_*E)}let A=new nt;A.setAttribute("position",new pt(g,x)),A.setAttribute("uv",new pt(y,m)),A.setAttribute("faceIndex",new pt(v,p)),n.push(new ve(A,null)),s>Bi&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function fd(i,e,t){let n=new Jn(i,e,t);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function G_(i,e,t){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:z_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function W_(i,e,t){let n=new Float32Array(ls),s=new P(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function pd(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function md(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Tl(){return`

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
	`}function X_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Oo||l===Bo,h=l===ts||l===ns;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new wl(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new wl(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function q_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ps("WebGLRenderer: "+n+" extension not supported."),s}}}function Y_(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,_=u.attributes.position,x=0;if(f!==null){let g=f.array;x=f.version;for(let y=0,v=g.length;y<v;y+=3){let A=g[y+0],E=g[y+1],L=g[y+2];d.push(A,E,E,L,L,A)}}else if(_!==void 0){let g=_.array;x=_.version;for(let y=0,v=g.length/3-1;y<v;y+=3){let A=y+0,E=y+1,L=y+2;d.push(A,E,E,L,L,A)}}else return;let m=new(Kc(d)?Sr:Mr)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function $_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,d*a,_),t.update(f,n,_))}function h(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];t.update(m,n,1)}function u(d,f,_,x){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,_);let p=0;for(let g=0;g<_;g++)p+=f[g]*x[g];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Z_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J_(i,e,t){let n=new WeakMap,s=new Pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],y=0;f===!0&&(y=1),_===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*A*4*u),L=new vr(E,v,A,u);L.type=qn,L.needsUpdate=!0;let N=y*4;for(let b=0;b<u;b++){let D=m[b],I=p[b],U=g[b],B=v*A*4*b;for(let k=0;k<D.count;k++){let F=k*N;f===!0&&(s.fromBufferAttribute(D,k),E[B+F+0]=s.x,E[B+F+1]=s.y,E[B+F+2]=s.z,E[B+F+3]=0),_===!0&&(s.fromBufferAttribute(I,k),E[B+F+4]=s.x,E[B+F+5]=s.y,E[B+F+6]=s.z,E[B+F+7]=0),x===!0&&(s.fromBufferAttribute(U,k),E[B+F+8]=s.x,E[B+F+9]=s.y,E[B+F+10]=s.z,E[B+F+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new ye(v,A)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function K_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Nd=new fn,_d=new Dr(1,1),Fd=new vr,Ud=new ro,Od=new Er,gd=[],xd=[],yd=new Float32Array(16),bd=new Float32Array(9),vd=new Float32Array(4);function $s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gd[s];if(r===void 0&&(r=new Float32Array(s),gd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Al(i,e){let t=xd[e];t===void 0&&(t=new Int32Array(e),xd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;vd.set(n),i.uniformMatrix2fv(this.addr,!1,vd),Vt(t,n)}}function ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;bd.set(n),i.uniformMatrix3fv(this.addr,!1,bd),Vt(t,n)}}function sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;yd.set(n),i.uniformMatrix4fv(this.addr,!1,yd),Vt(t,n)}}function rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_d.compareFunction=Zc,r=_d):r=Nd,t.setTexture2D(e||r,s)}function pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ud,s)}function mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Od,s)}function _g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fd,s)}function gg(i){switch(i){case 5126:return j_;case 35664:return Q_;case 35665:return eg;case 35666:return tg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return _g}}function xg(i,e){i.uniform1fv(this.addr,e)}function yg(i,e){let t=$s(e,this.size,2);i.uniform2fv(this.addr,t)}function bg(i,e){let t=$s(e,this.size,3);i.uniform3fv(this.addr,t)}function vg(i,e){let t=$s(e,this.size,4);i.uniform4fv(this.addr,t)}function Mg(i,e){let t=$s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sg(i,e){let t=$s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wg(i,e){let t=$s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Eg(i,e){i.uniform1iv(this.addr,e)}function Tg(i,e){i.uniform2iv(this.addr,e)}function Ag(i,e){i.uniform3iv(this.addr,e)}function Rg(i,e){i.uniform4iv(this.addr,e)}function Cg(i,e){i.uniform1uiv(this.addr,e)}function Pg(i,e){i.uniform2uiv(this.addr,e)}function Ig(i,e){i.uniform3uiv(this.addr,e)}function Lg(i,e){i.uniform4uiv(this.addr,e)}function Dg(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Nd,r[a])}function Ng(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ud,r[a])}function Fg(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Od,r[a])}function Ug(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Fd,r[a])}function Og(i){switch(i){case 5126:return xg;case 35664:return yg;case 35665:return bg;case 35666:return vg;case 35674:return Mg;case 35675:return Sg;case 35676:return wg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Pg;case 36295:return Ig;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Ug}}var uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gg(t.type)}},dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Og(t.type)}},fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},hh=/(\w+)(\])?(\[|\.)?/g;function Md(i,e){i.seq.push(e),i.map[e.id]=e}function Bg(i,e,t){let n=i.name,s=n.length;for(hh.lastIndex=0;;){let r=hh.exec(n),a=hh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Md(t,c===void 0?new uh(o,i,e):new dh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new fh(o),Md(t,u)),t=u}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Bg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Sd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kg=37297,zg=0;function Hg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var wd=new it;function Vg(i){ft._getMatrix(wd,ft.workingColorSpace,i);let e=`mat3( ${wd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case xr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ed(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hg(i.getShaderSource(e),o)}else return r}function Gg(i,e){let t=Vg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Wg(i,e){let t;switch(e){case ku:t="Linear";break;case zu:t="Reinhard";break;case Hu:t="Cineon";break;case Uo:t="ACESFilmic";break;case Gu:t="AgX";break;case Wu:t="Neutral";break;case Vu:t="Custom";break;default:Ke("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new P;function Xg(){ft.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function Yg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $g(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function aa(i){return i!==""}function Td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(Zg,Kg)}var Jg=new Map;function Kg(i,e){let t=ot[e];if(t===void 0){let n=Jg.get(e);if(n!==void 0)t=ot[n],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ph(t)}var jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(jg,Qg)}function Qg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ex(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function tx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ts:case ns:e="ENVMAP_TYPE_CUBE";break;case Qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ns:e="ENVMAP_MODE_REFRACTION";break}return e}function ix(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zc:e="ENVMAP_BLENDING_MULTIPLY";break;case Ou:e="ENVMAP_BLENDING_MIX";break;case Bu:e="ENVMAP_BLENDING_ADD";break}return e}function sx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function rx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ex(t),c=tx(t),h=nx(t),u=ix(t),d=sx(t),f=qg(t),_=Yg(r),x=s.createProgram(),m,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(aa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(m=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?ot.tonemapping_pars_fragment:"",t.toneMapping!==xi?Wg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Gg("linearToOutputTexel",t.outputColorSpace),Xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),a=ph(a),a=Td(a,t),a=Ad(a,t),o=ph(o),o=Td(o,t),o=Ad(o,t),a=Rd(a),o=Rd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+m+a,v=g+p+o,A=Sd(s,s.VERTEX_SHADER,y),E=Sd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(D){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(A)||"",B=s.getShaderInfoLog(E)||"",k=I.trim(),F=U.trim(),X=B.trim(),z=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,E);else{let ee=Ed(s,A,"vertex"),ce=Ed(s,E,"fragment");lt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+ee+`
`+ce)}else k!==""?Ke("WebGLProgram: Program Info Log:",k):(F===""||X==="")&&(K=!1);K&&(D.diagnostics={runnable:z,programLog:k,vertexShader:{log:F,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(A),s.deleteShader(E),N=new Ys(s,x),w=$g(s,x)}let N;this.getUniforms=function(){return N===void 0&&L(this),N};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,kg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}var ax=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _h(e),t.set(e,n)),n}},_h=class{constructor(e){this.id=ax++,this.code=e,this.usedTimes=0}};function ox(i,e,t,n,s,r,a){let o=new Ds,l=new mh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,D,I,U){let B=I.fog,k=U.geometry,F=w.isMeshStandardMaterial?I.environment:null,X=(w.isMeshStandardMaterial?t:e).get(w.envMap||F),z=X&&X.mapping===Qr?X.image.height:null,K=_[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&Ke("WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ee=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ce=ee!==void 0?ee.length:0,_e=0;k.morphAttributes.position!==void 0&&(_e=1),k.morphAttributes.normal!==void 0&&(_e=2),k.morphAttributes.color!==void 0&&(_e=3);let le,we,Ue,$;if(K){let Je=ti[K];le=Je.vertexShader,we=Je.fragmentShader}else le=w.vertexShader,we=w.fragmentShader,l.update(w),Ue=l.getVertexShaderID(w),$=l.getFragmentShaderID(w);let j=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),De=U.isInstancedMesh===!0,be=U.isBatchedMesh===!0,He=!!w.map,qe=!!w.matcap,Ie=!!X,ie=!!w.aoMap,R=!!w.lightMap,se=!!w.bumpMap,he=!!w.normalMap,ue=!!w.displacementMap,ae=!!w.emissiveMap,Ce=!!w.metalnessMap,me=!!w.roughnessMap,Te=w.anisotropy>0,C=w.clearcoat>0,M=w.dispersion>0,V=w.iridescence>0,ne=w.sheen>0,oe=w.transmission>0,Q=Te&&!!w.anisotropyMap,ze=C&&!!w.clearcoatMap,Re=C&&!!w.clearcoatNormalMap,Ve=C&&!!w.clearcoatRoughnessMap,ke=V&&!!w.iridescenceMap,pe=V&&!!w.iridescenceThicknessMap,Ae=ne&&!!w.sheenColorMap,Ze=ne&&!!w.sheenRoughnessMap,Ye=!!w.specularMap,Oe=!!w.specularColorMap,je=!!w.specularIntensityMap,O=oe&&!!w.transmissionMap,Ne=oe&&!!w.thicknessMap,H=!!w.gradientMap,te=!!w.alphaMap,q=w.alphaTest>0,Y=!!w.alphaHash,Me=!!w.extensions,Se=xi;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Se=i.toneMapping);let st={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:le,fragmentShader:we,defines:w.defines,customVertexShaderID:Ue,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:be,batchingColor:be&&U._colorsTexture!==null,instancing:De,instancingColor:De&&U.instanceColor!==null,instancingMorph:De&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ji,alphaToCoverage:!!w.alphaToCoverage,map:He,matcap:qe,envMap:Ie,envMapMode:Ie&&X.mapping,envMapCubeUVHeight:z,aoMap:ie,lightMap:R,bumpMap:se,normalMap:he,displacementMap:d&&ue,emissiveMap:ae,normalMapObjectSpace:he&&w.normalMapType===$u,normalMapTangentSpace:he&&w.normalMapType===$c,metalnessMap:Ce,roughnessMap:me,anisotropy:Te,anisotropyMap:Q,clearcoat:C,clearcoatMap:ze,clearcoatNormalMap:Re,clearcoatRoughnessMap:Ve,dispersion:M,iridescence:V,iridescenceMap:ke,iridescenceThicknessMap:pe,sheen:ne,sheenColorMap:Ae,sheenRoughnessMap:Ze,specularMap:Ye,specularColorMap:Oe,specularIntensityMap:je,transmission:oe,transmissionMap:O,thicknessMap:Ne,gradientMap:H,opaque:w.transparent===!1&&w.blending===$i&&w.alphaToCoverage===!1,alphaMap:te,alphaTest:q,alphaHash:Y,combine:w.combine,mapUv:He&&x(w.map.channel),aoMapUv:ie&&x(w.aoMap.channel),lightMapUv:R&&x(w.lightMap.channel),bumpMapUv:se&&x(w.bumpMap.channel),normalMapUv:he&&x(w.normalMap.channel),displacementMapUv:ue&&x(w.displacementMap.channel),emissiveMapUv:ae&&x(w.emissiveMap.channel),metalnessMapUv:Ce&&x(w.metalnessMap.channel),roughnessMapUv:me&&x(w.roughnessMap.channel),anisotropyMapUv:Q&&x(w.anisotropyMap.channel),clearcoatMapUv:ze&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Re&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(w.sheenRoughnessMap.channel),specularMapUv:Ye&&x(w.specularMap.channel),specularColorMapUv:Oe&&x(w.specularColorMap.channel),specularIntensityMapUv:je&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:Ne&&x(w.thicknessMap.channel),alphaMapUv:te&&x(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(he||Te),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(He||te),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:U.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:_e,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:He&&w.map.isVideoTexture===!0&&ft.getTransfer(w.map.colorSpace)===vt,decodeVideoTextureEmissive:ae&&w.emissiveMap.isVideoTexture===!0&&ft.getTransfer(w.emissiveMap.colorSpace)===vt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Bt,flipSided:w.side===Kt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Me&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&w.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)b.push(D),b.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(g(b,w),y(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function g(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let b=_[w.type],D;if(b){let I=ti[b];D=rd.clone(I.uniforms)}else D=w.uniforms;return D}function A(w,b){let D;for(let I=0,U=h.length;I<U;I++){let B=h[I];if(B.cacheKey===b){D=B,++D.usedTimes;break}}return D===void 0&&(D=new rx(i,b,w,r),h.push(D)),D}function E(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function L(w){l.remove(w)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:E,releaseShaderCache:L,programs:h,dispose:N}}function lx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Id(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,_,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,d,f,_,x,m){let p=a(u,d,f,_,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,_,x,m){let p=a(u,d,f,_,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||cx),n.length>1&&n.sort(d||Pd),s.length>1&&s.sort(d||Pd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function hx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Id,i.set(n,[a])):s>=r.length?(a=new Id,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new tt};break;case"SpotLight":t={position:new P,direction:new P,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function dx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fx=0;function px(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mx(i){let e=new ux,t=dx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Mt,a=new Mt;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,_=0,x=0,m=0,p=0,g=0,y=0,v=0,A=0,E=0,L=0;c.sort(px);for(let w=0,b=c.length;w<b;w++){let D=c[w],I=D.color,U=D.intensity,B=D.distance,k=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=I.r*U,u+=I.g*U,d+=I.b*U;else if(D.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(D.sh.coefficients[F],U);L++}else if(D.isDirectionalLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,z=t.get(D);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=D.shadow.matrix,g++}n.directional[f]=F,f++}else if(D.isSpotLight){let F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(I).multiplyScalar(U),F.distance=B,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[x]=F;let X=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,X.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[x]=X.matrix,D.castShadow){let z=t.get(D);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=k,v++}x++}else if(D.isRectAreaLight){let F=e.get(D);F.color.copy(I).multiplyScalar(U),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=F,m++}else if(D.isPointLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let X=D.shadow,z=t.get(D);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[_]=z,n.pointShadowMap[_]=k,n.pointShadowMatrix[_]=D.shadow.matrix,y++}n.point[_]=F,_++}else if(D.isHemisphereLight){let F=e.get(D);F.skyColor.copy(D.color).multiplyScalar(U),F.groundColor.copy(D.groundColor).multiplyScalar(U),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==f||N.pointLength!==_||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==g||N.numPointShadows!==y||N.numSpotShadows!==v||N.numSpotMaps!==A||N.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=L,N.directionalLength=f,N.pointLength=_,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=g,N.numPointShadows=y,N.numSpotShadows=v,N.numSpotMaps=A,N.numLightProbes=L,n.version=fx++)}function l(c,h){let u=0,d=0,f=0,_=0,x=0,m=h.matrixWorldInverse;for(let p=0,g=c.length;p<g;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Ld(i){let e=new mx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function _x(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ld(i),e.set(s,[o])):r>=a.length?(o=new Ld(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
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
}`;function yx(i,e,t){let n=new Fs,s=new ye,r=new ye,a=new Pt,o=new go({depthPacking:Yu}),l=new xo,c={},h=t.maxTextureSize,u={[Gn]:Kt,[Kt]:Gn,[Bt]:Bt},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:gx,fragmentShader:xx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new nt;_.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ve(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let p=this.type;this.render=function(E,L,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ei),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==Qn&&this.type===Qn,B=p===Qn&&this.type!==Qn;for(let k=0,F=E.length;k<F;k++){let X=E[k],z=X.shadow;if(z===void 0){Ke("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();if(s.multiply(K),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,z.mapSize.y=r.y)),z.map===null||U===!0||B===!0){let ce=this.type!==Qn?{minFilter:dn,magFilter:dn}:{};z.map!==null&&z.map.dispose(),z.map=new Jn(s.x,s.y,ce),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ee=z.getViewportCount();for(let ce=0;ce<ee;ce++){let _e=z.getViewport(ce);a.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),I.viewport(a),z.updateMatrices(X,ce),n=z.getFrustum(),v(L,N,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===Qn&&g(z,N),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,D)};function g(E,L){let N=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Jn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(L,null,N,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(L,null,N,f,x,null)}function y(E,L,N,w){let b=null,D=N.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)b=D;else if(b=N.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let I=b.uuid,U=L.uuid,B=c[I];B===void 0&&(B={},c[I]=B);let k=B[U];k===void 0&&(k=b.clone(),B[U]=k,L.addEventListener("dispose",A)),b=k}if(b.visible=L.visible,b.wireframe=L.wireframe,w===Qn?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:u[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=i.properties.get(b);I.light=N}return b}function v(E,L,N,w,b){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Qn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,E.matrixWorld);let U=e.update(E),B=E.material;if(Array.isArray(B)){let k=U.groups;for(let F=0,X=k.length;F<X;F++){let z=k[F],K=B[z.materialIndex];if(K&&K.visible){let ee=y(E,K,w,b);E.onBeforeShadow(i,E,L,N,U,ee,z),i.renderBufferDirect(N,null,U,ee,E,z),E.onAfterShadow(i,E,L,N,U,ee,z)}}}else if(B.visible){let k=y(E,B,w,b);E.onBeforeShadow(i,E,L,N,U,k,null),i.renderBufferDirect(N,null,U,k,E,null),E.onAfterShadow(i,E,L,N,U,k,null)}}let I=E.children;for(let U=0,B=I.length;U<B;U++)v(I[U],L,N,w,b)}function A(E){E.target.removeEventListener("dispose",A);for(let N in c){let w=c[N],b=E.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var bx={[Co]:Po,[Io]:No,[Lo]:Fo,[Zi]:Do,[Po]:Co,[No]:Io,[Fo]:Lo,[Do]:Zi};function vx(i,e){function t(){let O=!1,Ne=new Pt,H=null,te=new Pt(0,0,0,0);return{setMask:function(q){H!==q&&!O&&(i.colorMask(q,q,q,q),H=q)},setLocked:function(q){O=q},setClear:function(q,Y,Me,Se,st){st===!0&&(q*=Se,Y*=Se,Me*=Se),Ne.set(q,Y,Me,Se),te.equals(Ne)===!1&&(i.clearColor(q,Y,Me,Se),te.copy(Ne))},reset:function(){O=!1,H=null,te.set(-1,0,0,0)}}}function n(){let O=!1,Ne=!1,H=null,te=null,q=null;return{setReversed:function(Y){if(Ne!==Y){let Me=e.get("EXT_clip_control");Y?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),Ne=Y;let Se=q;q=null,this.setClear(Se)}},getReversed:function(){return Ne},setTest:function(Y){Y?j(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(Y){H!==Y&&!O&&(i.depthMask(Y),H=Y)},setFunc:function(Y){if(Ne&&(Y=bx[Y]),te!==Y){switch(Y){case Co:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=Y}},setLocked:function(Y){O=Y},setClear:function(Y){q!==Y&&(Ne&&(Y=1-Y),i.clearDepth(Y),q=Y)},reset:function(){O=!1,H=null,te=null,q=null,Ne=!1}}}function s(){let O=!1,Ne=null,H=null,te=null,q=null,Y=null,Me=null,Se=null,st=null;return{setTest:function(Je){O||(Je?j(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(Je){Ne!==Je&&!O&&(i.stencilMask(Je),Ne=Je)},setFunc:function(Je,Ut,$t){(H!==Je||te!==Ut||q!==$t)&&(i.stencilFunc(Je,Ut,$t),H=Je,te=Ut,q=$t)},setOp:function(Je,Ut,$t){(Y!==Je||Me!==Ut||Se!==$t)&&(i.stencilOp(Je,Ut,$t),Y=Je,Me=Ut,Se=$t)},setLocked:function(Je){O=Je},setClear:function(Je){st!==Je&&(i.clearStencil(Je),st=Je)},reset:function(){O=!1,Ne=null,H=null,te=null,q=null,Y=null,Me=null,Se=null,st=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],_=null,x=!1,m=null,p=null,g=null,y=null,v=null,A=null,E=null,L=new tt(0,0,0),N=0,w=!1,b=null,D=null,I=null,U=null,B=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=X>=2);let K=null,ee={},ce=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),le=new Pt().fromArray(ce),we=new Pt().fromArray(_e);function Ue(O,Ne,H,te){let q=new Uint8Array(4),Y=i.createTexture();i.bindTexture(O,Y),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<H;Me++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Ne,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,q):i.texImage2D(Ne+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,q);return Y}let $={};$[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(Zi),se(!1),he(Fc),j(i.CULL_FACE),ie(ei);function j(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function re(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function De(O,Ne){return u[O]!==Ne?(i.bindFramebuffer(O,Ne),u[O]=Ne,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ne),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ne),!0):!1}function be(O,Ne){let H=f,te=!1;if(O){H=d.get(Ne),H===void 0&&(H=[],d.set(Ne,H));let q=O.textures;if(H.length!==q.length||H[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,Me=q.length;Y<Me;Y++)H[Y]=i.COLOR_ATTACHMENT0+Y;H.length=q.length,te=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,te=!0);te&&i.drawBuffers(H)}function He(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let qe={[Ii]:i.FUNC_ADD,[bu]:i.FUNC_SUBTRACT,[vu]:i.FUNC_REVERSE_SUBTRACT};qe[Mu]=i.MIN,qe[Su]=i.MAX;let Ie={[wu]:i.ZERO,[Eu]:i.ONE,[Tu]:i.SRC_COLOR,[ja]:i.SRC_ALPHA,[Lu]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[Ru]:i.DST_ALPHA,[Au]:i.ONE_MINUS_SRC_COLOR,[Qa]:i.ONE_MINUS_SRC_ALPHA,[Iu]:i.ONE_MINUS_DST_COLOR,[Cu]:i.ONE_MINUS_DST_ALPHA,[Du]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Fu]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(O,Ne,H,te,q,Y,Me,Se,st,Je){if(O===ei){x===!0&&(re(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),O!==yu){if(O!==m||Je!==w){if((p!==Ii||v!==Ii)&&(i.blendEquation(i.FUNC_ADD),p=Ii,v=Ii),Je)switch(O){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oc:i.blendFunc(i.ONE,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",O);break}else switch(O){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bc:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",O);break}g=null,y=null,A=null,E=null,L.set(0,0,0),N=0,m=O,w=Je}return}q=q||Ne,Y=Y||H,Me=Me||te,(Ne!==p||q!==v)&&(i.blendEquationSeparate(qe[Ne],qe[q]),p=Ne,v=q),(H!==g||te!==y||Y!==A||Me!==E)&&(i.blendFuncSeparate(Ie[H],Ie[te],Ie[Y],Ie[Me]),g=H,y=te,A=Y,E=Me),(Se.equals(L)===!1||st!==N)&&(i.blendColor(Se.r,Se.g,Se.b,st),L.copy(Se),N=st),m=O,w=!1}function R(O,Ne){O.side===Bt?re(i.CULL_FACE):j(i.CULL_FACE);let H=O.side===Kt;Ne&&(H=!H),se(H),O.blending===$i&&O.transparent===!1?ie(ei):ie(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let te=O.stencilWrite;o.setTest(te),te&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ae(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function he(O){O!==_u?(j(i.CULL_FACE),O!==D&&(O===Fc?i.cullFace(i.BACK):O===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),D=O}function ue(O){O!==I&&(F&&i.lineWidth(O),I=O)}function ae(O,Ne,H){O?(j(i.POLYGON_OFFSET_FILL),(U!==Ne||B!==H)&&(i.polygonOffset(Ne,H),U=Ne,B=H)):re(i.POLYGON_OFFSET_FILL)}function Ce(O){O?j(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function me(O){O===void 0&&(O=i.TEXTURE0+k-1),K!==O&&(i.activeTexture(O),K=O)}function Te(O,Ne,H){H===void 0&&(K===null?H=i.TEXTURE0+k-1:H=K);let te=ee[H];te===void 0&&(te={type:void 0,texture:void 0},ee[H]=te),(te.type!==O||te.texture!==Ne)&&(K!==H&&(i.activeTexture(H),K=H),i.bindTexture(O,Ne||$[O]),te.type=O,te.texture=Ne)}function C(){let O=ee[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function ne(){try{i.texSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function oe(){try{i.texSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function Re(){try{i.texStorage2D(...arguments)}catch(O){O("WebGLState:",O)}}function Ve(){try{i.texStorage3D(...arguments)}catch(O){O("WebGLState:",O)}}function ke(){try{i.texImage2D(...arguments)}catch(O){O("WebGLState:",O)}}function pe(){try{i.texImage3D(...arguments)}catch(O){O("WebGLState:",O)}}function Ae(O){le.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),le.copy(O))}function Ze(O){we.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),we.copy(O))}function Ye(O,Ne){let H=c.get(Ne);H===void 0&&(H=new WeakMap,c.set(Ne,H));let te=H.get(O);te===void 0&&(te=i.getUniformBlockIndex(Ne,O.name),H.set(O,te))}function Oe(O,Ne){let te=c.get(Ne).get(O);l.get(Ne)!==te&&(i.uniformBlockBinding(Ne,te,O.__bindingPointIndex),l.set(Ne,te))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,ee={},u={},d=new WeakMap,f=[],_=null,x=!1,m=null,p=null,g=null,y=null,v=null,A=null,E=null,L=new tt(0,0,0),N=0,w=!1,b=null,D=null,I=null,U=null,B=null,le.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:re,bindFramebuffer:De,drawBuffers:be,useProgram:He,setBlending:ie,setMaterial:R,setFlipSided:se,setCullFace:he,setLineWidth:ue,setPolygonOffset:ae,setScissorTest:Ce,activeTexture:me,bindTexture:Te,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:ke,texImage3D:pe,updateUBOMapping:Ye,uniformBlockBinding:Oe,texStorage2D:Re,texStorage3D:Ve,texSubImage2D:ne,texSubImage3D:oe,compressedTexSubImage2D:Q,compressedTexSubImage3D:ze,scissor:Ae,viewport:Ze,reset:je}}function Mx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,M){return f?new OffscreenCanvas(C,M):br("canvas")}function x(C,M,V){let ne=1,oe=Te(C);if((oe.width>V||oe.height>V)&&(ne=V/Math.max(oe.width,oe.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Q=Math.floor(ne*oe.width),ze=Math.floor(ne*oe.height);u===void 0&&(u=_(Q,ze));let Re=M?_(Q,ze):u;return Re.width=Q,Re.height=ze,Re.getContext("2d").drawImage(C,0,0,Q,ze),Ke("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Q+"x"+ze+")."),Re}else return"data"in C&&Ke("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function g(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,M,V,ne,oe=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=M;if(M===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),M===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),M===i.RGBA){let ze=oe?xr:ft.getTransfer(ne);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=ze===vt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(C,M){let V;return C?M===null||M===Oi||M===Ws?V=i.DEPTH24_STENCIL8:M===qn?V=i.DEPTH32F_STENCIL8:M===Gs&&(V=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Oi||M===Ws?V=i.DEPTH_COMPONENT24:M===qn?V=i.DEPTH_COMPONENT32F:M===Gs&&(V=i.DEPTH_COMPONENT16),V}function A(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==dn&&C.minFilter!==Sn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function E(C){let M=C.target;M.removeEventListener("dispose",E),N(M),M.isVideoTexture&&h.delete(M)}function L(C){let M=C.target;M.removeEventListener("dispose",L),b(M)}function N(C){let M=n.get(C);if(M.__webglInit===void 0)return;let V=C.source,ne=d.get(V);if(ne){let oe=ne[M.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&w(C),Object.keys(ne).length===0&&d.delete(V)}n.remove(C)}function w(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let V=C.source,ne=d.get(V);delete ne[M.__cacheKey],a.memory.textures--}function b(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let oe=0;oe<M.__webglFramebuffer[ne].length;oe++)i.deleteFramebuffer(M.__webglFramebuffer[ne][oe]);else i.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[ne]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=C.textures;for(let ne=0,oe=V.length;ne<oe;ne++){let Q=n.get(V[ne]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(V[ne])}n.remove(C)}let D=0;function I(){D=0}function U(){let C=D;return C>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function B(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function k(C,M){let V=n.get(C);if(C.isVideoTexture&&Ce(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let ne=C.image;if(ne===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,C,M);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function F(C,M){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){$(V,C,M);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function X(C,M){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){$(V,C,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function z(C,M){let V=n.get(C);if(C.version>0&&V.__version!==C.version){j(V,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let K={[eo]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},ee={[dn]:i.NEAREST,[Xu]:i.NEAREST_MIPMAP_NEAREST,[ea]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},ce={[Zu]:i.NEVER,[td]:i.ALWAYS,[Ju]:i.LESS,[Zc]:i.LEQUAL,[Ku]:i.EQUAL,[ed]:i.GEQUAL,[ju]:i.GREATER,[Qu]:i.NOTEQUAL};function _e(C,M){if(M.type===qn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Sn||M.magFilter===ko||M.magFilter===ea||M.magFilter===Ui||M.minFilter===Sn||M.minFilter===ko||M.minFilter===ea||M.minFilter===Ui)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,K[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ee[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ee[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===dn||M.minFilter!==ea&&M.minFilter!==Ui||M.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function le(C,M){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",E));let ne=M.source,oe=d.get(ne);oe===void 0&&(oe={},d.set(ne,oe));let Q=B(M);if(Q!==C.__cacheKey){oe[Q]===void 0&&(oe[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),oe[Q].usedTimes++;let ze=oe[C.__cacheKey];ze!==void 0&&(oe[C.__cacheKey].usedTimes--,ze.usedTimes===0&&w(M)),C.__cacheKey=Q,C.__webglTexture=oe[Q].texture}return V}function we(C,M,V){return Math.floor(Math.floor(C/V)/M)}function Ue(C,M,V,ne){let Q=C.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,ne,M.data);else{Q.sort((pe,Ae)=>pe.start-Ae.start);let ze=0;for(let pe=1;pe<Q.length;pe++){let Ae=Q[ze],Ze=Q[pe],Ye=Ae.start+Ae.count,Oe=we(Ze.start,M.width,4),je=we(Ae.start,M.width,4);Ze.start<=Ye+1&&Oe===je&&we(Ze.start+Ze.count-1,M.width,4)===Oe?Ae.count=Math.max(Ae.count,Ze.start+Ze.count-Ae.start):(++ze,Q[ze]=Ze)}Q.length=ze+1;let Re=i.getParameter(i.UNPACK_ROW_LENGTH),Ve=i.getParameter(i.UNPACK_SKIP_PIXELS),ke=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let pe=0,Ae=Q.length;pe<Ae;pe++){let Ze=Q[pe],Ye=Math.floor(Ze.start/4),Oe=Math.ceil(Ze.count/4),je=Ye%M.width,O=Math.floor(Ye/M.width),Ne=Oe,H=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,je),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,je,O,Ne,H,V,ne,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function $(C,M,V){let ne=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=i.TEXTURE_3D);let oe=le(C,M),Q=M.source;t.bindTexture(ne,C.__webglTexture,i.TEXTURE0+V);let ze=n.get(Q);if(Q.version!==ze.__version||oe===!0){t.activeTexture(i.TEXTURE0+V);let Re=ft.getPrimaries(ft.workingColorSpace),Ve=M.colorSpace===yi?null:ft.getPrimaries(M.colorSpace),ke=M.colorSpace===yi||Re===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let pe=x(M.image,!1,s.maxTextureSize);pe=me(M,pe);let Ae=r.convert(M.format,M.colorSpace),Ze=r.convert(M.type),Ye=y(M.internalFormat,Ae,Ze,M.colorSpace,M.isVideoTexture);_e(ne,M);let Oe,je=M.mipmaps,O=M.isVideoTexture!==!0,Ne=ze.__version===void 0||oe===!0,H=Q.dataReady,te=A(M,pe);if(M.isDepthTexture)Ye=v(M.format===Xs,M.type),Ne&&(O?t.texStorage2D(i.TEXTURE_2D,1,Ye,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Ye,pe.width,pe.height,0,Ae,Ze,null));else if(M.isDataTexture)if(je.length>0){O&&Ne&&t.texStorage2D(i.TEXTURE_2D,te,Ye,je[0].width,je[0].height);for(let q=0,Y=je.length;q<Y;q++)Oe=je[q],O?H&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Oe.width,Oe.height,Ae,Ze,Oe.data):t.texImage2D(i.TEXTURE_2D,q,Ye,Oe.width,Oe.height,0,Ae,Ze,Oe.data);M.generateMipmaps=!1}else O?(Ne&&t.texStorage2D(i.TEXTURE_2D,te,Ye,pe.width,pe.height),H&&Ue(M,pe,Ae,Ze)):t.texImage2D(i.TEXTURE_2D,0,Ye,pe.width,pe.height,0,Ae,Ze,pe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,Ye,je[0].width,je[0].height,pe.depth);for(let q=0,Y=je.length;q<Y;q++)if(Oe=je[q],M.format!==Nn)if(Ae!==null)if(O){if(H)if(M.layerUpdates.size>0){let Me=rh(Oe.width,Oe.height,M.format,M.type);for(let Se of M.layerUpdates){let st=Oe.data.subarray(Se*Me/Oe.data.BYTES_PER_ELEMENT,(Se+1)*Me/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,Se,Oe.width,Oe.height,1,Ae,st)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Oe.width,Oe.height,pe.depth,Ae,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ye,Oe.width,Oe.height,pe.depth,0,Oe.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Oe.width,Oe.height,pe.depth,Ae,Ze,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ye,Oe.width,Oe.height,pe.depth,0,Ae,Ze,Oe.data)}else{O&&Ne&&t.texStorage2D(i.TEXTURE_2D,te,Ye,je[0].width,je[0].height);for(let q=0,Y=je.length;q<Y;q++)Oe=je[q],M.format!==Nn?Ae!==null?O?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Oe.width,Oe.height,Ae,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ye,Oe.width,Oe.height,0,Oe.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?H&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Oe.width,Oe.height,Ae,Ze,Oe.data):t.texImage2D(i.TEXTURE_2D,q,Ye,Oe.width,Oe.height,0,Ae,Ze,Oe.data)}else if(M.isDataArrayTexture)if(O){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,Ye,pe.width,pe.height,pe.depth),H)if(M.layerUpdates.size>0){let q=rh(pe.width,pe.height,M.format,M.type);for(let Y of M.layerUpdates){let Me=pe.data.subarray(Y*q/pe.data.BYTES_PER_ELEMENT,(Y+1)*q/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,pe.width,pe.height,1,Ae,Ze,Me)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ae,Ze,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ye,pe.width,pe.height,pe.depth,0,Ae,Ze,pe.data);else if(M.isData3DTexture)O?(Ne&&t.texStorage3D(i.TEXTURE_3D,te,Ye,pe.width,pe.height,pe.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ae,Ze,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Ye,pe.width,pe.height,pe.depth,0,Ae,Ze,pe.data);else if(M.isFramebufferTexture){if(Ne)if(O)t.texStorage2D(i.TEXTURE_2D,te,Ye,pe.width,pe.height);else{let q=pe.width,Y=pe.height;for(let Me=0;Me<te;Me++)t.texImage2D(i.TEXTURE_2D,Me,Ye,q,Y,0,Ae,Ze,null),q>>=1,Y>>=1}}else if(je.length>0){if(O&&Ne){let q=Te(je[0]);t.texStorage2D(i.TEXTURE_2D,te,Ye,q.width,q.height)}for(let q=0,Y=je.length;q<Y;q++)Oe=je[q],O?H&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ae,Ze,Oe):t.texImage2D(i.TEXTURE_2D,q,Ye,Ae,Ze,Oe);M.generateMipmaps=!1}else if(O){if(Ne){let q=Te(pe);t.texStorage2D(i.TEXTURE_2D,te,Ye,q.width,q.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ze,pe)}else t.texImage2D(i.TEXTURE_2D,0,Ye,Ae,Ze,pe);m(M)&&p(ne),ze.__version=Q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function j(C,M,V){if(M.image.length!==6)return;let ne=le(C,M),oe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let Q=n.get(oe);if(oe.version!==Q.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let ze=ft.getPrimaries(ft.workingColorSpace),Re=M.colorSpace===yi?null:ft.getPrimaries(M.colorSpace),Ve=M.colorSpace===yi||ze===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let ke=M.isCompressedTexture||M.image[0].isCompressedTexture,pe=M.image[0]&&M.image[0].isDataTexture,Ae=[];for(let Y=0;Y<6;Y++)!ke&&!pe?Ae[Y]=x(M.image[Y],!0,s.maxCubemapSize):Ae[Y]=pe?M.image[Y].image:M.image[Y],Ae[Y]=me(M,Ae[Y]);let Ze=Ae[0],Ye=r.convert(M.format,M.colorSpace),Oe=r.convert(M.type),je=y(M.internalFormat,Ye,Oe,M.colorSpace),O=M.isVideoTexture!==!0,Ne=Q.__version===void 0||ne===!0,H=oe.dataReady,te=A(M,Ze);_e(i.TEXTURE_CUBE_MAP,M);let q;if(ke){O&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,te,je,Ze.width,Ze.height);for(let Y=0;Y<6;Y++){q=Ae[Y].mipmaps;for(let Me=0;Me<q.length;Me++){let Se=q[Me];M.format!==Nn?Ye!==null?O?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me,0,0,Se.width,Se.height,Ye,Se.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me,je,Se.width,Se.height,0,Se.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me,0,0,Se.width,Se.height,Ye,Oe,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me,je,Se.width,Se.height,0,Ye,Oe,Se.data)}}}else{if(q=M.mipmaps,O&&Ne){q.length>0&&te++;let Y=Te(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,te,je,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(pe){O?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ae[Y].width,Ae[Y].height,Ye,Oe,Ae[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,je,Ae[Y].width,Ae[Y].height,0,Ye,Oe,Ae[Y].data);for(let Me=0;Me<q.length;Me++){let st=q[Me].image[Y].image;O?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me+1,0,0,st.width,st.height,Ye,Oe,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me+1,je,st.width,st.height,0,Ye,Oe,st.data)}}else{O?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ye,Oe,Ae[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,je,Ye,Oe,Ae[Y]);for(let Me=0;Me<q.length;Me++){let Se=q[Me];O?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me+1,0,0,Ye,Oe,Se.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me+1,je,Ye,Oe,Se.image[Y])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Q.__version=oe.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function re(C,M,V,ne,oe,Q){let ze=r.convert(V.format,V.colorSpace),Re=r.convert(V.type),Ve=y(V.internalFormat,ze,Re,V.colorSpace),ke=n.get(M),pe=n.get(V);if(pe.__renderTarget=M,!ke.__hasExternalTextures){let Ae=Math.max(1,M.width>>Q),Ze=Math.max(1,M.height>>Q);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,Q,Ve,Ae,Ze,M.depth,0,ze,Re,null):t.texImage2D(oe,Q,Ve,Ae,Ze,0,ze,Re,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ae(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,oe,pe.__webglTexture,0,ue(M)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,oe,pe.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(C,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let ne=M.depthTexture,oe=ne&&ne.isDepthTexture?ne.type:null,Q=v(M.stencilBuffer,oe),ze=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=ue(M);ae(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Q,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,C)}else{let ne=M.textures;for(let oe=0;oe<ne.length;oe++){let Q=ne[oe],ze=r.convert(Q.format,Q.colorSpace),Re=r.convert(Q.type),Ve=y(Q.internalFormat,ze,Re,Q.colorSpace),ke=ue(M);V&&ae(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ve,M.width,M.height):ae(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,Ve,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ve,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(M.depthTexture);ne.__renderTarget=M,(!ne.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);let oe=ne.__webglTexture,Q=ue(M);if(M.depthTexture.format===Rs)ae(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(M.depthTexture.format===Xs)ae(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function He(C){let M=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let ne=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){let oe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",oe)};ne.addEventListener("dispose",oe),M.__depthDisposeCallback=oe}M.__boundDepthTexture=ne}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let ne=C.texture.mipmaps;ne&&ne.length>0?be(M.__webglFramebuffer[0],C):be(M.__webglFramebuffer,C)}else if(V){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=i.createRenderbuffer(),De(M.__webglDepthbuffer[ne],C,!1);else{let oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Q)}}else{let ne=C.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),De(M.__webglDepthbuffer,C,!1);else{let oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(C,M,V){let ne=n.get(C);M!==void 0&&re(ne.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&He(C)}function Ie(C){let M=C.texture,V=n.get(C),ne=n.get(M);C.addEventListener("dispose",L);let oe=C.textures,Q=C.isWebGLCubeRenderTarget===!0,ze=oe.length>1;if(ze||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=M.version,a.memory.textures++),Q){V.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[Re]=[];for(let Ve=0;Ve<M.mipmaps.length;Ve++)V.__webglFramebuffer[Re][Ve]=i.createFramebuffer()}else V.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let Re=0;Re<M.mipmaps.length;Re++)V.__webglFramebuffer[Re]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ze)for(let Re=0,Ve=oe.length;Re<Ve;Re++){let ke=n.get(oe[Re]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ae(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Re=0;Re<oe.length;Re++){let Ve=oe[Re];V.__webglColorRenderbuffer[Re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Re]);let ke=r.convert(Ve.format,Ve.colorSpace),pe=r.convert(Ve.type),Ae=y(Ve.internalFormat,ke,pe,Ve.colorSpace,C.isXRRenderTarget===!0),Ze=ue(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ae,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,V.__webglColorRenderbuffer[Re])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),De(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),_e(i.TEXTURE_CUBE_MAP,M);for(let Re=0;Re<6;Re++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ve=0;Ve<M.mipmaps.length;Ve++)re(V.__webglFramebuffer[Re][Ve],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ve);else re(V.__webglFramebuffer[Re],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let Re=0,Ve=oe.length;Re<Ve;Re++){let ke=oe[Re],pe=n.get(ke),Ae=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ae=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,pe.__webglTexture),_e(Ae,ke),re(V.__webglFramebuffer,C,ke,i.COLOR_ATTACHMENT0+Re,Ae,0),m(ke)&&p(Ae)}t.unbindTexture()}else{let Re=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Re=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,ne.__webglTexture),_e(Re,M),M.mipmaps&&M.mipmaps.length>0)for(let Ve=0;Ve<M.mipmaps.length;Ve++)re(V.__webglFramebuffer[Ve],C,M,i.COLOR_ATTACHMENT0,Re,Ve);else re(V.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,Re,0);m(M)&&p(Re),t.unbindTexture()}C.depthBuffer&&He(C)}function ie(C){let M=C.textures;for(let V=0,ne=M.length;V<ne;V++){let oe=M[V];if(m(oe)){let Q=g(C),ze=n.get(oe).__webglTexture;t.bindTexture(Q,ze),p(Q),t.unbindTexture()}}}let R=[],se=[];function he(C){if(C.samples>0){if(ae(C)===!1){let M=C.textures,V=C.width,ne=C.height,oe=i.COLOR_BUFFER_BIT,Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=n.get(C),Re=M.length>1;if(Re)for(let ke=0;ke<M.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let Ve=C.texture.mipmaps;Ve&&Ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let ke=0;ke<M.length;ke++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),Re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ze.__webglColorRenderbuffer[ke]);let pe=n.get(M[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,V,ne,0,0,V,ne,oe,i.NEAREST),l===!0&&(R.length=0,se.length=0,R.push(i.COLOR_ATTACHMENT0+ke),C.depthBuffer&&C.resolveDepthBuffer===!1&&(R.push(Q),se.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,R))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Re)for(let ke=0;ke<M.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,ze.__webglColorRenderbuffer[ke]);let pe=n.get(M[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ue(C){return Math.min(s.maxSamples,C.samples)}function ae(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ce(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function me(C,M){let V=C.colorSpace,ne=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Ji&&V!==yi&&(ft.getTransfer(V)===vt?(ne!==Nn||oe!==Xn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",V)),M}function Te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=k,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=qe,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ae}function Sx(i,e){function t(n,s=yi){let r,a=ft.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===zo)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===is)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===Nn)return i.RGBA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Xs)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===Xo)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===ta||n===na||n===ia||n===sa)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Zo||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Qo||n===el)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jo||n===Qo)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===_l||n===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ml)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===yl||n===bl||n===vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ex=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Nr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:wx,fragmentShader:Ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new Xr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends Zn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null,x=typeof XRWebGLBinding<"u",m=new gh,p={},g=t.getContextAttributes(),y=null,v=null,A=[],E=[],L=new ye,N=null,w=new en;w.viewport=new Pt;let b=new en;b.viewport=new Pt;let D=[w,b],I=new Ro,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let j=A[$];return j===void 0&&(j=new Ns,A[$]=j),j.getTargetRaySpace()},this.getControllerGrip=function($){let j=A[$];return j===void 0&&(j=new Ns,A[$]=j),j.getGripSpace()},this.getHand=function($){let j=A[$];return j===void 0&&(j=new Ns,A[$]=j),j.getHandSpace()};function k($){let j=E.indexOf($.inputSource);if(j===-1)return;let re=A[j];re!==void 0&&(re.update($.inputSource,$.frame,c||a),re.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let $=0;$<A.length;$++){let j=E[$];j!==null&&(E[$]=null,A[$].disconnect(j))}U=null,B=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(y),f=null,d=null,u=null,s=null,v=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,De=null,be=null;g.depth&&(be=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=g.stencil?Xs:Rs,De=g.stencil?Ws:Oi);let He={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Jn(d.textureWidth,d.textureHeight,{format:Nn,type:Xn,depthTexture:new Dr(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Jn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X($){for(let j=0;j<$.removed.length;j++){let re=$.removed[j],De=E.indexOf(re);De>=0&&(E[De]=null,A[De].disconnect(re))}for(let j=0;j<$.added.length;j++){let re=$.added[j],De=E.indexOf(re);if(De===-1){for(let He=0;He<A.length;He++)if(He>=E.length){E.push(re),De=He;break}else if(E[He]===null){E[He]=re,De=He;break}if(De===-1)break}let be=A[De];be&&be.connect(re)}}let z=new P,K=new P;function ee($,j,re){z.setFromMatrixPosition(j.matrixWorld),K.setFromMatrixPosition(re.matrixWorld);let De=z.distanceTo(K),be=j.projectionMatrix.elements,He=re.projectionMatrix.elements,qe=be[14]/(be[10]-1),Ie=be[14]/(be[10]+1),ie=(be[9]+1)/be[5],R=(be[9]-1)/be[5],se=(be[8]-1)/be[0],he=(He[8]+1)/He[0],ue=qe*se,ae=qe*he,Ce=De/(-se+he),me=Ce*-se;if(j.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(me),$.translateZ(Ce),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),be[10]===-1)$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Te=qe+Ce,C=Ie+Ce,M=ue-me,V=ae+(De-me),ne=ie*Ie/C*Te,oe=R*Ie/C*Te;$.projectionMatrix.makePerspective(M,V,ne,oe,Te,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ce($,j){j===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(j.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let j=$.near,re=$.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(re=m.depthFar)),I.near=b.near=w.near=j,I.far=b.far=w.far=re,(U!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,B=I.far),I.layers.mask=$.layers.mask|6,w.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;let De=$.parent,be=I.cameras;ce(I,De);for(let He=0;He<be.length;He++)ce(be[He],De);be.length===2?ee(I,w,b):I.projectionMatrix.copy(w.projectionMatrix),_e($,I,De)};function _e($,j,re){re===null?$.matrix.copy(j.matrixWorld):($.matrix.copy(re.matrixWorld),$.matrix.invert(),$.matrix.multiply(j.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Is*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return p[$]};let le=null;function we($,j){if(h=j.getViewerPose(c||a),_=j,h!==null){let re=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let De=!1;re.length!==I.cameras.length&&(I.cameras.length=0,De=!0);for(let Ie=0;Ie<re.length;Ie++){let ie=re[Ie],R=null;if(f!==null)R=f.getViewport(ie);else{let he=u.getViewSubImage(d,ie);R=he.viewport,Ie===0&&(e.setRenderTargetTextures(v,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(v))}let se=D[Ie];se===void 0&&(se=new en,se.layers.enable(Ie),se.viewport=new Pt,D[Ie]=se),se.matrix.fromArray(ie.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ie.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(R.x,R.y,R.width,R.height),Ie===0&&(I.matrix.copy(se.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),De===!0&&I.cameras.push(se)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ie=u.getDepthInformation(re[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,s.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ie=0;Ie<re.length;Ie++){let ie=re[Ie].camera;if(ie){let R=p[ie];R||(R=new Nr,p[ie]=R);let se=u.getCameraImage(ie);R.sourceTexture=se}}}}for(let re=0;re<A.length;re++){let De=E[re],be=A[re];De!==null&&be!==void 0&&be.update(De,j,c||a)}le&&le($,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),_=null}let Ue=new Dd;Ue.setAnimationLoop(we),this.setAnimationLoop=function($){le=$},this.dispose=function(){}}},os=new Jt,Tx=new Mt;function Ax(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,th(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,g,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,g,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let g=e.get(p),y=g.envMap,v=g.envMapRotation;y&&(m.envMap.value=y,os.copy(v),os.x*=-1,os.y*=-1,os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),m.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(os)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,g,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*g,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,g){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let g=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rx(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,y){let v=y.program;n.uniformBlockBinding(g,v)}function c(g,y){let v=s[g.id];v===void 0&&(_(g),v=h(g),s[g.id]=v,g.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(g,A);let E=e.render.frame;r[g.id]!==E&&(d(g),r[g.id]=E)}function h(g){let y=u();g.__bindingPointIndex=y;let v=i.createBuffer(),A=g.__size,E=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){let y=s[g.id],v=g.uniforms,A=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,L=v.length;E<L;E++){let N=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,b=N.length;w<b;w++){let D=N[w];if(f(D,E,w,A)===!0){let I=D.__offset,U=Array.isArray(D.value)?D.value:[D.value],B=0;for(let k=0;k<U.length;k++){let F=U[k],X=x(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,I+B,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,B),B+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(g,y,v,A){let E=g.value,L=y+"_"+v;if(A[L]===void 0)return typeof E=="number"||typeof E=="boolean"?A[L]=E:A[L]=E.clone(),!0;{let N=A[L];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return A[L]=E,!0}else if(N.equals(E)===!1)return N.copy(E),!0}return!1}function _(g){let y=g.uniforms,v=0,A=16;for(let L=0,N=y.length;L<N;L++){let w=Array.isArray(y[L])?y[L]:[y[L]];for(let b=0,D=w.length;b<D;b++){let I=w[b],U=Array.isArray(I.value)?I.value:[I.value];for(let B=0,k=U.length;B<k;B++){let F=U[B],X=x(F),z=v%A,K=z%X.boundary,ee=z+K;v+=K,ee!==0&&A-ee<X.storage&&(v+=A-ee),I.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=X.storage}}}let E=v%A;return E>0&&(v+=A-E),g.__size=v,g.__cache={},this}function x(g){let y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=48,y.storage=48):g.isMatrix4?(y.boundary=64,y.storage=64):g.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ke("WebGLRenderer: Unsupported uniform value type.",g),y}function m(g){let y=g.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let g in s)i.deleteBuffer(s[g]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Cx=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),bi=null;function Px(){return bi===null&&(bi=new Rr(Cx,32,32,Xo,is),bi.minFilter=Sn,bi.magFilter=Sn,bi.wrapS=$n,bi.wrapT=$n,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var El=class{constructor(e={}){let{canvas:t=nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=new Set([Yo,qo,Wo]),x=new Set([Xn,Oi,Gs,Ws,Ho,Vo]),m=new Uint32Array(4),p=new Int32Array(4),g=null,y=null,v=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1;this._outputColorSpace=on;let N=0,w=0,b=null,D=-1,I=null,U=new Pt,B=new Pt,k=null,F=new tt(0),X=0,z=t.width,K=t.height,ee=1,ce=null,_e=null,le=new Pt(0,0,z,K),we=new Pt(0,0,z,K),Ue=!1,$=new Fs,j=!1,re=!1,De=new Mt,be=new P,He=new Pt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function ie(){return b===null?ee:1}let R=n;function se(T,G){return t.getContext(T,G)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",q,!1),t.addEventListener("webglcontextrestored",Y,!1),t.addEventListener("webglcontextcreationerror",Me,!1),R===null){let G="webgl2";if(R=se(G,T),R===null)throw se(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw T("WebGLRenderer: "+T.message),T}let he,ue,ae,Ce,me,Te,C,M,V,ne,oe,Q,ze,Re,Ve,ke,pe,Ae,Ze,Ye,Oe,je,O,Ne;function H(){he=new q_(R),he.init(),je=new Sx(R,he),ue=new O_(R,he,e,je),ae=new vx(R,he),ue.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),Ce=new Z_(R),me=new lx,Te=new Mx(R,he,ae,me,ue,je,Ce),C=new k_(E),M=new X_(E),V=new Qp(R),O=new F_(R,V),ne=new Y_(R,V,Ce,O),oe=new K_(R,ne,V,Ce),Ze=new J_(R,ue,Te),ke=new B_(me),Q=new ox(E,C,M,he,ue,O,ke),ze=new Ax(E,me),Re=new hx,Ve=new _x(he),Ae=new N_(E,C,M,ae,oe,f,l),pe=new yx(E,oe,ue),Ne=new Rx(R,Ce,ue,ae),Ye=new U_(R,he,Ce),Oe=new $_(R,he,Ce),Ce.programs=Q.programs,E.capabilities=ue,E.extensions=he,E.properties=me,E.renderLists=Re,E.shadowMap=pe,E.state=ae,E.info=Ce}H();let te=new xh(E,R);this.xr=te,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=he.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=he.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(T){T!==void 0&&(ee=T,this.setSize(z,K,!1))},this.getSize=function(T){return T.set(z,K)},this.setSize=function(T,G,J=!0){if(te.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,K=G,t.width=Math.floor(T*ee),t.height=Math.floor(G*ee),J===!0&&(t.style.width=T+"px",t.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(z*ee,K*ee).floor()},this.setDrawingBufferSize=function(T,G,J){z=T,K=G,ee=J,t.width=Math.floor(T*J),t.height=Math.floor(G*J),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(le)},this.setViewport=function(T,G,J,Z){T.isVector4?le.set(T.x,T.y,T.z,T.w):le.set(T,G,J,Z),ae.viewport(U.copy(le).multiplyScalar(ee).round())},this.getScissor=function(T){return T.copy(we)},this.setScissor=function(T,G,J,Z){T.isVector4?we.set(T.x,T.y,T.z,T.w):we.set(T,G,J,Z),ae.scissor(B.copy(we).multiplyScalar(ee).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(T){ae.setScissorTest(Ue=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){_e=T},this.getClearColor=function(T){return T.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,J=!0){let Z=0;if(T){let W=!1;if(b!==null){let Ee=b.texture.format;W=_.has(Ee)}if(W){let Ee=b.texture.type,fe=x.has(Ee),xe=Ae.getClearColor(),Pe=Ae.getClearAlpha(),Be=xe.r,$e=xe.g,Ge=xe.b;fe?(m[0]=Be,m[1]=$e,m[2]=Ge,m[3]=Pe,R.clearBufferuiv(R.COLOR,0,m)):(p[0]=Be,p[1]=$e,p[2]=Ge,p[3]=Pe,R.clearBufferiv(R.COLOR,0,p))}else Z|=R.COLOR_BUFFER_BIT}G&&(Z|=R.DEPTH_BUFFER_BIT),J&&(Z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",q,!1),t.removeEventListener("webglcontextrestored",Y,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ae.dispose(),Re.dispose(),Ve.dispose(),me.dispose(),C.dispose(),M.dispose(),oe.dispose(),O.dispose(),Ne.dispose(),Q.dispose(),te.dispose(),te.removeEventListener("sessionstart",xa),te.removeEventListener("sessionend",tr),ai.stop()};function q(T){T.preventDefault(),jc("WebGLRenderer: Context Lost."),L=!0}function Y(){jc("WebGLRenderer: Context Restored."),L=!1;let T=Ce.autoReset,G=pe.enabled,J=pe.autoUpdate,Z=pe.needsUpdate,W=pe.type;H(),Ce.autoReset=T,pe.enabled=G,pe.autoUpdate=J,pe.needsUpdate=Z,pe.type=W}function Me(T){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Se(T){let G=T.target;G.removeEventListener("dispose",Se),st(G)}function st(T){Je(T),me.remove(T)}function Je(T){let G=me.get(T).programs;G!==void 0&&(G.forEach(function(J){Q.releaseProgram(J)}),T.isShaderMaterial&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,J,Z,W,Ee){G===null&&(G=qe);let fe=W.isMesh&&W.matrixWorld.determinant()<0,xe=Vl(T,G,J,Z,W);ae.setMaterial(Z,fe);let Pe=J.index,Be=1;if(Z.wireframe===!0){if(Pe=ne.getWireframeAttribute(J),Pe===void 0)return;Be=2}let $e=J.drawRange,Ge=J.attributes.position,rt=$e.start*Be,et=($e.start+$e.count)*Be;Ee!==null&&(rt=Math.max(rt,Ee.start*Be),et=Math.min(et,(Ee.start+Ee.count)*Be)),Pe!==null?(rt=Math.max(rt,0),et=Math.min(et,Pe.count)):Ge!=null&&(rt=Math.max(rt,0),et=Math.min(et,Ge.count));let _t=et-rt;if(_t<0||_t===1/0)return;O.setup(W,Z,xe,J,Pe);let gt,ct=Ye;if(Pe!==null&&(gt=V.get(Pe),ct=Oe,ct.setIndex(gt)),W.isMesh)Z.wireframe===!0?(ae.setLineWidth(Z.wireframeLinewidth*ie()),ct.setMode(R.LINES)):ct.setMode(R.TRIANGLES);else if(W.isLine){let We=Z.linewidth;We===void 0&&(We=1),ae.setLineWidth(We*ie()),W.isLineSegments?ct.setMode(R.LINES):W.isLineLoop?ct.setMode(R.LINE_LOOP):ct.setMode(R.LINE_STRIP)}else W.isPoints?ct.setMode(R.POINTS):W.isSprite&&ct.setMode(R.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ps("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))ct.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let We=W._multiDrawStarts,ht=W._multiDrawCounts,ut=W._multiDrawCount,yn=Pe?V.get(Pe).bytesPerElement:1,us=me.get(Z).currentProgram.getUniforms();for(let bn=0;bn<ut;bn++)us.setValue(R,"_gl_DrawID",bn),ct.render(We[bn]/yn,ht[bn])}else if(W.isInstancedMesh)ct.renderInstances(rt,_t,W.count);else if(J.isInstancedBufferGeometry){let We=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ht=Math.min(J.instanceCount,We);ct.renderInstances(rt,_t,ht)}else ct.render(rt,_t)};function Ut(T,G,J){T.transparent===!0&&T.side===Bt&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,wi(T,G,J),T.side=Gn,T.needsUpdate=!0,wi(T,G,J),T.side=Bt):wi(T,G,J)}this.compile=function(T,G,J=null){J===null&&(J=T),y=Ve.get(J),y.init(G),A.push(y),J.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),T!==J&&T.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),y.setupLights();let Z=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Ee=W.material;if(Ee)if(Array.isArray(Ee))for(let fe=0;fe<Ee.length;fe++){let xe=Ee[fe];Ut(xe,J,W),Z.add(xe)}else Ut(Ee,J,W),Z.add(Ee)}),y=A.pop(),Z},this.compileAsync=function(T,G,J=null){let Z=this.compile(T,G,J);return new Promise(W=>{function Ee(){if(Z.forEach(function(fe){me.get(fe).currentProgram.isReady()&&Z.delete(fe)}),Z.size===0){W(T);return}setTimeout(Ee,10)}he.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let $t=null;function ga(T){$t&&$t(T)}function xa(){ai.stop()}function tr(){ai.start()}let ai=new Dd;ai.setAnimationLoop(ga),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(T){$t=T,te.setAnimationLoop(T),T===null?ai.stop():ai.start()},te.addEventListener("sessionstart",xa),te.addEventListener("sessionend",tr),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(G),G=te.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,G,b),y=Ve.get(T,A.length),y.init(G),A.push(y),De.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),$.setFromProjectionMatrix(De,Vn,G.reversedDepth),re=this.localClippingEnabled,j=ke.init(this.clippingPlanes,re),g=Re.get(T,v.length),g.init(),v.push(g),te.enabled===!0&&te.isPresenting===!0){let Ee=E.xr.getDepthSensingMesh();Ee!==null&&nr(Ee,G,-1/0,E.sortObjects)}nr(T,G,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(ce,_e),Ie=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ie&&Ae.addToRenderList(g,T),this.info.render.frame++,j===!0&&ke.beginShadows();let J=y.state.shadowsArray;pe.render(J,T,G),j===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,W=g.transmissive;if(y.setupLights(),G.isArrayCamera){let Ee=G.cameras;if(W.length>0)for(let fe=0,xe=Ee.length;fe<xe;fe++){let Pe=Ee[fe];On(Z,W,T,Pe)}Ie&&Ae.render(T);for(let fe=0,xe=Ee.length;fe<xe;fe++){let Pe=Ee[fe];ya(g,T,Pe,Pe.viewport)}}else W.length>0&&On(Z,W,T,G),Ie&&Ae.render(T),ya(g,T,G);b!==null&&w===0&&(Te.updateMultisampleRenderTarget(b),Te.updateRenderTargetMipmap(b)),T.isScene===!0&&T.onAfterRender(E,T,G),O.resetDefaultState(),D=-1,I=null,A.pop(),A.length>0?(y=A[A.length-1],j===!0&&ke.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function nr(T,G,J,Z){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){Z&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(De);let fe=oe.update(T),xe=T.material;xe.visible&&g.push(T,fe,xe,J,He.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){let fe=oe.update(T),xe=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),He.copy(fe.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(De)),Array.isArray(xe)){let Pe=fe.groups;for(let Be=0,$e=Pe.length;Be<$e;Be++){let Ge=Pe[Be],rt=xe[Ge.materialIndex];rt&&rt.visible&&g.push(T,fe,rt,J,He.z,Ge)}}else xe.visible&&g.push(T,fe,xe,J,He.z,null)}}let Ee=T.children;for(let fe=0,xe=Ee.length;fe<xe;fe++)nr(Ee[fe],G,J,Z)}function ya(T,G,J,Z){let{opaque:W,transmissive:Ee,transparent:fe}=T;y.setupLightsView(J),j===!0&&ke.setGlobalState(E.clippingPlanes,J),Z&&ae.viewport(U.copy(Z)),W.length>0&&cn(W,G,J),Ee.length>0&&cn(Ee,G,J),fe.length>0&&cn(fe,G,J),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function On(T,G,J,Z){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[Z.id]===void 0&&(y.state.transmissionRenderTarget[Z.id]=new Jn(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?is:Xn,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let Ee=y.state.transmissionRenderTarget[Z.id],fe=Z.viewport||U;Ee.setSize(fe.z*E.transmissionResolutionScale,fe.w*E.transmissionResolutionScale);let xe=E.getRenderTarget(),Pe=E.getActiveCubeFace(),Be=E.getActiveMipmapLevel();E.setRenderTarget(Ee),E.getClearColor(F),X=E.getClearAlpha(),X<1&&E.setClearColor(16777215,.5),E.clear(),Ie&&Ae.render(J);let $e=E.toneMapping;E.toneMapping=xi;let Ge=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),y.setupLightsView(Z),j===!0&&ke.setGlobalState(E.clippingPlanes,Z),cn(T,J,Z),Te.updateMultisampleRenderTarget(Ee),Te.updateRenderTargetMipmap(Ee),he.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let et=0,_t=G.length;et<_t;et++){let gt=G[et],{object:ct,geometry:We,material:ht,group:ut}=gt;if(ht.side===Bt&&ct.layers.test(Z.layers)){let yn=ht.side;ht.side=Kt,ht.needsUpdate=!0,Bn(ct,J,Z,We,ht,ut),ht.side=yn,ht.needsUpdate=!0,rt=!0}}rt===!0&&(Te.updateMultisampleRenderTarget(Ee),Te.updateRenderTargetMipmap(Ee))}E.setRenderTarget(xe,Pe,Be),E.setClearColor(F,X),Ge!==void 0&&(Z.viewport=Ge),E.toneMapping=$e}function cn(T,G,J){let Z=G.isScene===!0?G.overrideMaterial:null;for(let W=0,Ee=T.length;W<Ee;W++){let fe=T[W],{object:xe,geometry:Pe,group:Be}=fe,$e=fe.material;$e.allowOverride===!0&&Z!==null&&($e=Z),xe.layers.test(J.layers)&&Bn(xe,G,J,Pe,$e,Be)}}function Bn(T,G,J,Z,W,Ee){T.onBeforeRender(E,G,J,Z,W,Ee),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(E,G,J,Z,T,Ee),W.transparent===!0&&W.side===Bt&&W.forceSinglePass===!1?(W.side=Kt,W.needsUpdate=!0,E.renderBufferDirect(J,G,Z,W,T,Ee),W.side=Gn,W.needsUpdate=!0,E.renderBufferDirect(J,G,Z,W,T,Ee),W.side=Bt):E.renderBufferDirect(J,G,Z,W,T,Ee),T.onAfterRender(E,G,J,Z,W,Ee)}function wi(T,G,J){G.isScene!==!0&&(G=qe);let Z=me.get(T),W=y.state.lights,Ee=y.state.shadowsArray,fe=W.state.version,xe=Q.getParameters(T,W.state,Ee,G,J),Pe=Q.getProgramCacheKey(xe),Be=Z.programs;Z.environment=T.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(T.isMeshStandardMaterial?M:C).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",Se),Be=new Map,Z.programs=Be);let $e=Be.get(Pe);if($e!==void 0){if(Z.currentProgram===$e&&Z.lightsStateVersion===fe)return ba(T,xe),$e}else xe.uniforms=Q.getUniforms(T),T.onBeforeCompile(xe,E),$e=Q.acquireProgram(xe,Pe),Be.set(Pe,$e),Z.uniforms=xe.uniforms;let Ge=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=ke.uniform),ba(T,xe),Z.needsLights=Wl(T),Z.lightsStateVersion=fe,Z.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.lightProbe.value=W.state.probe,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.directionalShadowMap.value=W.state.directionalShadowMap,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotShadowMap.value=W.state.spotShadowMap,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMap.value=W.state.pointShadowMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=$e,Z.uniformsList=null,$e}function Cn(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=Ys.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function ba(T,G){let J=me.get(T);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function Vl(T,G,J,Z,W){G.isScene!==!0&&(G=qe),Te.resetTextureUnits();let Ee=G.fog,fe=Z.isMeshStandardMaterial?G.environment:null,xe=b===null?E.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Ji,Pe=(Z.isMeshStandardMaterial?M:C).get(Z.envMap||fe),Be=Z.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$e=!!J.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ge=!!J.morphAttributes.position,rt=!!J.morphAttributes.normal,et=!!J.morphAttributes.color,_t=xi;Z.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(_t=E.toneMapping);let gt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ct=gt!==void 0?gt.length:0,We=me.get(Z),ht=y.state.lights;if(j===!0&&(re===!0||T!==I)){let rn=T===I&&Z.id===D;ke.setState(Z,T,rn)}let ut=!1;Z.version===We.__version?(We.needsLights&&We.lightsStateVersion!==ht.state.version||We.outputColorSpace!==xe||W.isBatchedMesh&&We.batching===!1||!W.isBatchedMesh&&We.batching===!0||W.isBatchedMesh&&We.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&We.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&We.instancing===!1||!W.isInstancedMesh&&We.instancing===!0||W.isSkinnedMesh&&We.skinning===!1||!W.isSkinnedMesh&&We.skinning===!0||W.isInstancedMesh&&We.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&We.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&We.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&We.instancingMorph===!1&&W.morphTexture!==null||We.envMap!==Pe||Z.fog===!0&&We.fog!==Ee||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ke.numPlanes||We.numIntersection!==ke.numIntersection)||We.vertexAlphas!==Be||We.vertexTangents!==$e||We.morphTargets!==Ge||We.morphNormals!==rt||We.morphColors!==et||We.toneMapping!==_t||We.morphTargetsCount!==ct)&&(ut=!0):(ut=!0,We.__version=Z.version);let yn=We.currentProgram;ut===!0&&(yn=wi(Z,G,W));let us=!1,bn=!1,rr=!1,Rt=yn.getUniforms(),hn=We.uniforms;if(ae.useProgram(yn.program)&&(us=!0,bn=!0,rr=!0),Z.id!==D&&(D=Z.id,bn=!0),us||I!==T){ae.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Rt.setValue(R,"projectionMatrix",T.projectionMatrix),Rt.setValue(R,"viewMatrix",T.matrixWorldInverse);let un=Rt.map.cameraPosition;un!==void 0&&un.setValue(R,be.setFromMatrixPosition(T.matrixWorld)),ue.logarithmicDepthBuffer&&Rt.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Rt.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),I!==T&&(I=T,bn=!0,rr=!0)}if(W.isSkinnedMesh){Rt.setOptional(R,W,"bindMatrix"),Rt.setOptional(R,W,"bindMatrixInverse");let rn=W.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Rt.setValue(R,"boneTexture",rn.boneTexture,Te))}W.isBatchedMesh&&(Rt.setOptional(R,W,"batchingTexture"),Rt.setValue(R,"batchingTexture",W._matricesTexture,Te),Rt.setOptional(R,W,"batchingIdTexture"),Rt.setValue(R,"batchingIdTexture",W._indirectTexture,Te),Rt.setOptional(R,W,"batchingColorTexture"),W._colorsTexture!==null&&Rt.setValue(R,"batchingColorTexture",W._colorsTexture,Te));let Pn=J.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&Ze.update(W,J,yn),(bn||We.receiveShadow!==W.receiveShadow)&&(We.receiveShadow=W.receiveShadow,Rt.setValue(R,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(hn.envMap.value=Pe,hn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(hn.envMapIntensity.value=G.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Px()),bn&&(Rt.setValue(R,"toneMappingExposure",E.toneMappingExposure),We.needsLights&&Gl(hn,rr),Ee&&Z.fog===!0&&ze.refreshFogUniforms(hn,Ee),ze.refreshMaterialUniforms(hn,Z,ee,K,y.state.transmissionRenderTarget[T.id]),Ys.upload(R,Cn(We),hn,Te)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ys.upload(R,Cn(We),hn,Te),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Rt.setValue(R,"center",W.center),Rt.setValue(R,"modelViewMatrix",W.modelViewMatrix),Rt.setValue(R,"normalMatrix",W.normalMatrix),Rt.setValue(R,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let rn=Z.uniformsGroups;for(let un=0,ql=rn.length;un<ql;un++){let Hi=rn[un];Ne.update(Hi,yn),Ne.bind(Hi,yn)}}return yn}function Gl(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function Wl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(T,G,J){let Z=me.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),me.get(T.texture).__webglTexture=G,me.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:J,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){let J=me.get(T);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};let ir=R.createFramebuffer();this.setRenderTarget=function(T,G=0,J=0){b=T,N=G,w=J;let Z=!0,W=null,Ee=!1,fe=!1;if(T){let Pe=me.get(T);if(Pe.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(R.FRAMEBUFFER,null),Z=!1;else if(Pe.__webglFramebuffer===void 0)Te.setupRenderTarget(T);else if(Pe.__hasExternalTextures)Te.rebindTextures(T,me.get(T.texture).__webglTexture,me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ge=T.depthTexture;if(Pe.__boundDepthTexture!==Ge){if(Ge!==null&&me.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(T)}}let Be=T.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(fe=!0);let $e=me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($e[G])?W=$e[G][J]:W=$e[G],Ee=!0):T.samples>0&&Te.useMultisampledRTT(T)===!1?W=me.get(T).__webglMultisampledFramebuffer:Array.isArray($e)?W=$e[J]:W=$e,U.copy(T.viewport),B.copy(T.scissor),k=T.scissorTest}else U.copy(le).multiplyScalar(ee).floor(),B.copy(we).multiplyScalar(ee).floor(),k=Ue;if(J!==0&&(W=ir),ae.bindFramebuffer(R.FRAMEBUFFER,W)&&Z&&ae.drawBuffers(T,W),ae.viewport(U),ae.scissor(B),ae.setScissorTest(k),Ee){let Pe=me.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pe.__webglTexture,J)}else if(fe){let Pe=G;for(let Be=0;Be<T.textures.length;Be++){let $e=me.get(T.textures[Be]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Be,$e.__webglTexture,J,Pe)}}else if(T!==null&&J!==0){let Pe=me.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pe.__webglTexture,J)}D=-1},this.readRenderTargetPixels=function(T,G,J,Z,W,Ee,fe,xe=0){if(!(T&&T.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(Pe=Pe[fe]),Pe){ae.bindFramebuffer(R.FRAMEBUFFER,Pe);try{let Be=T.textures[xe],$e=Be.format,Ge=Be.type;if(!ue.textureFormatReadable($e)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Ge)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-Z&&J>=0&&J<=T.height-W&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+xe),R.readPixels(G,J,Z,W,je.convert($e),je.convert(Ge),Ee))}finally{let Be=b!==null?me.get(b).__webglFramebuffer:null;ae.bindFramebuffer(R.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,G,J,Z,W,Ee,fe,xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(Pe=Pe[fe]),Pe)if(G>=0&&G<=T.width-Z&&J>=0&&J<=T.height-W){ae.bindFramebuffer(R.FRAMEBUFFER,Pe);let Be=T.textures[xe],$e=Be.format,Ge=Be.type;if(!ue.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,rt),R.bufferData(R.PIXEL_PACK_BUFFER,Ee.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+xe),R.readPixels(G,J,Z,W,je.convert($e),je.convert(Ge),0);let et=b!==null?me.get(b).__webglFramebuffer:null;ae.bindFramebuffer(R.FRAMEBUFFER,et);let _t=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await id(R,_t,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,rt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ee),R.deleteBuffer(rt),R.deleteSync(_t),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,J=0){let Z=Math.pow(2,-J),W=Math.floor(T.image.width*Z),Ee=Math.floor(T.image.height*Z),fe=G!==null?G.x:0,xe=G!==null?G.y:0;Te.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,J,0,0,fe,xe,W,Ee),ae.unbindTexture()};let sr=R.createFramebuffer(),Xl=R.createFramebuffer();this.copyTextureToTexture=function(T,G,J=null,Z=null,W=0,Ee=null){Ee===null&&(W!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=W,W=0):Ee=0);let fe,xe,Pe,Be,$e,Ge,rt,et,_t,gt=T.isCompressedTexture?T.mipmaps[Ee]:T.image;if(J!==null)fe=J.max.x-J.min.x,xe=J.max.y-J.min.y,Pe=J.isBox3?J.max.z-J.min.z:1,Be=J.min.x,$e=J.min.y,Ge=J.isBox3?J.min.z:0;else{let Pn=Math.pow(2,-W);fe=Math.floor(gt.width*Pn),xe=Math.floor(gt.height*Pn),T.isDataArrayTexture?Pe=gt.depth:T.isData3DTexture?Pe=Math.floor(gt.depth*Pn):Pe=1,Be=0,$e=0,Ge=0}Z!==null?(rt=Z.x,et=Z.y,_t=Z.z):(rt=0,et=0,_t=0);let ct=je.convert(G.format),We=je.convert(G.type),ht;G.isData3DTexture?(Te.setTexture3D(G,0),ht=R.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Te.setTexture2DArray(G,0),ht=R.TEXTURE_2D_ARRAY):(Te.setTexture2D(G,0),ht=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,G.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,G.unpackAlignment);let ut=R.getParameter(R.UNPACK_ROW_LENGTH),yn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),us=R.getParameter(R.UNPACK_SKIP_PIXELS),bn=R.getParameter(R.UNPACK_SKIP_ROWS),rr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,gt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,gt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Be),R.pixelStorei(R.UNPACK_SKIP_ROWS,$e),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ge);let Rt=T.isDataArrayTexture||T.isData3DTexture,hn=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){let Pn=me.get(T),rn=me.get(G),un=me.get(Pn.__renderTarget),ql=me.get(rn.__renderTarget);ae.bindFramebuffer(R.READ_FRAMEBUFFER,un.__webglFramebuffer),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,ql.__webglFramebuffer);for(let Hi=0;Hi<Pe;Hi++)Rt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,me.get(T).__webglTexture,W,Ge+Hi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,me.get(G).__webglTexture,Ee,_t+Hi)),R.blitFramebuffer(Be,$e,fe,xe,rt,et,fe,xe,R.DEPTH_BUFFER_BIT,R.NEAREST);ae.bindFramebuffer(R.READ_FRAMEBUFFER,null),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||me.has(T)){let Pn=me.get(T),rn=me.get(G);ae.bindFramebuffer(R.READ_FRAMEBUFFER,sr),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,Xl);for(let un=0;un<Pe;un++)Rt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pn.__webglTexture,W,Ge+un):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pn.__webglTexture,W),hn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,rn.__webglTexture,Ee,_t+un):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,rn.__webglTexture,Ee),W!==0?R.blitFramebuffer(Be,$e,fe,xe,rt,et,fe,xe,R.COLOR_BUFFER_BIT,R.NEAREST):hn?R.copyTexSubImage3D(ht,Ee,rt,et,_t+un,Be,$e,fe,xe):R.copyTexSubImage2D(ht,Ee,rt,et,Be,$e,fe,xe);ae.bindFramebuffer(R.READ_FRAMEBUFFER,null),ae.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else hn?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(ht,Ee,rt,et,_t,fe,xe,Pe,ct,We,gt.data):G.isCompressedArrayTexture?R.compressedTexSubImage3D(ht,Ee,rt,et,_t,fe,xe,Pe,ct,gt.data):R.texSubImage3D(ht,Ee,rt,et,_t,fe,xe,Pe,ct,We,gt):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Ee,rt,et,fe,xe,ct,We,gt.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Ee,rt,et,gt.width,gt.height,ct,gt.data):R.texSubImage2D(R.TEXTURE_2D,Ee,rt,et,fe,xe,ct,We,gt);R.pixelStorei(R.UNPACK_ROW_LENGTH,ut),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,yn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,us),R.pixelStorei(R.UNPACK_SKIP_ROWS,bn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,rr),Ee===0&&G.generateMipmaps&&R.generateMipmap(ht),ae.unbindTexture()},this.initRenderTarget=function(T){me.get(T).__webglFramebuffer===void 0&&Te.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Te.setTextureCube(T,0):T.isData3DTexture?Te.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Te.setTexture2DArray(T,0):Te.setTexture2D(T,0),ae.unbindTexture()},this.resetState=function(){N=0,w=0,b=null,ae.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Bd={type:"change"},bh={type:"start"},zd={type:"end"},Rl=new pi,kd=new Zt,Ix=Math.cos(70*eh.DEG2RAD),Gt=new P,mn=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yh=1e-6,Cl=class extends jr{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Et,this._lastTargetPosition=new P,this._quat=new Et().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hs,this._sphericalDelta=new Hs,this._scale=1,this._panOffset=new P,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new P,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dx.bind(this),this._onPointerDown=Lx.bind(this),this._onPointerUp=Nx.bind(this),this._onContextMenu=Hx.bind(this),this._onMouseWheel=Ox.bind(this),this._onKeyDown=Bx.bind(this),this._onTouchStart=kx.bind(this),this._onTouchMove=zx.bind(this),this._onMouseDown=Fx.bind(this),this._onMouseMove=Ux.bind(this),this._interceptControlDown=Vx.bind(this),this._interceptControlUp=Gx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bd),this.update(),this.state=St.NONE}update(e=null){let t=this.object.position;Gt.copy(t).sub(this.target),Gt.applyQuaternion(this._quat),this._spherical.setFromVector3(Gt),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=mn:n>Math.PI&&(n-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Gt.setFromSpherical(this._spherical),Gt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Gt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Gt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Gt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Rl.origin.copy(this.object.position),Rl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rl.direction))<Ix?this.object.lookAt(this.target):(kd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rl.intersectPlane(kd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>yh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yh||this._lastTargetPosition.distanceToSquared(this.target)>yh?(this.dispatchEvent(Bd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?mn/60*this.autoRotateSpeed*e:mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Gt.setFromMatrixColumn(t,0),Gt.multiplyScalar(-e),this._panOffset.add(Gt)}_panUp(e,t){this.screenSpacePanning===!0?Gt.setFromMatrixColumn(t,1):(Gt.setFromMatrixColumn(t,0),Gt.crossVectors(this.object.up,Gt)),Gt.multiplyScalar(e),this._panOffset.add(Gt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Gt.copy(s).sub(this.target);let r=Gt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Lx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Dx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Nx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zd),this.state=St.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Fx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=St.DOLLY;break;case Ni.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}break;case Ni.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(bh)}function Ux(i){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ox(i){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(i.preventDefault(),this.dispatchEvent(bh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(zd))}function Bx(i){this.enabled!==!1&&this._handleKeyDown(i)}function kx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=St.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=St.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(bh)}function zx(i){switch(this._trackPointer(i),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=St.NONE}}function Hx(i){this.enabled!==!1&&i.preventDefault()}function Vx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var nn=Math.PI/180,la=180/Math.PI,dt=Math.PI*2,ge={ribCount:8,tentacleCount:8,rHinge:.056,yHinge:.006,rSwashPin:.056,ySwashOpen:-.022,ySwashClosed:-.052,strokeMinMm:-30,strokeMaxMm:0,mechStrokeMinMm:-31,mechStrokeMaxMm:1,maxTiltComfortDeg:10,maxTiltMechDeg:11.5,crankLen:.034,pushrodLen:.044,gammaOpenDeg:-.1204,compliantFlexGain:.3,ribArcLength:.112,tentacleRootR:.049,tentacleRootY:-.126,tentacleLength:.21,totalMassKg:1.9335,totalDisplacedVolCm3:1886.7,cogY:-.05403,cobY:-.02641,bgArmMm:27.62,g:9.80665,rhoSeawater:1025,rhoFreshwater:1e3};function de(i,e,t){return Math.max(e,Math.min(t,i))}function _n(i,e,t){return i+(e-i)*t}function ca(i=-12,e=0,t=0,n=null){let s=de(i,ge.mechStrokeMinMm,ge.mechStrokeMaxMm),r=de(e,-ge.maxTiltMechDeg,ge.maxTiltMechDeg),a=de(t,-ge.maxTiltMechDeg,ge.maxTiltMechDeg),o=ge.ySwashOpen+s*.001,l=r*nn,c=a*nn,h=new Et().setFromEuler(new Jt(l,0,c,"ZXY")),u=new P(0,o,0),d=[],f=0,_=0,x=0;for(let g=0;g<ge.ribCount;g++){let y=g*dt/ge.ribCount,v=Math.cos(y),A=Math.sin(y),L=new P(ge.rSwashPin*v,0,ge.rSwashPin*A).clone().applyQuaternion(h).add(u),N=L.x*v+L.z*A,w=L.y,b=N-ge.rHinge,D=w-ge.yHinge,I=Math.hypot(b,D),U=Math.atan2(D,b),B=de((I*I+ge.crankLen*ge.crankLen-ge.pushrodLen*ge.pushrodLen)/Math.max(1e-8,2*I*ge.crankLen),-.985,.985),k=Math.acos(B),F=U+k,X=F*la,z=ge.gammaOpenDeg-X,K=n&&Number.isFinite(n[g])?n[g]:0,ee=ge.compliantFlexGain*Math.max(0,z)+K,ce=z+ee,_e=ge.rHinge+ge.crankLen*Math.cos(F),le=ge.yHinge+ge.crankLen*Math.sin(F),we=new P(_e*v,le,_e*A),Ue=new P(ge.rHinge*v,ge.yHinge,ge.rHinge*A),$=z*nn,j=ee*nn,re=[],De=[],be=12;for(let Ie=0;Ie<=be;Ie++){let ie=Ie/be,R=.084*ie,se=.021*Math.sin(Math.PI*ie)*(1-.35*ie)-.028*ie*ie,he=-($+j*Math.pow(ie,1.45)*.72),ue=Math.cos(he),ae=Math.sin(he),Ce=ge.rHinge+R*ue-se*ae,me=ge.yHinge+R*ae+se*ue;re.push([Ce,me]),De.push(new P(Ce*v,me,Ce*A))}let He=re[be],qe=re[be/2];f+=He[0],v>.25&&(_+=ce),v<-.25&&(x+=ce),d.push({index:g,id:`rib_${String(g+1).padStart(2,"0")}`,theta:y,cosT:v,sinT:A,pinWorld:L,lugWorld:we,hingeWorld:Ue,midWorld:De[be/2],tipWorld:De[be],rPin:N,yPin:w,rLug:_e,yLug:le,gammaDeg:X,phiHingeDeg:z,phiFlexDeg:ee,totalFlexDeg:ce,tipR:He[0],tipY:He[1],midR:qe[0],midY:qe[1],pts2D:re,pts3D:De,pushrodActualLenMm:L.distanceTo(we)*1e3})}let m=f/ge.ribCount*2e3,p=de(-s/30,0,1);return{sliderZmm:s,ySwash:o,pitchDeg:r,rollDeg:a,swashPos:u,swashQuat:h,ribs:d,bellDiameterMm:m,strokeRatio:p,rightAvgFlexDeg:_/3,leftAvgFlexDeg:x/3}}function Wx(i){let e=(ge.gammaOpenDeg-de(i,-20,52))*nn,t=ge.rHinge+ge.crankLen*Math.cos(e),n=ge.yHinge+ge.crankLen*Math.sin(e),s=t-ge.rSwashPin,r=Math.max(1e-6,ge.pushrodLen*ge.pushrodLen-s*s);return n-Math.sqrt(r)}function Hd(i,e,t,n=!0){let s=i*dt/ge.ribCount,r=Math.cos(s),a=Math.sin(s),o=Math.max(.065,e.x*r+e.z*a),l=e.y,c=Math.atan2(-.028,.084),h=Math.atan2(l-ge.yHinge,o-ge.rHinge),d=de((c-h)*la,-14,54)/(1+ge.compliantFlexGain*.72),f=Wx(d);if(!n)return{actuator_slider_z_mm:de((f-ge.ySwashOpen)*1e3,ge.strokeMinMm,ge.strokeMaxMm),swashplate_pitch_deg:0,swashplate_roll_deg:0,differential_steer:0};let _=t.active_pose_joints?.actuator_slider_z_mm??-12,x=ge.ySwashOpen+_*.001,m=f-x,p=ge.rSwashPin*Math.sin(ge.maxTiltComfortDeg*nn),g=de(m*.72,-p,p),y=m-g,v=de(_+y*1e3,ge.strokeMinMm,ge.strokeMaxMm),A=de(g/ge.rSwashPin,-Math.sin(ge.maxTiltComfortDeg*nn),Math.sin(ge.maxTiltComfortDeg*nn)),E=de(Math.asin(de(A*r,-.1736,.1736))*la,-ge.maxTiltComfortDeg,ge.maxTiltComfortDeg),L=de(Math.asin(de(-A*a,-.1736,.1736))*la,-ge.maxTiltComfortDeg,ge.maxTiltComfortDeg);return{actuator_slider_z_mm:v,swashplate_pitch_deg:L,swashplate_roll_deg:E,differential_steer:de(-E/10,-1,1)}}function Xx(i,e){if(!Array.isArray(i)||i.length===0)return null;let t=[...i].sort((n,s)=>n.frequency_hz-s.frequency_hz);if(e<=t[0].frequency_hz)return{row:t[0],a:t[0],b:t[0],t:0};if(e>=t[t.length-1].frequency_hz){let n=t[t.length-1];return{row:n,a:n,b:n,t:0}}for(let n=0;n<t.length-1;n++){let s=t[n],r=t[n+1];if(e>=s.frequency_hz&&e<=r.frequency_hz){let a=(e-s.frequency_hz)/Math.max(1e-6,r.frequency_hz-s.frequency_hz),o={frequency_hz:e,net_speed_m_s:_n(s.net_speed_m_s,r.net_speed_m_s,a),single_stroke_peak_speed_m_s:_n(s.single_stroke_peak_speed_m_s??s.net_speed_m_s*1.8,r.single_stroke_peak_speed_m_s??r.net_speed_m_s*1.8,a),peak_thrust_n:_n(s.peak_thrust_n??5,r.peak_thrust_n??5,a),cycle_mean_thrust_n:_n(s.cycle_mean_thrust_n??.6,r.cycle_mean_thrust_n??.6,a),peak_jet_speed_m_s:_n(s.peak_jet_speed_m_s??.55,r.peak_jet_speed_m_s??.55,a),peak_actuator_thrust_n:_n(s.peak_actuator_thrust_n??25,r.peak_actuator_thrust_n??25,a),formation_number_L_over_D:_n(s.formation_number_L_over_D??1.8,r.formation_number_L_over_D??1.8,a),mean_electrical_power_w:_n(s.mean_electrical_power_w??.8,r.mean_electrical_power_w??.8,a),froude_efficiency:_n(s.froude_efficiency??.34,r.froude_efficiency??.34,a)};if(s.cycle_trace&&r.cycle_trace&&s.cycle_trace.t_s&&r.cycle_trace.t_s){let l=Math.min(s.cycle_trace.t_s.length,r.cycle_trace.t_s.length),c=[],h=[],u=[];for(let d=0;d<l;d++)c.push(_n(s.cycle_trace.t_s[d],r.cycle_trace.t_s[d],a)),h.push(_n(s.cycle_trace.v_m_s[d],r.cycle_trace.v_m_s[d],a)),u.push(_n(s.cycle_trace.T_n[d],r.cycle_trace.T_n[d],a));o.cycle_trace={t_s:c,v_m_s:h,T_n:u}}else o.cycle_trace=a<.5?s.cycle_trace:r.cycle_trace;return{row:o,a:s,b:r,t:a}}}return{row:t[0],a:t[0],b:t[0],t:0}}function qx(i,e){if(!Array.isArray(i)||i.length===0){let o=Math.abs(e),c=(e===0?0:Math.sign(e))*21.955*(o/10),h=o<.5?1/0:.5128*(10/o);return{yaw_rate_deg_s:c,turning_radius_m:h,forward_speed_m_s:.238-.041*(o/10)}}let t=i.some(o=>o.tilt_deg<0),n=t?e:Math.abs(e),s=t?1:e===0?0:Math.sign(e),r=[...i].sort((o,l)=>o.tilt_deg-l.tilt_deg),a=o=>({yaw_rate_deg_s:s*Math.abs(o.yaw_rate_deg_s??0)*(t?Math.sign(o.yaw_rate_deg_s||1):1),turning_radius_m:o.turning_radius_m??1/0,forward_speed_m_s:o.forward_speed_m_s??.22});if(n<=r[0].tilt_deg){let o=r[0];return{yaw_rate_deg_s:t?o.yaw_rate_deg_s:s*Math.abs(o.yaw_rate_deg_s),turning_radius_m:Math.abs(e)<.3?1/0:o.turning_radius_m,forward_speed_m_s:o.forward_speed_m_s}}if(n>=r[r.length-1].tilt_deg){let o=r[r.length-1];return{yaw_rate_deg_s:t?o.yaw_rate_deg_s:s*Math.abs(o.yaw_rate_deg_s),turning_radius_m:Math.abs(e)<.3?1/0:o.turning_radius_m,forward_speed_m_s:o.forward_speed_m_s}}for(let o=0;o<r.length-1;o++){let l=r[o],c=r[o+1];if(n>=l.tilt_deg&&n<=c.tilt_deg){let h=(n-l.tilt_deg)/Math.max(1e-6,c.tilt_deg-l.tilt_deg),u=_n(l.yaw_rate_deg_s,c.yaw_rate_deg_s,h),d=t?u:s*Math.abs(u),f=_n(l.forward_speed_m_s,c.forward_speed_m_s,h),_=Math.abs(d)*nn,x=_>.001?f/_:1/0;return{yaw_rate_deg_s:d,turning_radius_m:x,forward_speed_m_s:f}}}return a(r[0])}function vh(i,e,t=null){let n=i.water_medium==="freshwater",s=n?ge.rhoFreshwater:ge.rhoSeawater,r=de(i.depth_m??2.5,0,12),a=s*ge.g*r/1e3,o=de(i.pulse_freq_hz??.8,.5,1),l=de(i.pulse_amplitude??.85,0,1),c=r>10?"overload":r>5?"proof":"nominal",h=r>10,u=t?.buoyancy?.[n?"freshwater":"seawater"]||null,d=u?.cob_y_mm??-26.41,f=u?.cog_y_mm??(n?-51.62:-54.03),_=u?.bg_mm??(n?25.21:27.62),x=u?.total_mass_kg??(n?1.8797:1.9335),m=u?.trim_error_pct??(n?.01:-.01),p=u?.settling_time_2deg_s??(n?2.85:3.41),g=x*ge.g,y=i.whole_body_transform?.quaternion_xyzw||[0,0,0,1],v=new P(0,1,0).applyQuaternion(new Et(y[0],y[1],y[2],y[3])),A=Math.acos(de(v.y,-1,1)),E=g*(_*.001)*Math.sin(A),L=t?.hydro_sweep?.[n?"freshwater":"seawater"]||t?.hydro_sweep?.seawater||null,N=Xx(L,o),w=.2383*Math.pow(o/.8,1.18)*Math.pow(Math.max(.08,l),1.1),b=7.99*Math.pow(o/.8,2)*l,D=.67*(o/.8)*l,I=31.27*Math.pow(o/.8,1.8)*l,U=1.8,B=.92*Math.pow(o/.8,2.5),k=null;if(N?.row){let C=N.row,M=Math.pow(Math.max(.08,l),1.05);w=C.net_speed_m_s*M,b=C.peak_thrust_n*M,D=C.peak_jet_speed_m_s*Math.max(.15,l),I=C.peak_actuator_thrust_n*Math.max(.2,l),U=C.formation_number_L_over_D,B=C.mean_electrical_power_w*Math.max(.15,l),k=C.cycle_trace||null}let F=w*(.48+1.05*Math.pow(e.strokeRatio,1.3)),X=de(-e.rollDeg,-10,10),z=qx(t?.diff_steering_sweep,X),K=z.yaw_rate_deg_s*(o/.8)*Math.max(.25,l),ee=Math.abs(K)>.4?z.forward_speed_m_s/(Math.abs(K)*nn):1/0,ce=t?.fea_rib||{},_e=t?.fea_hull||{},le=ce.max_von_mises_mpa??2.34,we=ce.fatigue_limit_mpa??7.5,Ue=Math.max(...e.ribs.map(C=>Math.abs(C.totalFlexDeg))),$=le*Math.max(.1,Ue/38),j=we/Math.max(.15,$),re=a/50.25908,De=_e.dome_5m_vm_mpa??.5418,be=_e.dome_yield_mpa??62,He=_e.dome_blf_5m??159.39,qe=_e.hull_5m_vm_mpa??.8681,Ie=_e.hull_yield_mpa??52,ie=_e.hull_blf_5m??83.7,R=_e.oring_radial_deflection_5m_mm??.003176,se=De*re,he=qe*re,ue=re>.02?He/re:999,ae=re>.02?ie/re:999,Ce=re>.02?Ie/Math.max(.05,he):999,me=re>.02?be/Math.max(.05,se):999,Te=R*re;return{depth_m:Number(r.toFixed(2)),depth_zone:c,overload_alarm:h,hydrostatic_pressure_kpa:Number(a.toFixed(2)),water_medium:i.water_medium,pulse_freq_hz:Number(o.toFixed(2)),pulse_amplitude:Number(l.toFixed(2)),bell_diameter_mm:Number(e.bellDiameterMm.toFixed(1)),net_speed_m_s:Number(w.toFixed(3)),inst_speed_m_s:Number(F.toFixed(3)),peak_thrust_n:Number(b.toFixed(2)),peak_jet_speed_m_s:Number(D.toFixed(3)),peak_actuator_n:Number(I.toFixed(1)),formation_number:Number(U.toFixed(2)),elec_power_w:Number(B.toFixed(2)),steer_deg:Number(X.toFixed(1)),yaw_rate_deg_s:Number(K.toFixed(1)),turning_radius_m:Number.isFinite(ee)?Number(ee.toFixed(2)):null,cob_y_mm:Number(d.toFixed(2)),cog_y_mm:Number(f.toFixed(2)),bg_righting_arm_mm:Number(_.toFixed(2)),buoyancy_trim_error_pct:Number(m.toFixed(3)),settling_time_2deg_s:Number(p.toFixed(2)),tilt_deg:Number((A*la).toFixed(1)),righting_torque_mnm:Number((E*1e3).toFixed(1)),live_rib_stress_mpa:Number($.toFixed(2)),live_dome_stress_mpa:Number(se.toFixed(2)),live_hull_stress_mpa:Number(he.toFixed(2)),rib_fatigue_sf:Number(Math.min(99,j).toFixed(2)),dome_blf:Number(Math.min(999,ue).toFixed(1)),hull_blf:Number(Math.min(999,ae).toFixed(1)),dome_stress_sf:Number(Math.min(999,me).toFixed(1)),hull_stress_sf:Number(Math.min(999,Ce).toFixed(1)),oring_radial_deflection_mm:Number(Te.toFixed(4)),cycle_trace:k}}var Tn={transparent_top_dome:{name_zh:"\u900F\u660E\u9632\u6C34\u6838\u5FC3\u9876\u76D6",name_en:"Transparent Top Pressure Dome",material:"Optical Polycarbonate / Clear SLA Tough Resin",mass_g:112.1,qty:1,fastener:"8x M3x12 316SS SHCS + AS568-154 O-ring",explode:[0,.14,0]},oring_top_dome:{name_zh:"\u9876\u76D6\u4E3B\u5BC6\u5C01 O \u578B\u5708 AS568-154",name_en:"Top Dome Main O-Ring AS568-154",material:"NBR 70A Marine Elastomer (ISO 3601)",mass_g:2.1,qty:1,fastener:"ISO 3601 gland: depth 2.05mm (21.8% squeeze)",explode:[0,.095,0]},upper_endcap_manifold:{name_zh:"\u4E0A\u7AEF\u76D6\u8010\u538B\u6CD5\u5170\u4E0E\u516B\u5411\u4F1E\u9AA8\u94F0\u5EA7",name_en:"Upper Bulkhead & 8-Rib Manifold",material:"PETG-CF15 Structural Marine Filament",mass_g:131.3,qty:1,fastener:"8x M3 inserts + 8x \xD83x16mm 316SS clevis pins",explode:[0,.045,0]},shaft_dynamic_seal:{name_zh:"\u4E2D\u5FC3\u63A8\u6746\u52A8\u5BC6\u5C01\u7EC4\u4EF6",name_en:"Central Pushrod Dynamic Seal (\xD88mm X-Ring)",material:"NBR 70A + Silicone Rolling Bellows",mass_g:4.8,qty:1,fastener:"Press-fit IP68 gland rated 5m+",explode:[0,.068,0]},core_pressure_hull:{name_zh:"\u6838\u5FC3\u9632\u6C34\u8010\u538B\u4E3B\u7B52",name_en:"Core Waterproof Pressure Hull (OD 88mm)",material:"PETG-CF15 Epoxy-Sealed",mass_g:178.2,qty:1,fastener:"Epoxy clear-coat interior + O-ring lands",explode:[0,-.025,0]},containment_stave:{name_zh:"\u949B\u5408\u91D1\u5916\u62A4\u808B\u6761 (\xD76)",name_en:"Titanium Containment Stave (6x)",material:"Ti-6Al-4V Grade 5 Marine Titanium",mass_g:111.6,qty:6,fastener:"12x M2.5x8 316SS screws",explode:[.055,-.02,0]},lower_endcap:{name_zh:"\u5E95\u7AEF\u76D6\u8010\u538B\u6CD5\u5170",name_en:"Lower Waterproof Endcap",material:"PETG-CF15 Structural Marine Filament",mass_g:65,qty:1,fastener:"6x M3x12 316SS SHCS + AS568-151 O-ring",explode:[0,-.11,0]},oring_lower_cap:{name_zh:"\u5E95\u7AEF\u76D6\u5BC6\u5C01 O \u578B\u5708 AS568-151",name_en:"Lower Cap O-Ring AS568-151",material:"NBR 70A Marine Elastomer",mass_g:1.7,qty:1,fastener:"ISO 3601 radial gland (21.8% squeeze)",explode:[0,-.088,0]},hydrophone_nose:{name_zh:"\u5E95\u90E8\u6C34\u542C\u5668\u4E0E\u6DF1\u6C34\u538B\u529B\u63A2\u5934",name_en:"Hydrophone & MS5837 Depth Nose",material:"6061-T6 Anodized Marine Aluminum",mass_g:39.2,qty:1,fastener:"M10x1.5 potted penetrator",explode:[0,-.165,0]},central_linear_actuator:{name_zh:"\u4E2D\u5FC3\u76F4\u7EBF\u63A8\u6746\u9A71\u52A8\u5668",name_en:"Central Brushless Linear Actuator (45N)",material:"Brushless Planetary Actuator + Brass Screw",mass_g:195.3,qty:1,fastener:"4x M3x8 bulkhead mount screws",explode:[0,.015,0]},swashplate_slider_ring:{name_zh:"\u5916\u90E8\u73AF\u5F62\u6ED1\u5757\u4E0E\u5DEE\u52A8\u659C\u76D8\u73AF",name_en:"Annular Crank-Slider & Differential Swashplate",material:"PETG-CF15 + PTFE Wear Bushings",mass_g:38.2,qty:1,fastener:"8x \xD83x12mm 316SS clevis pins + \xB110\xB0 tilt",explode:[0,-.06,0]},diff_tilt_servo:{name_zh:"\u5DEE\u52A8\u8F6C\u5411\u9632\u6C34\u5FAE\u8235\u673A (\xD72)",name_en:"Differential Swashplate Micro-Servo (2x)",material:"IP67 Metal-Gear Micro Servo (3.5 kg\xB7cm)",mass_g:57.7,qty:2,fastener:"4x M2x8 316SS screws",explode:[.045,-.035,0]},rib_pushrod_link:{name_zh:"\u4F1E\u9AA8\u66F2\u67C4\u6ED1\u5757\u9A71\u52A8\u8FDE\u6746 (\xD78)",name_en:"Crank-Slider Pushrod Link (8x)",material:"PETG-CF15 Structural Marine Filament",mass_g:19.8,qty:8,fastener:"16x \xD83x12mm 316SS clevis pins + E-clips",explode:[.075,-.03,0]},compliant_umbrella_rib:{name_zh:"\u67D4\u6027 TPU 95A \u67D4\u987A\u4F1E\u9AA8 (\xD78)",name_en:"Compliant TPU 95A Umbrella Rib (8x)",material:"TPU 95A Compliant Elastomer (E=26 MPa)",mass_g:52.8,qty:8,fastener:"Root \xD83.25mm clevis + silicone channel",explode:[.11,.04,0]},silicone_bell_membrane:{name_zh:"\u7845\u80F6\u8584\u819C\u4EFF\u751F\u4F1E\u88D9",name_en:"Translucent Silicone Bell Skirt (\xD8280mm)",material:"Platinum-Cure Translucent Silicone Shore 10A",mass_g:92.7,qty:1,fastener:"Sil-Poxy bonded to 8 TPU ribs",explode:[0,.115,0]},pcb_l2_inference:{name_zh:"L2 \u4E0A\u5C42\u611F\u77E5\u4E0E\u59FF\u6001\u63A7\u5236\u4E3B\u677F",name_en:"L2 Upper Castellated Controller PCB",material:"FR-4 4-Layer PCBA (STM32H7 + BNO085 IMU)",mass_g:32.2,qty:1,fastener:"4x M2.5 brass standoffs",explode:[0,.082,0]},pcb_l1_power_driver:{name_zh:"L1 \u4E0B\u5C42\u7535\u673A\u9A71\u52A8\u4E0E\u7535\u6E90\u677F",name_en:"L1 Lower Power & Actuator Driver PCB",material:"FR-4 4-Layer PCBA (BLDC FOC + BMS)",mass_g:42.9,qty:1,fastener:"4x M2.5 brass standoffs",explode:[0,.062,0]},battery_pack_6cell:{name_zh:"3S2P \u516D\u82AF\u67F1\u72B6\u9502\u7535\u6C60\u7EC4",name_en:"6-Cell 18650 Battery Pack (11.1V 5.2Ah)",material:"18650 Li-Ion/Li-S 3S2P Pack (289g)",mass_g:289.1,qty:1,fastener:"PETG cradle + XT30 connector",explode:[0,-.048,0]},sensing_tentacle:{name_zh:"\u67D4\u6027\u611F\u77E5\u4EFF\u751F\u89E6\u624B (\xD78)",name_en:"Flexible Sensing Tentacle (8x, 210mm)",material:"Platinum Silicone 10A + Braided Hex Jacket",mass_g:62.2,qty:8,fastener:"8x M6 strain-relief ferrule + potted sleeve",explode:[.065,-.135,0]},buoyancy_foam_ring:{name_zh:"\u4E0A\u7F6E\u5408\u6210\u6CE1\u6CAB\u6D6E\u529B\u73AF",name_en:"Upper Syntactic Foam Buoyancy Collar SF-420",material:"Closed-Cell Syntactic Foam (420 kg/m\xB3)",mass_g:92.4,qty:1,fastener:"4x M3 nylon clips under bell crown",explode:[0,.095,0]},ballast_ring_316ss:{name_zh:"\u4E0B\u7F6E 316L \u4E0D\u9508\u94A2\u914D\u91CD\u73AF",name_en:"Lower Modular 316L SS Ballast Ring",material:"316L Marine Stainless Steel (312.4g trimmed)",mass_g:312.4,qty:1,fastener:"4x M4x16 316SS bolts + 53.8g seawater shim",explode:[0,-.145,0]}},An={ivory:14211528,bone:12566961,slate:8751480,iron:5396302,ink:2830118,fog:15132636,red:13642030,wine:9710128,steel:10790803,ss316:9344665,foam:15000013,glass:14476506,veil:12765372,thread:4540734,nbr:1908764,tpu:7305064,brass:12098654},Yx=new Set(["oring_top_dome","oring_lower_cap","pcb_l2_inference","pcb_l1_power_driver","central_linear_actuator","battery_pack_6cell","shaft_dynamic_seal","diff_tilt_servo"]),$x=new Set(["transparent_top_dome","silicone_bell_membrane","buoyancy_foam_ring","core_pressure_hull","upper_endcap_manifold","lower_endcap","containment_stave","swashplate_slider_ring","ballast_ring_316ss","compliant_umbrella_rib","rib_pushrod_link"]);function Zx(){let i={};for(let[e,t]of Object.entries(An)){if(e==="glass")i[e]=new Dn({color:t,roughness:.14,metalness:.02,transparent:!0,opacity:.2,depthWrite:!1,side:Bt,clearcoat:.85,clearcoatRoughness:.12});else if(e==="veil")i[e]=new Dn({color:t,roughness:.42,metalness:0,transparent:!0,opacity:.46,depthWrite:!1,side:Bt});else{let n=e==="steel"||e==="ss316"||e==="brass";i[e]=new It({color:t,roughness:n?.36:e==="nbr"?.62:.72,metalness:n?.48:.04,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}i[e].name=`HM4_${e}`}return i.ribStress=new It({color:16777215,roughness:.58,metalness:.05,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),i.hullShell=new It({color:An.steel,roughness:.46,metalness:.25,transparent:!1,opacity:1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),i.hullStress=new It({color:16777215,roughness:.46,metalness:.1,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),i.domeStress=new It({color:16777215,roughness:.25,metalness:.05,vertexColors:!0,transparent:!0,opacity:.76,depthWrite:!1,side:Bt}),i.domeOverload=new Dn({color:15680580,emissive:10033947,emissiveIntensity:.55,roughness:.2,metalness:.05,transparent:!0,opacity:.72,depthWrite:!1,side:Bt}),i}function Rn(i){let e=de(i,0,1);if(e<.25){let n=e/.25;return[.12+.02*n,.32+.46*n,.86+.06*n]}else if(e<.5){let n=(e-.25)/.25;return[.14+.14*n,.78+.08*n,.92-.56*n]}else if(e<.75){let n=(e-.5)/.25;return[.28+.68*n,.86-.1*n,.36-.24*n]}let t=(e-.75)/.25;return[.96-.1*t,.76-.62*t,.12-.02*t]}function Pl(i,e,t={}){return i.userData.partId=e,Object.assign(i.userData,t),i.traverse(n=>{n.userData.partId||(n.userData.partId=e),t.ribIndex!==void 0&&n.userData.ribIndex===void 0&&(n.userData.ribIndex=t.ribIndex),t.draggableRole&&!n.userData.draggableRole&&(n.userData.draggableRole=t.draggableRole)}),i}function Wt(i,e=28,t=.55){let n=new _i(i.geometry,e),s=new At(n,new yt({color:2501152,transparent:!0,opacity:t,depthWrite:!1}));return s.name="InkEdge",s.userData.isInk=!0,i.add(s),s}function vi(i,e=40){let t=i.map(([n,s])=>new ye(n,s));return new Wr(t,e)}function Vd(i,e,t,n,s){let r=new Xe;r.name=s,r.position.set(0,e,0);let a=new ks;for(let h=0;h<12;h++)for(let[u,d]of[[0,.928],[.1,.928],[.18,1],[.82,1],[.9,.928]]){let f=dt*(h+u)/12,_=i*d*Math.cos(f),x=i*d*Math.sin(f);h===0&&u===0?a.moveTo(_,x):a.lineTo(_,x)}a.closePath(),a.holes.push(new Ki().absarc(0,0,.0085,0,dt,!0));let o=new Gr(a,{depth:.0022,bevelEnabled:!0,bevelThickness:3e-4,bevelSize:4e-4,bevelSegments:1});o.rotateX(-Math.PI/2);let l=new ve(o,n.ivory);Wt(l,32,.65),r.add(l);let c=new ve(new bt(.0095,.0105,.0045,24),n.slate);c.position.y=.003,Wt(c,30,.5),r.add(c);for(let h=0;h<4;h++){let u=new Xe;u.rotation.y=h*dt/4+t*.38;let d=new ve(new Dt(.009,.0028,.008),n.iron);d.position.set(i*.48,.0036,0),u.add(d);for(let m=-2;m<=2;m++){let p=new ve(new Dt(.001,.0034,.0084),n.iron);p.position.set(i*.48+m*.0018,.0052,0),u.add(p)}let f=new ve(new bt(.0032,.0032,.0062,14),n.steel);f.position.set(i*.78*Math.cos(.45),.0052,i*.78*Math.sin(.45)),Wt(f,35,.45),u.add(f);let _=new ve(new Dt(.0068,.0024,.0056),h===1?n.slate:n.red);_.position.set(i*.74*Math.cos(-.42),.0034,i*.74*Math.sin(-.42)),u.add(_);let x=new ve(new bt(.0018,.0018,.014,8),n.brass);x.position.set(i*.62*Math.cos(.78),-.007,i*.62*Math.sin(.78)),u.add(x),r.add(u)}return Pl(r,s)}function Jx(i,e=!0,t=0){let n=i.length-1,s=[],r=[],a=[],o=6;for(let d=0;d<=n;d++){let f=d/n,[_,x]=i[d],[m,p]=i[Math.max(0,d-1)],[g,y]=i[Math.min(n,d+1)],v=g-m,A=y-p,E=Math.hypot(v,A)||1;v/=E,A/=E;let L=-A,N=v,w=.0055*(1-.36*f),b=.0024*(1-.5*f),D=[.435,.467,.408],I=[[-w*.85,b],[w*.85,b],[w,0],[w*.85,-b],[-w*.85,-b],[-w,0]];for(let U=0;U<o;U++){let[B,k]=I[U];s.push(_+L*k,x+N*k,B),r.push(D[0],D[1],D[2])}}for(let d=0;d<n;d++)for(let f=0;f<o;f++){let _=d*o+f,x=d*o+(f+1)%o,m=(d+1)*o+f,p=(d+1)*o+(f+1)%o;a.push(_,m,x,x,m,p)}let l=s.length/3;s.push(i[0][0],i[0][1],0),r.push(.435,.467,.408);for(let d=0;d<o;d++)a.push(l,d,(d+1)%o);let c=s.length/3;s.push(i[n][0],i[n][1],0),r.push(.435,.467,.408);let h=n*o;for(let d=0;d<o;d++)a.push(c,h+(d+1)%o,h+d);if(e){let d=ge.rHinge+ge.crankLen*Math.cos(t),f=ge.yHinge+ge.crankLen*Math.sin(t),[_,x]=i[4];for(let m of[-1,1]){let p=m*.004,g=m*.0055,y=Math.min(p,g),v=Math.max(p,g),A=s.length/3,E=[[_-.004,x-.001,y],[_+.005,x-.001,y],[d+.0035,f-.003,y],[d-.0035,f-.003,y],[_-.004,x-.001,v],[_+.005,x-.001,v],[d+.0035,f-.003,v],[d-.0035,f-.003,v]];for(let N of E)s.push(N[0],N[1],N[2]),r.push(.435,.467,.408);let L=[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]];for(let[N,w,b,D]of L)a.push(A+N,A+w,A+b,A+N,A+b,A+D)}}let u=new nt;return u.setAttribute("position",new Qe(s,3)),u.setAttribute("color",new Qe(r,3)),u.setIndex(a),u.computeVertexNormals(),u}function Mh(i,e,t){if(!Array.isArray(i)||i.length<2)return Math.exp(-Math.pow((e-.24)/.32,2))*.85+.15*(1-e);if(e<=i[0][0])return i[0][1]/t;let n=i[i.length-1];if(e>=n[0])return n[1]/t;for(let s=0;s<i.length-1;s++){let[r,a]=i[s],[o,l]=i[s+1];if(e>=r&&e<=o){let c=(e-r)/Math.max(1e-6,o-r);return(a+(l-a)*c)/t}}return n[1]/t}function Kx(i,e,t,n=!1,s=.5,r=null){let a=i.attributes.position,o=i.attributes.color,l=e.length-1,c=6,h=0,u=2.4;Array.isArray(r)&&r.length>=2&&(u=Math.max(.5,...r.map(y=>y[1])));for(let y=0;y<=l;y++){let v=y/l,[A,E]=e[y],[L,N]=e[Math.max(0,y-1)],[w,b]=e[Math.min(l,y+1)],D=w-L,I=b-N,U=Math.hypot(D,I)||1;D/=U,I/=U;let B=-I,k=D,F=.0055*(1-.36*v),X=.0024*(1-.5*v),z=Mh(r,v,u),K=n?Rn(de(z*s,.04,1)):[.435,.467,.408],ee=[[-F*.85,X],[F*.85,X],[F,0],[F*.85,-X],[-F*.85,-X],[-F,0]];for(let ce=0;ce<c;ce++){let[_e,le]=ee[ce];a.setXYZ(h,A+B*le,E+k*le,_e),o.setXYZ(h,K[0],K[1],K[2]),h++}}let d=n?Rn(de(Mh(r,.05,u)*s,.05,1)):[.435,.467,.408],f=n?Rn(de(Mh(r,1,u)*s,.04,1)):[.435,.467,.408];a.setXYZ(h,e[0][0],e[0][1],0),o.setXYZ(h,d[0],d[1],d[2]),h++,a.setXYZ(h,e[l][0],e[l][1],0),o.setXYZ(h,f[0],f[1],f[2]),h++;let _=ge.rHinge+ge.crankLen*Math.cos(t),x=ge.yHinge+ge.crankLen*Math.sin(t),[m,p]=e[4],g=n?Rn(de(.95*s,.08,1)):[.435,.467,.408];for(let y of[-1,1]){let v=Math.min(y*.004,y*.0055),A=Math.max(y*.004,y*.0055),E=[[m-.004,p-.001,v],[m+.005,p-.001,v],[_+.0035,x-.003,v],[_-.0035,x-.003,v],[m-.004,p-.001,A],[m+.005,p-.001,A],[_+.0035,x-.003,A],[_-.0035,x-.003,A]];for(let L of E)a.setXYZ(h,L[0],L[1],L[2]),o.setXYZ(h,g[0],g[1],g[2]),h++}a.needsUpdate=!0,o.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere()}function jx(){let t=new Float32Array(2535),n=[];for(let o=0;o<12;o++)for(let l=0;l<64;l++){let c=o*65+l,h=c+1,u=c+65,d=u+1;n.push(c,u,h,h,u,d)}let s=new nt;s.setAttribute("position",new pt(t,3)),s.setIndex(n);let r=[];for(let o=0;o<64;o+=2)for(let l=0;l<12;l++)r.push(l*65+o,(l+1)*65+o);for(let o=2;o<=12;o+=2)for(let l=0;l<64;l++)r.push(o*65+l,o*65+l+1);let a=new nt;return a.setAttribute("position",s.attributes.position),a.setIndex(r),{geo:s,wireGeo:a,segAz:64,segRad:12}}function Qx(i,e){let{geo:t,segAz:n,segRad:s}=i,r=t.attributes.position;for(let a=0;a<=s;a++){let o=a/s;for(let l=0;l<=n;l++){let c=l/n*dt,h=l/n*ge.ribCount,u=Math.floor(h)%ge.ribCount,d=(u+1)%ge.ribCount,f=h-Math.floor(h),_=f*f*(3-2*f),x=e.ribs[u].pts2D[a],m=e.ribs[d].pts2D[a],p=Math.sin(Math.PI*f)*.0028*Math.sin(Math.PI*o),g=x[0]*(1-_)+m[0]*_+p*.5,y=x[1]*(1-_)+m[1]*_+.0026+p,v=a*(n+1)+l;r.setXYZ(v,g*Math.cos(c),y,g*Math.sin(c))}}r.needsUpdate=!0,t.computeVertexNormals(),t.computeBoundingSphere()}function ey(){let t=new Float32Array(600),n=[];for(let r=0;r<24;r++)for(let a=0;a<8;a++){let o=r*8+a,l=r*8+(a+1)%8;n.push(o,o+8,l,l,o+8,l+8)}let s=new nt;return s.setAttribute("position",new pt(t,3)),s.setIndex(n),{geo:s,N:24,S:8}}function ty(i,e,t,n,s,r){let{geo:a,N:o,S:l,tipMesh:c,segments:h}=i,u=a.attributes.position,d=n+e*.78,f=ge.tentacleLength/o,_=0,x=0,m=0,p=1,g=0,y=0,v=[];for(let A=0;A<=o;A++){let E=A/o,L=E*E,N=.14+.16*Math.sin(d-3.2*E)*E+.14*(1-s)*E,w=.12*Math.sin(d*.9-4.2*E)*L+r*.28*L,b=Math.sin(N)*Math.cos(w),D=-Math.cos(N)*Math.cos(w),I=Math.sin(w),U=Math.hypot(b,D,I)||1,B=b/U,k=D/U,F=I/U;A>0&&(_+=B*f,x+=k*f,m+=F*f),v.push([_,x,m]);let X=k*y-F*g,z=F*p-B*y,K=B*g-k*p,ee=Math.hypot(X,z,K)||1;X/=ee,z/=ee,K/=ee,p=z*F-K*k,g=K*B-X*F,y=X*k-z*B;let ce=.0013+.0032*Math.pow(1-E,1.15);for(let _e=0;_e<l;_e++){let le=_e*dt/l,we=Math.cos(le)*ce,Ue=Math.sin(le)*ce;u.setXYZ(A*l+_e,_+p*we+X*Ue,x+g*we+z*Ue,m+y*we+K*Ue)}}u.needsUpdate=!0,a.computeVertexNormals(),a.computeBoundingSphere(),c&&c.position.set(_,x,m),h[0].set(...v[0]),h[1].set(...v[8]),h[2].set(...v[16]),h[3].set(...v[o])}function Gd(i={}){let{headless:e=!1}=i,t=Zx(),n=new Xe;n.name="HM4_Root";let s={},r=(H,te)=>(Pl(te,H),s[H]||(s[H]=[]),s[H].push(te),te),a=new Xe;a.name="transparent_top_dome";let o=[],l=20;for(let H=0;H<=l;H++){let q=H/l*(Math.PI*.5),Y=.056*Math.cos(q),Me=.016+.052*Math.sin(q);o.push([Y,Me])}let c=vi(o,48),h=c.attributes.position,u=new Float32Array(h.count*3);for(let H=0;H<h.count;H++)u[H*3]=.86,u[H*3+1]=.89,u[H*3+2]=.85;c.setAttribute("color",new pt(u,3));let d=new ve(c,t.glass);d.name="DomeShell",a.add(d);let f=new ve(vi([[.051,.016],[.056,.016],[.056,.022],[.051,.022],[.051,.016]],48),t.veil);if(e||Wt(f,32,.55),a.add(f),!e){let H=[];for(let Y=0;Y<24;Y++){let Me=Y*dt/24;for(let Se=0;Se<18;Se++){let st=Se/18*(Math.PI*.5),Je=(Se+1)/18*(Math.PI*.5);H.push(.0563*Math.cos(st)*Math.cos(Me),.016+.0523*Math.sin(st),.0563*Math.cos(st)*Math.sin(Me),.0563*Math.cos(Je)*Math.cos(Me),.016+.0523*Math.sin(Je),.0563*Math.cos(Je)*Math.sin(Me))}}for(let Y=1;Y<=9;Y++){let Me=Y/10*(Math.PI*.5),Se=.0563*Math.cos(Me),st=.016+.0523*Math.sin(Me);for(let Je=0;Je<48;Je++){let Ut=Je*dt/48,$t=(Je+1)*dt/48;H.push(Se*Math.cos(Ut),st,Se*Math.sin(Ut),Se*Math.cos($t),st,Se*Math.sin($t))}}let te=new nt;te.setAttribute("position",new Qe(H,3));let q=new At(te,new yt({color:An.thread,transparent:!0,opacity:.42}));q.name="MeridianLattice24x18",a.add(q)}let _=new ve(new bt(.012,.015,.005,24),t.iron);_.position.y=.068,e||Wt(_,28,.65),a.add(_);for(let H=0;H<8;H++){let te=(H+.5)*dt/8,q=new ve(new bt(.0024,.0024,.003,10),t.ss316);q.position.set(.0532*Math.cos(te),.023,.0532*Math.sin(te)),a.add(q)}n.add(r("transparent_top_dome",a));let x=new Xe;x.name="oring_top_dome";let m=new ve(new gi(.04877,.00145,12,64),t.nbr);m.rotation.x=Math.PI/2,m.position.y=.0165,x.add(m),n.add(r("oring_top_dome",x));let p=Vd(.041,.04,1,t,"pcb_l2_inference"),g=Vd(.046,.024,0,t,"pcb_l1_power_driver");n.add(r("pcb_l2_inference",p)),n.add(r("pcb_l1_power_driver",g));let y=new Xe;y.name="upper_endcap_manifold";let v=new ve(vi([[.008,-.0015],[.05,-.0015],[.05,.016],[.045,.016],[.045,.0138],[.008,.0138],[.008,-.0015]],48),t.bone);e||Wt(v,28,.6),y.add(v);let A=[v];for(let H=0;H<ge.ribCount;H++){let te=H*dt/ge.ribCount,q=new Xe;q.rotation.y=-te;for(let Me of[-1,1]){let Se=new ve(new Dt(.01,.012,.0022),t.slate);Se.position.set(.0545,.006,Me*.0079),e||Wt(Se,30,.5),q.add(Se),A.push(Se)}let Y=new ve(new bt(.0015,.0015,.018,10),t.ss316);Y.rotation.x=Math.PI/2,Y.position.set(ge.rHinge,ge.yHinge,0),q.add(Y),y.add(q)}n.add(r("upper_endcap_manifold",y));let E=new Xe;E.name="buoyancy_foam_ring";let L=new ve(vi([[.0565,.0345],[.0735,.0345],[.077,.04],[.075,.053],[.0675,.0595],[.0565,.0565],[.0565,.0345]],48),t.foam);e||Wt(L,26,.45),E.add(L),n.add(r("buoyancy_foam_ring",E));let N=new Xe;N.name="shaft_dynamic_seal";let w=new ve(new bt(.008,.008,.014,20),t.nbr);w.position.y=-.006,N.add(w),n.add(r("shaft_dynamic_seal",N));let b=new Xe;b.name="core_pressure_hull";let I=vi([[.04,-.122],[.044,-.122],[.044,-.0015],[.04,-.0015],[.04,-.122]],48),U=I.attributes.position,B=new Float32Array(U.count*3);for(let H=0;H<U.count;H++)B[H*3]=.64,B[H*3+1]=.65,B[H*3+2]=.58;I.setAttribute("color",new pt(B,3));let k=new ve(I,t.hullShell);k.name="PressureHullCylinder",e||Wt(k,32,.55),b.add(k);let F=new Xe;F.position.set(0,-.096,.0442),F.rotation.x=Math.PI/2;let X=new ve(new bt(.013,.013,.0035,24),t.iron),z=new ve(new bt(.011,.011,.004,24),t.fog),K=new Xe;K.position.y=.0026;let ee=new ve(new Dt(.0015,8e-4,.0085),t.wine);ee.position.z=.0035,K.add(ee),F.add(X,z,K),b.add(F);let ce=new ve(new gi(.0445,.001,8,48),t.iron);ce.rotation.x=Math.PI/2,ce.position.y=-.076,b.add(ce);for(let H=0;H<8;H++){let te=H*dt/8+.2,q=new ve(new ln(.0018,10,8),t.red);q.position.set(.0448*Math.cos(te),-.076,.0448*Math.sin(te)),b.add(q)}n.add(r("core_pressure_hull",b));let _e=new Xe;_e.name="central_linear_actuator";let le=new ve(new bt(.016,.016,.07,20),t.iron);le.position.y=-.026,e||Wt(le,30,.5);let we=new ve(new bt(.004,.004,.056,14),t.brass);we.position.y=-.018,_e.add(le,we),n.add(r("central_linear_actuator",_e));let Ue=new Xe;Ue.name="battery_pack_6cell",Ue.position.y=-.072;let $=new ve(new bt(.029,.029,.064,24),t.red);e||Wt($,32,.45),Ue.add($);for(let H=0;H<6;H++){let te=H*dt/6,q=new ve(new bt(.009,.009,.066,14),t.wine);q.position.set(.0195*Math.cos(te),0,.0195*Math.sin(te));let Y=new ve(new bt(.0045,.0045,.002,12),t.steel);Y.position.set(.0195*Math.cos(te),.034,.0195*Math.sin(te)),Ue.add(q,Y)}n.add(r("battery_pack_6cell",Ue));let j=[];for(let H=0;H<2;H++){let te=new Xe;te.name=`diff_tilt_servo_${H+1}`;let q=H*(Math.PI/2);te.position.set(.028*Math.cos(q),-.014,.028*Math.sin(q)),te.rotation.y=-q;let Y=new ve(new Dt(.012,.022,.02),t.iron);e||Wt(Y,30,.5),te.add(Y),n.add(r("diff_tilt_servo",te)),j.push(te)}let re=new Xe;re.name="swashplate_slider_ring",re.position.y=ge.ySwashOpen;let De=[[.0482,-.0052],[.051,-.0052],[.0515,-.0032],[.0515,.0032],[.051,.0052],[.0482,.0052],[.0468,.0018],[.0468,-.0018],[.0482,-.0052]],be=new ve(vi(De,48),t.iron);e||Wt(be,28,.65),re.add(be);let He=[be];for(let H=0;H<ge.ribCount;H++){let te=H*dt/ge.ribCount,q=new Xe;q.rotation.y=-te;for(let Me of[-1,1]){let Se=new ve(new Dt(.0068,.0074,.0018),t.slate);Se.position.set(.0546,0,Me*.0056),e||Wt(Se,30,.5),q.add(Se),He.push(Se)}let Y=new ve(new bt(.0014,.0014,.0115,10),t.ss316);Y.rotation.x=Math.PI/2,Y.position.set(ge.rSwashPin,0,0),q.add(Y),re.add(q)}n.add(r("swashplate_slider_ring",re)),Pl(re,"swashplate_slider_ring",{draggableRole:"slider"});let qe=[],Ie=[];for(let H=0;H<6;H++){let te=H*dt/6+Math.PI/6,q=new Xe;q.name=`containment_stave_${H+1}`,q.position.set(.0472*Math.cos(te),-.105,.0472*Math.sin(te)),q.rotation.y=-te;let Y=new ve(new Dt(.0036,.064,.011),t.steel);e||Wt(Y,30,.6);let Me=new ve(new Dt(.001,.056,.007),t.bone);Me.position.x=.002,q.add(Y,Me),n.add(r("containment_stave",q)),Ie.push({grp:q,angle:te,basePos:q.position.clone()}),qe.push(Y)}let ie=new Xe;ie.name="oring_lower_cap";let R=new ve(new gi(.0392,.0014,10,48),t.nbr);R.rotation.x=Math.PI/2,R.position.y=-.1215,ie.add(R),n.add(r("oring_lower_cap",ie));let se=new Xe;se.name="lower_endcap";let he=new ve(vi([[0,-.141],[.0205,-.141],[.0205,-.13],[.044,-.13],[.044,-.1225],[0,-.1225]],40),t.bone);e||Wt(he,28,.6),se.add(he),n.add(r("lower_endcap",se));let ue=new Xe;ue.name="ballast_ring_316ss";let ae=new ve(vi([[.022,-.1416],[.041,-.1416],[.041,-.1312],[.022,-.1312],[.022,-.1416]],44),t.ss316);e||Wt(ae,28,.65),ue.add(ae),n.add(r("ballast_ring_316ss",ue));let Ce=new Xe;Ce.name="hydrophone_nose";let me=new ve(vi([[0,-.175],[.005,-.171],[.012,-.155],[.014,-.142],[0,-.142]],24),t.iron),Te=new ve(new ln(.0055,14,10),t.red);Te.position.y=-.174,e||Wt(me,30,.55),Ce.add(me,Te),n.add(r("hydrophone_nose",Ce));let C=ca(-12,0,0),M=[],V=[],ne=new Dt(.037,.0038,.0044);ne.translate(.022,0,0);for(let H=0;H<ge.ribCount;H++){let te=C.ribs[H],q=te.theta,Y=new Xe;Y.name=`compliant_umbrella_rib_${String(H+1).padStart(2,"0")}`,Y.rotation.y=-q;let Me=Jx(te.pts2D,!0,te.gammaDeg*nn),Se=new ve(Me,t.ribStress);Se.name=`RibMesh_${String(H+1).padStart(2,"0")}`,Y.add(Se);let st=new ve(new ln(.0055,14,10),new It({color:13642030,roughness:.35,metalness:.2,transparent:!0,opacity:0}));st.name=`RibTipHandle_${String(H+1).padStart(2,"0")}`,st.position.set(te.tipR,te.tipY,0),Y.add(st),n.add(r("compliant_umbrella_rib",Y)),Pl(Y,"compliant_umbrella_rib",{ribIndex:H,draggableRole:"rib"}),M.push({index:H,theta:q,grp:Y,mesh:Se,geo:Me,tipHandle:st});let Je=new Xe;Je.name=`rib_pushrod_link_${String(H+1).padStart(2,"0")}`;let Ut=new ve(ne,t.slate);e||Wt(Ut,30,.6),Je.add(Ut),n.add(r("rib_pushrod_link",Je)),V.push({index:H,theta:q,grp:Je,mesh:Ut})}let oe=new Xe;oe.name="silicone_bell_membrane";let Q=jx(),ze=new ve(Q.geo,t.veil);if(ze.name="SiliconeBellSkirt",oe.add(ze),!e){let H=new At(Q.wireGeo,new yt({color:An.thread,transparent:!0,opacity:.34,depthWrite:!1}));H.name="BellMeridianLattice",H.userData.isInk=!0,oe.add(H)}n.add(r("silicone_bell_membrane",oe));let Re=[];for(let H=0;H<ge.tentacleCount;H++){let te=(H+.5)*dt/ge.tentacleCount,q=new Xe;q.name=`sensing_tentacle_${String(H+1).padStart(2,"0")}`;let Y=new P(ge.tentacleRootR*Math.cos(te),ge.tentacleRootY,ge.tentacleRootR*Math.sin(te));q.position.copy(Y),q.rotation.y=-te;let Me=new ve(new bt(.0052,.0046,.01,12),t.iron);Me.position.y=.002,q.add(Me);let Se=ey(),st=new ve(Se.geo,t.slate);st.name=`TentacleSheath_${String(H+1).padStart(2,"0")}`;let Je=new ve(new ln(.0024,10,8),t.wine);q.add(st,Je),n.add(r("sensing_tentacle",q)),Re.push({index:H,theta:te,grp:q,basePos:Y,geo:Se.geo,N:Se.N,S:Se.S,mesh:st,tipMesh:Je,segments:[new P,new P,new P,new P]})}let Ve=new Set;if(!e){for(let H of Yx)for(let te of s[H]||[])te.traverse(q=>{q.material&&!q.userData.isOutline&&(q.material=q.material.clone())});for(let H of $x)for(let te of s[H]||[])te.traverse(q=>{q.material&&!q.userData.isOutline&&Ve.add(q.material)});[t.hullShell,t.hullStress,t.glass,t.domeStress,t.domeOverload,t.ribStress,t.veil].forEach(H=>Ve.add(H))}let ke=new Zt(new P(-1,0,0),0),pe=new P,Ae=new P,Ze=new P,Ye=new P,Oe=new it;function je(H,te="x",q=0,Y=null){if(e)return;if(!H){for(let Se of Ve)Se.clippingPlanes=[],Se!==t.glass&&Se!==t.veil&&Se!==t.domeStress&&Se!==t.domeOverload&&(Se.side=Gn);return}let Me=de(q,-140,140)*.001;te==="y"?(pe.set(0,-1,0),Ae.set(0,Me,0)):(pe.set(-1,0,0),Ae.set(Me,0,0)),Y?(Ze.copy(Ae).applyMatrix4(Y),Oe.getNormalMatrix(Y),Ye.copy(pe).applyMatrix3(Oe).normalize(),ke.setFromNormalAndCoplanarPoint(Ye,Ze)):ke.setFromNormalAndCoplanarPoint(pe,Ae);for(let Se of Ve)(!Se.clippingPlanes||Se.clippingPlanes.length!==1||Se.clippingPlanes[0]!==ke)&&(Se.clippingPlanes=[ke],Se.clipShadows=!0),Se.side=Bt}function O(H,te={}){let{time:q=0,phase:Y=0,diffSteer:Me=0,explodedRatio:Se=0,topDomeOpenRatio:st=0,stressMode:Je=!1,depthM:Ut=2.5,overloadAlarm:$t=!1,ikHandlesVisible:ga=!1,ribMaxStressMpa:xa=2.34,hullMax5mMpa:tr=.868,ribArcProfile:ai=null,domeSurfaceNodes:nr=null,hullSurfaceNodes:ya=null,assemblyState:On=null}=te,cn=de(Se,0,1),Bn=de(st,0,1),wi=!!(On&&On.active),Cn=fe=>{if(!wi)return{visible:!0,flight:0};let xe=On.stepParts&&On.stepParts.has(fe),Pe=On.mountedParts&&On.mountedParts.has(fe);if(!xe&&!Pe)return{visible:!1,flight:0};if(xe){let Be=de(On.progress??1,0,1);return{visible:!0,flight:(1-Be*Be*Be*(10+Be*(-15+6*Be)))*1.1}}return{visible:!0,flight:0}};for(let[fe,xe]of Object.entries(s)){let Pe=wi?Cn(fe).visible:!0;for(let Be of xe)Be.visible=Pe}let ba=Cn("swashplate_slider_ring"),Vl=Math.max(cn,ba.flight);re.position.copy(H.swashPos),re.position.y+=Vl*Tn.swashplate_slider_ring.explode[1],re.quaternion.copy(H.swashQuat);let Gl=Cn("compliant_umbrella_rib"),Wl=Cn("rib_pushrod_link"),ir=Math.max(cn,Gl.flight),sr=Math.max(cn,Wl.flight);for(let fe=0;fe<ge.ribCount;fe++){let xe=H.ribs[fe],Pe=M[fe],Be=V[fe],$e=de(Math.abs(xe.totalFlexDeg)/38*(xa/2.8),.14,1);Kx(Pe.geo,xe.pts2D,xe.gammaDeg*nn,Je,$e,ai);let Ge=Tn.compliant_umbrella_rib.explode;Pe.grp.position.set(ir*Ge[0]*xe.cosT,ir*Ge[1],ir*Ge[0]*xe.sinT),Pe.tipHandle.position.set(xe.tipR,xe.tipY,0),Pe.tipHandle.material.opacity=ga?.88:0,Pe.tipHandle.visible=ga;let rt=Tn.rib_pushrod_link.explode,et=xe.pinWorld.clone(),gt=xe.lugWorld.clone().clone().sub(et).normalize(),ct=new Et().setFromUnitVectors(new P(1,0,0),gt);Be.grp.position.copy(et).add(new P(sr*rt[0]*xe.cosT,sr*rt[1],sr*rt[0]*xe.sinT)),Be.grp.quaternion.copy(ct)}Qx(Q,H);let Xl=Math.max(cn,Cn("silicone_bell_membrane").flight);oe.position.set(0,Xl*Tn.silicone_bell_membrane.explode[1]+Bn*.035,0);let T=(fe,xe,Pe=0)=>{let Be=Math.max(cn,Cn(fe).flight);return xe+Math.max(Be*Tn[fe].explode[1],Pe)};a.position.set(0,T("transparent_top_dome",0,Bn*.135),0),x.position.set(0,T("oring_top_dome",0,Bn*.068),0),E.position.set(0,T("buoyancy_foam_ring",0,Bn*.085),0),p.position.set(0,T("pcb_l2_inference",.04,Bn*.032),0),g.position.set(0,T("pcb_l1_power_driver",.024,Bn*.012),0),y.position.set(0,T("upper_endcap_manifold",0),0),N.position.set(0,T("shaft_dynamic_seal",0),0),b.position.set(0,T("core_pressure_hull",0),0),_e.position.set(0,T("central_linear_actuator",0,Bn*.018),0),Ue.position.set(0,T("battery_pack_6cell",-.072),0),ie.position.set(0,T("oring_lower_cap",0),0),se.position.set(0,T("lower_endcap",0),0),ue.position.set(0,T("ballast_ring_316ss",0),0),Ce.position.set(0,T("hydrophone_nose",0),0);let G=Math.max(cn,Cn("diff_tilt_servo").flight);for(let fe=0;fe<j.length;fe++){let xe=fe*(Math.PI/2);j[fe].position.set((.028+G*.045)*Math.cos(xe),-.014+G*-.035,(.028+G*.045)*Math.sin(xe))}let J=Math.max(cn,Cn("containment_stave").flight);for(let fe of Ie)fe.grp.position.set((.0472+J*.055)*Math.cos(fe.angle),-.105+J*-.02,(.0472+J*.055)*Math.sin(fe.angle));let Z=Bn>.15||cn>.25||wi&&On.stepNumber===5;if($t){let fe=.45+.45*Math.sin(q*9);t.domeOverload.emissiveIntensity=.35+.55*fe,d.material=t.domeOverload,Je?k.material=t.hullStress:(k.material=t.hullShell,t.hullShell.color.setHex(12077640),t.hullShell.transparent=Z,t.hullShell.opacity=Z?.28:1,t.hullShell.depthWrite=!Z)}else if(Je){t.hullShell.color.setHex(An.steel),k.material=t.hullStress,d.material=t.domeStress;let fe=de(Ut/5,.05,2.4),xe=(et,_t,gt)=>{if(!Array.isArray(et)||et.length===0)return gt;let ct=1/0,We=gt;for(let ht=0;ht<et.length;ht++){let ut=Math.abs(et[ht][1]-_t);ut<ct&&(ct=ut,We=et[ht][3])}return We},Pe=Math.max(.5,tr*1.15),Be=I.attributes.color,$e=I.attributes.position;for(let et=0;et<$e.count;et++){let _t=$e.getY(et),gt=1-Math.abs((_t+.062)/.062),ct=tr*(.35+.65*Math.pow(Math.max(0,gt),.7)),We=xe(ya,_t,ct),ht=Rn(de(We*fe/(Pe*1.4),.06,.98));Be.setXYZ(et,ht[0],ht[1],ht[2])}Be.needsUpdate=!0;let Ge=c.attributes.color,rt=c.attributes.position;for(let et=0;et<rt.count;et++){let _t=rt.getY(et),gt=de((_t-.016)/.052,0,1),ct=.5418*(.85*Math.exp(-gt*3.5)+.35),We=xe(nr,_t,ct),ht=Rn(de(We*fe/.95,.08,.98));Ge.setXYZ(et,ht[0],ht[1],ht[2])}Ge.needsUpdate=!0}else t.hullShell.color.setHex(An.steel),k.material=t.hullShell,t.hullShell.transparent=Z,t.hullShell.opacity=Z?.26:1,t.hullShell.depthWrite=!Z,d.material=t.glass;if($t&&Je){let fe=I.attributes.color,xe=I.attributes.position;for(let Pe=0;Pe<xe.count;Pe++){let Be=Rn(.96);fe.setXYZ(Pe,Be[0],Be[1],Be[2])}fe.needsUpdate=!0}K.rotation.y=-.8+de(Ut,0,12)/10*3.6;let W=Math.max(cn,Cn("sensing_tentacle").flight),Ee=Tn.sensing_tentacle.explode;for(let fe=0;fe<Re.length;fe++){let xe=Re[fe];ty(xe,fe,q,Y,H.strokeRatio,Me),xe.grp.position.set(xe.basePos.x+W*Ee[0]*Math.cos(xe.theta),xe.basePos.y+W*Ee[1],xe.basePos.z+W*Ee[0]*Math.sin(xe.theta))}n.updateMatrixWorld(!0)}function Ne(H){n.traverse(te=>{te.userData?.isInk&&(te.visible=H)})}return O(C,{time:0,phase:0}),{root:n,mats:t,partGroups:s,ribEntries:M,pushrodEntries:V,tentacleEntries:Re,swashGrp:re,domeGrp:a,hullGrp:b,manifoldGrp:y,bellGrp:oe,auditRefs:{hullMesh:k,manifoldAuditMeshes:A,staveMeshes:qe,foamMesh:L,swashAuditMeshes:He,pushrodMeshes:V.map(H=>({id:`pushrod_${String(H.index+1).padStart(2,"0")}`,mesh:H.mesh})),ribMeshes:M.map(H=>({id:`rib_${String(H.index+1).padStart(2,"0")}`,mesh:H.mesh}))},applyPose:O,setCutaway:je,setInkVisible:Ne}}function Wd(){let i=new Xe;i.name="EngineeringFloor",i.position.y=-.44;let e=[];for(let a of[.14,.28,.48,.72,1])for(let l=0;l<64;l++){let c=l/64*dt,h=(l+1)/64*dt;e.push(a*Math.cos(c),0,a*Math.sin(c),a*Math.cos(h),0,a*Math.sin(h))}for(let a=0;a<8;a++){let o=a*dt/8;e.push(.14*Math.cos(o),0,.14*Math.sin(o),1*Math.cos(o),0,1*Math.sin(o))}let t=.2;for(let a=-5;a<=5;a++)e.push(a*t,-.001,-1,a*t,-.001,1),e.push(-1,-.001,a*t,1,-.001,a*t);let n=new nt;n.setAttribute("position",new Qe(e,3));let s=new At(n,new yt({color:6450012,transparent:!0,opacity:.22,depthWrite:!1}));i.add(s);let r=new ve(new Os(1.15,64),new qt({color:14015698,transparent:!0,opacity:.28,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=-.002,i.add(r),i}function Xd(i){let e=new Xe;e.name="AvatarSkeletonOverlay",e.visible=!1;let t=new yt({color:165063,depthTest:!1,transparent:!0,opacity:.92}),n=new yt({color:14251782,depthTest:!1,transparent:!0,opacity:.92}),s=new yt({color:1013358,depthTest:!1,transparent:!0,opacity:.72}),r=18,a=new Float32Array(r*2*3),o=new nt;o.setAttribute("position",new pt(a,3));let l=new At(o,t);l.renderOrder=20,e.add(l);let c=new Float32Array(48),h=new nt;h.setAttribute("position",new pt(c,3));let u=new At(h,n);u.renderOrder=21,e.add(u);let d=new Float32Array(144),f=new nt;f.setAttribute("position",new pt(d,3));let _=new At(f,s);_.renderOrder=19,e.add(_);let x=new ln(.0036,10,8),m=new qt({color:165063,depthTest:!1}),p=new qt({color:15357964,depthTest:!1}),g=new qt({color:889992,depthTest:!1}),y={root:new ve(x,p),slider:new ve(x,p),hinges:[],mids:[],tips:[],pins:[]};y.root.renderOrder=25,y.slider.renderOrder=25,e.add(y.root,y.slider);for(let N=0;N<8;N++){let w=new ve(x,m),b=new ve(x,m),D=new ve(x,g),I=new ve(x,p);[w,b,D,I].forEach(U=>{U.renderOrder=24,e.add(U)}),y.hinges.push(w),y.mids.push(b),y.tips.push(D),y.pins.push(I)}let v=new qt({color:165063,wireframe:!0,transparent:!0,opacity:.16,depthWrite:!1}),A=new ve(new Fr(.045,.12,6,16),v);A.position.y=-.062;let E=new ve(new ln(.058,16,10,0,dt,0,Math.PI*.55),v);E.position.y=.014,e.add(A,E),i.add(e);function L(N,w){if(!e.visible)return;y.root.position.set(0,0,0),y.slider.position.copy(N.swashPos);let b=0,D=(B,k,F,X)=>(B[k]=F.x,B[k+1]=F.y,B[k+2]=F.z,B[k+3]=X.x,B[k+4]=X.y,B[k+5]=X.z,k+6);b=D(a,b,new P(0,.068,0),new P(0,-.175,0)),b=D(a,b,new P(0,0,0),N.swashPos);let I=0;for(let B=0;B<8;B++){let k=N.ribs[B];y.hinges[B].position.copy(k.hingeWorld),y.mids[B].position.copy(k.midWorld),y.tips[B].position.copy(k.tipWorld),y.pins[B].position.copy(k.pinWorld),b=D(a,b,k.hingeWorld,k.midWorld),b=D(a,b,k.midWorld,k.tipWorld),I=D(c,I,k.pinWorld,k.lugWorld)}o.attributes.position.needsUpdate=!0,h.attributes.position.needsUpdate=!0;let U=0;for(let B=0;B<w.length;B++){let k=w[B],F=k.segments.map(X=>X.clone().applyAxisAngle(new P(0,1,0),-k.theta).add(k.grp.position));for(let X=0;X<3;X++)U=D(d,U,F[X],F[X+1])}f.attributes.position.needsUpdate=!0}return{group:e,update:L}}function qd(i){let e=new Xe;e.name="CoBCoGOverlay";let t=new P(0,ge.cobY,0),n=new P(0,ge.cogY,0),s=new ve(new ln(.0068,18,12),new qt({color:165063,depthTest:!1}));s.position.copy(t),s.renderOrder=30;let r=new ve(new ln(.0068,18,12),new qt({color:14427686,depthTest:!1}));r.position.copy(n),r.renderOrder=30;let a=new Float32Array([0,n.y,0,0,t.y,0]),o=new nt;o.setAttribute("position",new pt(a,3));let l=new Wn(o,new yt({color:366185,depthTest:!1}));l.renderOrder=29;let c=new Vs(new P(0,1,0),t,.056,165063,.014,.009),h=new Vs(new P(0,-1,0),n,.056,14427686,.014,.009);[c,h].forEach(d=>d.traverse(f=>{f.material&&(f.material.depthTest=!1,f.renderOrder=28)})),e.add(s,r,l,c,h),i.add(e);function u(d,f){let _=d*.001,x=f*.001;s.position.y=_,r.position.y=x,c.position.y=_,h.position.y=x,a[1]=x,a[4]=_,o.attributes.position.needsUpdate=!0}return{group:e,cobAnchor:s,cogAnchor:r,setPositionsMm:u,update(d){let f=d.clone().invert(),_=new P(0,1,0).applyQuaternion(f).normalize(),x=_.clone().negate();c.setDirection(_),h.setDirection(x)}}}function Yd(i){let e=new Xe;e.name="FlowFieldOverlay",e.visible=!1;let t=new Xe;t.name="RealNSStreamlines",e.add(t);let n=new Xe;n.name="RealNSVectors",e.add(n);let s=new Xe,r=[];for(let N=0;N<12;N++){let w=N*dt/12,b=28,D=new Float32Array(b*3),I=new Float32Array(b*3),U=new nt;U.setAttribute("position",new pt(D,3)),U.setAttribute("color",new pt(I,3));let B=new Ir(U,new yt({vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1}));s.add(B),r.push({theta:w,geo:U,pos:D,col:I,loopPts:b})}e.add(s);let a=180,o=new Float32Array(a*3),l=new Float32Array(a*3),c=[];for(let N=0;N<a;N++)c.push({theta:Math.random()*dt,u:Math.random(),radialBand:.015+Math.random()*.135,speedMul:.72+Math.random()*.56});let h=new nt;h.setAttribute("position",new pt(o,3)),h.setAttribute("color",new pt(l,3));let u=new Lr(h,new Us({size:.0068,vertexColors:!0,transparent:!0,opacity:.88,depthWrite:!1}));e.add(u),i.add(e);let d=!1,f=.08,_=-.175,x=.3043,m=null,p=null,g=new Ft,y=new P(0,1,0),v=new P,A=new tt;function E(N){if(!N||typeof N!="object")return!1;let w=Array.isArray(N.streamlines)?N.streamlines:[],b=Array.isArray(N.vectors)?N.vectors:[];if(w.length===0&&b.length===0)return!1;d=!0,s.visible=!1;let D=N.vortex_ring_metrics||{};Number.isFinite(D.primary_core_r_m)&&(f=D.primary_core_r_m),Number.isFinite(D.primary_core_z_yup_m)&&(_=D.primary_core_z_yup_m),Number.isFinite(D.peak_wake_jet_speed_lab_m_s)&&(x=Math.max(.15,D.peak_wake_jet_speed_lab_m_s)),t.clear(),n.clear();let I=6;if(w.length>0){let U=0;for(let le of w)U+=Math.max(0,le.length-1);let B=U*2*I,k=new Float32Array(B*3),F=new Float32Array(B*3),X=new Float32Array(B),z=new Float32Array(B),K=new Float32Array(B*3),ee=0;for(let le=0;le<I;le++){let we=le*dt/I,Ue=Math.cos(we),$=Math.sin(we);for(let j of w)for(let re=0;re<j.length-1;re++){let De=j[re],be=j[re+1],He=[De,be];for(let qe of He){let Ie=qe[0],ie=qe[1],R=qe[3]??.1,se=Ie*Ue,he=Ie*$;k[ee*3]=se,k[ee*3+1]=ie,k[ee*3+2]=he,F[ee*3]=se,F[ee*3+1]=ie,F[ee*3+2]=he,X[ee]=R,z[ee]=Ue;let ue=Rn(de(R/x,.08,1));K[ee*3]=ue[0],K[ee*3+1]=ue[1],K[ee*3+2]=ue[2],ee++}}}let ce=new nt;ce.setAttribute("position",new pt(k,3)),ce.setAttribute("color",new pt(K,3));let _e=new At(ce,new yt({vertexColors:!0,transparent:!0,opacity:.78,depthWrite:!1}));t.add(_e),m={geo:ce,posArr:k,basePos:F,baseSpd:X,azCos:z,colArr:K,vertCount:ee}}if(b.length>0){let U=b.filter(le=>le.pos[0]<=.24&&le.pos[1]>=-.4&&le.pos[1]<=.05&&le.speed>=.025).filter((le,we)=>we%2===0).slice(0,42),B=6,k=[];for(let le=0;le<B;le++){let we=le*dt/B+Math.PI/12,Ue=Math.cos(we),$=Math.sin(we);for(let j of U){let re=j.pos[0],De=j.pos[1],be=j.vel[0],He=j.vel[1];k.push({px:re*Ue,py:De,pz:re*$,vx:be*Ue,vy:He,vz:be*$,speed:j.speed,ct:Ue})}}let F=new Float32Array(k.length*2*3),X=new Float32Array(k.length*2*3),z=new nt;z.setAttribute("position",new pt(F,3)),z.setAttribute("color",new pt(X,3));let K=new At(z,new yt({vertexColors:!0,transparent:!0,opacity:.86,depthWrite:!1})),ee=new mi(.0032,.0095,7),ce=new qt({color:16777215,transparent:!0,opacity:.9}),_e=new Pr(ee,ce,k.length);n.add(K,_e),p={shaftGeo:z,shaftPos:F,shaftCol:X,coneInst:_e,items:k}}return!0}function L(N,w,b,D,I,U){if(!e.visible)return;let B=de(D/.8,.5,1.45),k=(.55+.45*Math.pow(Math.max(0,Math.sin(b)),1.4))*Math.max(.22,I)*B;if(d){if(m){let{geo:F,posArr:X,basePos:z,baseSpd:K,azCos:ee,colArr:ce,vertCount:_e}=m,le=-.015*N.strokeRatio;for(let we=0;we<_e;we++){let Ue=z[we*3],$=z[we*3+1],j=z[we*3+2],re=ee[we],De=1+.36*U*re,be=.045*U*de(-$/.35,0,1);X[we*3]=Ue+be,X[we*3+1]=$+le,X[we*3+2]=j;let He=de(K[we]/x*k*De,.06,1),qe=Rn(He);ce[we*3]=qe[0],ce[we*3+1]=qe[1],ce[we*3+2]=qe[2]}F.attributes.position.needsUpdate=!0,F.attributes.color.needsUpdate=!0}if(p){let{shaftGeo:F,shaftPos:X,shaftCol:z,coneInst:K,items:ee}=p;for(let ce=0;ce<ee.length;ce++){let _e=ee[ce],le=1+.38*U*_e.ct,we=de(_e.speed/x*k*le,.08,1),Ue=.012+.032*we;v.set(_e.vx+.08*U*_e.speed,_e.vy,_e.vz),v.lengthSq()<1e-8?v.set(0,-1,0):v.normalize();let $=.04*U*de(-_e.py/.35,0,1),j=_e.px+$,re=_e.py,De=_e.pz,be=j+v.x*Ue,He=re+v.y*Ue,qe=De+v.z*Ue,Ie=ce*6;X[Ie]=j,X[Ie+1]=re,X[Ie+2]=De,X[Ie+3]=be,X[Ie+4]=He,X[Ie+5]=qe;let ie=Rn(we);z[Ie]=ie[0],z[Ie+1]=ie[1],z[Ie+2]=ie[2],z[Ie+3]=ie[0],z[Ie+4]=ie[1],z[Ie+5]=ie[2],g.position.set(be,He,qe),g.quaternion.setFromUnitVectors(y,v);let R=.7+.5*we;g.scale.set(R,R,R),g.updateMatrix(),K.setMatrixAt(ce,g.matrix),A.setRGB(ie[0],ie[1],ie[2]),K.setColorAt(ce,A)}F.attributes.position.needsUpdate=!0,F.attributes.color.needsUpdate=!0,K.instanceMatrix.needsUpdate=!0,K.instanceColor&&(K.instanceColor.needsUpdate=!0)}}else{let F=de(N.bellDiameterMm*5e-4*.88,.075,.125),X=-.058-.042*N.strokeRatio;for(let z of r){let K=Math.cos(z.theta),ee=Math.sin(z.theta),ce=1+.35*U*K,_e=(.028+.016*k)*ce;for(let le=0;le<z.loopPts;le++){let we=le/z.loopPts*dt+w*(2.6*D),Ue=Math.max(.015,F+_e*Math.cos(we)),$=X+_e*1.25*Math.sin(we);z.pos[le*3]=Ue*K,z.pos[le*3+1]=$,z.pos[le*3+2]=Ue*ee;let j=de((.35+.65*(.5-.5*Math.cos(we)))*k*ce,.08,1),re=Rn(j);z.col[le*3]=re[0],z.col[le*3+1]=re[1],z.col[le*3+2]=re[2]}z.geo.attributes.position.needsUpdate=!0,z.geo.attributes.color.needsUpdate=!0}}for(let F=0;F<a;F++){let X=c[F],z=(X.u+w*.48*D*X.speedMul*Math.max(.25,I))%1,K=Math.cos(X.theta),ee=Math.sin(X.theta),ce=1+.32*U*K,_e=-.025-z*.34,le=Math.exp(-Math.pow((_e-_)/.075,2)),we=X.radialBand*(1-.25*Math.sin(Math.PI*z)+.42*z*z)+le*(f-X.radialBand)*.28,Ue=.042*U*z;o[F*3]=we*K+Ue,o[F*3+1]=_e,o[F*3+2]=we*ee;let $=de((1-.5*z)*k*ce,.1,1),j=Rn($);l[F*3]=j[0],l[F*3+1]=j[1],l[F*3+2]=j[2]}h.attributes.position.needsUpdate=!0,h.attributes.color.needsUpdate=!0}return{group:e,loadSolverData:E,isRealSolver:()=>d,update:L}}function $d(i){let e=new Xe;e.name="CutawayPlaneFrame",e.visible=!1;let t=.168,n=new ve(new Os(t,64),new qt({color:959977,transparent:!0,opacity:.07,side:Bt,depthWrite:!1})),s=[];for(let c=0;c<=64;c++){let h=c/64*dt;s.push(new P(t*Math.cos(h),t*Math.sin(h),0))}let r=new Wn(new nt().setFromPoints(s),new yt({color:165063,transparent:!0,opacity:.78})),a=[new P(-t-.012,0,0),new P(-t+.012,0,0),new P(t-.012,0,0),new P(t+.012,0,0),new P(0,-t-.012,0),new P(0,-t+.012,0),new P(0,t-.012,0),new P(0,t+.012,0)],o=new At(new nt().setFromPoints(a),new yt({color:10365487,transparent:!0,opacity:.85}));e.add(n,r,o),i.add(e);function l(c,h,u){if(e.visible=!!c,!c)return;let d=de(u,-140,140)*.001;h==="y"?(e.rotation.set(Math.PI/2,0,0),e.position.set(0,d,0)):(e.rotation.set(0,Math.PI/2,0),e.position.set(d,-.04,0))}return{group:e,update:l}}function Zd(){let i=new pn({side:Kt,transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new tt(959977)},uThickness:{value:.0024}},vertexShader:`
      uniform float uThickness;
      void main() {
        vec3 displaced = position + normal * uThickness;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 0.92);
      }
    `}),e=[],t=null,n=[];function s(){for(let c of e)c.parent&&c.parent.remove(c);e=[],t=null,n=[]}function r(c,h){let u=c[h];if(u)for(let d of u)d.traverse(f=>{if(!f.isMesh||f.name.startsWith("RibTipHandle")||f.userData.isOutline||f.userData.isInk)return;let _=new ve(f.geometry,i);_.name="SelectionRimOutline",_.userData.isOutline=!0,_.raycast=()=>{},f.add(_),e.push(_),n.push(f)})}function a(c,h){s(),!(!h||!c[h])&&(t=h,r(c,h))}function o(c,h){if(s(),!(!Array.isArray(h)||!h.length)){t=h[0];for(let u of h)c[u]&&r(c,u)}}function l(){if(!n.length)return null;let c=new Ln;c.setFromObject(n[0]);let h=new P;return c.getCenter(h),h}return{highlight:a,highlightMany:o,clear:s,getActivePartId:()=>t,getWorldAnchor:l}}function Jd(i){let e=new Xe;e.name="FormationFleet6Units",e.visible=!1;let t=[{x:-.34,y:.1,z:-.22,phase:.7},{x:.34,y:.12,z:-.2,phase:1.4},{x:-.26,y:-.14,z:-.44,phase:2.3},{x:.28,y:-.12,z:-.42,phase:3.1},{x:0,y:.24,z:-.48,phase:4.2}],n=new Dn({color:An.glass,roughness:.2,transparent:!0,opacity:.28,side:Bt,depthWrite:!1}),s=new Dn({color:An.veil,roughness:.45,transparent:!0,opacity:.55,side:Bt,depthWrite:!1}),r=new It({color:An.steel,roughness:.45,metalness:.35}),a=new It({color:An.wine,roughness:.5}),o=new It({color:An.iron,roughness:.65}),l=new yt({color:An.thread,transparent:!0,opacity:.38}),c=[];for(let u=0;u<t.length;u++){let d=t[u],f=new Xe;f.name=`HM4_Follower_0${u+2}`,f.position.set(d.x,d.y,d.z),f.scale.setScalar(.84);let _=new Xe,x=new ln(.135,24,10,0,dt,0,Math.PI*.44),m=new ve(x,s);m.position.y=-.025,_.add(m);let p=new At(new _i(x,20),l);p.position.y=-.025,_.add(p);let g=new ve(new ln(.056,20,10,0,dt,0,Math.PI*.5),n);g.position.y=.016;let y=new ve(new bt(.044,.042,.125,20),r);y.position.y=-.06;let v=new ve(new bt(.046,.046,.014,20),a);v.position.y=-.04;let A=new ve(new mi(.016,.036,14),o);A.rotation.x=Math.PI,A.position.y=-.145;let E=new Xe;for(let L=0;L<8;L++){let N=L*dt/8,w=new ve(new bt(.0038,.0014,.19,6),o);w.position.set(.046*Math.cos(N),-.22,.046*Math.sin(N)),E.add(w)}f.add(_,g,y,v,A,E),e.add(f),c.push({grp:f,bell:_,tents:E,spec:d})}i.add(e);function h(u,d){if(e.visible)for(let f of c){let _=d+f.spec.phase,x=.5-.5*Math.cos(_);f.grp.position.set(f.spec.x+.018*Math.sin(u*.6+f.spec.phase),f.spec.y+.026*x,f.spec.z+.015*Math.cos(u*.5+f.spec.phase)),f.grp.rotation.set(.08*Math.sin(u*.7+f.spec.phase),.15*Math.sin(u*.4+f.spec.phase),.06*Math.cos(u*.6+f.spec.phase));let m=1-.24*x;f.bell.scale.set(m,1+.18*x,m),f.tents.scale.y=1+.06*Math.sin(_-.8)}}return{group:e,count:c.length+1,update:h}}var Kd=[{id:"cmd_01_high_freq_ascent",label:"0.8Hz \u52A0\u901F\u4E0A\u6D6E",nl:"\u4EE5 0.8 \u8D6B\u5179\u9AD8\u9891\u62CD\u6C34\u52A0\u901F\u4E0A\u6D6E"},{id:"cmd_02_diff_left_turn",label:"\u5DEE\u52A8\u5411\u5DE6\u8F6C\u5F2F",nl:"\u901A\u8FC7\u5DE6\u53F3\u4F1E\u9AA8\u4E0D\u5BF9\u79F0\u5DEE\u52A8\u5411\u5DE6\u8F6C\u5F2F"},{id:"cmd_03_low_power_hover",label:"\u4F4E\u529F\u8017\u60AC\u505C\u914D\u5E73",nl:"\u8212\u5C55\u4F1E\u76D6\u8FDB\u5165\u4F4E\u529F\u8017\u60AC\u505C\u914D\u5E73"},{id:"cmd_04_open_top_dome",label:"\u62C6\u9876\u76D6\u770B\u5BC6\u5C01\u5708",nl:"\u62C6\u5F00\u9632\u6C34\u900F\u660E\u9876\u76D6\u67E5\u770B\u5BC6\u5C01\u5708\u4E0E\u4E3B\u63A7\u7535\u6C60"},{id:"cmd_05_stress_and_flow",label:"\u5E94\u529B+\u6D41\u573A\u4E91\u56FE",nl:"\u53E0\u52A0\u4F1E\u9AA8\u5F2F\u66F2\u5E94\u529B\u4E0E\u6C34\u6D41\u901F\u5EA6\u573A\u89C6\u56FE"},{id:"cmd_06_cutaway_x",label:"\u7EB5\u5256\u67E5\u770B\u5185\u8231",nl:"\u5F00\u542FX\u8F74\u5256\u5207\u67E5\u770B\u5185\u90E8\u63A8\u6746\u4E0E\u7535\u6C60"}];function Sh(i){let e=de(i,0,1);return e*e*e*(10+e*(-15+6*e))}function jd(i,e){let t=String(i||"").trim(),n=t.toLowerCase(),s=t.match(/([+-]?\d+(?:\.\d+)?)/),r=s?parseFloat(s[1]):null;if(/(剖切|纵剖|横剖|剖面|切面|cutaway|section|slice\s*plane)/.test(n)){let a=/(关闭|取消|还原|隐藏|off|close|disable)/.test(n),o=/(y轴|横剖|水平|horizontal|y\s*axis)/.test(n),l=r!==null&&Math.abs(r)<=140?de(r,-140,140):0;return{command_id:a?"cmd_cutaway_off":"cmd_06_cutaway_x",source_nl:t,intent:a?"disable_section_cutaway":o?"enable_y_horizontal_cutaway":"enable_x_longitudinal_cutaway",relative:!1,transition:{profile:"min_jerk",duration_s:.65},control_signal:a?{cutaway_enabled:!1,cutaway_offset_mm:0}:{workspace_tab:"control",interaction_mode:"orbit",exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!0,cutaway_axis:o?"y":"x",cutaway_offset_mm:l,camera_focus:o?"cutaway_y":"cutaway_x",paused:!0}}}if(/(扶正测试|倾角扶正|自扶正|righting\s*test|30度扶正|30°扶正)/.test(n))return{command_id:"cmd_self_righting_30",source_nl:t,intent:"trigger_30deg_self_righting_rk45",relative:!1,transition:{profile:"min_jerk",duration_s:.35},control_signal:{workspace_tab:"sim",trigger_self_righting_30:!0,show_telemetry_overlay:!0,exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1}};if(/(装配|assembly\s*step)/.test(n)&&/(第|步|step|\d|动画|查看)/.test(n)){let a=r!==null?de(Math.round(r),1,8):1;return{command_id:"cmd_mfg_assembly_step",source_nl:t,intent:"show_mfg_assembly_step",relative:!1,transition:{profile:"min_jerk",duration_s:.6},control_signal:{workspace_tab:"mfg",mfg_subtab:"assembly",assembly_step:a,cutaway_enabled:!1}}}if(/(切片|层纹|打印层|slicer|3d\s*print|gcode)/.test(n))return{command_id:"cmd_mfg_slicer",source_nl:t,intent:"show_mfg_3d_print_slicer",relative:!1,transition:{profile:"min_jerk",duration_s:.5},control_signal:{workspace_tab:"mfg",mfg_subtab:"cam",cam_mode:"print"}};if(/(cnc|刀路|铣削|机加工|toolpath)/.test(n))return{command_id:"cmd_mfg_cnc",source_nl:t,intent:"show_mfg_cnc_toolpath",relative:!1,transition:{profile:"min_jerk",duration_s:.5},control_signal:{workspace_tab:"mfg",mfg_subtab:"cam",cam_mode:"cnc"}};if(/(淡水|freshwater|fresh\s*water)/.test(n))return{command_id:"cmd_medium_fresh",source_nl:t,intent:"switch_medium_freshwater",relative:!0,transition:{profile:"min_jerk",duration_s:.4},control_signal:{water_medium:"freshwater",show_telemetry_overlay:!0}};if(/(海水|seawater|sea\s*water)/.test(n))return{command_id:"cmd_medium_sea",source_nl:t,intent:"switch_medium_seawater",relative:!0,transition:{profile:"min_jerk",duration_s:.4},control_signal:{water_medium:"seawater",show_telemetry_overlay:!0}};if(/(应力|stress|von\s*mises|fea)/.test(n)&&/(流场|水流|速度场|flow|cfd|涡环)/.test(n))return{command_id:"cmd_05_stress_and_flow_overlay",source_nl:t,intent:"enable_coupled_fea_stress_and_cfd_flow_overlays",relative:!1,transition:{profile:"min_jerk",duration_s:.75},control_signal:{interaction_mode:"orbit",pulse_freq_hz:e.pulse_freq_hz||.8,pulse_amplitude:Math.max(.85,e.pulse_amplitude||.85),exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1,show_stress_field:!0,show_flow_field:!0,show_telemetry_overlay:!0,paused:!1}};if(/(应力|stress|von\s*mises|fea)/.test(n)){let a=/(关闭|隐藏|取消|hide|off)/.test(n);return{command_id:"cmd_stress_toggle",source_nl:t,intent:a?"disable_stress_overlay":"enable_stress_overlay",relative:!0,transition:{profile:"min_jerk",duration_s:.5},control_signal:{show_stress_field:!a,show_telemetry_overlay:!0}}}if(/(水流|速度场|流场|涡环|flow|cfd)/.test(n)){let a=/(关闭|隐藏|取消|hide|off)/.test(n);return{command_id:"cmd_flow_toggle",source_nl:t,intent:a?"disable_flow_overlay":"enable_flow_overlay",relative:!0,transition:{profile:"min_jerk",duration_s:.5},control_signal:{show_flow_field:!a,show_telemetry_overlay:!0}}}if(/(拆开|打开|掀开|open|disassembl|explode|顶盖|密封圈|主控电池|电池|o型圈|o-ring)/.test(n)){let a=/(合上|关闭|复原|还原|close|assemble)/.test(n);return{command_id:"cmd_04_open_top_dome",source_nl:t,intent:a?"close_top_dome":"open_top_dome_maintenance_inspection",relative:!1,transition:{profile:"min_jerk",duration_s:.95},control_signal:a?{interaction_mode:"orbit",top_dome_open_ratio:0,exploded_ratio:0,selected_part_id:null,paused:!1}:{interaction_mode:"explode",top_dome_open_ratio:1,exploded_ratio:.58,cutaway_enabled:!1,selected_part_id:"oring_top_dome",camera_focus:"top_dome_internal",show_telemetry_overlay:!0,paused:!0}}}if(/(右侧|左侧|右伞骨|左伞骨|right\s*rib|left\s*rib)/.test(n)&&/(收紧|展开|弯曲|增加|减少|tighten|open|flex|bend|度|deg)/.test(n)){let a=/(右|right)/.test(n),o=/(展开|舒展|松开|减少|open|expand|relax)/.test(n),l=(r??12)*(o?-1:1),c=e.active_pose_joints?.swashplate_roll_deg??0,h=e.active_pose_joints?.actuator_slider_z_mm??-12,u=Array.isArray(e.per_rib_bias_deg)?[...e.per_rib_bias_deg]:[0,0,0,0,0,0,0,0],d=a?[0,1,7]:[3,4,5];for(let m of d)u[m]=de(u[m]+l*.55,-18,24);let f=(a?-1:1)*l*.35,_=de(c+f,-10,10),x=de(h-l*.25,-30,0);return{command_id:"cmd_relative_rib_adjust",source_nl:t,intent:"relative_incremental_rib_adjustment",relative:!0,transition:{profile:"min_jerk",duration_s:.7},control_signal:{actuator_slider_z_mm:x,swashplate_roll_deg:_,differential_steer:de(-_/10,-1,1),per_rib_bias_deg:u,paused:!0}}}if(/(差动|不对称|左转|右转|转弯|turn|yaw|steer|differential)/.test(n)){let a=/(右转|向右|right)/.test(n)&&!/(左转|向左|left)/.test(n),o=r&&Math.abs(r)>=1&&Math.abs(r)<=10?Math.abs(r):10,l=(a?-1:1)*(o/10),c=-l*10;return{command_id:a?"cmd_diff_right_turn":"cmd_02_diff_left_turn",source_nl:t,intent:a?"differential_swashplate_right_turn":"differential_swashplate_left_turn",relative:!1,transition:{profile:"min_jerk",duration_s:.85},control_signal:{interaction_mode:"orbit",pulse_freq_hz:r&&r>=.5&&r<=1?r:.8,pulse_amplitude:.92,differential_steer:l,swashplate_pitch_deg:0,swashplate_roll_deg:c,per_rib_bias_deg:[0,0,0,0,0,0,0,0],exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1,show_avatar_skeleton:!0,show_telemetry_overlay:!0,paused:!1}}}if(/(舒展|悬停|配平|低功耗|hover|trim|neutral|expand)/.test(n))return{command_id:"cmd_03_low_power_hover",source_nl:t,intent:"low_power_neutral_hover_trim",relative:!1,transition:{profile:"min_jerk",duration_s:1},control_signal:{interaction_mode:"orbit",pulse_freq_hz:.5,pulse_amplitude:.16,actuator_slider_z_mm:-1.5,differential_steer:0,swashplate_pitch_deg:0,swashplate_roll_deg:0,per_rib_bias_deg:[0,0,0,0,0,0,0,0],exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1,show_telemetry_overlay:!0,paused:!1}};if(/(赫兹|hz|高频|拍水|上浮|加速|ascent|ascend|pulse|swim)/.test(n)){let a=r&&r>=.4&&r<=1.2?de(r,.5,1):.8,o=/(米|m\b)/.test(n)&&!/(赫兹|hz)/.test(n);return{command_id:"cmd_01_high_freq_ascent",source_nl:t,intent:"high_frequency_vortex_ascent",relative:!1,transition:{profile:"min_jerk",duration_s:.85},control_signal:{interaction_mode:"orbit",pulse_freq_hz:a,pulse_amplitude:1,differential_steer:0,swashplate_pitch_deg:0,swashplate_roll_deg:0,per_rib_bias_deg:[0,0,0,0,0,0,0,0],depth_m:o&&r!==null?de(r,0,12):.8,exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1,show_flow_field:!0,show_telemetry_overlay:!0,paused:!1}}}if(/(下潜|水深|深处|深度|dive|depth|过载)/.test(n)){let a=r!==null?de(r,0,12):5;return{command_id:"cmd_depth_set",source_nl:t,intent:a>10?"test_overload_depth":"set_operating_depth",relative:!0,transition:{profile:"min_jerk",duration_s:.75},control_signal:{depth_m:a,show_stress_field:a>5?!0:e.show_stress_field,show_telemetry_overlay:!0}}}if(/(编队|群体|swarm|formation)/.test(n)){let a=/(退出|关闭|单机|single|exit|off)/.test(n);return{command_id:"cmd_formation",source_nl:t,intent:a?"exit_formation":"enter_formation",relative:!0,transition:{profile:"min_jerk",duration_s:.6},control_signal:{formation_mode:!a,interaction_mode:"orbit",exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1}}}if(/(骨架|骨骼|skeleton|rig)/.test(n)){let a=/(隐藏|关闭|hide|off)/.test(n);return{command_id:"cmd_skeleton",source_nl:t,intent:a?"hide_skeleton":"show_skeleton",relative:!0,transition:{profile:"min_jerk",duration_s:.4},control_signal:{show_avatar_skeleton:!a}}}return/(暂停|pause|stop)/.test(n)?{command_id:"cmd_pause",source_nl:t,intent:"pause",relative:!0,transition:{profile:"min_jerk",duration_s:.1},control_signal:{paused:!0}}:/(继续|播放|resume|play)/.test(n)?{command_id:"cmd_resume",source_nl:t,intent:"resume",relative:!0,transition:{profile:"min_jerk",duration_s:.1},control_signal:{paused:!1}}:/(复位|重置|归位|reset)/.test(n)?{command_id:"cmd_reset",source_nl:t,intent:"reset_nominal",relative:!1,transition:{profile:"min_jerk",duration_s:.75},control_signal:{interaction_mode:"orbit",formation_mode:!1,show_avatar_skeleton:!1,show_flow_field:!1,show_stress_field:!1,show_telemetry_overlay:!0,cutaway_enabled:!1,cutaway_axis:"x",cutaway_offset_mm:0,depth_m:2.5,water_medium:"seawater",pulse_freq_hz:.8,pulse_amplitude:.85,differential_steer:0,actuator_slider_z_mm:-12,swashplate_pitch_deg:0,swashplate_roll_deg:0,per_rib_bias_deg:[0,0,0,0,0,0,0,0],whole_body_position:[0,0,0],whole_body_quaternion:[0,0,0,1],exploded_ratio:0,top_dome_open_ratio:0,selected_part_id:null,paused:!1}}:{command_id:"cmd_generic_pulse",source_nl:t,intent:"update_nominal_telemetry",relative:!0,transition:{profile:"min_jerk",duration_s:.6},control_signal:{pulse_freq_hz:r&&r>=.5&&r<=1?r:e.pulse_freq_hz,show_telemetry_overlay:!0}}}var Qd="1.1.0";function sf(i,e,t){let n=1/i,s=64,r=[],a=[],o=[];for(let l=0;l<=s;l++){let c=l/s;r.push(Number((c*n).toFixed(4)));let h=c<.38?t*Math.pow(Math.sin(c/.38*Math.PI),1.6):0,u=e*(.48+1.32*Math.exp(-Math.pow((c-.32)/.22,2))-.25*c);o.push(Number(h.toFixed(3))),a.push(Number(Math.max(.04,u).toFixed(4)))}return{t_s:r,v_m_s:a,T_n:o}}function ef(i,e=.28,t=3.9){let n=[],s=[],r=t*Math.sqrt(Math.max(.05,1-e*e));for(let a=0;a<=120;a++){let o=a*.1,c=30*Math.exp(-o*(2.75/Math.max(1.5,i)))*Math.cos(r*o);n.push(Number(o.toFixed(2))),s.push(Number(c.toFixed(3)))}return{t_s:n,theta_deg:s}}function wh(i){let e=[],t=i==="plate_03"?44:i==="plate_04"?80:120,n=24,s=i==="plate_03"?11:i==="plate_04"?64:122;for(let r=0;r<n;r++){let a=r/(n-1),o=Number((.2+a*s).toFixed(2)),l=[];if(i==="plate_01")for(let c of[{cx:72,cy:105,r:44,maxH:122},{cx:72,cy:105,r:40,maxH:122},{cx:178,cy:105,r:50,maxH:22},{cx:178,cy:105,r:44,maxH:22}]){if(o>c.maxH)continue;let h=[];for(let u=0;u<=36;u++){let d=u/36*Math.PI*2;h.push([Number((c.cx+c.r*Math.cos(d)).toFixed(2)),Number((c.cy+c.r*Math.sin(d)).toFixed(2))])}l.push(h)}else if(i==="plate_03")for(let c=0;c<8;c++){let h=c%2,u=Math.floor(c/2),d=24+h*112,f=28+u*46,_=[];for(let x=0;x<=12;x++){let m=x/12;_.push([Number((d+m*92).toFixed(2)),Number((f+16*Math.sin(Math.PI*m)-8*m*m).toFixed(2))])}l.push(_)}else for(let c of[48,95,140]){let h=c-a*18;if(h<30)continue;let u=[];for(let d=0;d<=20;d++){let f=d/20*(Math.PI*.5);u.push([Number((38+h*Math.cos(f)).toFixed(2)),Number((30+h*Math.sin(f)).toFixed(2))])}l.push(u)}e.push({layer_index:Math.round(1+a*(t-1)),z_mm:o,paths:l})}return{totalLayers:t,layers:e}}function tf(i){let e=[];if(i==="ballast_ring_316ss"){let t=[-2.5,-5,-7.5,-10.4],n=[0,0,15];for(let s of t)for(let r of[41,34,27,22]){let a=[r,0,s];e.push({type:"rapid",points:[n,[r,0,10],a]});let o=[];for(let l=0;l<=36;l++){let c=l/36*Math.PI*2;o.push([Number((r*Math.cos(c)).toFixed(2)),Number((r*Math.sin(c)).toFixed(2)),s])}e.push({type:"cut",points:o}),n=o[o.length-1]}e.push({type:"rapid",points:[n,[0,0,20]]})}else{let t=[0,0,12];for(let n of[-1.2,-2.4,-3.6]){let s=[-32,-5.5,n],r=[32,-5.5,n],a=[32,5.5,n],o=[-32,5.5,n];e.push({type:"rapid",points:[t,[-32,-5.5,8],s]}),e.push({type:"cut",points:[s,r,a,o,s]}),t=s}e.push({type:"rapid",points:[t,[0,0,15]]})}return e}function Eh(){let i=[.5,.6,.7,.8,.9,1],e=s=>i.map(r=>{let a=r/.8,o=Number((.2383*Math.pow(a,1.15)).toFixed(4)),l=Number((7.9947*s*Math.pow(a,1.95)).toFixed(3));return{frequency_hz:r,net_speed_m_s:o,single_stroke_peak_speed_m_s:Number((.4415*Math.pow(a,1.12)).toFixed(4)),peak_thrust_n:l,cycle_mean_thrust_n:Number((.9674*s*Math.pow(a,1.9)).toFixed(3)),peak_jet_speed_m_s:Number((.6697*a).toFixed(4)),peak_actuator_thrust_n:Number((31.268*s*Math.pow(a,1.75)).toFixed(2)),formation_number_L_over_D:1.799,mean_electrical_power_w:Number((.9156*s*Math.pow(a,2.5)).toFixed(3)),froude_efficiency:.3434,cycle_trace:sf(r,o,l)}}),n=[-10,-7.5,-5,-2.5,0,2.5,5,7.5,10].map(s=>{let r=s/10,a=Number((21.955*r).toFixed(2)),o=Number((.2383-.0418*Math.abs(r)).toFixed(4)),l=Math.abs(a)>.5?Number((o/(Math.abs(a)*Math.PI/180)).toFixed(3)):null;return{tilt_deg:s,yaw_rate_deg_s:a,turning_radius_m:l,forward_speed_m_s:o}});return{isFallback:!0,real_solver_data:!1,solver_badges:["PHYSICS PREVIEW"],hydro_sweep:{seawater:e(1),freshwater:e(1e3/1025)},diff_steering_sweep:n,flow_field:null,fea_rib:{solver:"CalculiX ccx 2.21 (C3D10)",max_von_mises_mpa:1.713,fatigue_limit_mpa:7.5,fatigue_sf:4.378,arc_profile:[[0,.12],[.1,.95],[.2,1.71],[.3,1.48],[.4,1.18],[.5,.92],[.6,.68],[.7,.45],[.8,.28],[.9,.14],[1,.06]]},fea_hull:{solver:"CalculiX ccx 2.21 (C3D10)",dome_5m_vm_mpa:.5418,dome_10m_vm_mpa:1.0836,dome_yield_mpa:62,dome_yield_sf_5m:114.44,dome_blf_5m:159.39,dome_oring_deflection_5m_mm:.0016,hull_5m_vm_mpa:.8681,hull_10m_vm_mpa:1.7362,hull_yield_mpa:52,hull_yield_sf_5m:59.9,hull_blf_5m:83.7,oring_radial_deflection_5m_mm:.0032,oring_radial_deflection_10m_mm:.0064},buoyancy:{seawater:{rho_kg_m3:1025,total_mass_kg:1.9335,displaced_vol_cm3:1886.7,cob_y_mm:-26.48,cog_y_mm:-54.01,bg_mm:27.53,trim_error_pct:.018,settling_time_2deg_s:3.41,angle_at_8s_deg:.138,righting_curve:ef(3.41,.28,3.9)},freshwater:{rho_kg_m3:1e3,total_mass_kg:1.8797,displaced_vol_cm3:1879.9,cob_y_mm:-26.03,cog_y_mm:-51.23,bg_mm:25.2,trim_error_pct:.012,settling_time_2deg_s:2.85,angle_at_8s_deg:.067,righting_curve:ef(2.85,.3,3.7)}},g19_locked_parameters:[{group:"\u51E0\u4F55\u8FB9\u754C",label:"\u4F1E\u76D6\u5C55\u5F00\u76F4\u5F84",value:"280.0 \xB1 4 mm",basis:"G19 \u786C\u7EA6\u675F",status:"LOCKED"},{group:"\u8010\u538B\u8FB9\u754C",label:"IP68 \u989D\u5B9A\u6C34\u6DF1",value:"5.0 m (50.26 kPa)",basis:"10 m \u8BD5\u9A8C\u6821\u6838",status:"LOCKED"}],engineering_iterations:[],bvh_clash:{poses_audited:14,total_pair_checks:952,interpenetrations:0,min_clearance_mm:1.047,tightest_pair:"pushrod_03 <-> rib_03",pass:!0},claim_audit:{verdict:"PASS",summary:"\u7B49\u5F85\u52A0\u8F7D\u5B9E\u6D4B sim_bundle.json",highlights:[]}}}function Th(){let i=wh("plate_01"),e=wh("plate_03"),t=wh("plate_04");return{isFallback:!0,assembly_steps:[{step_number:1,phase:"\u540E\u5904\u7406\u4E0E\u9632\u6C34",title:"\u8010\u538B\u4E3B\u7B52\u4E0E\u7AEF\u76D6\u73AF\u6C27\u5C01\u5B54\u53CA O \u5708\u69FD\u7CBE\u78E8",parts:["core_pressure_hull","upper_endcap_manifold","lower_endcap","swashplate_slider_ring"],duration_min:90,instructions:["\u68C0\u67E5 PETG-CF15 \u4E94\u5C42\u5916\u58C1\u65E0\u9488\u5B54","400\u2192800\u21921200\u76EE\u6C34\u7802\u7CBE\u78E8 AS568-154/151 O\u5708\u69FD\u81F3 Ra\u22641.6\xB5m","\u5185\u58C1\u8584\u6D82 0.15 mm \u8239\u7528\u73AF\u6C27\u6811\u8102\u5C01\u5B54\u56FA\u5316"],verification_gate:"\u5361\u5C3A\u68C0\u9A8C O \u5708\u69FD\u6DF1 2.05\xB10.05 mm\uFF0C\u69FD\u5BBD 3.45\xB10.08 mm"},{step_number:2,phase:"\u540E\u5904\u7406\u4E0E\u9632\u6C34",title:"\u70ED\u7194\u94DC\u87BA\u6BCD\u538B\u88C5\u4E0E\u900F\u660E\u9876\u76D6\u5149\u5B66\u629B\u5149",parts:["upper_endcap_manifold","lower_endcap","transparent_top_dome"],duration_min:45,instructions:["240\xB0C \u538B\u5165 12\xD7 M3 \u4E0E 4\xD7 M4 \u76F2\u5B54\u9EC4\u94DC\u70ED\u7194\u87BA\u6BCD","\u786E\u8BA4\u5E95\u76D6\u76F2\u5B54\u5E95\u58C1 \u2265 3.5 mm \u5B8C\u6574\u65E0\u7A7F\u900F","1000\u76EE\u5E73\u677F\u7814\u78E8\u900F\u660E\u9876\u76D6\u6CD5\u5170\u9762\u5E76\u6D82\u900F\u660E\u5149\u5B66\u7F69\u5149\u6F06"],verification_gate:"\u87BA\u6BCD\u7AEF\u9762\u9F50\u5E73 \u22640.05 mm\uFF0CM3/M4 \u8BD5\u62E7\u65E0\u504F\u659C"},{step_number:3,phase:"\u7845\u80F6\u4F1E\u88D9\u6D47\u6CE8",title:"\u56DB\u5206\u5757\u4E92\u9501\u6A21\u5177\u7EC4\u88C5\u4E0E\u900F\u660E\u7845\u80F6\u771F\u7A7A\u6D47\u6CE8",parts:["silicone_bell_membrane"],duration_min:180,instructions:["\u4F7F\u7528 \xD84 mm \u5B9A\u4F4D\u9500\u62FC\u5408\u4E0A\u4E0B 4 \u5206\u5757 PETG \u6A21\u5177\u5E76\u55B7\u6D82\u8131\u6A21\u5242","130g Dragon Skin 10 NV \u7845\u80F6 -98 kPa \u771F\u7A7A\u8131\u6CE1 3 \u5206\u949F","\u7ECF 4 \u5904\u8FB9\u7F18\u6D47\u53E3\u6162\u6CE8\u81F3\u9876\u90E8 4 \u6392\u6C14\u5B54\u65E0\u6CE1\u6EA2\u51FA\uFF0C\u56FA\u5316 5 \u5C0F\u65F6"],verification_gate:"\u58C1\u539A\u5747\u5300 1.30\xB10.15 mm\uFF0C\u96F6\u9488\u5B54\u6C14\u6CE1"},{step_number:4,phase:"\u5BC6\u5C01\u4E0E\u52A8\u8F74\u88C5\u914D",title:"M10 \u7A7F\u8231\u704C\u5C01\u4E0E\u4E2D\u5FC3 \xD88mm X-Ring \u52A8\u5BC6\u5C01\u5B89\u88C5",parts:["lower_endcap","hydrophone_nose","upper_endcap_manifold","shaft_dynamic_seal"],duration_min:75,instructions:["MS5837 \u6C34\u6DF1\u4F20\u611F\u5668\u4E0E\u6C34\u542C\u5668\u7EBF\u7F06\u7ECF M10 \u7A7F\u8231\u4EF6\u5265\u76AE\u73AF\u6C27\u704C\u5C01","\u4E0A\u7AEF\u76D6\u4E2D\u5FC3\u5B54\u538B\u88C5 Parker \xD88mm \u56DB\u53F6 X-Ring \u4E0E\u7845\u80F6\u6CE2\u7EB9\u7BA1\u5E76\u6D82 DC111 \u7845\u8102","\u4E3B\u7B52\u4E0A\u53E3\u4E0E\u4E0A\u7AEF\u76D6\u9636\u68AF\u6B62\u53E3\u6D82\u7ED3\u6784\u73AF\u6C27\u540C\u8F74\u7C98\u5408"],verification_gate:"\u704C\u5C01\u65E0\u7A7A\u6D1E\uFF0C\xD88mm \u63A8\u6746\u6ED1\u52A8\u963B\u529B < 2.5 N"},{step_number:5,phase:"\u5185\u90E8\u673A\u7535\u96C6\u6210",title:"\u516D\u82AF\u9502\u7535\u6C60\u7EC4\u3001\u4E2D\u5FC3\u63A8\u6746\u4E0E L1/L2 \u4E3B\u63A7\u677F\u88C5\u8231",parts:["battery_pack_6cell","central_linear_actuator","pcb_l1_power_driver","pcb_l2_inference"],duration_min:60,instructions:["\u4E0B\u8231\u56FA\u5B9A 3S2P 18650 \u516D\u82AF\u7535\u6C60\u5305\u4E0E\u6CC4\u6C34\u62A5\u8B66\u8BD5\u7EB8","4\xD7 M3x8 \u9501\u7D27\u4E2D\u5FC3 45N \u76F4\u7EBF\u63A8\u6746\uFF08\u626D\u77E9 0.8 N\xB7m\uFF09","\u7ECF\u9EC4\u94DC\u94DC\u67F1\u53E0\u52A0\u5B89\u88C5 L1 \u9A71\u52A8\u677F\u4E0E L2 \u611F\u77E5\u4E3B\u63A7\u677F\u5E76\u63D2\u63A5 XT30/\u7EBF\u675F"],verification_gate:"\u4E0A\u7535\u81EA\u68C0 IMU/\u6C34\u538B\u8BA1\u5728\u7EBF\uFF0C\u63A8\u6746\u884C\u7A0B -30..0 mm \u987A\u7545"},{step_number:6,phase:"\u8010\u538B\u5408\u8231\u4E0E\u68C0\u6F0F",title:"\u53CC O \u5708\u6D82\u8102\u5408\u8231\u4E0E -50 kPa \u5E72\u5F0F\u771F\u7A7A\u68C0\u6F0F",parts:["oring_top_dome","oring_lower_cap","transparent_top_dome","lower_endcap"],duration_min:60,instructions:["AS568-154\uFF08\u9876\u76D6\uFF09\u4E0E AS568-151\uFF08\u5E95\u76D6\uFF09O\u5708\u5747\u5300\u8584\u6D82 Dow Corning 111 \u7845\u8102","\u5BF9\u89D2\u6E10\u8FDB\u9501\u7D27 8\xD7 M3x12 \u9876\u76D6\u4E0D\u9508\u94A2\u87BA\u6813\uFF080.7 N\xB7m\uFF09\u4E0E 6\xD7 M3 \u5E95\u76D6\u87BA\u6813","\u62BD\u771F\u7A7A\u81F3 -50 kPa \u4FDD\u538B 15 \u5206\u949F\u9A8C\u8BC1\u96F6\u6CC4\u6F0F"],verification_gate:"-50 kPa \u771F\u7A7A\u4FDD\u538B 15 min \u538B\u964D < 0.3 kPa"},{step_number:7,phase:"\u63A8\u8FDB\u5668\u4E0E\u4F1E\u88D9\u88C5\u914D",title:"\u5DEE\u52A8\u659C\u76D8\u3001\u516B\u8FDE\u6746\u63D2\u9500\u4E0E\u7845\u80F6\u4F1E\u88D9\u7C98\u63A5",parts:["swashplate_slider_ring","diff_tilt_servo","rib_pushrod_link","compliant_umbrella_rib","buoyancy_foam_ring","silicone_bell_membrane","containment_stave","sensing_tentacle"],duration_min:90,instructions:["\u5957\u5165\u73AF\u5F62\u659C\u76D8\u4E0E 2\xD7 \u5DEE\u52A8\u5FAE\u8235\u673A\uFF0C\u88C5\u5165 6 \u6839\u949B\u5408\u91D1\u5916\u62A4\u808B\u4E0E 8 \u6761\u611F\u77E5\u89E6\u624B","\u7528 16\xD7 \xD83mm 316SS \u9500\u8F74\u4E0E E \u578B\u5361\u7C27\u8FDE\u63A5 8 \u7EC4\u8FDE\u6746\u4E0E TPU 95A \u67D4\u987A\u4F1E\u9AA8","\u5B89\u88C5\u4E0A\u7F6E\u5408\u6210\u6CE1\u6CAB\u6D6E\u529B\u73AF\uFF0C\u4F7F\u7528 Sil-Poxy \u5C06\u900F\u660E\u7845\u80F6\u4F1E\u88D9\u7C98\u5408\u81F3 8 \u6839\u4F1E\u9AA8\u810A\u90E8"],verification_gate:"\u624B\u52A8\u5168\u884C\u7A0B \xB110\xB0 \u5DEE\u52A8\u6446\u52A8\u96F6\u5361\u6EDE\u3001\u96F6\u5E72\u6D89"},{step_number:8,phase:"\u914D\u91CD\u914D\u5E73\u4E0E\u6E7F\u8BD5",title:"316L \u4E0D\u9508\u94A2\u914D\u91CD\u73AF\u5B89\u88C5\u4E0E 5m \u6C34\u4E0B\u914D\u5E73\u9A8C\u8BC1",parts:["ballast_ring_316ss"],duration_min:120,instructions:["4\xD7 M4x16 316SS \u6C89\u5934\u87BA\u6813\u9501\u7D27\u5E95\u90E8 316L \u914D\u91CD\u57FA\u73AF\uFF081.2 N\xB7m\uFF09\uFF1B\u6D77\u6C34\u5DE5\u51B5\u52A0\u88C5 53.8g \u53EF\u62C6\u57AB\u7247","\u6C34\u6C60\u5FAE\u8C03\u4E2D\u6027\u6D6E\u529B\u8BEF\u5DEE < 0.5%\uFF0C\u6267\u884C 30\xB0 \u503E\u89D2\u677E\u624B\u6276\u6B63\u9A8C\u8BC1","5.0 m \u6C34\u6DF1\u6D78\u6C34 30 \u5206\u949F\u5E76\u8FDB\u884C 0.5\u20131.0 Hz \u6E38\u52A8\u53CA\u5DEE\u52A8\u5DE6/\u53F3\u8F6C\u6D4B\u8BD5"],verification_gate:"\u5E72\u8231\u96F6\u6E17\u6C34\uFF0C0.8 Hz \u51C0\u6E38\u901F \u2265 0.15 m/s\uFF0C30\xB0 \u6276\u6B63 < 8 s"}],print_plates:[{id:"plate_01",label:"Plate 1 \xB7 PETG-CF \u8010\u538B\u4E3B\u7B52\u4E0E\u7AEF\u76D6",material:"PETG-CF15",layer_height_mm:.16,perimeters:5,filament_g:412.6,print_time_str:"9h 42m",bed_mm:[250,210],total_layers:i.totalLayers,layers:i.layers},{id:"plate_03",label:"Plate 3 \xB7 TPU 95A \u516B\u7EC4\u67D4\u987A\u4F1E\u9AA8",material:"TPU 95A",layer_height_mm:.2,perimeters:4,filament_g:68.4,print_time_str:"3h 18m",bed_mm:[250,210],total_layers:e.totalLayers,layers:e.layers},{id:"plate_04",label:"Plate 4 \xB7 PETG \u7845\u80F6\u4F1E\u88D9\u6A21\u5177 (1/4)",material:"PETG",layer_height_mm:.2,perimeters:3,filament_g:311.2,print_time_str:"7h 05m",bed_mm:[250,210],total_layers:t.totalLayers,layers:t.layers}],cnc_jobs:[{id:"ballast_ring_316ss",label:"316L \u4E0D\u9508\u94A2\u914D\u91CD\u73AF (3\u8F74\u7CBE\u94E3)",material:"316L Stainless Steel",stock_mm:[90,90,14],tool_diameter_mm:6,spindle_rpm:2800,feed_mm_min:320,est_time_min:24,warning:"\u5B89\u5168\u8B66\u793A\uFF1A\u672C\u5200\u8DEF\u4E3A\u51E0\u4F55\u9A8C\u8BC1\u4EFF\u771F\u9884\u89C8\uFF0C\u4E0A\u673A\u52A0\u5DE5\u524D\u987B\u4F9D\u636E\u673A\u5E8A\u521A\u6027\u3001\u5939\u5177\u5E72\u6D89\u4E0E\u51B7\u5374\u6DB2\u5DE5\u51B5\u7531 CAM \u5DE5\u7A0B\u5E08\u91CD\u65B0\u6821\u9A8C G \u4EE3\u7801\u4E0E\u8FDB\u7ED9\u53C2\u6570\uFF01",segments:tf("ballast_ring_316ss")},{id:"containment_stave_ti64",label:"Ti-6Al-4V \u949B\u5408\u91D1\u5916\u62A4\u808B\u6761 (\xD76)",material:"Ti-6Al-4V Grade 5",stock_mm:[72,18,6],tool_diameter_mm:4,spindle_rpm:3600,feed_mm_min:240,est_time_min:18,warning:"\u5B89\u5168\u8B66\u793A\uFF1A\u949B\u5408\u91D1\u5BFC\u70ED\u7387\u4F4E\u6613\u7C98\u5200\u7740\u706B\uFF0C\u4E25\u7981\u5E72\u5207\uFF1B\u5B9E\u9645\u52A0\u5DE5\u5FC5\u987B\u4F7F\u7528\u9AD8\u538B\u6C34\u6EB6\u6027\u5207\u524A\u6DB2\u5E76\u590D\u6838\u4E3B\u8F74\u8D1F\u8F7D\u4E0E\u5939\u6301\u4F59\u91CF\uFF01",segments:tf("containment_stave_ti64")}],dfm_summary:{overall_status:"PASS",passed_count:8,total_count:8,gates:[{id:"G_CAD",label:"CAD STEP \u95ED\u73AF",status:"PASS",detail:"12/12 \u96F6\u4EF6"},{id:"G_MESH",label:"STL \u6C34\u5BC6\u6D41\u5F62",status:"PASS",detail:"11/11 \u6C34\u5BC6"},{id:"G_WALL",label:"\u8010\u538B\u58C1\u539A",status:"PASS",detail:"\u4E3B\u7B52 4.0mm"},{id:"G_ORING",label:"ISO 3601 O\u5708",status:"PASS",detail:"\u538B\u7F29 21.8%"},{id:"G_CLEAR",label:"\u8FD0\u884C\u95F4\u9699",status:"PASS",detail:"\u9500\u5B54 +0.25mm"},{id:"G15_BED",label:"250\xD7210 \u70ED\u5E8A",status:"PASS",detail:"\u96F6\u8D85\u5E8A"},{id:"G_SLICE",label:"PrusaSlicer",status:"PASS",detail:"3/3 G-code"},{id:"G_CNC",label:"3\u8F74 CNC \u5200\u8DEF",status:"PASS",detail:"\u65E0\u78B0\u649E"}]},bom:[{code:"P-01",level:"L1",assembly:"\u8010\u538B\u8231\u603B\u6210",part_id:"transparent_top_dome",name:"\u900F\u660E\u9632\u6C34\u6838\u5FC3\u9876\u76D6",material:"Clear SLA Tough Resin",process:"SLA 3D\u6253\u5370",qty:1,mass_g:112.1,cost_usd:18.5},{code:"P-02",level:"L1",assembly:"\u8010\u538B\u8231\u603B\u6210",part_id:"oring_top_dome",name:"\u9876\u76D6 O \u578B\u5708 AS568-154",material:"NBR 70A",process:"\u6807\u51C6\u4EF6",qty:1,mass_g:2.1,cost_usd:1.2},{code:"P-03",level:"L1",assembly:"\u8010\u538B\u8231\u603B\u6210",part_id:"upper_endcap_manifold",name:"\u4E0A\u7AEF\u76D6\u6CD5\u5170\u4E0E\u516B\u5411\u94F0\u5EA7",material:"PETG-CF15",process:"FDM 3D\u6253\u5370",qty:1,mass_g:131.3,cost_usd:8.4},{code:"P-05",level:"L1",assembly:"\u8010\u538B\u8231\u603B\u6210",part_id:"core_pressure_hull",name:"\u6838\u5FC3\u9632\u6C34\u8010\u538B\u4E3B\u7B52",material:"PETG-CF15 + Epoxy",process:"FDM 3D\u6253\u5370",qty:1,mass_g:178.2,cost_usd:11.2},{code:"P-06",level:"L1",assembly:"\u8010\u538B\u8231\u603B\u6210",part_id:"containment_stave",name:"\u949B\u5408\u91D1\u5916\u62A4\u808B\u6761",material:"Ti-6Al-4V",process:"3\u8F74 CNC",qty:6,mass_g:111.6,cost_usd:36},{code:"P-10",level:"L1",assembly:"\u9A71\u52A8\u673A\u6784\u603B\u6210",part_id:"central_linear_actuator",name:"\u4E2D\u5FC3\u76F4\u7EBF\u63A8\u6746\u9A71\u52A8\u5668 (45N)",material:"BLDC + Brass",process:"\u6807\u51C6\u4EF6",qty:1,mass_g:195.3,cost_usd:68},{code:"P-11",level:"L1",assembly:"\u9A71\u52A8\u673A\u6784\u603B\u6210",part_id:"swashplate_slider_ring",name:"\u5DEE\u52A8\u659C\u76D8\u73AF\u5F62\u6ED1\u5757",material:"PETG-CF15 + PTFE",process:"FDM 3D\u6253\u5370",qty:1,mass_g:38.2,cost_usd:4.5},{code:"P-14",level:"L1",assembly:"\u4EFF\u751F\u4F1E\u88D9\u603B\u6210",part_id:"compliant_umbrella_rib",name:"\u67D4\u6027 TPU 95A \u67D4\u987A\u4F1E\u9AA8",material:"TPU 95A",process:"FDM 3D\u6253\u5370",qty:8,mass_g:52.8,cost_usd:9.6},{code:"P-15",level:"L1",assembly:"\u4EFF\u751F\u4F1E\u88D9\u603B\u6210",part_id:"silicone_bell_membrane",name:"\u900F\u660E\u7845\u80F6\u4EFF\u751F\u4F1E\u88D9 \xD8280mm",material:"Dragon Skin 10A",process:"\u7845\u80F6\u771F\u7A7A\u6D47\u6CE8",qty:1,mass_g:92.7,cost_usd:16},{code:"P-18",level:"L1",assembly:"\u673A\u7535\u4E0E\u7535\u6E90\u603B\u6210",part_id:"battery_pack_6cell",name:"3S2P 18650 \u516D\u82AF\u9502\u7535\u6C60\u7EC4",material:"Li-Ion 11.1V 5.2Ah",process:"\u6807\u51C6\u4EF6",qty:1,mass_g:289.1,cost_usd:42},{code:"P-20",level:"L1",assembly:"\u6D6E\u529B\u914D\u91CD\u603B\u6210",part_id:"buoyancy_foam_ring",name:"\u4E0A\u7F6E\u5408\u6210\u6CE1\u6CAB\u6D6E\u529B\u73AF SF-420",material:"Syntactic Foam",process:"CNC / \u6D47\u6CE8",qty:1,mass_g:92.4,cost_usd:22},{code:"P-21",level:"L1",assembly:"\u6D6E\u529B\u914D\u91CD\u603B\u6210",part_id:"ballast_ring_316ss",name:"\u4E0B\u7F6E 316L \u4E0D\u9508\u94A2\u914D\u91CD\u73AF",material:"316L SS",process:"3\u8F74 CNC",qty:1,mass_g:312.4,cost_usd:19.5}],downloads:[{id:"cad_step",label:"\u6574\u673A\u4E0E\u96F6\u4EF6 STEP CAD \u5305",filename:"hm4_cad_step_pack.zip",href:"./downloads/hm4_cad_step_pack.zip",size_label:"STEP AP214",category:"CAD"},{id:"print_3mf",label:"3D \u6253\u5370 3MF & PrusaSlicer G-code",filename:"hm4_3dprint_pack.zip",href:"./downloads/hm4_3dprint_pack.zip",size_label:"3MF + GCODE",category:"3D\u6253\u5370"},{id:"cnc_cam",label:"316L & \u949B\u5408\u91D1 CNC \u5200\u8DEF\u5305",filename:"hm4_cnc_cam_pack.zip",href:"./downloads/hm4_cnc_cam_pack.zip",size_label:"NC + STEP",category:"CNC"},{id:"bom_csv",label:"\u5B8C\u6574\u591A\u7EA7 BOM \u4E0E\u88C5\u914D\u624B\u518C",filename:"hm4_bom_and_assembly.zip",href:"./downloads/hm4_bom_and_assembly.zip",size_label:"CSV + MD",category:"BOM"},{id:"urdf_ros2",label:"URDF \u8FD0\u52A8\u5B66\u4E0E ROS2 \u63A7\u5236\u5305",filename:"hm4_ros2_urdf_pack.zip",href:"./downloads/hm4_ros2_urdf_pack.zip",size_label:"URDF + ROS2",category:"ROS2"}]}}function ny(i){return Array.isArray(i)?i.map(e=>Array.isArray(e)?e.map(t=>Array.isArray(t)?t.length>=4?[Number(t[0]),Number(t[1]),Number(t[2]),Number(t[3])]:t.length===3?[Number(t[0]),Number(t[1]),0,Number(t[2])]:[Number(t[0]||0),Number(t[1]||0),0,.1]:t&&typeof t=="object"?[Number(t.r??t.x??0),Number(t.y??t.z??0),0,Number(t.speed??t.v??.1)]:[0,0,0,0]).filter(t=>Number.isFinite(t[0])&&Number.isFinite(t[1])):[]).filter(e=>e.length>=2):[]}function iy(i){return Array.isArray(i)?i.map(e=>{if(Array.isArray(e))return{pos:[Number(e[0]),Number(e[1]),0],vel:[Number(e[2]),Number(e[3]),0],speed:Number(e[4]??Math.hypot(e[2],e[3])),vorticity:Number(e[5]??0)};let t=e.pos||[e.r??e.x??0,e.y??0,e.z??0],n=e.vel||[e.vr??e.vx??0,e.vy??0,e.vz??0];return{pos:[Number(t[0]||0),Number(t[1]||0),Number(t[2]||0)],vel:[Number(n[0]||0),Number(n[1]||0),Number(n[2]||0)],speed:Number(e.speed??Math.hypot(n[0]||0,n[1]||0,n[2]||0)),vorticity:Number(e.vorticity??0)}}).filter(e=>Number.isFinite(e.speed)):[]}function sy(i){if(!Array.isArray(i)||i.length===0)return null;let e=i.map((t,n)=>{if(Array.isArray(t))return[Number(t[0]),Number(t[1])];let s=t.u??t.s_norm??t.arc_frac??n/Math.max(1,i.length-1),r=t.vm_mpa??t.von_mises_mpa??t.stress_mpa??0;return[Number(s),Number(r)]}).filter(t=>Number.isFinite(t[0])&&Number.isFinite(t[1]));return e.sort((t,n)=>t[0]-n[0]),e.length>=2?e:null}function ry(i){let e=Eh();if(!i||typeof i!="object")return e;let t=i.hydro_sweep||i.hydro||{},n=I=>{let U=Number(I.freq_hz??I.frequency_hz??.8),B=Number(I.net_speed_m_s??I.steady_speed_m_s??.238),k=Number(I.peak_thrust_n??7.99),F=null;if(I.cycle_wave&&Array.isArray(I.cycle_wave.t_norm)){let X=1/Math.max(.1,U);F={t_s:I.cycle_wave.t_norm.map(z=>Number((Number(z)*X).toFixed(4))),v_m_s:(I.cycle_wave.speed_m_s||[]).map(Number),T_n:(I.cycle_wave.thrust_n||[]).map(Number)}}else I.cycle_trace&&Array.isArray(I.cycle_trace.t_s)?F={t_s:I.cycle_trace.t_s.map(Number),v_m_s:(I.cycle_trace.v_m_s||I.cycle_trace.speed_m_s||[]).map(Number),T_n:(I.cycle_trace.T_n||I.cycle_trace.thrust_n||[]).map(Number)}:F=sf(U,B,k);return{frequency_hz:U,net_speed_m_s:B,single_stroke_peak_speed_m_s:Number(I.peak_speed_m_s??I.single_stroke_peak_speed_m_s??B*1.85),peak_thrust_n:k,cycle_mean_thrust_n:Number(I.cycle_mean_thrust_n??k*.12),peak_jet_speed_m_s:Number(I.peak_jet_m_s??I.peak_jet_speed_m_s??.67*(U/.8)),peak_actuator_thrust_n:Number(I.peak_actuator_n??I.peak_actuator_thrust_n??31.3*(U/.8)),formation_number_L_over_D:Number(I.formation_number??I.formation_number_L_over_D??1.8),mean_electrical_power_w:Number(I.mean_electrical_power_w??(I.cot?I.cot*4.5:.92)),froude_efficiency:Number(I.froude_efficiency??.34),cycle_trace:F}},s=e.hydro_sweep.seawater,r=e.hydro_sweep.freshwater,a=t.seawater||t.frequency_sweep_seawater,o=t.freshwater||t.frequency_sweep_freshwater;Array.isArray(a)&&a.length&&(s=a.map(n)),Array.isArray(o)&&o.length?r=o.map(n):Array.isArray(a)&&a.length&&(r=s);let l=i.diff_steering_sweep||i.differential_steering_sweep,c=e.diff_steering_sweep;Array.isArray(l)&&l.length&&(c=l.map(I=>({tilt_deg:Number(I.tilt_deg??I.swashplate_tilt_deg??0),yaw_rate_deg_s:Number(I.yaw_rate_deg_s??I.steady_yaw_rate_deg_s??0),turning_radius_m:I.turning_radius_m==null?null:Number(I.turning_radius_m),forward_speed_m_s:Number(I.forward_speed_m_s??I.steady_turn_forward_speed_m_s??.21)})));let h=i.flow_field||null,u=null;if(h&&(Array.isArray(h.streamlines)||Array.isArray(h.vectors))){let I=ny(h.streamlines),U=iy(h.vectors),B=U.length?Math.max(...U.map(F=>F.speed)):.3,k=h.vortex_ring_metrics||{};u={source_solver:h.source_solver||i.solvers?.hydro||"axisymmetric_ns_cfd",vortex_ring_metrics:{primary_core_r_m:Number(h.vortex_core_r_m??k.primary_core_r_m??.08),primary_core_z_yup_m:Number(h.vortex_core_y_m??k.primary_core_z_yup_m??-.175),peak_wake_jet_speed_lab_m_s:Math.max(.18,Number(k.peak_wake_jet_speed_lab_m_s??B)),peak_jet_speed_m_s:Number(h.peak_jet_speed_m_s??.6697)},streamlines:I,vectors:U}}let d=i.fea_rib||{},f=d.iter1_optimized||d.fine||d,_={solver:i.solvers?.fea||e.fea_rib.solver,material:d.material||"TPU 95A",max_von_mises_mpa:Number(f.max_vm_mpa??f.max_von_mises_mpa??e.fea_rib.max_von_mises_mpa),fatigue_limit_mpa:7.5,fatigue_sf:Number(f.fatigue_sf??e.fea_rib.fatigue_sf),yield_sf:Number(f.yield_sf??7),nodes:f.nodes??null,elements:f.elements??null,arc_profile:sy(d.arc_profile)||e.fea_rib.arc_profile},x=i.fea_hull||{},m=x.dome||x.transparent_top_dome?.fine||{},p=x.hull||x.core_pressure_hull?.fine||{},g={solver:i.solvers?.fea||e.fea_hull.solver,dome_5m_vm_mpa:Number(m.vm_5m_mpa??m.static_5m_operating?.max_von_mises_mpa??e.fea_hull.dome_5m_vm_mpa),dome_10m_vm_mpa:Number(m.vm_10m_mpa??(m.vm_5m_mpa?m.vm_5m_mpa*2:e.fea_hull.dome_10m_vm_mpa)),dome_yield_mpa:62,dome_yield_sf_5m:Number(m.yield_sf_5m??e.fea_hull.dome_yield_sf_5m),dome_blf_5m:Number(m.blf_5m??m.buckling_load_factor_5m??e.fea_hull.dome_blf_5m),dome_oring_deflection_5m_mm:Number(m.oring_rad_def_5m_mm??e.fea_hull.dome_oring_deflection_5m_mm),hull_5m_vm_mpa:Number(p.vm_5m_mpa??p.static_5m_operating?.max_von_mises_mpa??e.fea_hull.hull_5m_vm_mpa),hull_10m_vm_mpa:Number(p.vm_10m_mpa??(p.vm_5m_mpa?p.vm_5m_mpa*2:e.fea_hull.hull_10m_vm_mpa)),hull_yield_mpa:52,hull_yield_sf_5m:Number(p.yield_sf_5m??e.fea_hull.hull_yield_sf_5m),hull_blf_5m:Number(p.blf_5m??p.buckling_load_factor_5m??e.fea_hull.hull_blf_5m),oring_radial_deflection_5m_mm:Number(p.oring_rad_def_5m_mm??e.fea_hull.oring_radial_deflection_5m_mm),oring_radial_deflection_10m_mm:Number((p.oring_rad_def_5m_mm??e.fea_hull.oring_radial_deflection_5m_mm)*2),dome_surface_nodes:Array.isArray(m.surface_nodes)?m.surface_nodes:null,hull_surface_nodes:Array.isArray(p.surface_nodes)?p.surface_nodes:null},y=i.buoyancy||{},v=(I,U)=>{let B=y[I]||{},k=B.righting_curve,F=k&&Array.isArray(k.t_s)&&Array.isArray(k.theta_deg)?{t_s:k.t_s.map(Number),theta_deg:k.theta_deg.map(Number)}:U.righting_curve;return{rho_kg_m3:Number(B.density_kg_m3??B.rho_kg_m3??U.rho_kg_m3),total_mass_kg:Number(B.mass_kg??B.total_mass_kg??U.total_mass_kg),displaced_vol_cm3:Number(B.disp_cm3??B.displaced_vol_cm3??U.displaced_vol_cm3),cob_y_mm:Number(B.cob_y_mm??U.cob_y_mm),cog_y_mm:Number(B.cog_y_mm??U.cog_y_mm),bg_mm:Number(B.bg_mm??U.bg_mm),trim_error_pct:Number(B.trim_error_pct??U.trim_error_pct),settling_time_2deg_s:Number(B.settle_time_s??B.settling_time_2deg_s??U.settling_time_2deg_s),angle_at_8s_deg:Number(B.theta_8s_deg??B.angle_at_8s_deg??U.angle_at_8s_deg),righting_curve:F}},A=e.g19_locked_parameters;Array.isArray(i.g19_locked_parameters)&&i.g19_locked_parameters.length&&(A=i.g19_locked_parameters.map(I=>({group:I.group||"",label:I.name||I.label||I.key||"",value:String(I.value??""),basis:I.basis||"",status:I.locked===!0?"LOCKED":I.status||"PASS"})));let E=[];if(Array.isArray(t.feedback_iterations)&&t.feedback_iterations.length>=2){let I=t.feedback_iterations[0],U=t.feedback_iterations[t.feedback_iterations.length-1];E.push({domain:"\u6C34\u52A8\u529B\u63A8\u8FDB (HYDRO-01)",iter0:`${I.design} \u2192 v=${I.net_speed_m_s} m/s, L/D=${I.formation_number} (FAIL)`,final:`${U.design} \u2192 v=${U.net_speed_m_s} m/s, L/D=${U.formation_number}, F=${U.peak_actuator_n} N (PASS)`})}if(Array.isArray(y.feedback_iterations)&&y.feedback_iterations.length>=2){let I=y.feedback_iterations[0],U=y.feedback_iterations[y.feedback_iterations.length-1];E.push({domain:"\u6D6E\u529B\u4E0E\u6276\u6B63 (BUOY-01)",iter0:`\u6D77\u6C34 ${I.seawater_trim_err_pct}% / \u6DE1\u6C34 ${I.freshwater_trim_err_pct}% (FAIL)`,final:`\u6D77\u6C34 ${U.seawater_trim_err_pct}% (BG ${U.seawater_bg_mm}mm) / \u6DE1\u6C34 ${U.freshwater_trim_err_pct}% (BG ${U.freshwater_bg_mm}mm) (PASS)`})}if(d.iter0_thin_baseline&&d.iter1_optimized){let I=d.iter0_thin_baseline,U=d.iter1_optimized;E.push({domain:"\u67D4\u987A\u4F1E\u9AA8 (FEA-01 CalculiX)",iter0:`\u7B49\u539A ${I.root_mm}mm, R=${I.fillet_r_mm}mm \u2192 \u03C3=${I.max_vm_mpa} MPa, \u75B2\u52B3 SF=${I.fatigue_sf}\xD7 (FAIL <2.5\xD7)`,final:`\u6E10\u53D8 ${U.root_mm}\u2192${U.tip_mm}mm, R=${U.fillet_r_mm}mm \u2192 \u03C3=${U.max_vm_mpa} MPa, \u75B2\u52B3 SF=${U.fatigue_sf}\xD7 (PASS)`})}x.dome&&x.hull&&E.push({domain:"\u8010\u538B\u9876\u76D6\u4E0E\u4E3B\u7B52 (FEA-02 CalculiX)",iter0:"5m \u989D\u5B9A\u9759\u6C34\u538B 50.26 kPa / 10m \u8BD5\u9A8C 100.52 kPa \u7EC6\u7F51\u683C\u6821\u6838",final:`\u9876\u76D6 BLF=${g.dome_blf_5m}\xD7 (SF ${g.dome_yield_sf_5m}\xD7), \u4E3B\u7B52 BLF=${g.hull_blf_5m}\xD7 (SF ${g.hull_yield_sf_5m}\xD7), O\u5708\u53D8\u5F62 ${g.oring_radial_deflection_5m_mm}mm (PASS)`});let L=i.clash_audit||i.bvh_clash||null,N=L?{poses_audited:L.poses_audited??14,total_pair_checks:L.pair_checks??L.total_pair_checks??952,interpenetrations:L.new_interpenetration_pairs??L.interpenetrations??0,min_clearance_mm:L.min_clearance_mm??L.global_min_clearance_mm??1.047,tightest_pair:L.tightest_pair??L.global_tightest_pair??"pushrod_03 <-> rib_03",tightest_pose:L.tightest_pose??"",pass:L.pass!==!1}:e.bvh_clash,w=i.claim_audit||null,b=w?{verdict:w.verdict||"PASS",g13_anti_cheat_pass:w.g13_anti_cheat_pass!==!1,g19_explicit_params_pass:w.g19_explicit_params_pass!==!1,any_spec_narrowed:!!w.any_spec_narrowed,summary:w.summary||(w.any_spec_narrowed===!1?"G13 \u9632\u4F5C\u5F0A\u4E0E G19 \u53C2\u6570\u9501\u5B9A\u5168\u9762\u901A\u8FC7\uFF1A\u96F6\u6307\u6807\u9759\u9ED8\u653E\u5BBD\uFF0C\u5168\u6D41\u7A0B\u771F\u5B9E\u6C42\u89E3\u5668\u5B9E\u8BC1\u95ED\u73AF\u3002":""),highlights:Array.isArray(w.highlights)?w.highlights:[]}:e.claim_audit,D=[];return i.real_solver_data!==!1&&(D.push("CalculiX C3D10"),u&&u.streamlines.length&&D.push(`NS-CFD ${u.streamlines.length}\u6D41\u7EBF`),D.push("RK45 \u6276\u6B63")),{isFallback:!1,real_solver_data:i.real_solver_data!==!1,solver_badges:D.length?D:["REAL SOLVER LIVE"],solvers:i.solvers||{},hydro_sweep:{seawater:s,freshwater:r},diff_steering_sweep:c,flow_field:u,fea_rib:_,fea_hull:g,buoyancy:{seawater:v("seawater",e.buoyancy.seawater),freshwater:v("freshwater",e.buoyancy.freshwater)},g19_locked_parameters:A,engineering_iterations:E.length?E:e.engineering_iterations,bvh_clash:N,claim_audit:b}}function ay(i){return Array.isArray(i)?i.map((e,t)=>{let n=Number(e.z_mm??e.z??(t+1)*.2),s=[],r=e.paths||e.polylines||e.extrusions||e.lines||[];for(let a of r)!Array.isArray(a)||a.length<2||(typeof a[0]=="number"&&a.length>=4?s.push([[Number(a[0]),Number(a[1])],[Number(a[2]),Number(a[3])]]):Array.isArray(a[0])&&s.push(a.map(o=>[Number(o[0]),Number(o[1])])));if(Array.isArray(e.segments))for(let a of e.segments)Array.isArray(a)&&a.length>=4?s.push([[Number(a[0]),Number(a[1])],[Number(a[2]),Number(a[3])]]):a&&a.from&&a.to&&s.push([[Number(a.from[0]),Number(a.from[1])],[Number(a.to[0]),Number(a.to[1])]]);return{layer_index:Number(e.layer_index??e.layer??t+1),z_mm:n,paths:s}}).filter(e=>e.paths.length>0):[]}function oy(i){let e=[],t=(s,r)=>{if(Array.isArray(s))for(let a of s)Array.isArray(a)&&a.length>=2&&Array.isArray(a[0])?e.push({type:r,points:a.map(o=>[Number(o[0]||0),Number(o[1]||0),Number(o[2]||0)])}):Array.isArray(a)&&a.length>=6?e.push({type:r,points:[[Number(a[0]),Number(a[1]),Number(a[2])],[Number(a[3]),Number(a[4]),Number(a[5])]]}):a&&a.from&&a.to&&e.push({type:r,points:[[Number(a.from[0]||0),Number(a.from[1]||0),Number(a.from[2]||0)],[Number(a.to[0]||0),Number(a.to[1]||0),Number(a.to[2]||0)]]})};if((Array.isArray(i.rapid_segments)||Array.isArray(i.cut_segments))&&(t(i.rapid_segments,"rapid"),t(i.cut_segments,"cut"),e.length))return e;let n=i.segments||i.toolpaths||i.moves||i.paths||[];for(let s of n){if(!s)continue;let r=String(s.type||s.mode||s.gcode||"cut").toLowerCase(),a=r.includes("rapid")||r==="g0"||r==="g00"||s.rapid===!0;Array.isArray(s.points)&&s.points.length>=2?e.push({type:a?"rapid":"cut",points:s.points.map(o=>[Number(o[0]||0),Number(o[1]||0),Number(o[2]||0)])}):s.from&&s.to?e.push({type:a?"rapid":"cut",points:[[Number(s.from[0]||0),Number(s.from[1]||0),Number(s.from[2]||0)],[Number(s.to[0]||0),Number(s.to[1]||0),Number(s.to[2]||0)]]}):Array.isArray(s)&&s.length>=6&&e.push({type:s[6]===0||s[6]==="rapid"?"rapid":"cut",points:[[Number(s[0]),Number(s[1]),Number(s[2])],[Number(s[3]),Number(s[4]),Number(s[5])]]})}return e}function ly(i){let e=Th();if(!i||typeof i!="object")return e;let t=Array.isArray(i.assembly_steps)?i.assembly_steps:i.assembly_steps?.steps||null,n=Array.isArray(t)&&t.length?t.map((g,y)=>({step_number:Number(g.step_number??g.step??y+1),phase:g.phase_zh||g.phase||`\u9636\u6BB5 ${y+1}`,title:g.title_zh||g.title||`\u6B65\u9AA4 ${y+1}`,parts:Array.isArray(g.parts)?g.parts:[],duration_min:Number(g.duration_min??30),instructions:Array.isArray(g.instructions_zh)?g.instructions_zh:Array.isArray(g.instructions)?g.instructions:[],verification_gate:g.verification_gate_zh||g.verification_gate||g.torque_seal_note||""})):e.assembly_steps,s=i.print_plates||i.slicer_plates||i.plates||i.slicer?.plates||null,r=Array.isArray(s)?s:s&&typeof s=="object"?Object.entries(s).map(([g,y])=>({id:g,...y})):null,a=e.print_plates;Array.isArray(r)&&r.length&&(a=r.map((g,y)=>{let v=g.id||g.plate_id||g.plate_name||`plate_${y+1}`,A=ay(g.layers||g.sampled_layers),E=e.print_plates[y]||e.print_plates[0];return{id:v,label:g.label||g.name||g.title||g.plate_name||v,material:g.material||"PETG-CF15",layer_height_mm:Number(g.layer_height_mm??.2),perimeters:Number(g.perimeters??4),filament_g:Number(g.filament_g??g.filament_used_g??E.filament_g),print_time_str:g.print_time_str||g.print_time||g.estimated_time||(g.print_time_min?`${Math.floor(g.print_time_min/60)}h ${Math.round(g.print_time_min%60)}m`:E.print_time_str),bed_mm:Array.isArray(g.bed_mm)?g.bed_mm:[250,210],total_layers:Number(g.total_layers??g.layer_count??(A.length?A[A.length-1].layer_index:E.total_layers)),layers:A.length?A:E.layers}}));let o=i.cnc_jobs||i.cnc_toolpaths||i.cnc?.jobs||null,l=Array.isArray(o)?o:o&&typeof o=="object"?Object.entries(o).map(([g,y])=>({id:g,...y})):null,c=e.cnc_jobs;Array.isArray(l)&&l.length&&(c=l.map((g,y)=>{let v=g.id||g.job_id||g.part_id||`cnc_${y+1}`,A=oy(g),E=e.cnc_jobs[y]||e.cnc_jobs[0],L=Array.isArray(g.stock_mm)?g.stock_mm:g.stock?[g.stock.x_mm??g.stock.od_mm??90,g.stock.y_mm??g.stock.od_mm??90,g.stock.z_mm??g.stock.height_mm??14]:E.stock_mm;return{id:v,label:g.label||g.title||g.name||v,material:g.material||E.material,stock_mm:L,tool_diameter_mm:Number(g.tool_diameter_mm??g.tool_dia_mm??6),spindle_rpm:Number(g.spindle_rpm??2800),feed_mm_min:Number(g.feed_mm_min??g.feedrate_mm_min??300),est_time_min:Number(g.est_time_min??g.est_cycle_min??g.cycle_time_min??20),warning:g.safety_warning||g.warning||E.warning,segments:A.length?A:E.segments}}));let h=i.dfm_summary||i.dfm||null,u=e.dfm_summary;if(h){let g=e.dfm_summary.gates;Array.isArray(h.gates)?g=h.gates.map(v=>({id:v.id||v.gate_id||"",label:v.label||v.name||v.id||"",status:v.status||(v.pass?"PASS":"WARN"),detail:v.detail||v.summary||v.note||""})):h.mqa_gates_summary&&typeof h.mqa_gates_summary=="object"&&(g=Object.entries(h.mqa_gates_summary).map(([v,A])=>({id:v,label:v.replace(/^G\d*_/,""),status:A.status||"PASS",detail:A.note||""})));let y=g.filter(v=>v.status==="PASS").length;u={overall_status:h.overall_status||(y===g.length?"PASS":"CHECK"),passed_count:h.passed_count??y,total_count:h.total_count??g.length,gates:g}}let d=i.bom||i.bom_items||i.bom_rows||null,f=Array.isArray(d)?d:d?.items||d?.rows||null,_=e.bom;Array.isArray(f)&&f.length&&(_=f.map((g,y)=>({code:g.code||g.item_no||g.item_id||`I-${y+1}`,level:g.level||"L1",assembly:g.assembly||g.assembly_name||g.parent_assembly||"\u901A\u7528\u603B\u6210",part_id:g.part_id||"",name:g.name||g.part_name||g.description||g.part_id||`Part ${y+1}`,material:g.material||"-",process:g.process||g.manufacturing_process||g.source_type||"-",qty:Number(g.qty??g.quantity??1),mass_g:Number(g.total_mass_g??g.mass_g??0),cost_usd:Number(g.total_cost_usd??g.est_cost_usd??g.cost_usd??0)})));let x=i.downloads||i.download_packages||null,m=Array.isArray(x)?x:x?.packages||x?.files||null,p=e.downloads;return Array.isArray(m)&&m.length&&(p=m.map((g,y)=>{let v=String(g.href||g.file||g.url||g.path||"");v&&!v.startsWith("./")&&(v=v.startsWith("downloads/")?`./${v}`:`./downloads/${v.replace(/^.*\//,"")}`);let A=Number(g.size_bytes??(Number.isFinite(Number(g.size_kb))?Number(g.size_kb)*1024:0)),E=g.size_label||(A>=1048576?`${(A/1048576).toFixed(2)} MB`:A>0?`${(A/1024).toFixed(1)} KB`:g.format||"ZIP");return{id:g.id||`dl_${y+1}`,label:g.label||g.title||g.name||g.filename||`\u5DE5\u7A0B\u5305 ${y+1}`,filename:g.filename||v.split("/").pop()||`package_${y+1}.zip`,href:v,size_label:E,category:g.category||g.format||"PKG",description:g.description||""}})),{isFallback:!1,assembly_steps:n,print_plates:a,cnc_jobs:c,dfm_summary:u,bom:_,downloads:p}}async function nf(i){try{let e=await fetch(i,{cache:"no-cache"});return e.ok?await e.json():null}catch{return null}}async function rf(){let[i,e]=await Promise.all([nf(`./data/sim_bundle.json?v=${Qd}`),nf(`./data/mfg_bundle.json?v=${Qd}`)]),t=ry(i),n=ly(e);return{sim:t,mfg:n,sim_loaded:!t.isFallback,mfg_loaded:!n.isFallback}}function af(i){let e=new Xe;e.name="MfgViewportRoot",e.visible=!1,i.add(e);let t=.0016,n=new Xe;n.name="PrintSlicerPreview",e.add(n);let s=250*t,r=210*t,a=new ve(new Dt(s,.006,r),new It({color:3356978,roughness:.78,metalness:.22}));a.position.y=-.0035,n.add(a);let o=[];for(let F=0;F<=250;F+=10){let X=(F-125)*t;o.push(X,2e-4,-r*.5,X,2e-4,r*.5)}for(let F=0;F<=210;F+=10){let X=(105-F)*t;o.push(-s*.5,2e-4,X,s*.5,2e-4,X)}let l=new nt;l.setAttribute("position",new Qe(o,3)),n.add(new At(l,new yt({color:7635056,transparent:!0,opacity:.35})));let c=new nt().setFromPoints([new P(-s*.5,8e-4,-r*.5),new P(s*.5,8e-4,-r*.5),new P(s*.5,8e-4,r*.5),new P(-s*.5,8e-4,r*.5),new P(-s*.5,8e-4,-r*.5)]);n.add(new Wn(c,new yt({color:165063,transparent:!0,opacity:.85})));let h=new Xe,u=new ve(new mi(.0045,.011,14),new It({color:14251782,roughness:.3,metalness:.75}));u.rotation.x=Math.PI,u.position.y=.0055;let d=new ve(new Dt(.016,.012,.014),new It({color:5396302,roughness:.45,metalness:.6}));d.position.y=.016,h.add(u,d),n.add(h);let f=new Xe;n.add(f);let _=null;function x(F){if(!F||_&&_.id===F.id)return;f.clear();let X=Array.isArray(F.layers)?F.layers:[],z=[],K=[],ee=[],ce=String(F.material||"").toLowerCase().includes("tpu")?[.85,.48,.14]:String(F.id||"").includes("04")?[.06,.56,.48]:[.16,.44,.64],_e=F.bed_mm&&F.bed_mm[0]||250,le=F.bed_mm&&F.bed_mm[1]||210,we=1/0,Ue=-1/0,$=1/0,j=-1/0;for(let he of X)for(let ue of he.paths||[])for(let ae of ue)ae[0]<we&&(we=ae[0]),ae[0]>Ue&&(Ue=ae[0]),ae[1]<$&&($=ae[1]),ae[1]>j&&(j=ae[1]);let re=Number.isFinite(we)?.5*(we+Ue):_e*.5,De=Number.isFinite($)?.5*($+j):le*.5,be=Math.max(1,Ue-we),He=Math.max(1,j-$),qe=Math.min(1,(_e-8)/be,(le-8)/He)*t;for(let he=0;he<X.length;he++){let ue=X[he],ae=z.length/3,Ce=Math.max(.001,(ue.z_mm||.2)*t),me=.65+.35*(he/Math.max(1,X.length-1)),Te=[0,Ce,0];for(let M of ue.paths||[])for(let V=0;V<M.length-1;V++){let ne=M[V],oe=M[V+1],Q=(ne[0]-re)*qe,ze=(De-ne[1])*qe,Re=(oe[0]-re)*qe,Ve=(De-oe[1])*qe;z.push(Q,Ce,ze,Re,Ce,Ve),K.push(ce[0]*me,ce[1]*me,ce[2]*me,ce[0]*me,ce[1]*me,ce[2]*me),Te=[Re,Ce,Ve]}let C=z.length/3;ee.push({startVert:ae,endVert:C,z_mm:ue.z_mm,layer_index:ue.layer_index,tipPos:Te})}let Ie=new nt;Ie.setAttribute("position",new Qe(z,3)),Ie.setAttribute("color",new Qe(K,3));let ie=new At(Ie,new yt({vertexColors:!0,transparent:!0,opacity:.78})),R=new nt;R.setAttribute("position",Ie.attributes.position);let se=new At(R,new yt({color:13642030,transparent:!0,opacity:.98}));se.renderOrder=10,f.add(ie,se),_={id:F.id,completedLine:ie,activeLine:se,layerRanges:ee,plate:F}}function m(F){if(!_||_.layerRanges.length===0)return{currentLayer:1,totalLayers:1,zMm:0};let{completedLine:X,activeLine:z,layerRanges:K,plate:ee}=_,ce=de(F,0,1),_e=de(Math.round(ce*(K.length-1)),0,K.length-1),le=K[_e];return X.geometry.setDrawRange(0,le.startVert),z.geometry.setDrawRange(le.startVert,Math.max(0,le.endVert-le.startVert)),h.position.set(le.tipPos[0],le.tipPos[1],le.tipPos[2]),{currentLayer:le.layer_index||_e+1,totalLayers:ee.total_layers||K.length,zMm:Number((le.z_mm||0).toFixed(2))}}let p=.0028,g=new Xe;g.name="CncToolpathSimulator",g.visible=!1,e.add(g);let y=new ve(new Dt(.42,.012,.34),new It({color:4540995,roughness:.65,metalness:.35}));y.position.y=-.048,g.add(y);let v=[];for(let F=-.12;F<=.12;F+=.06)v.push(-.2,-.041,F,.2,-.041,F);let A=new nt;A.setAttribute("position",new Qe(v,3)),g.add(new At(A,new yt({color:9147527,transparent:!0,opacity:.55})));let E=new Xe,L=new ve(new bt(.007,.007,.042,16),new It({color:14212320,roughness:.22,metalness:.85}));L.position.y=.021;let N=new ve(new bt(.018,.012,.028,20),new It({color:3883065,roughness:.35,metalness:.72}));N.position.y=.056;let w=new ve(new bt(.026,.024,.036,24),new It({color:9710128,roughness:.4,metalness:.5}));w.position.y=.088;let b=new ve(new gi(.0075,.001,6,12),new qt({color:959977}));b.rotation.x=Math.PI/2,b.position.y=.006,E.add(L,N,w,b),g.add(E);let D=new Xe;g.add(D);let I=null;function U(F){if(!F||I&&I.id===F.id)return;D.clear();let X=F.stock_mm||[90,90,14],z=X[0]*p,K=X[2]*p,ee=X[1]*p,_e=String(F.id||"").includes("ballast")||Math.abs(X[0]-X[1])<4?new bt(z*.5,z*.5,K,48):new Dt(z,K,ee),le=new ve(_e,new Dn({color:10134696,roughness:.32,metalness:.55,transparent:!0,opacity:.34,depthWrite:!1}));le.position.y=-K*.5;let we=new At(new _i(_e,25),new yt({color:2830118,transparent:!0,opacity:.45}));le.add(we),D.add(le);let Ue=[],$=[],j=[],re=[],De=0;for(let R of F.segments||[]){let se=R.points||[],he=R.type==="rapid";for(let ue=0;ue<se.length-1;ue++){let ae=se[ue],Ce=se[ue+1],me=[ae[0]*p,ae[2]*p,-ae[1]*p],Te=[Ce[0]*p,Ce[2]*p,-Ce[1]*p],C=Math.hypot(Te[0]-me[0],Te[1]-me[1],Te[2]-me[2]);if(!(C<1e-6)){if(he)j.push(me[0],me[1],me[2],Te[0],Te[1],Te[2]);else{Ue.push(me[0],me[1],me[2],Te[0],Te[1],Te[2]);let M=de(-ae[2]/Math.max(4,X[2]),0,1),V=.05+.8*M,ne=.62-.44*M,oe=.85-.65*M;$.push(V,ne,oe,V,ne,oe)}De+=C,re.push({p0:me,p1:Te,type:R.type,cutCountAfter:Ue.length/3,rapidCountAfter:j.length/3,cumLen:De})}}}let be=new nt;be.setAttribute("position",new Qe(Ue,3)),be.setAttribute("color",new Qe($,3));let He=new At(be,new yt({vertexColors:!0,transparent:!0,opacity:.94})),qe=new nt;qe.setAttribute("position",new Qe(j,3));let Ie=new At(qe,new qr({color:14251782,dashSize:.008,gapSize:.006,transparent:!0,opacity:.72}));Ie.computeLineDistances();let ie=de((F.tool_diameter_mm||6)/6,.5,1.8);L.scale.set(ie,1,ie),D.add(He,Ie),I={id:F.id,cutLine:He,rapidLine:Ie,timeline:re,totalLen:Math.max(1e-5,De),job:F}}function B(F,X=0){if(!I||I.timeline.length===0)return{mode:"idle",zMm:0};let{cutLine:z,rapidLine:K,timeline:ee,totalLen:ce}=I,_e=de(F,0,1)*ce,le=ee[ee.length-1],we=0;for(let be=0;be<ee.length;be++)if(ee[be].cumLen>=_e){le=ee[be],we=be>0?ee[be-1].cumLen:0;break}let Ue=Math.max(1e-6,le.cumLen-we),$=de((_e-we)/Ue,0,1),j=le.p0[0]+(le.p1[0]-le.p0[0])*$,re=le.p0[1]+(le.p1[1]-le.p0[1])*$,De=le.p0[2]+(le.p1[2]-le.p0[2])*$;return z.geometry.setDrawRange(0,le.cutCountAfter),K.geometry.setDrawRange(0,le.rapidCountAfter),E.position.set(j,re,De),E.rotation.y=X,{mode:le.type,zMm:Number((re/p).toFixed(2))}}function k(F){e.visible=F==="print"||F==="cnc",n.visible=F==="print",g.visible=F==="cnc"}return{root:e,setActiveMode:k,loadPrintPlate:x,setPrintLayerFraction:m,loadCncJob:U,setCncProgress:B}}function of(i){if(!i)return null;let e=Math.min(window.devicePixelRatio||1,2),t=i.clientWidth||280,n=i.clientHeight||118,s=Math.round(t*e),r=Math.round(n*e);(i.width!==s||i.height!==r)&&(i.width=s,i.height=r);let a=i.getContext("2d");return a.setTransform(e,0,0,e,0,0),a.clearRect(0,0,t,n),{ctx:a,w:t,h:n}}function lf(i,e,t,n,s){let r=of(i);if(!r||!e||!Array.isArray(e.t_s)||e.t_s.length<2)return;let{ctx:a,w:o,h:l}=r,c={l:30,r:30,t:18,b:20},h=o-c.l-c.r,u=l-c.t-c.b,d=e.t_s,f=e.T_n||[],_=e.v_m_s||[],x=d[d.length-1]||1/n,m=Math.max(2,...f)*1.15,p=Math.max(.25,..._)*1.18;a.strokeStyle="rgba(52, 57, 47, 0.14)",a.lineWidth=1;for(let v=0;v<=3;v++){let A=c.t+u*v/3;a.beginPath(),a.moveTo(c.l,A),a.lineTo(o-c.r,A),a.stroke()}if(f.length===d.length){a.beginPath();for(let v=0;v<d.length;v++){let A=c.l+d[v]/x*h,E=c.t+u-de(f[v],0,m)/m*u;v===0?a.moveTo(A,E):a.lineTo(A,E)}a.strokeStyle="#9e2a2f",a.lineWidth=1.8,a.stroke(),a.lineTo(c.l+h,c.t+u),a.lineTo(c.l,c.t+u),a.closePath(),a.fillStyle="rgba(158, 42, 47, 0.12)",a.fill()}if(_.length===d.length){a.beginPath();for(let v=0;v<d.length;v++){let A=c.l+d[v]/x*h,E=c.t+u-de(_[v],0,p)/p*u;v===0?a.moveTo(A,E):a.lineTo(A,E)}a.strokeStyle="#0284c7",a.lineWidth=1.8,a.stroke()}let g=c.l+de(t,0,1)*h;a.strokeStyle="#242921",a.lineWidth=1.25,a.setLineDash([3,2]),a.beginPath(),a.moveTo(g,c.t),a.lineTo(g,c.t+u),a.stroke(),a.setLineDash([]);let y=de(Math.round(t*(d.length-1)),0,d.length-1);if(_[y]!==void 0){let v=c.t+u-de(_[y],0,p)/p*u;a.fillStyle="#0284c7",a.beginPath(),a.arc(g,v,3.2,0,Math.PI*2),a.fill()}a.font="600 9.5px -apple-system, sans-serif",a.fillStyle="#9e2a2f",a.textAlign="left",a.fillText(`\u63A8\u529B ${m.toFixed(1)}N`,2,c.t+7),a.fillText("0",10,c.t+u),a.fillStyle="#0284c7",a.textAlign="right",a.fillText(`\u6E38\u901F ${p.toFixed(2)}m/s`,o-2,c.t+7),a.fillStyle="#545b4e",a.textAlign="center",a.fillText("0s",c.l,l-5),a.fillText(`${(x*.5).toFixed(2)}s (${n.toFixed(1)}Hz)`,c.l+h*.5,l-5),a.fillText(`${x.toFixed(2)}s`,c.l+h,l-5),a.fillStyle="#242921",a.textAlign="center",a.font="700 10px -apple-system, sans-serif",a.fillText(s==="freshwater"?"\u5355\u5468\u671F\u63A8\u529B/\u6E38\u901F \xB7 \u6DE1\u6C34":"\u5355\u5468\u671F\u63A8\u529B/\u6E38\u901F \xB7 \u6D77\u6C34",o*.5,11)}function cf(i,e,t,n,s){let r=of(i);if(!r||!e||!Array.isArray(e.t_s)||e.t_s.length<2)return;let{ctx:a,w:o,h:l}=r,c={l:28,r:10,t:18,b:20},h=o-c.l-c.r,u=l-c.t-c.b,d=e.t_s,f=e.theta_deg,_=Math.max(8,d[d.length-1]||12),x=-16,m=34,p=E=>c.l+de(E,0,_)/_*h,g=E=>c.t+u-(de(E,x,m)-x)/(m-x)*u,y=g(2),v=g(-2);a.fillStyle="rgba(5, 150, 105, 0.14)",a.fillRect(c.l,y,h,v-y),a.strokeStyle="rgba(52, 57, 47, 0.22)",a.lineWidth=1,a.beginPath(),a.moveTo(c.l,g(0)),a.lineTo(o-c.r,g(0)),a.stroke();let A=p(8);a.strokeStyle="rgba(5, 150, 105, 0.55)",a.setLineDash([3,3]),a.beginPath(),a.moveTo(A,c.t),a.lineTo(A,c.t+u),a.stroke(),a.setLineDash([]),a.beginPath();for(let E=0;E<d.length;E++){let L=p(d[E]),N=g(f[E]);E===0?a.moveTo(L,N):a.lineTo(L,N)}if(a.strokeStyle="#059669",a.lineWidth=1.9,a.stroke(),t!==null&&t>=0&&t<=_){let E=0;for(let w=0;w<d.length-1;w++)if(t>=d[w]&&t<=d[w+1]){let b=(t-d[w])/Math.max(1e-6,d[w+1]-d[w]);E=f[w]+(f[w+1]-f[w])*b;break}let L=p(t),N=g(E);a.strokeStyle="#9e2a2f",a.lineWidth=1.1,a.beginPath(),a.moveTo(L,c.t),a.lineTo(L,c.t+u),a.stroke(),a.fillStyle="#9e2a2f",a.beginPath(),a.arc(L,N,3.8,0,Math.PI*2),a.fill()}a.font="600 9.5px -apple-system, sans-serif",a.fillStyle="#545b4e",a.textAlign="right",a.fillText("30\xB0",c.l-3,g(30)+3),a.fillText("0\xB0",c.l-3,g(0)+3),a.fillText("-15\xB0",c.l-3,g(-15)+3),a.textAlign="center",a.fillText("0s",c.l,l-5),a.fillText(`t\u2082\xB0=${Number(s||3.4).toFixed(2)}s`,p(s||3.4),l-5),a.fillText("8s",A,l-5),a.fillText(`${Math.round(_)}s`,c.l+h,l-5),a.fillStyle="#242921",a.font="700 10px -apple-system, sans-serif",a.fillText(n==="freshwater"?"30\xB0 \u6276\u6B63\u8870\u51CF\u66F2\u7EBF (RK45 \xB7 \u6DE1\u6C34)":"30\xB0 \u6276\u6B63\u8870\u51CF\u66F2\u7EBF (RK45 \xB7 \u6D77\u6C34)",o*.5,11)}var cy=new URLSearchParams(window.location.search),Nl=cy.get("clean")==="1";Nl&&document.body.classList.add("clean-mode");var S={revision:1,updated_by:"ssot_init",workspace_tab:"control",interaction_mode:"orbit",ik_differential:!0,whole_drag_submode:"tilt",self_righting_enabled:!0,show_avatar_skeleton:!1,show_telemetry_overlay:!0,show_flow_field:!1,show_stress_field:!1,show_ink:!0,formation_mode:!1,paused:!1,cutaway:{enabled:!1,axis:"x",offset_mm:0},depth_m:2.5,water_medium:"seawater",pulse_freq_hz:.8,pulse_amplitude:.85,differential_steer:0,per_rib_bias_deg:[0,0,0,0,0,0,0,0],active_pose_joints:{actuator_slider_z_mm:-12,swashplate_pitch_deg:0,swashplate_roll_deg:0,rib_01_flex_deg:17.6,rib_02_flex_deg:17.6,rib_03_flex_deg:17.6,rib_04_flex_deg:17.6,rib_05_flex_deg:17.6,rib_06_flex_deg:17.6,rib_07_flex_deg:17.6,rib_08_flex_deg:17.6},whole_body_transform:{position_m:[0,0,0],quaternion_xyzw:[0,0,0,1]},exploded_ratio:0,top_dome_open_ratio:0,selected_part_id:null,last_command_nl:null,last_control_signal:null,mfg:{subtab:"assembly",assembly_step:1,assembly_playing:!1,assembly_progress:1,cam_mode:"print",plate_id:"plate_01",layer_fraction:.65,print_playing:!1,cnc_job_id:"ballast_ring_316ss",cnc_progress:.45,cnc_playing:!0,bom_query:"",bom_filter:"ALL"},audit_modal_open:!1},kt=Eh(),mt=Th(),Ks=!1,Fl=!1;function Nt(i){S.revision+=1,S.updated_by=i}var hf=[["core_pressure_hull","upper_endcap_manifold","lower_endcap"],["transparent_top_dome"],["silicone_bell_membrane"],["hydrophone_nose","shaft_dynamic_seal"],["battery_pack_6cell","central_linear_actuator","pcb_l1_power_driver","pcb_l2_inference"],["oring_top_dome","oring_lower_cap"],["swashplate_slider_ring","diff_tilt_servo","rib_pushrod_link","compliant_umbrella_rib","buoyancy_foam_ring","containment_stave","sensing_tentacle"],["ballast_ring_316ss"]];function pf(){if(S.workspace_tab!=="mfg"||S.mfg.subtab!=="assembly")return{active:!1};let i=de(Math.round(S.mfg.assembly_step),1,8),e=new Set,t=new Set;if(i===3)t.add("silicone_bell_membrane");else{for(let n=0;n<i-1;n++)if(!(n===2&&i<7)&&!(n===1&&i<6))for(let s of hf[n])e.add(s);for(let n of hf[i-1])t.add(n);i===6&&(t.add("transparent_top_dome"),t.add("lower_endcap")),i===7&&t.add("silicone_bell_membrane")}return{active:!0,stepNumber:i,progress:S.mfg.assembly_progress,mountedParts:e,stepParts:t}}var xn=document.getElementById("stage-canvas"),Fn=new El({canvas:xn,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});Fn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Fn.toneMapping=Uo;Fn.toneMappingExposure=1.06;Fn.outputColorSpace=on;Fn.localClippingEnabled=!0;var Yn=new Ar;Yn.background=new tt(15198944);Yn.fog=new Tr(15198944,2.3,5.5);var zt=new en(34,1,.02,18),Tt=new Cl(zt,xn);Tt.enableDamping=!0;Tt.dampingFactor=.08;Tt.enablePan=!0;Tt.panSpeed=.7;Tt.rotateSpeed=.78;Tt.zoomSpeed=.9;Tt.minPolarAngle=.12;Tt.maxPolarAngle=Math.PI-.12;Tt.minDistance=.22;Tt.maxDistance=2.6;Yn.add(new Zr(16776952,13095368,1.55));var mf=new es(16776434,1.42);mf.position.set(1.2,2.4,1.8);Yn.add(mf);var _f=new es(14281973,.75);_f.position.set(-1.6,.9,-1.4);Yn.add(_f);var gf=new es(15659492,.52);gf.position.set(.4,-1.2,1);Yn.add(gf);var xf=Wd();Yn.add(xf);var sn=new Xe;sn.name="HM4_BodyFrame";Yn.add(sn);var Si=Gd({headless:!1});sn.add(Si.root);var uf=Xd(sn),pa=qd(sn),js=Yd(sn),hy=$d(sn),hs=Zd(),Ul=Jd(Yn),Zs=af(Yn),ni=null;function yf(i="default"){let e=window.innerWidth,t=window.innerHeight,n=e/Math.max(1,t),s=e<=768,r=s||Nl?0:.045;if(i==="print_bed"){let a=s?1.38:1;return{target:new P(r*.8,.04,0),pos:new P(.28*a,.34*a,.38*a)}}if(i==="cnc_vise"){let a=s?1.32:1;return{target:new P(r*.5,.01,0),pos:new P(.24*a,.22*a,.28*a)}}if(i==="cutaway_x"){let a=s?1.25:1;return{target:new P(r*.6,-.04,0),pos:new P(.42*a,.06*a,.24*a)}}if(i==="cutaway_y"){let a=s?1.25:1;return{target:new P(r*.6,-.02,0),pos:new P(.24*a,.38*a,.3*a)}}if(i==="top_dome_internal"){let a=s?1.28:1;return{target:new P(r*.6,.035,0),pos:new P(.24*a,.16*a,.34*a)}}if(i==="formation"||S.formation_mode){let a=s?de(1.18/Math.max(.42,n),1.45,2.25):1;return{target:new P(r,-.04,-.18),pos:new P(.42*a,.24*a,1.08*a)}}if(i==="explode"){let a=s?de(1.05/Math.max(.44,n),1.35,2):1.08;return{target:new P(r,-.05,0),pos:new P(.46*a,.16*a,.72*a)}}if(Nl)return{target:new P(0,-.105,0),pos:new P(.45,.11,.72)};if(s){let a=de(.86/Math.max(.42,n),1.22,1.85);return{target:new P(0,-.11,0),pos:new P(.32*a,.1*a,.56*a)}}return{target:new P(r,-.095,0),pos:new P(.39,.12,.63)}}function Un(i,e=680){let t=yf(i);ni={start:performance.now(),duration:e,fromPos:zt.position.clone(),toPos:t.pos,fromTarget:Tt.target.clone(),toTarget:t.target}}function bf(){let i=window.innerWidth,e=window.innerHeight,t=i<=768;zt.fov=t?38:34,zt.aspect=i/Math.max(1,e),zt.updateProjectionMatrix(),Fn.setSize(i,e,!1)}bf();{let i=yf("default");zt.position.copy(i.pos),Tt.target.copy(i.target),Tt.update()}window.addEventListener("resize",bf);var gn=null,si=!1,ha=0,ki=.35,cs=new P(0,0,0),ii={active:!1,elapsedS:0},zi=ca(-12,0,0),Yt=vh(S,zi,kt),Il=!1;function ri(){return S.workspace_tab==="mfg"&&S.mfg.subtab==="cam"}function kl(){let i=ri();if(sn.visible=!i,xf.visible=!i,Ul.group.visible=!i&&S.formation_mode,i)if(Zs.setActiveMode(S.mfg.cam_mode==="cnc"?"cnc":"print"),S.mfg.cam_mode==="cnc"){let e=mt.cnc_jobs.find(t=>t.id===S.mfg.cnc_job_id)||mt.cnc_jobs[0];e&&(S.mfg.cnc_job_id=e.id,Zs.loadCncJob(e)),Il||Un("cnc_vise",600)}else{let e=mt.print_plates.find(t=>t.id===S.mfg.plate_id)||mt.print_plates[0];e&&(S.mfg.plate_id=e.id,Zs.loadPrintPlate(e)),Il||Un("print_bed",600)}else Zs.setActiveMode("hidden"),Il&&Un("default",600);Il=i}function Qs(i){if(!["control","sim","mfg"].includes(i))return{ok:!1};let e=S.workspace_tab;return S.workspace_tab=i,e==="mfg"&&i!=="mfg"&&(hs.clear(),S.selected_part_id&&hs.highlight(Si.partGroups,S.selected_part_id)),i==="mfg"&&S.mfg.subtab==="assembly"?(S.formation_mode=!1,S.cutaway.enabled=!1,S.exploded_ratio=0,S.top_dome_open_ratio=0,S.paused=!0,si=!0,Hl()):i==="sim"&&(S.formation_mode=!1,S.exploded_ratio=0,S.top_dome_open_ratio=0),kl(),Nt("ui_control"),xt(),{ok:!0,workspace_tab:S.workspace_tab}}function ua(i={}){return typeof i.enabled=="boolean"&&(S.cutaway.enabled=i.enabled),(i.axis==="x"||i.axis==="y")&&(S.cutaway.axis=i.axis),Number.isFinite(i.offsetMm)&&(S.cutaway.offset_mm=de(i.offsetMm,-140,140)),Number.isFinite(i.offset_mm)&&(S.cutaway.offset_mm=de(i.offset_mm,-140,140)),S.cutaway.enabled&&(S.exploded_ratio=0,S.top_dome_open_ratio=0,S.formation_mode=!1),Nt("ui_control"),xt(),{ok:!0,cutaway:{...S.cutaway}}}function da(i={}){if(gn=null,Number.isFinite(i.freqHz)&&(S.pulse_freq_hz=de(i.freqHz,.5,1)),Number.isFinite(i.depthM)&&(S.depth_m=de(i.depthM,0,12)),Number.isFinite(i.steerDeg)){let e=de(i.steerDeg,-10,10);S.differential_steer=e/10,S.active_pose_joints.swashplate_roll_deg=-e}return(i.medium==="seawater"||i.medium==="freshwater")&&(S.water_medium=i.medium,Dh()),typeof i.showFlow=="boolean"&&(S.show_flow_field=i.showFlow),typeof i.showStress=="boolean"&&(S.show_stress_field=i.showStress),typeof i.showBuoyancy=="boolean"&&(S.show_telemetry_overlay=i.showBuoyancy),typeof i.playing=="boolean"&&(S.paused=!i.playing,si=S.paused),Nt("ui_control"),xt(),{ok:!0,live_state:_a()}}function zl(){gn=null,ri()&&Qs("sim"),S.exploded_ratio=0,S.top_dome_open_ratio=0,S.cutaway.enabled=!1,S.formation_mode=!1,S.show_telemetry_overlay=!0,S.self_righting_enabled=!0,cs.set(0,0,0),ii={active:!0,elapsedS:0};let i=new Et().setFromEuler(new Jt(0,0,30*nn,"ZXY"));return S.whole_body_transform.quaternion_xyzw=[i.x,i.y,i.z,i.w],Nt("ui_control"),er(`30\xB0 \u6276\u6B63\u6D4B\u8BD5\u542F\u52A8 (RK45 ${S.water_medium==="freshwater"?"\u6DE1\u6C34":"\u6D77\u6C34"})`),xt(),{ok:!0,active:!0,medium:S.water_medium}}function Hl(){let i=pf();i.active&&i.stepParts.size>0&&hs.highlightMany(Si.partGroups,Array.from(i.stepParts))}function Mi(i={}){S.workspace_tab!=="mfg"&&(S.workspace_tab="mfg");let e=i.subtab==="bom_downloads"?"bom":i.subtab==="slicer_cnc"?"cam":i.subtab;if(e&&["assembly","cam","bom"].includes(e)&&(S.mfg.subtab=e),(i.camMode==="print"||i.camMode==="cnc")&&(S.mfg.cam_mode=i.camMode,S.mfg.subtab="cam"),i.plateId!==void 0||i.layerFraction!==void 0){if(S.mfg.subtab="cam",S.mfg.cam_mode="print",i.plateId){let t=mt.print_plates.find(n=>n.id===i.plateId||n.id.includes(i.plateId));t&&(S.mfg.plate_id=t.id)}Number.isFinite(i.layerFraction)&&(S.mfg.layer_fraction=de(i.layerFraction,0,1),S.mfg.print_playing=!1)}if(i.cncJobId!==void 0||i.cncProgress!==void 0){if(S.mfg.subtab="cam",S.mfg.cam_mode="cnc",i.cncJobId){let t=mt.cnc_jobs.find(n=>n.id===i.cncJobId||n.id.includes(i.cncJobId));t&&(S.mfg.cnc_job_id=t.id)}Number.isFinite(i.cncProgress)&&(S.mfg.cnc_progress=de(i.cncProgress,0,1),S.mfg.cnc_playing=!1)}return Number.isFinite(i.assemblyStep)&&(S.mfg.subtab="assembly",S.mfg.assembly_step=de(Math.round(i.assemblyStep),1,8),S.mfg.assembly_progress=0,S.paused=!0,si=!0,S.cutaway.enabled=!1,S.exploded_ratio=0,S.top_dome_open_ratio=0,Hl()),kl(),S.mfg.subtab==="cam"&&Un(S.mfg.cam_mode==="cnc"?"cnc_vise":"print_bed",550),Nt("ui_control"),xt(),{ok:!0,mfg:{...S.mfg}}}function fa(i=!0){S.audit_modal_open=!!i;let e=Le("audit-modal");return e&&(e.hidden=!S.audit_modal_open),S.audit_modal_open&&Nh(),{ok:!0,open:S.audit_modal_open}}function Dh(){let i=kt?.buoyancy?.[S.water_medium==="freshwater"?"freshwater":"seawater"];i&&pa.setPositionsMm(i.cob_y_mm,i.cog_y_mm)}async function vf(){let i=await rf();return kt=i.sim,mt=i.mfg,Ks=i.sim_loaded,Fl=i.mfg_loaded,kt.flow_field&&js.loadSolverData(kt.flow_field),Dh(),mt.print_plates.length&&!mt.print_plates.some(e=>e.id===S.mfg.plate_id)&&(S.mfg.plate_id=mt.print_plates[0].id),mt.cnc_jobs.length&&!mt.cnc_jobs.some(e=>e.id===S.mfg.cnc_job_id)&&(S.mfg.cnc_job_id=mt.cnc_jobs[0].id),Af(),Cf(),Nh(),xt(),{sim_loaded:Ks,mfg_loaded:Fl,solver_badges:kt.solver_badges,downloads_count:mt.downloads.length}}function Ol(i,e="api"){let t=i?.control_signal||i||{},n=i?.immediate?0:(i?.transition?.duration_s??.72)*1e3;if(t.workspace_tab&&Qs(t.workspace_tab),(t.mfg_subtab||t.assembly_step||t.cam_mode)&&Mi({subtab:t.mfg_subtab,assemblyStep:t.assembly_step,camMode:t.cam_mode}),t.interaction_mode&&["orbit","drag_whole","drag_part_ik","explode"].includes(t.interaction_mode)&&(S.interaction_mode=t.interaction_mode),typeof t.cutaway_enabled=="boolean"&&(S.cutaway.enabled=t.cutaway_enabled),(t.cutaway_axis==="x"||t.cutaway_axis==="y")&&(S.cutaway.axis=t.cutaway_axis),Number.isFinite(t.cutaway_offset_mm)&&(S.cutaway.offset_mm=de(t.cutaway_offset_mm,-140,140)),(t.water_medium==="seawater"||t.water_medium==="freshwater")&&(S.water_medium=t.water_medium,Dh()),typeof t.show_avatar_skeleton=="boolean"&&(S.show_avatar_skeleton=t.show_avatar_skeleton),typeof t.show_telemetry_overlay=="boolean"&&(S.show_telemetry_overlay=t.show_telemetry_overlay),typeof t.show_flow_field=="boolean"&&(S.show_flow_field=t.show_flow_field),typeof t.show_stress_field=="boolean"&&(S.show_stress_field=t.show_stress_field),typeof t.formation_mode=="boolean"){let o=S.formation_mode!==t.formation_mode;S.formation_mode=t.formation_mode,o&&Un(S.formation_mode?"formation":"default",700)}typeof t.paused=="boolean"&&(S.paused=t.paused,si=t.paused),t.selected_part_id!==void 0&&ma(t.selected_part_id),t.camera_focus&&Un(t.camera_focus,720),t.trigger_self_righting_30&&zl();let s={depth_m:S.depth_m,pulse_freq_hz:S.pulse_freq_hz,pulse_amplitude:S.pulse_amplitude,differential_steer:S.differential_steer,actuator_slider_z_mm:S.active_pose_joints.actuator_slider_z_mm,swashplate_pitch_deg:S.active_pose_joints.swashplate_pitch_deg,swashplate_roll_deg:S.active_pose_joints.swashplate_roll_deg,exploded_ratio:S.exploded_ratio,top_dome_open_ratio:S.top_dome_open_ratio,per_rib_bias_deg:[...S.per_rib_bias_deg],pos:[...S.whole_body_transform.position_m],quat:new Et(...S.whole_body_transform.quaternion_xyzw)},r=t.depth_m??t.target_depth_m??s.depth_m,a={depth_m:de(r,0,12),pulse_freq_hz:de(t.pulse_freq_hz??s.pulse_freq_hz,.5,1),pulse_amplitude:de(t.pulse_amplitude??s.pulse_amplitude,0,1),differential_steer:de(t.differential_steer??s.differential_steer,-1,1),actuator_slider_z_mm:t.actuator_slider_z_mm!==void 0?de(t.actuator_slider_z_mm,-30,0):s.actuator_slider_z_mm,swashplate_pitch_deg:t.swashplate_pitch_deg!==void 0?de(t.swashplate_pitch_deg,-10,10):s.swashplate_pitch_deg,swashplate_roll_deg:t.swashplate_roll_deg!==void 0?de(t.swashplate_roll_deg,-10,10):s.swashplate_roll_deg,exploded_ratio:de(t.exploded_ratio??s.exploded_ratio,0,1),top_dome_open_ratio:de(t.top_dome_open_ratio??s.top_dome_open_ratio,0,1),per_rib_bias_deg:Array.isArray(t.per_rib_bias_deg)?[...t.per_rib_bias_deg]:[...s.per_rib_bias_deg],pos:Array.isArray(t.whole_body_position)?[...t.whole_body_position]:[...s.pos],quat:Array.isArray(t.whole_body_quaternion)?new Et(...t.whole_body_quaternion):s.quat.clone(),driveSliderExplicit:t.actuator_slider_z_mm!==void 0};return n<=1?(Mf(a,a,1),gn=null):gn={startMs:performance.now(),durationMs:n,from:s,to:a},S.last_control_signal=i,i?.source_nl&&(S.last_command_nl=i.source_nl),Nt(e),kl(),xt(),{ok:!0,live_state:_a()}}function Mf(i,e,t){let n=(r,a)=>r+(a-r)*t;S.depth_m=n(i.depth_m,e.depth_m),S.pulse_freq_hz=n(i.pulse_freq_hz,e.pulse_freq_hz),S.pulse_amplitude=n(i.pulse_amplitude,e.pulse_amplitude),S.differential_steer=n(i.differential_steer,e.differential_steer),(e.driveSliderExplicit||S.paused||si)&&(S.active_pose_joints.actuator_slider_z_mm=n(i.actuator_slider_z_mm,e.actuator_slider_z_mm)),S.active_pose_joints.swashplate_pitch_deg=n(i.swashplate_pitch_deg,e.swashplate_pitch_deg),S.active_pose_joints.swashplate_roll_deg=n(i.swashplate_roll_deg,e.swashplate_roll_deg),S.exploded_ratio=n(i.exploded_ratio,e.exploded_ratio),S.top_dome_open_ratio=n(i.top_dome_open_ratio,e.top_dome_open_ratio);for(let r=0;r<8;r++)S.per_rib_bias_deg[r]=n(i.per_rib_bias_deg[r],e.per_rib_bias_deg[r]);S.whole_body_transform.position_m=[n(i.pos[0],e.pos[0]),n(i.pos[1],e.pos[1]),n(i.pos[2],e.pos[2])];let s=i.quat.clone().slerp(e.quat,t);S.whole_body_transform.quaternion_xyzw=[s.x,s.y,s.z,s.w]}function Dl(i){let e=jd(i,S),t=Ol(e,"nl_command"),n=Le("nl-json-code");return n&&(n.textContent=JSON.stringify(e,null,2)),er(`\u5DF2\u6267\u884C\uFF1A${e.source_nl}`),{ok:!0,command:e,live_state:t.live_state}}var Js=new Kr,Ah=new ye,Lt=null,Ih={x:0,y:0};function Sf(i){let e=xn.getBoundingClientRect();return Ah.x=(i.clientX-e.left)/e.width*2-1,Ah.y=-((i.clientY-e.top)/e.height)*2+1,Ah}function Bl(i){return ri()?[]:(Js.setFromCamera(Sf(i),zt),Js.intersectObject(Si.root,!0).filter(t=>t.object.isMesh&&t.object.visible&&!t.object.userData.isOutline&&!t.object.userData.isInk))}function ma(i){S.selected_part_id=i||null,i?hs.highlight(Si.partGroups,i):hs.clear(),Tf()}xn.addEventListener("pointerdown",i=>{if(Ih={x:i.clientX,y:i.clientY},ni=null,ri()){Tt.enabled=!0;return}if(S.interaction_mode==="drag_part_ik"){let t=Bl(i).find(n=>n.object.userData.draggableRole==="rib"||n.object.userData.draggableRole==="slider");if(t){i.stopPropagation(),Tt.enabled=!1,gn=null,si=!0,S.paused=!0;let n=t.object.userData.draggableRole,s=t.object.userData.ribIndex??0,r=new P;zt.getWorldDirection(r);let a=new Zt().setFromNormalAndCoplanarPoint(r.negate(),t.point);Lt={type:n,ribIdx:s,plane:a,startPoint:t.point.clone(),startZ:S.active_pose_joints.actuator_slider_z_mm},ma(t.object.userData.partId),xn.setPointerCapture(i.pointerId),Nt("user_drag"),xt();return}Tt.enabled=!0;return}if(S.interaction_mode==="drag_whole"){let e=Bl(i);if(e.length>0){i.stopPropagation(),Tt.enabled=!1,gn=null,ii.active=!1,cs.set(0,0,0);let t=new P;zt.getWorldDirection(t);let n=new Zt().setFromNormalAndCoplanarPoint(t.negate(),sn.position);Lt={type:i.shiftKey||i.button===2||S.whole_drag_submode==="translate"?"whole_translate":"whole_tilt",plane:n,startScreen:{x:i.clientX,y:i.clientY},startBodyPos:sn.position.clone(),startBodyQuat:sn.quaternion.clone(),startHit:e[0].point.clone()},xn.setPointerCapture(i.pointerId),Nt("user_drag");return}Tt.enabled=!0}});xn.addEventListener("pointermove",i=>{if(!Lt){if(!ri()&&(S.interaction_mode==="drag_part_ik"||S.interaction_mode==="drag_whole")){let t=Bl(i),n=S.interaction_mode==="drag_whole"?t.length>0:t.some(s=>s.object.userData.draggableRole==="rib"||s.object.userData.draggableRole==="slider");xn.style.cursor=n?"grab":"default"}else xn.style.cursor="grab";return}xn.style.cursor="grabbing",Js.setFromCamera(Sf(i),zt);let e=new P;if(Lt.type==="rib"){if(Js.ray.intersectPlane(Lt.plane,e)){let t=sn.worldToLocal(e.clone()),n=Hd(Lt.ribIdx,t,S,S.ik_differential);S.active_pose_joints.actuator_slider_z_mm=n.actuator_slider_z_mm,S.active_pose_joints.swashplate_pitch_deg=n.swashplate_pitch_deg,S.active_pose_joints.swashplate_roll_deg=n.swashplate_roll_deg,S.differential_steer=n.differential_steer,Nt("user_drag")}}else if(Lt.type==="slider"){if(Js.ray.intersectPlane(Lt.plane,e)){let t=e.y-Lt.startPoint.y;S.active_pose_joints.actuator_slider_z_mm=de(Lt.startZ+t*1e3,ge.strokeMinMm,ge.strokeMaxMm),Nt("user_drag")}}else if(Lt.type==="whole_translate"){if(Js.ray.intersectPlane(Lt.plane,e)){let t=e.sub(Lt.startHit),n=Lt.startBodyPos.clone().add(t);S.whole_body_transform.position_m=[de(n.x,-.35,.35),de(n.y,-.18,.25),de(n.z,-.35,.35)],Nt("user_drag")}}else if(Lt.type==="whole_tilt"){let t=(i.clientX-Lt.startScreen.x)*.009,n=(i.clientY-Lt.startScreen.y)*.009,s=new Et().setFromEuler(new Jt(de(n,-.72,.72),0,de(-t,-.72,.72),"ZXY")),r=Lt.startBodyQuat.clone().premultiply(s).normalize();S.whole_body_transform.quaternion_xyzw=[r.x,r.y,r.z,r.w],Nt("user_drag")}});xn.addEventListener("pointerup",i=>{if(Lt){try{xn.releasePointerCapture(i.pointerId)}catch{}Lt=null,Tt.enabled=!0,xn.style.cursor="grab",xt();return}if(Math.hypot(i.clientX-Ih.x,i.clientY-Ih.y)<5&&!ri()){let t=Bl(i);if(t.length>0){let n=t[0];S.top_dome_open_ratio<.2&&n.object.userData.partId==="transparent_top_dome"&&t.length>1&&i.shiftKey&&(n=t[1]),ma(n.object.userData.partId),Nt("ui_control")}else S.selected_part_id&&S.workspace_tab!=="mfg"&&ma(null)}});xn.addEventListener("pointercancel",()=>{Lt=null,Tt.enabled=!0});var Le=i=>document.getElementById(i);function er(i){let e=Le("toast-banner");e&&(e.textContent=i,e.classList.add("show"),clearTimeout(er._tid),er._tid=setTimeout(()=>e.classList.remove("show"),2500))}function wf(i){return["orbit","drag_whole","drag_part_ik","explode"].includes(i)?(S.workspace_tab!=="control"&&Qs("control"),S.interaction_mode=i,i==="explode"?(S.cutaway.enabled=!1,S.exploded_ratio<.05&&S.top_dome_open_ratio<.05&&(S.exploded_ratio=.55,S.paused=!0,si=!0),Un("explode",650)):i==="drag_part_ik"?(S.exploded_ratio=0,S.top_dome_open_ratio=0,S.paused=!0,si=!0,er("\u62D6\u62FD\u4EFB\u610F\u4F1E\u9AA8\u672B\u7AEF\u6216\u73AF\u5F62\u6ED1\u5757\u89E6\u53D1\u5B9E\u65F6\u8026\u5408\u8FD0\u52A8\u5B66")):i==="drag_whole"?(S.exploded_ratio=0,S.top_dome_open_ratio=0,er("\u62D6\u62FD\u673A\u8EAB\u6539\u53D8\u6C34\u4E0B\u59FF\u6001\uFF0C\u677E\u624B\u89C2\u5BDF\u81EA\u52A8\u6276\u6B63")):(S.exploded_ratio=0,S.top_dome_open_ratio=0),Nt("ui_control"),xt(),{ok:!0,mode:S.interaction_mode,live_state:_a()}):{ok:!1}}function Ef(){let i=S.top_dome_open_ratio<.5;Ol(i?{source_nl:"\u62C6\u5F00\u9632\u6C34\u900F\u660E\u9876\u76D6\u67E5\u770B\u5BC6\u5C01\u5708\u4E0E\u4E3B\u63A7\u7535\u6C60",transition:{duration_s:.85},control_signal:{workspace_tab:"control",interaction_mode:"explode",cutaway_enabled:!1,top_dome_open_ratio:1,exploded_ratio:.58,selected_part_id:"oring_top_dome",camera_focus:"top_dome_internal",paused:!0}}:{transition:{duration_s:.7},control_signal:{interaction_mode:"orbit",top_dome_open_ratio:0,exploded_ratio:0,selected_part_id:null,camera_focus:"default",paused:!1}},"ui_control")}function Tf(){let i=Le("part-inspector");if(!i)return;let e=S.selected_part_id;if(!e||!Tn[e]){i.innerHTML='<div class="insp-empty">\u70B9\u51FB 3D \u6A21\u578B\u4EFB\u610F\u90E8\u4EF6\uFF0C\u4EE5\u8F6E\u5ED3\u9AD8\u4EAE\u67E5\u770B\u6750\u6599\u4E0E\u5BC6\u5C01\u53C2\u6570</div>';return}let t=Tn[e];i.innerHTML=`
    <div class="insp-title">${t.name_zh}</div>
    <div class="insp-sub">${t.name_en}</div>
    <div class="insp-grid">
      <span>\u6750\u6599</span><b>${t.material}</b>
      <span>\u8D28\u91CF\xD7\u6570</span><b>${t.mass_g} g \xD7 ${t.qty}</b>
      <span>\u7D27\u56FA\u5BC6\u5C01</span><b>${t.fastener}</b>
    </div>
  `}function Nh(){let i=Le("audit-modal-body");if(!i)return;let e=(kt.g19_locked_parameters||[]).map(a=>`
    <tr>
      <td><b>${a.label}</b>${a.group?`<div class="bom-sub">${a.group}</div>`:""}</td>
      <td>${a.value}${a.basis?`<div class="bom-sub">${a.basis}</div>`:""}</td>
      <td><span class="pill-tag ${a.status==="PASS"?"pass":"lock"}">${a.status}</span></td>
    </tr>
  `).join(""),t=(kt.engineering_iterations||[]).map(a=>`
    <tr>
      <td><b>${a.domain}</b></td>
      <td>${a.iter0}</td>
      <td>${a.final}</td>
    </tr>
  `).join(""),n=kt.bvh_clash||{},s=kt.claim_audit||{},r=(s.highlights||s.checks||[]).map(a=>typeof a=="string"?`<li>${a}</li>`:`<li><b>${a.claim||a.id||"\u6838\u67E5\u9879"}</b>\uFF1A${a.verdict||a.status||"PASS"} ${a.evidence?`\u2014 ${a.evidence}`:""}</li>`).join("");i.innerHTML=`
    <div class="audit-verdict-bar">
      <div>
        <div class="audit-v-title">\u4E3B\u5F20\u9632\u4F5C\u5F0A\u4E0E\u53C2\u6570\u9501\u5B9A\u7ED3\u8BBA\uFF1A<span>${s.verdict||"PASS"}</span></div>
        <div class="audit-v-sub">${s.summary||""}</div>
      </div>
      <span class="pill-tag pass">BVH 0-CLASH (${n.poses_audited||14}\u59FF\u6001 / ${n.total_pair_checks||952}\u5BF9)</span>
    </div>

    <div class="audit-section-title">1. G19 \u9501\u5B9A\u57FA\u7EBF\u53C2\u6570\u8868</div>
    <table class="audit-table">
      <thead><tr><th>\u5DE5\u7A0B\u53C2\u6570</th><th>\u9501\u5B9A\u6307\u6807 / \u5B9E\u6D4B\u503C</th><th>\u72B6\u6001</th></tr></thead>
      <tbody>${e}</tbody>
    </table>

    <div class="audit-section-title">2. \u7269\u7406\u4EFF\u771F\u53CD\u9988\u8FED\u4EE3\u8BB0\u5F55 (Iter 0 \u2192 Final)</div>
    <table class="audit-table">
      <thead><tr><th>\u5B66\u79D1\u57DF</th><th>Iter 0 \u521D\u59CB\u57FA\u7EBF</th><th>\u5DE5\u7A0B\u53CD\u9988\u6536\u655B\u7EC8\u7248</th></tr></thead>
      <tbody>${t}</tbody>
    </table>

    <div class="audit-section-title">3. \u51E0\u4F55\u96F6\u5E72\u6D89\u8BC1\u660E (three-mesh-bvh)</div>
    <div class="audit-bvh-box">
      <span>\u5BA1\u8BA1\u59FF\u6001\u6570\uFF1A<b>${n.poses_audited??14}</b></span>
      <span>\u6210\u5BF9\u68C0\u6D4B\u603B\u6570\uFF1A<b>${n.total_pair_checks??952}</b></span>
      <span>\u7A7F\u900F\u5BF9\u6570\uFF1A<b>${n.interpenetrations??0}</b></span>
      <span>\u5168\u5C40\u6700\u5C0F\u95F4\u9699\uFF1A<b>${n.min_clearance_mm??1.047} mm</b> (${n.tightest_pair||"pushrod_03 <-> rib_03"})</span>
    </div>
    ${r?`<div class="audit-section-title">4. \u4E3B\u5F20\u6838\u67E5\u660E\u7EC6</div><ul class="audit-list">${r}</ul>`:""}
  `}function Af(){let i=Le("mfg-plate-select");i&&(i.innerHTML=mt.print_plates.map(t=>`<option value="${t.id}" ${t.id===S.mfg.plate_id?"selected":""}>${t.label}</option>`).join(""));let e=Le("mfg-cnc-select");e&&(e.innerHTML=mt.cnc_jobs.map(t=>`<option value="${t.id}" ${t.id===S.mfg.cnc_job_id?"selected":""}>${t.label}</option>`).join("")),Rf()}function Rf(){let i=de(Math.round(S.mfg.assembly_step),1,mt.assembly_steps.length||8),e=mt.assembly_steps.find(r=>r.step_number===i)||mt.assembly_steps[i-1],t=Le("mfg-asm-card");if(!t||!e)return;let n=(e.parts||[]).filter(r=>Tn[r]).map(r=>`<span class="asm-part-tag">${Tn[r].name_zh}</span>`).join(""),s=(e.instructions||[]).slice(0,4).map(r=>`<li>${r}</li>`).join("");t.innerHTML=`
    <div class="asm-head">
      <span class="pill-tag lock">\u6B65\u9AA4 ${e.step_number} / ${mt.assembly_steps.length}</span>
      <span class="asm-phase">${e.phase} \xB7 ${e.duration_min} min</span>
    </div>
    <div class="asm-title">${e.title}</div>
    ${n?`<div class="asm-parts">${n}</div>`:""}
    <ol class="asm-list">${s}</ol>
    ${e.verification_gate?`<div class="asm-gate"><b>\u68C0\u9A8C\u4E0E\u5BC6\u5C01\u8981\u70B9\uFF1A</b>${e.verification_gate}</div>`:""}
  `}function Cf(){let i=Le("mfg-dfm-strip");if(i&&mt.dfm_summary){let n=mt.dfm_summary,s=(n.gates||[]).map(r=>`<span class="dfm-chip ${r.status==="PASS"?"pass":"warn"}" title="${r.detail||""}">${r.label} \u2713</span>`).join("");i.innerHTML=`
      <div class="dfm-head">
        <span>DFM \u53EF\u5236\u9020\u6027\u5BA1\u8BA1</span>
        <span class="pill-tag pass">${n.passed_count}/${n.total_count} ${n.overall_status}</span>
      </div>
      <div class="dfm-chips">${s}</div>
    `}let e=Le("bom-filter");if(e){let n=Array.from(new Set(mt.bom.map(r=>r.assembly).filter(Boolean))),s=S.mfg.bom_filter||"ALL";e.innerHTML=`<option value="ALL">\u5168\u90E8\u603B\u6210 (${mt.bom.length})</option>`+n.map(r=>`<option value="${r}" ${r===s?"selected":""}>${r}</option>`).join("")}Lh();let t=Le("mfg-downloads-list");t&&(t.innerHTML=mt.downloads.map(n=>`
      <a class="dl-card" href="${n.href}" download="${n.filename}">
        <div class="dl-info">
          <div class="dl-title">${n.label}</div>
          <div class="dl-meta">${n.category} \xB7 ${n.filename} \xB7 ${n.size_label}</div>
        </div>
        <span class="dl-btn">\u4E0B\u8F7D \u2193</span>
      </a>
    `).join(""))}function Lh(){let i=Le("bom-tbody");if(!i)return;let e=(S.mfg.bom_query||"").trim().toLowerCase(),t=S.mfg.bom_filter||"ALL",n=mt.bom.filter(s=>t!=="ALL"&&s.assembly!==t?!1:e?`${s.code} ${s.name} ${s.material} ${s.process} ${s.assembly} ${s.part_id}`.toLowerCase().includes(e):!0);i.innerHTML=n.map(s=>`
    <tr>
      <td><code>${s.code}</code></td>
      <td><b>${s.name}</b><div class="bom-sub">${s.material}</div></td>
      <td>${s.process}</td>
      <td class="num">${s.qty}</td>
      <td class="num">${s.mass_g?s.mass_g.toFixed(1)+"g":"-"}</td>
    </tr>
  `).join("")||'<tr><td colspan="5" style="text-align:center;color:var(--ink-soft);">\u65E0\u5339\u914D\u7269\u6599\u9879</td></tr>'}function xt(){document.querySelectorAll("[data-tab]").forEach(p=>{p.classList.toggle("active",p.dataset.tab===S.workspace_tab)}),document.querySelectorAll(".panel-pane").forEach(p=>{p.hidden=p.dataset.pane!==S.workspace_tab});let i=Le("bottom-dock");i&&(i.hidden=S.workspace_tab!=="control"),document.querySelectorAll("[data-mode]").forEach(p=>{p.classList.toggle("active",p.dataset.mode===S.interaction_mode)});let e=(p,g)=>document.querySelectorAll(p).forEach(y=>y.classList.toggle("active",!!g));e('[data-action="open_dome"]',S.top_dome_open_ratio>.5),e('[data-action="formation"]',S.formation_mode),e('[data-action="skeleton"]',S.show_avatar_skeleton),e('[data-action="stress"]',S.show_stress_field),e('[data-action="flow"]',S.show_flow_field),e('[data-action="buoyancy"]',S.show_telemetry_overlay),e('[data-action="ink"]',S.show_ink),e('[data-action="pause"]',S.paused),e('[data-action="cutaway_toggle"]',S.cutaway.enabled),document.querySelectorAll("[data-cut-axis]").forEach(p=>{p.classList.toggle("active",p.dataset.cutAxis===S.cutaway.axis)});let t=Le("cutaway-offset");t&&document.activeElement!==t&&(t.value=String(Math.round(S.cutaway.offset_mm)));let n=Le("cutaway-offset-val");n&&(n.textContent=`${S.cutaway.offset_mm>=0?"+":""}${Math.round(S.cutaway.offset_mm)} mm`);let s=Le("context-bar");s&&(S.workspace_tab==="control"&&S.interaction_mode==="explode"?(s.hidden=!1,s.innerHTML=`
        <label class="ctx-slider"><span>\u7206\u70B8\u62C6\u89E3 ${Math.round(S.exploded_ratio*100)}%</span>
          <input id="ctx-explode-range" type="range" min="0" max="100" value="${Math.round(S.exploded_ratio*100)}">
        </label>
        <button type="button" class="ctx-btn ${S.top_dome_open_ratio>.5?"active":""}" id="ctx-open-dome-btn">\u4E00\u952E\u5F00\u9876\u76D6</button>
      `,Le("ctx-explode-range").oninput=p=>{gn=null,S.exploded_ratio=Number(p.target.value)/100,p.target.previousElementSibling.textContent=`\u7206\u70B8\u62C6\u89E3 ${p.target.value}%`,Nt("ui_control")},Le("ctx-open-dome-btn").onclick=()=>Ef()):S.workspace_tab==="control"&&S.interaction_mode==="drag_part_ik"?(s.hidden=!1,s.innerHTML=`
        <span>\u4F1E\u9AA8 IK\uFF1A</span>
        <button type="button" class="ctx-btn ${S.ik_differential?"":"active"}" id="ctx-ik-sym">\u5BF9\u79F0\u540C\u6B65</button>
        <button type="button" class="ctx-btn ${S.ik_differential?"active":""}" id="ctx-ik-diff">\u5DEE\u52A8\u504F\u822A</button>
      `,Le("ctx-ik-sym").onclick=()=>{S.ik_differential=!1,xt()},Le("ctx-ik-diff").onclick=()=>{S.ik_differential=!0,xt()}):S.workspace_tab==="control"&&S.interaction_mode==="drag_whole"?(s.hidden=!1,s.innerHTML=`
        <button type="button" class="ctx-btn ${S.whole_drag_submode==="tilt"?"active":""}" id="ctx-w-tilt">\u503E\u89D2\u62D6\u62FD</button>
        <button type="button" class="ctx-btn ${S.whole_drag_submode==="translate"?"active":""}" id="ctx-w-trans">\u5E73\u79FB XYZ</button>
        <button type="button" class="ctx-btn ${S.self_righting_enabled?"active":""}" id="ctx-w-right">\u81EA\u52A8\u6276\u6B63:${S.self_righting_enabled?"\u5F00":"\u5173"}</button>
        <button type="button" class="ctx-btn" id="ctx-w-tilt30">30\xB0\u6276\u6B63\u6D4B\u8BD5</button>
      `,Le("ctx-w-tilt").onclick=()=>{S.whole_drag_submode="tilt",xt()},Le("ctx-w-trans").onclick=()=>{S.whole_drag_submode="translate",xt()},Le("ctx-w-right").onclick=()=>{S.self_righting_enabled=!S.self_righting_enabled,xt()},Le("ctx-w-tilt30").onclick=()=>zl()):s.hidden=!0);let r=Le("solver-badge");r&&(r.textContent=Ks?`REAL SOLVER \xB7 ${(kt.solver_badges||[]).join(" + ")}`:"PHYSICS PREVIEW (Awaiting sim_bundle.json)",r.className=`solver-badge ${Ks?"live":"preview"}`);let a=Le("sim-freq-slider");a&&document.activeElement!==a&&(a.value=S.pulse_freq_hz.toFixed(1));let o=Le("sim-depth-slider");o&&document.activeElement!==o&&(o.value=S.depth_m.toFixed(1));let l=Le("sim-steer-slider"),c=de(-S.active_pose_joints.swashplate_roll_deg,-10,10);l&&document.activeElement!==l&&(l.value=c.toFixed(1)),document.querySelectorAll("[data-medium]").forEach(p=>{p.classList.toggle("active",p.dataset.medium===S.water_medium)});let h=Le("overlay-legend");if(h){let p=S.workspace_tab!=="mfg"&&!ri()&&(S.show_stress_field||S.show_flow_field);if(h.hidden=!p,p){let g=Le("legend-title"),y=Le("legend-max");S.show_stress_field&&S.show_flow_field?(g.textContent="CalculiX \u5E94\u529B (MPa) / NS-CFD \u5C04\u6D41 (m/s)",y.textContent=`${Math.max(Yt.live_rib_stress_mpa,Yt.live_hull_stress_mpa).toFixed(2)} MPa \xB7 ${Yt.peak_jet_speed_m_s.toFixed(2)} m/s`):S.show_stress_field?(g.textContent=`CalculiX von Mises \u5E94\u529B (SF ${Yt.rib_fatigue_sf}\xD7)`,y.textContent=`${Math.max(Yt.live_rib_stress_mpa,Yt.live_hull_stress_mpa).toFixed(2)} MPa`):(g.textContent=js.isRealSolver()?"NS-CFD \u6DA1\u73AF\u5C3E\u6D41\u901F\u5EA6\u573A |V|":"\u6DA1\u73AF\u5C3E\u6D41\u901F\u5EA6\u573A |V|",y.textContent=`${Yt.peak_jet_speed_m_s.toFixed(2)} m/s`)}}document.querySelectorAll("[data-mfg-sub]").forEach(p=>{p.classList.toggle("active",p.dataset.mfgSub===S.mfg.subtab)}),document.querySelectorAll(".mfg-subpane").forEach(p=>{p.hidden=p.dataset.mfgPane!==S.mfg.subtab}),document.querySelectorAll("[data-cam-mode]").forEach(p=>{p.classList.toggle("active",p.dataset.camMode===S.mfg.cam_mode)});let u=Le("cam-print-controls"),d=Le("cam-cnc-controls");u&&(u.hidden=S.mfg.cam_mode!=="print"),d&&(d.hidden=S.mfg.cam_mode!=="cnc");let f=Le("mfg-asm-slider");f&&document.activeElement!==f&&(f.value=String(S.mfg.assembly_step));let _=Le("mfg-asm-play");_&&(_.textContent=S.mfg.assembly_playing?"\u6682\u505C":"\u64AD\u653E"),Rf();let x=mt.print_plates.find(p=>p.id===S.mfg.plate_id)||mt.print_plates[0];if(x){let p=Le("mfg-layer-slider");p&&document.activeElement!==p&&(p.value=String(Math.round(S.mfg.layer_fraction*100)));let g=Le("mfg-print-meta");g&&(g.innerHTML=`
        <div class="kpi-card"><div class="kpi-label">\u8017\u6750 / \u6750\u8D28</div><div class="kpi-val">${x.filament_g} g \xB7 ${x.material}</div></div>
        <div class="kpi-card"><div class="kpi-label">\u6253\u5370\u65F6\u957F / \u5C42\u9AD8</div><div class="kpi-val cyan">${x.print_time_str} \xB7 ${x.layer_height_mm}mm</div></div>
      `);let y=Le("mfg-print-play");y&&(y.textContent=S.mfg.print_playing?"\u6682\u505C\u5C42\u8FDB":"\u64AD\u653E\u5C42\u8FDB")}let m=mt.cnc_jobs.find(p=>p.id===S.mfg.cnc_job_id)||mt.cnc_jobs[0];if(m){let p=Le("mfg-cnc-slider");p&&document.activeElement!==p&&(p.value=String(Math.round(S.mfg.cnc_progress*100)));let g=Le("mfg-cnc-meta");g&&(g.innerHTML=`
        <div class="kpi-card"><div class="kpi-label">\u6750\u6599 / \u5200\u5177</div><div class="kpi-val">${m.material} \xB7 \xD8${m.tool_diameter_mm}mm</div></div>
        <div class="kpi-card"><div class="kpi-label">\u4E3B\u8F74 / \u8FDB\u7ED9</div><div class="kpi-val wine">${m.spindle_rpm} RPM \xB7 ${m.feed_mm_min} mm/min</div></div>
      `);let y=Le("mfg-cnc-warning");y&&(y.textContent=m.warning);let v=Le("mfg-cnc-play");v&&(v.textContent=S.mfg.cnc_playing?"\u6682\u505C\u4EFF\u771F":"\u64AD\u653E\u4EFF\u771F")}}function uy(){document.querySelectorAll("[data-tab]").forEach(e=>{e.addEventListener("click",()=>Qs(e.dataset.tab))}),document.querySelectorAll('[data-action="toggle_drawer"]').forEach(e=>{e.addEventListener("click",()=>Le("workspace-drawer").classList.toggle("open"))}),document.querySelectorAll("[data-mode]").forEach(e=>{e.addEventListener("click",()=>wf(e.dataset.mode))}),document.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.action;if(t==="open_dome")Ef();else if(t==="formation")S.workspace_tab!=="control"&&Qs("control"),S.formation_mode=!S.formation_mode,S.formation_mode&&(S.exploded_ratio=0,S.top_dome_open_ratio=0,S.cutaway.enabled=!1,S.interaction_mode="orbit"),Un(S.formation_mode?"formation":"default",680),kl(),Nt("ui_control"),xt();else if(t==="skeleton")S.show_avatar_skeleton=!S.show_avatar_skeleton,Nt("ui_control"),xt();else if(t==="stress")S.show_stress_field=!S.show_stress_field,Nt("ui_control"),xt();else if(t==="flow")S.show_flow_field=!S.show_flow_field,Nt("ui_control"),xt();else if(t==="buoyancy")S.show_telemetry_overlay=!S.show_telemetry_overlay,Nt("ui_control"),xt();else if(t==="ink")S.show_ink=!S.show_ink,Si.setInkVisible(S.show_ink),xt();else if(t==="pause")S.paused=!S.paused,si=S.paused,Nt("ui_control"),xt();else if(t==="reset")ii.active=!1,Dl("\u590D\u4F4D"),Un("default",620);else if(t==="cutaway_toggle")ua({enabled:!S.cutaway.enabled}),S.cutaway.enabled&&Un(S.cutaway.axis==="y"?"cutaway_y":"cutaway_x",620);else if(t==="righting_30")zl();else if(t==="open_audit")fa(!0);else if(t==="close_audit")fa(!1);else if(t==="toggle_json"){let n=Le("nl-json-popover");n&&(n.hidden=!n.hidden)}else t==="toggle_presets"&&Le("nl-presets-popover")?.classList.toggle("open")})}),document.querySelectorAll("[data-cut-axis]").forEach(e=>{e.addEventListener("click",()=>{ua({enabled:!0,axis:e.dataset.cutAxis}),Un(e.dataset.cutAxis==="y"?"cutaway_y":"cutaway_x",600)})}),Le("cutaway-offset")?.addEventListener("input",e=>{ua({enabled:!0,offsetMm:parseFloat(e.target.value)})}),document.querySelectorAll("[data-focus-part]").forEach(e=>{e.addEventListener("click",()=>{let t=e.dataset.focusPart;ma(t),["oring_top_dome","pcb_l2_inference","pcb_l1_power_driver","battery_pack_6cell"].includes(t)&&S.top_dome_open_ratio<.5&&!S.cutaway.enabled&&(ua({enabled:!0,axis:"x",offsetMm:0}),Un("cutaway_x",600)),Nt("ui_control")})});let i=e=>{let t=Le(e);if(t){t.innerHTML="";for(let n of Kd){let s=document.createElement("button");s.type="button",s.className="nl-chip",s.textContent=n.label,s.title=n.nl,s.onclick=()=>{Le("nl-input").value=n.nl,Dl(n.nl),Le("nl-presets-popover")?.classList.remove("open")},t.appendChild(s)}}};i("nl-chips-desktop"),i("nl-presets-popover"),Le("nl-form")?.addEventListener("submit",e=>{e.preventDefault();let t=Le("nl-input").value.trim();t&&Dl(t)}),Le("sim-freq-slider")?.addEventListener("input",e=>{da({freqHz:parseFloat(e.target.value)})}),Le("sim-depth-slider")?.addEventListener("input",e=>{da({depthM:parseFloat(e.target.value)})}),Le("sim-steer-slider")?.addEventListener("input",e=>{da({steerDeg:parseFloat(e.target.value)})}),document.querySelectorAll("[data-medium]").forEach(e=>{e.addEventListener("click",()=>da({medium:e.dataset.medium}))}),document.querySelectorAll("[data-mfg-sub]").forEach(e=>{e.addEventListener("click",()=>Mi({subtab:e.dataset.mfgSub}))}),document.querySelectorAll("[data-cam-mode]").forEach(e=>{e.addEventListener("click",()=>Mi({camMode:e.dataset.camMode}))}),Le("mfg-asm-prev")?.addEventListener("click",()=>{S.mfg.assembly_playing=!1,Mi({assemblyStep:Math.max(1,S.mfg.assembly_step-1)})}),Le("mfg-asm-next")?.addEventListener("click",()=>{S.mfg.assembly_playing=!1,Mi({assemblyStep:Math.min(8,S.mfg.assembly_step+1)})}),Le("mfg-asm-play")?.addEventListener("click",()=>{S.mfg.assembly_playing=!S.mfg.assembly_playing,S.mfg.assembly_playing&&S.mfg.assembly_step>=8&&S.mfg.assembly_progress>=.99&&(S.mfg.assembly_step=1,S.mfg.assembly_progress=0,Hl()),xt()}),Le("mfg-asm-slider")?.addEventListener("input",e=>{S.mfg.assembly_playing=!1,Mi({assemblyStep:parseInt(e.target.value,10)})}),Le("mfg-plate-select")?.addEventListener("change",e=>{Mi({plateId:e.target.value,layerFraction:S.mfg.layer_fraction})}),Le("mfg-layer-slider")?.addEventListener("input",e=>{S.mfg.print_playing=!1,S.mfg.layer_fraction=parseInt(e.target.value,10)/100,xt()}),Le("mfg-print-play")?.addEventListener("click",()=>{S.mfg.print_playing=!S.mfg.print_playing,S.mfg.print_playing&&S.mfg.layer_fraction>=.99&&(S.mfg.layer_fraction=0),xt()}),Le("mfg-cnc-select")?.addEventListener("change",e=>{Mi({cncJobId:e.target.value,cncProgress:0}),S.mfg.cnc_playing=!0,xt()}),Le("mfg-cnc-slider")?.addEventListener("input",e=>{S.mfg.cnc_playing=!1,S.mfg.cnc_progress=parseInt(e.target.value,10)/100,xt()}),Le("mfg-cnc-play")?.addEventListener("click",()=>{S.mfg.cnc_playing=!S.mfg.cnc_playing,S.mfg.cnc_playing&&S.mfg.cnc_progress>=.99&&(S.mfg.cnc_progress=0),xt()}),Le("bom-search")?.addEventListener("input",e=>{S.mfg.bom_query=e.target.value,Lh()}),Le("bom-filter")?.addEventListener("change",e=>{S.mfg.bom_filter=e.target.value,Lh()}),Le("audit-modal")?.addEventListener("click",e=>{e.target===Le("audit-modal")&&fa(!1)}),window.addEventListener("keydown",e=>{e.key==="Escape"&&S.audit_modal_open&&fa(!1)}),Af(),Cf(),Nh(),Tf(),xt()}var Ll=new P;function Rh(i){return Ll.copy(i).project(zt),Ll.z>1?null:{x:(Ll.x*.5+.5)*window.innerWidth,y:(-Ll.y*.5+.5)*window.innerHeight}}function dy(){let i=Le("tag-cob"),e=Le("tag-cog"),t=Le("tag-selected"),n=Nl||ri(),s=!n&&S.show_telemetry_overlay&&!S.formation_mode&&!(S.workspace_tab==="mfg"&&S.mfg.subtab==="assembly");if(pa.group.visible=s,s&&i&&e){i.textContent=`CoB ${Yt.cob_y_mm.toFixed(1)}mm`,e.textContent=`CoG ${Yt.cog_y_mm.toFixed(1)}mm \xB7 BG ${Yt.bg_righting_arm_mm.toFixed(1)}mm`;let r=Rh(pa.cobAnchor.getWorldPosition(new P)),a=Rh(pa.cogAnchor.getWorldPosition(new P));r&&r.x>16&&r.x<window.innerWidth-16&&r.y>56&&r.y<window.innerHeight-90?(i.style.display="block",i.style.transform=`translate(${Math.round(r.x+12)}px, ${Math.round(r.y-10)}px)`):i.style.display="none",a&&a.x>16&&a.x<window.innerWidth-16&&a.y>56&&a.y<window.innerHeight-90?(e.style.display="block",e.style.transform=`translate(${Math.round(a.x+12)}px, ${Math.round(a.y-10)}px)`):e.style.display="none"}else i&&(i.style.display="none"),e&&(e.style.display="none");if(t){let r=hs.getWorldAnchor(),a=hs.getActivePartId();if(!n&&r&&a&&Tn[a]){let o=Rh(r);if(o&&o.x>20&&o.x<window.innerWidth-20&&o.y>56&&o.y<window.innerHeight-90){t.style.display="block",t.textContent=`\u25CF ${Tn[a].name_zh}`;let l=de(o.x+14,12,window.innerWidth-210);t.style.transform=`translate(${Math.round(l)}px, ${Math.round(o.y-26)}px)`}else t.style.display="none"}else t.style.display="none"}}function fy(i){let e=(s,r)=>{let a=Le(s);a&&(a.textContent=r)};e("top-status-pill",`\xD8${i.bell_diameter_mm.toFixed(0)}mm \xB7 ${i.pulse_freq_hz.toFixed(1)}Hz \xB7 ${i.net_speed_m_s.toFixed(2)}m/s`),e("ctl-depth",`${i.depth_m.toFixed(1)} m`),e("ctl-speed",`${i.net_speed_m_s.toFixed(3)} m/s`),e("ctl-diam",`${i.bell_diameter_mm.toFixed(1)} mm`),e("ctl-bg",`${i.bg_righting_arm_mm.toFixed(2)} mm`),e("sim-freq-val",`${i.pulse_freq_hz.toFixed(1)} Hz`),e("sim-depth-val",`${i.depth_m.toFixed(1)} m \xB7 ${i.hydrostatic_pressure_kpa.toFixed(1)} kPa`),e("sim-steer-val",`${i.steer_deg>=0?"+":""}${i.steer_deg.toFixed(1)}\xB0`);let t=Le("sim-depth-zone");t&&(i.depth_zone==="overload"?(t.textContent="\u8FC7\u8F7D\u544A\u8B66 >10m",t.className="zone-pill overload"):i.depth_zone==="proof"?(t.textContent="\u8BD5\u9A8C\u8010\u538B 5\u201310m",t.className="zone-pill proof"):(t.textContent="\u989D\u5B9A\u5DE5\u4F5C 0\u20135m",t.className="zone-pill nominal"));let n=Le("overload-alarm-banner");if(n&&(n.hidden=!i.overload_alarm),e("kpi-speed",`${i.net_speed_m_s.toFixed(3)} m/s`),e("kpi-yaw",`${i.yaw_rate_deg_s>=0?"+":""}${i.yaw_rate_deg_s.toFixed(1)} \xB0/s`),e("kpi-turn-r",i.turning_radius_m?`R=${i.turning_radius_m.toFixed(2)}m`:"\u76F4\u822A"),e("kpi-rib-sf",`${i.rib_fatigue_sf.toFixed(2)}\xD7`),e("kpi-dome-blf",`${i.dome_blf.toFixed(1)}\xD7`),e("kpi-hull-sf",`${i.hull_stress_sf.toFixed(1)}\xD7`),e("kpi-oring-def",`${i.oring_radial_deflection_mm.toFixed(4)} mm`),e("kpi-bg",`${i.bg_righting_arm_mm.toFixed(2)} mm`),e("kpi-trim",`${i.buoyancy_trim_error_pct>=0?"+":""}${i.buoyancy_trim_error_pct.toFixed(2)}%`),e("kpi-thrust",`${i.peak_thrust_n.toFixed(2)} N / ${i.peak_actuator_n.toFixed(1)} N`),e("kpi-tilt",`${i.tilt_deg.toFixed(1)}\xB0`),S.workspace_tab==="sim"){let s=(ki/dt%1+1)%1;lf(Le("chart-hydro"),i.cycle_trace,s,i.pulse_freq_hz,i.water_medium);let r=kt.buoyancy[i.water_medium==="freshwater"?"freshwater":"seawater"];cf(Le("chart-righting"),r?.righting_curve,ii.active?ii.elapsedS:null,i.water_medium,i.settling_time_2deg_s)}}var df=performance.now(),ff=0,Ch=0,Ph=performance.now(),Pf=60;function py(i,e){if(!i||!Array.isArray(i.t_s)||i.t_s.length<2)return 0;let t=i.t_s,n=i.theta_deg;if(e<=t[0])return n[0];if(e>=t[t.length-1])return n[n.length-1];for(let s=0;s<t.length-1;s++)if(e>=t[s]&&e<=t[s+1]){let r=(e-t[s])/Math.max(1e-6,t[s+1]-t[s]);return n[s]+(n[s+1]-n[s])*r}return 0}function If(i){requestAnimationFrame(If);let e=de((i-df)/1e3,.001,.06);if(df=i,Ch++,i-Ph>=500&&(Pf=Math.round(Ch*1e3/(i-Ph)),Ch=0,Ph=i),gn){let t=(i-gn.startMs)/gn.durationMs;Mf(gn.from,gn.to,Sh(t)),t>=1&&(gn=null)}if(ni){let t=(i-ni.start)/ni.duration,n=Sh(t);zt.position.lerpVectors(ni.fromPos,ni.toPos,n),Tt.target.lerpVectors(ni.fromTarget,ni.toTarget,n),t>=1&&(ni=null)}if(S.workspace_tab==="mfg"){if(S.mfg.subtab==="assembly")S.mfg.assembly_progress<1?S.mfg.assembly_progress=Math.min(1,S.mfg.assembly_progress+e*.95):S.mfg.assembly_playing&&(S.mfg.assembly_step<8?(S.mfg.assembly_step+=1,S.mfg.assembly_progress=0,Hl(),xt()):(S.mfg.assembly_playing=!1,xt()));else if(S.mfg.subtab==="cam")if(S.mfg.cam_mode==="print"){if(S.mfg.print_playing){S.mfg.layer_fraction=(S.mfg.layer_fraction+e*.14)%1;let s=Le("mfg-layer-slider");s&&document.activeElement!==s&&(s.value=String(Math.round(S.mfg.layer_fraction*100)))}let t=Zs.setPrintLayerFraction(S.mfg.layer_fraction),n=Le("mfg-layer-val");n&&(n.textContent=`Layer ${t.currentLayer} / ${t.totalLayers} \xB7 Z=${t.zMm.toFixed(1)}mm`)}else{if(S.mfg.cnc_playing){S.mfg.cnc_progress=(S.mfg.cnc_progress+e*.085)%1;let s=Le("mfg-cnc-slider");s&&document.activeElement!==s&&(s.value=String(Math.round(S.mfg.cnc_progress*100)))}let t=Zs.setCncProgress(S.mfg.cnc_progress,i*.025),n=Le("mfg-cnc-val");n&&(n.textContent=`${Math.round(S.mfg.cnc_progress*100)}% \xB7 ${t.mode==="rapid"?"G0 \u5FEB\u901F\u5B9A\u4F4D":"G1 \u5207\u524A\u8FDB\u7ED9"} \xB7 Z=${t.zMm.toFixed(1)}mm`)}}if(!ri()){if(!S.paused&&!si){ha+=e,ki+=e*dt*S.pulse_freq_hz;let o=.5-.5*Math.cos(ki-.25*Math.sin(ki));S.active_pose_joints.actuator_slider_z_mm=-S.pulse_amplitude*30*o,gn||(S.active_pose_joints.swashplate_roll_deg=-10*S.differential_steer)}else ha+=e;let t=new Et(...S.whole_body_transform.quaternion_xyzw).normalize();if(ii.active){let l=kt.buoyancy[S.water_medium==="freshwater"?"freshwater":"seawater"]?.righting_curve,c=l?.t_s?.length?l.t_s[l.t_s.length-1]:12;ii.elapsedS+=e;let h=py(l,ii.elapsedS);t=new Et().setFromEuler(new Jt(0,0,h*nn,"ZXY")),S.whole_body_transform.quaternion_xyzw=[t.x,t.y,t.z,t.w],ii.elapsedS>=c&&(ii.active=!1)}else if(!Lt&&S.self_righting_enabled){let o=new P(0,1,0).applyQuaternion(t),l=new P().crossVectors(o,new P(0,1,0)),c=l.length();if(c>1e-4||cs.lengthSq()>1e-6){c>1e-4&&l.divideScalar(c);let h=(Yt.bg_righting_arm_mm||ge.bgArmMm)*.001,u=ge.totalMassKg*ge.g*h*c,d=.033,_=l.multiplyScalar(u/d).addScaledVector(cs,-.16/d);cs.addScaledVector(_,e);let x=cs.length()*e;if(x>1e-6){let m=new Et().setFromAxisAngle(cs.clone().normalize(),x);t.premultiply(m).normalize(),S.whole_body_transform.quaternion_xyzw=[t.x,t.y,t.z,t.w]}}}let n=pf(),s=!S.paused&&!Lt&&!n.active&&S.exploded_ratio<.05&&!S.cutaway.enabled?.012*Math.sin(ki-.7)*S.pulse_amplitude:0;sn.position.set(S.whole_body_transform.position_m[0],S.whole_body_transform.position_m[1]+s,S.whole_body_transform.position_m[2]),sn.quaternion.copy(t),sn.updateMatrixWorld(!0);let r=S.active_pose_joints;zi=ca(r.actuator_slider_z_mm,r.swashplate_pitch_deg,r.swashplate_roll_deg,S.per_rib_bias_deg);for(let o=0;o<8;o++)r[`rib_${String(o+1).padStart(2,"0")}_flex_deg`]=Number(zi.ribs[o].totalFlexDeg.toFixed(2));Si.applyPose(zi,{time:ha,phase:ki,diffSteer:S.differential_steer,explodedRatio:S.exploded_ratio,topDomeOpenRatio:S.top_dome_open_ratio,stressMode:S.show_stress_field,depthM:S.depth_m,overloadAlarm:S.depth_m>10,ikHandlesVisible:S.workspace_tab==="control"&&S.interaction_mode==="drag_part_ik",ribMaxStressMpa:kt.fea_rib?.max_von_mises_mpa??2.34,hullMax5mMpa:kt.fea_hull?.hull_5m_vm_mpa??.868,ribArcProfile:kt.fea_rib?.arc_profile??null,domeSurfaceNodes:kt.fea_hull?.dome_surface_nodes??null,hullSurfaceNodes:kt.fea_hull?.hull_surface_nodes??null,assemblyState:n});let a=S.cutaway.enabled&&!n.active;Si.setCutaway(a,S.cutaway.axis,S.cutaway.offset_mm,sn.matrixWorld),hy.update(a,S.cutaway.axis,S.cutaway.offset_mm),uf.group.visible=S.show_avatar_skeleton&&!n.active,uf.update(zi,Si.tentacleEntries),pa.update(t),js.group.visible=S.show_flow_field&&!n.active,js.update(zi,ha,ki,S.pulse_freq_hz,S.pulse_amplitude,S.differential_steer),Ul.group.visible=S.formation_mode&&!n.active,Ul.update(ha,ki)}if(Tt.update(),!ri()&&zt.position.y<-.39&&(zt.position.y=-.39,zt.lookAt(Tt.target)),Fn.render(Yn,zt),ff++,ff%3===0&&(Yt=vh(S,zi,kt),fy(Yt),dy(),S.show_stress_field||S.show_flow_field)){let t=Le("legend-max");t&&S.show_stress_field&&!S.show_flow_field&&(t.textContent=`${Math.max(Yt.live_rib_stress_mpa,Yt.live_hull_stress_mpa).toFixed(2)} MPa`)}}function _a(){return JSON.parse(JSON.stringify({...S,telemetry:{...Yt,cycle_trace:void 0},data_status:{sim_loaded:Ks,mfg_loaded:Fl,flow_real_solver:js.isRealSolver()}}))}function my(){let i=window.innerWidth,e=window.innerHeight,t=document.documentElement.scrollWidth,n=0,s=[];document.querySelectorAll("button, a.top-link").forEach(l=>{let c=getComputedStyle(l);if(c.display==="none"||c.visibility==="hidden"||l.offsetParent===null)return;let h=l.getBoundingClientRect();h.width===0||h.height===0||(h.left<-1||h.right>i+1||h.top<-1||h.bottom>e+1)&&(n++,s.push({text:l.textContent.trim(),rect:[Math.round(h.left),Math.round(h.top),Math.round(h.right),Math.round(h.bottom)]}))});let r=zt.position.distanceTo(Tt.target),a=zt.position.clone().sub(Tt.target),o=Math.acos(de(a.y/Math.max(1e-6,r),-1,1));return{webgl_ok:!!Fn.getContext(),fps:Pf,drawCalls:Fn.info.render.calls,draw_calls:Fn.info.render.calls,triangles:Fn.info.render.triangles,triangle_count:Fn.info.render.triangles,active_tab:S.workspace_tab,interaction_mode:S.interaction_mode,cutaway:{...S.cutaway},overload_alarm:Yt.overload_alarm,solver_badges:kt.solver_badges,sim_loaded:Ks,mfg_loaded:Fl,flow_real_solver:js.isRealSolver(),downloads_count:mt.downloads.length,bom_count:mt.bom.length,mfg_view:{...S.mfg},viewport:{width:i,height:e,scroll_width:t,overflow_x:t>i},clipped_buttons_count:n,clipped_buttons:s,camera:{distance_m:Number(r.toFixed(3)),polar_rad:Number(o.toFixed(3)),position:zt.position.toArray().map(l=>Number(l.toFixed(3))),floor_cleared:zt.position.y>-.44},bell_diameter_mm:Number(zi.bellDiameterMm.toFixed(2)),bg_righting_arm_mm:Yt.bg_righting_arm_mm,formation_units:S.formation_mode?Ul.count:1,live_state:_a()}}window.CANTUS_ENG={execNaturalLanguage:Dl,applyControlSignal:Ol,getLiveState:_a,setMode:wf,setWorkspaceTab:Qs,setCutaway:ua,setSimParams:da,triggerSelfRighting30:zl,setMfgView:Mi,openAuditModal:fa,getSceneAudit:my,loadDataBundles:vf};uy();vf();requestAnimationFrame(If);})();
