(()=>{var so="181",wi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ti={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ph=0,ic=1,Ih=2;var sc=1,ro=2,Vn=3,In=0,tn=1,Ut=2,Gn=0,zi=1,rc=2,ac=3,oc=4,Lh=5,_i=100,Dh=101,Fh=102,Nh=103,Uh=104,Bh=200,Oh=201,kh=202,zh=203,Ca=204,Ra=205,Vh=206,Gh=207,Hh=208,Wh=209,Xh=210,$h=211,qh=212,Yh=213,Zh=214,ao=0,oo=1,lo=2,Vi=3,co=4,ho=5,uo=6,fo=7,lc=0,jh=1,Jh=2,ni=0,Kh=1,Qh=2,eu=3,po=4,tu=5,nu=6,iu=7;var cc=300,Zi=301,ji=302,mo=303,_o=304,Vr=306,Pa=1e3,Bn=1001,Ia=1002,an=1003,su=1004;var Gr=1005;var mn=1006,go=1007;var Ai=1008;var Nn=1009,hc=1010,uc=1011,Os=1012,xo=1013,Ei=1014,Hn=1015,Ji=1016,yo=1017,bo=1018,ks=1020,dc=35902,fc=35899,pc=1021,mc=1022,wn=1023,As=1026,zs=1027,_c=1028,vo=1029,Mo=1030,So=1031;var wo=1033,Hr=33776,Wr=33777,Xr=33778,$r=33779,To=35840,Ao=35841,Eo=35842,Co=35843,Ro=36196,Po=37492,Io=37496,Lo=37808,Do=37809,Fo=37810,No=37811,Uo=37812,Bo=37813,Oo=37814,ko=37815,zo=37816,Vo=37817,Go=37818,Ho=37819,Wo=37820,Xo=37821,$o=36492,qo=36494,Yo=36495,Zo=36283,jo=36284,Jo=36285,Ko=36286;var hr=2300,La=2301,Ea=2302,Xl=2400,$l=2401,ql=2402;var ru=3200,au=3201;var gc=0,ou=1,ii="",en="srgb",Gi="srgb-linear",ur="linear",ft="srgb";var ki=7680;var Yl=519,lu=512,cu=513,hu=514,xc=515,uu=516,du=517,fu=518,pu=519,Zl=35044;var yc="300 es",Pn=2e3,dr=2001;function bc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mu(){let i=fr("canvas");return i.style.display="block",i}var eh={},Es=null;function vc(...i){let e="THREE."+i.shift();Es?Es("log",e,...i):console.log(e,...i)}function je(...i){let e="THREE."+i.shift();Es?Es("warn",e,...i):console.warn(e,...i)}function rt(...i){let e="THREE."+i.shift();Es?Es("error",e,...i):console.error(e,...i)}function Cs(...i){let e=i.join(" ");e in eh||(eh[e]=!0,je(...i))}function _u(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],th=1234567,ws=Math.PI/180,Rs=180/Math.PI;function Ki(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Mc(i,e){return(i%e+e)%e}function Cd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rd(i,e,t){return i!==e?(t-i)/(e-i):0}function or(i,e,t){return(1-t)*i+t*e}function Pd(i,e,t,n){return or(i,e,1-Math.exp(-t*n))}function Id(i,e=1){return e-Math.abs(Mc(i,e*2)-e)}function Ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nd(i,e){return i+Math.random()*(e-i)}function Ud(i){return i*(.5-Math.random())}function Bd(i){i!==void 0&&(th=i);let e=th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Od(i){return i*ws}function kd(i){return i*Rs}function zd(i){return(i&i-1)===0&&i!==0}function Vd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),p=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*d,c*u,c*p,o*l);break;case"YZY":i.set(c*p,o*d,c*u,o*l);break;case"ZXZ":i.set(c*u,c*p,o*d,o*l);break;case"XZX":i.set(o*d,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*d,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*d,o*l);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ss(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Wn={DEG2RAD:ws,RAD2DEG:Rs,generateUUID:Ki,clamp:it,euclideanModulo:Mc,mapLinear:Cd,inverseLerp:Rd,lerp:or,damp:Pd,pingpong:Id,smoothstep:Ld,smootherstep:Dd,randInt:Fd,randFloat:Nd,randFloatSpread:Ud,seededRandom:Bd,degToRad:Od,radToDeg:kd,isPowerOfTwo:zd,ceilPowerOfTwo:Vd,floorPowerOfTwo:Gd,setQuaternionFromProperEuler:Hd,normalize:Qt,denormalize:Ss},fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3],p=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u;return}if(o>=1){e[t+0]=p,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==p||l!==f||d!==m){let g=c*p+l*f+d*m+u*x;g<0&&(p=-p,f=-f,m=-m,x=-x,g=-g);let _=1-o;if(g<.9995){let y=Math.acos(g),h=Math.sin(y);_=Math.sin(_*y)/h,o=Math.sin(o*y)/h,c=c*_+p*o,l=l*_+f*o,d=d*_+m*o,u=u*_+x*o}else{c=c*_+p*o,l=l*_+f*o,d=d*_+m*o,u=u*_+x*o;let y=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=y,l*=y,d*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],u=r[a],p=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+d*u+c*f-l*p,e[t+1]=c*m+d*p+l*u-o*f,e[t+2]=l*m+d*f+o*p-c*u,e[t+3]=d*m-o*u-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),u=o(r/2),p=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=p*d*u+l*f*m,this._y=l*f*u-p*d*m,this._z=l*d*m+p*f*u,this._w=l*d*u-p*f*m;break;case"YXZ":this._x=p*d*u+l*f*m,this._y=l*f*u-p*d*m,this._z=l*d*m-p*f*u,this._w=l*d*u+p*f*m;break;case"ZXY":this._x=p*d*u-l*f*m,this._y=l*f*u+p*d*m,this._z=l*d*m+p*f*u,this._w=l*d*u-p*f*m;break;case"ZYX":this._x=p*d*u-l*f*m,this._y=l*f*u+p*d*m,this._z=l*d*m-p*f*u,this._w=l*d*u+p*f*m;break;case"YZX":this._x=p*d*u+l*f*m,this._y=l*f*u+p*d*m,this._z=l*d*m-p*f*u,this._w=l*d*u-p*f*m;break;case"XZY":this._x=p*d*u-l*f*m,this._y=l*f*u-p*d*m,this._z=l*d*m+p*f*u,this._w=l*d*u+p*f*m;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(d-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*d,this.y=n+c*d+o*l-r*u,this.z=s+c*u+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new L,nh=new on,tt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],u=n[7],p=n[2],f=n[5],m=n[8],x=s[0],g=s[3],_=s[6],y=s[1],h=s[4],b=s[7],A=s[2],S=s[5],C=s[8];return r[0]=a*x+o*y+c*A,r[3]=a*g+o*h+c*S,r[6]=a*_+o*b+c*C,r[1]=l*x+d*y+u*A,r[4]=l*g+d*h+u*S,r[7]=l*_+d*b+u*C,r[2]=p*x+f*y+m*A,r[5]=p*g+f*h+m*S,r[8]=p*_+f*b+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*a-o*l,p=o*c-d*r,f=l*r-a*c,m=t*u+n*p+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-d*n)*x,e[2]=(o*n-s*a)*x,e[3]=p*x,e[4]=(d*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(yl.makeScale(e,t)),this}rotate(e){return this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yl=new tt,ih=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var lt=Wd();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,Da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{us===void 0&&(us=fr("canvas")),us.width=e.width,us.height=e.height;let s=us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xd=0,Ps=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bl(s[a].image)):r.push(bl(s[a]))}else r=bl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var $d=0,vl=new L,ln=class i extends On{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=mn,a=Ai,o=wn,c=Nn,l=i.DEFAULT_ANISOTROPY,d=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ki(),this.name="",this.source=new Ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pa:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pa:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=cc;ln.DEFAULT_ANISOTROPY=1;var Ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],d=c[4],u=c[8],p=c[1],f=c[5],m=c[9],x=c[2],g=c[6],_=c[10];if(Math.abs(d-p)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let h=(l+1)/2,b=(f+1)/2,A=(_+1)/2,S=(d+p)/4,C=(u+x)/4,F=(m+g)/4;return h>b&&h>A?h<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(h),s=S/n,r=C/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=F/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=F/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(p-d)*(p-d));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(p-d)/y,this.w=Math.acos((l+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fa=class extends On{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new ln(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ps(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),na.subVectors(this.max,tr),ds.subVectors(e.a,tr),fs.subVectors(e.b,tr),ps.subVectors(e.c,tr),hi.subVectors(fs,ds),ui.subVectors(ps,fs),Ni.subVectors(ds,ps);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ni.z,Ni.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ni.z,0,-Ni.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ni.y,Ni.x,0];return!Ml(t,ds,fs,ps,na)||(t=[1,0,0,0,1,0,0,0,1],!Ml(t,ds,fs,ps,na))?!1:(ia.crossVectors(hi,ui),t=[ia.x,ia.y,ia.z],Ml(t,ds,fs,ps,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new L,new L,new L,new L,new L,new L,new L,new L],En=new L,ta=new zn,ds=new L,fs=new L,ps=new L,hi=new L,ui=new L,Ni=new L,tr=new L,na=new L,ia=new L,Ui=new L;function Ml(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ui.fromArray(i,r);let o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),c=e.dot(Ui),l=t.dot(Ui),d=n.dot(Ui);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var qd=new zn,nr=new L,Sl=new L,Hi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(Sl)),this.expandByPoint(nr.copy(e.center).sub(Sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qn=new L,wl=new L,sa=new L,di=new L,Tl=new L,ra=new L,Al=new L,gi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wl.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),di.copy(this.origin).sub(wl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(sa),o=di.dot(this.direction),c=-di.dot(sa),l=di.lengthSq(),d=Math.abs(1-a*a),u,p,f,m;if(d>0)if(u=a*c-o,p=a*o-c,m=r*d,u>=0)if(p>=-m)if(p<=m){let x=1/d;u*=x,p*=x,f=u*(u+a*p+2*o)+p*(a*u+p+2*c)+l}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*c)+l;else p<=-m?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+p*(p+2*c)+l):p<=m?(u=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+p*(p+2*c)+l);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wl).addScaledVector(sa,p),f}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),d>=0?(r=(e.min.y-p.y)*d,a=(e.max.y-p.y)*d):(r=(e.max.y-p.y)*d,a=(e.min.y-p.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){Tl.subVectors(t,e),ra.subVectors(n,e),Al.crossVectors(Tl,ra);let a=this.direction.dot(Al),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,e);let c=o*this.direction.dot(ra.crossVectors(di,ra));if(c<0)return null;let l=o*this.direction.dot(Tl.cross(di));if(l<0||c+l>a)return null;let d=-o*di.dot(Al);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class i{constructor(e,t,n,s,r,a,o,c,l,d,u,p,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,u,p,f,m,x,g)}set(e,t,n,s,r,a,o,c,l,d,u,p,f,m,x,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=c,_[2]=l,_[6]=d,_[10]=u,_[14]=p,_[3]=f,_[7]=m,_[11]=x,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ms.setFromMatrixColumn(e,0).length(),r=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=a*d,f=a*u,m=o*d,x=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=p-x*l,t[9]=-o*c,t[2]=x-p*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*d,f=c*u,m=l*d,x=l*u;t[0]=p+x*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=f*o-m,t[6]=x+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*d,f=c*u,m=l*d,x=l*u;t[0]=p-x*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*d,t[9]=x-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*d,f=a*u,m=o*d,x=o*u;t[0]=c*d,t[4]=m*l-f,t[8]=p*l+x,t[1]=c*u,t[5]=x*l+p,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*d,t[4]=x-p*u,t[8]=m*u+f,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*u+m,t[10]=p-x*u}else if(e.order==="XZY"){let p=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=p*u+x,t[5]=a*d,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*d,t[10]=x*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yd,e,Zd)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),fi.crossVectors(n,fn),fi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),fi.crossVectors(n,fn)),fi.normalize(),aa.crossVectors(fn,fi),s[0]=fi.x,s[4]=aa.x,s[8]=fn.x,s[1]=fi.y,s[5]=aa.y,s[9]=fn.y,s[2]=fi.z,s[6]=aa.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],u=n[5],p=n[9],f=n[13],m=n[2],x=n[6],g=n[10],_=n[14],y=n[3],h=n[7],b=n[11],A=n[15],S=s[0],C=s[4],F=s[8],w=s[12],M=s[1],D=s[5],N=s[9],W=s[13],X=s[2],$=s[6],k=s[10],B=s[14],q=s[3],te=s[7],ce=s[11],xe=s[15];return r[0]=a*S+o*M+c*X+l*q,r[4]=a*C+o*D+c*$+l*te,r[8]=a*F+o*N+c*k+l*ce,r[12]=a*w+o*W+c*B+l*xe,r[1]=d*S+u*M+p*X+f*q,r[5]=d*C+u*D+p*$+f*te,r[9]=d*F+u*N+p*k+f*ce,r[13]=d*w+u*W+p*B+f*xe,r[2]=m*S+x*M+g*X+_*q,r[6]=m*C+x*D+g*$+_*te,r[10]=m*F+x*N+g*k+_*ce,r[14]=m*w+x*W+g*B+_*xe,r[3]=y*S+h*M+b*X+A*q,r[7]=y*C+h*D+b*$+A*te,r[11]=y*F+h*N+b*k+A*ce,r[15]=y*w+h*W+b*B+A*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],p=e[10],f=e[14],m=e[3],x=e[7],g=e[11],_=e[15];return m*(+r*c*u-s*l*u-r*o*p+n*l*p+s*o*f-n*c*f)+x*(+t*c*f-t*l*p+r*a*p-s*a*f+s*l*d-r*c*d)+g*(+t*l*u-t*o*f-r*a*u+n*a*f+r*o*d-n*l*d)+_*(-s*o*d-t*c*u+t*o*p+s*a*u-n*a*p+n*c*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],p=e[10],f=e[11],m=e[12],x=e[13],g=e[14],_=e[15],y=u*g*l-x*p*l+x*c*f-o*g*f-u*c*_+o*p*_,h=m*p*l-d*g*l-m*c*f+a*g*f+d*c*_-a*p*_,b=d*x*l-m*u*l+m*o*f-a*x*f-d*o*_+a*u*_,A=m*u*c-d*x*c-m*o*p+a*x*p+d*o*g-a*u*g,S=t*y+n*h+s*b+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return e[0]=y*C,e[1]=(x*p*r-u*g*r-x*s*f+n*g*f+u*s*_-n*p*_)*C,e[2]=(o*g*r-x*c*r+x*s*l-n*g*l-o*s*_+n*c*_)*C,e[3]=(u*c*r-o*p*r-u*s*l+n*p*l+o*s*f-n*c*f)*C,e[4]=h*C,e[5]=(d*g*r-m*p*r+m*s*f-t*g*f-d*s*_+t*p*_)*C,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*_-t*c*_)*C,e[7]=(a*p*r-d*c*r+d*s*l-t*p*l-a*s*f+t*c*f)*C,e[8]=b*C,e[9]=(m*u*r-d*x*r-m*n*f+t*x*f+d*n*_-t*u*_)*C,e[10]=(a*x*r-m*o*r+m*n*l-t*x*l-a*n*_+t*o*_)*C,e[11]=(d*o*r-a*u*r-d*n*l+t*u*l+a*n*f-t*o*f)*C,e[12]=A*C,e[13]=(d*x*s-m*u*s+m*n*p-t*x*p-d*n*g+t*u*g)*C,e[14]=(m*o*s-a*x*s-m*n*c+t*x*c+a*n*g-t*o*g)*C,e[15]=(a*u*s-d*o*s+d*n*c-t*u*c-a*n*p+t*o*p)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,u=o+o,p=r*l,f=r*d,m=r*u,x=a*d,g=a*u,_=o*u,y=c*l,h=c*d,b=c*u,A=n.x,S=n.y,C=n.z;return s[0]=(1-(x+_))*A,s[1]=(f+b)*A,s[2]=(m-h)*A,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(p+_))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(m+h)*C,s[9]=(g-y)*C,s[10]=(1-(p+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ms.set(s[0],s[1],s[2]).length(),a=ms.set(s[4],s[5],s[6]).length(),o=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let l=1/r,d=1/a,u=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=d,Cn.elements[5]*=d,Cn.elements[6]*=d,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Pn,c=!1){let l=this.elements,d=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Pn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===dr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Pn,c=!1){let l=this.elements,d=2/(t-e),u=2/(n-s),p=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Pn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===dr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ms=new L,Cn=new wt,Yd=new L(0,0,0),Zd=new L(1,1,1),fi=new L,aa=new L,fn=new L,rh=new wt,ah=new on,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],u=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ah.setFromEuler(this),this.setFromQuaternion(ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jd=0,oh=new L,_s=new on,Yn=new wt,oa=new L,ir=new L,Jd=new L,Kd=new on,lh=new L(1,0,0),ch=new L(0,1,0),hh=new L(0,0,1),uh={type:"added"},Qd={type:"removed"},gs={type:"childadded",child:null},El={type:"childremoved",child:null},Xt=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new _n,n=new on,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new tt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(hh,e)}translateOnAxis(e,t){return oh.copy(e).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(ir,oa,this.up):Yn.lookAt(oa,ir,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(Yn),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uh),gs.child=e,this.dispatchEvent(gs),gs.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qd),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uh),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),u=a(e.shapes),p=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new L(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new L,Zn=new L,Cl=new L,jn=new L,xs=new L,ys=new L,dh=new L,Rl=new L,Pl=new L,Il=new L,Ll=new Ct,Dl=new Ct,Fl=new Ct,Jn=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),Zn.subVectors(n,t),Cl.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(Zn),c=Rn.dot(Cl),l=Zn.dot(Zn),d=Zn.dot(Cl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(l*c-o*d)*p,m=(a*d-o*c)*p;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jn.x),c.addScaledVector(a,jn.y),c.addScaledVector(o,jn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ll.setScalar(0),Dl.setScalar(0),Fl.setScalar(0),Ll.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,n),Fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ll,r.x),a.addScaledVector(Dl,r.y),a.addScaledVector(Fl,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),Zn.subVectors(e,t),Rn.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Rn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,n),ys.subVectors(r,n),Rl.subVectors(e,n);let c=xs.dot(Rl),l=ys.dot(Rl);if(c<=0&&l<=0)return t.copy(n);Pl.subVectors(e,s);let d=xs.dot(Pl),u=ys.dot(Pl);if(d>=0&&u<=d)return t.copy(s);let p=c*u-d*l;if(p<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(xs,a);Il.subVectors(e,r);let f=xs.dot(Il),m=ys.dot(Il);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(ys,o);let g=d*m-f*u;if(g<=0&&u-d>=0&&f-m>=0)return dh.subVectors(r,s),o=(u-d)/(u-d+(f-m)),t.copy(s).addScaledVector(dh,o);let _=1/(g+x+p);return a=x*_,o=p*_,t.copy(n).addScaledVector(xs,a).addScaledVector(ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},la={h:0,s:0,l:0};function Nl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Mc(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Nl(a,r,e+1/3),this.g=Nl(a,r,e),this.b=Nl(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=gu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return lt.workingToColorSpace(Yt.copy(this),e),Math.round(it(Yt.r*255,0,255))*65536+Math.round(it(Yt.g*255,0,255))*256+Math.round(it(Yt.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=d<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=en){lt.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(la);let n=or(pi.h,la.h,t),s=or(pi.s,la.s,t),r=or(pi.l,la.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ke;Ke.NAMES=gu;var ef=0,ei=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=zi,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Ra,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ca&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vt=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new L,ca=new fe,tf=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ss(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zl&&(e.usage=this.usage),e}};var mr=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _r=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},nf=0,vn=new wt,Ul=new Xt,bs=new L,pn=new zn,sr=new zn,Gt=new L,nt=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bc(e)?_r:mr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(pn.min,sr.min),pn.expandByPoint(Gt),Gt.addVectors(pn.max,sr.max),pn.expandByPoint(Gt)):(pn.expandByPoint(sr.min),pn.expandByPoint(sr.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Gt.fromBufferAttribute(o,l),c&&(bs.fromBufferAttribute(e,l),Gt.add(bs)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let F=0;F<n.count;F++)o[F]=new L,c[F]=new L;let l=new L,d=new L,u=new L,p=new fe,f=new fe,m=new fe,x=new L,g=new L;function _(F,w,M){l.fromBufferAttribute(n,F),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),p.fromBufferAttribute(r,F),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),d.sub(l),u.sub(l),f.sub(p),m.sub(p);let D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(D),o[F].add(x),o[w].add(x),o[M].add(x),c[F].add(g),c[w].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let F=0,w=y.length;F<w;++F){let M=y[F],D=M.start,N=M.count;for(let W=D,X=D+N;W<X;W+=3)_(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let h=new L,b=new L,A=new L,S=new L;function C(F){A.fromBufferAttribute(s,F),S.copy(A);let w=o[F];h.copy(w),h.sub(A.multiplyScalar(A.dot(w))).normalize(),b.crossVectors(S,w);let D=b.dot(c[F])<0?-1:1;a.setXYZW(F,h.x,h.y,h.z,D)}for(let F=0,w=y.length;F<w;++F){let M=y[F],D=M.start,N=M.count;for(let W=D,X=D+N;W<X;W+=3)C(e.getX(W+0)),C(e.getX(W+1)),C(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,d=new L,u=new L;if(e)for(let p=0,f=e.count;p<f;p+=3){let m=e.getX(p+0),x=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(d),c.add(d),l.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,u=o.normalized,p=new l.constructor(c.length*d),f=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*d;for(let _=0;_<d;_++)p[m++]=l[f++]}return new Ft(p,d,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,u=l.length;d<u;d++){let p=l[d],f=e(p,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let u=0,p=l.length;u<p;u++){let f=l[u];d.push(f.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],u=r[l];for(let p=0,f=u.length;p<f;p++)d.push(u[p].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fh=new wt,Bi=new gi,ha=new Hi,ph=new L,ua=new L,da=new L,fa=new L,Bl=new L,pa=new L,mh=new L,ma=new L,$e=class extends Xt{constructor(e=new nt,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){pa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=o[c],u=r[c];d!==0&&(Bl.fromBufferAttribute(u,e),a?pa.addScaledVector(Bl,d):pa.addScaledVector(Bl.sub(t),d))}t.add(pa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(ha.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(ha,ph)===null||Bi.origin.distanceToSquared(ph)>(e.far-e.near)**2))&&(fh.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(fh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=p.length;m<x;m++){let g=p[m],_=a[g.materialIndex],y=Math.max(g.start,f.start),h=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,A=h;b<A;b+=3){let S=o.getX(b),C=o.getX(b+1),F=o.getX(b+2);s=_a(this,_,e,n,l,d,u,S,C,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,_=x;g<_;g+=3){let y=o.getX(g),h=o.getX(g+1),b=o.getX(g+2);s=_a(this,a,e,n,l,d,u,y,h,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=p.length;m<x;m++){let g=p[m],_=a[g.materialIndex],y=Math.max(g.start,f.start),h=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,A=h;b<A;b+=3){let S=b,C=b+1,F=b+2;s=_a(this,_,e,n,l,d,u,S,C,F),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,_=x;g<_;g+=3){let y=g,h=g+1,b=g+2;s=_a(this,a,e,n,l,d,u,y,h,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function sf(i,e,t,n,s,r,a,o){let c;if(e.side===tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===In,o),c===null)return null;ma.copy(o),ma.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ma);return l<t.near||l>t.far?null:{distance:l,point:ma.clone(),object:i}}function _a(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ua),i.getVertexPosition(c,da),i.getVertexPosition(l,fa);let d=sf(i,e,t,n,ua,da,fa,mh);if(d){let u=new L;Jn.getBarycoord(mh,ua,da,fa,u),s&&(d.uv=Jn.getInterpolatedAttribute(s,o,c,l,u,new fe)),r&&(d.uv1=Jn.getInterpolatedAttribute(r,o,c,l,u,new fe)),a&&(d.normal=Jn.getInterpolatedAttribute(a,o,c,l,u,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new L,materialIndex:0};Jn.getNormal(ua,da,fa,p.normal),d.face=p,d.barycoord=u}return d}var Lt=class i extends nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],u=[],p=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(u,2));function m(x,g,_,y,h,b,A,S,C,F,w){let M=b/C,D=A/F,N=b/2,W=A/2,X=S/2,$=C+1,k=F+1,B=0,q=0,te=new L;for(let ce=0;ce<k;ce++){let xe=ce*D-W;for(let Te=0;Te<$;Te++){let Y=Te*M-N;te[x]=Y*y,te[g]=xe*h,te[_]=X,l.push(te.x,te.y,te.z),te[x]=0,te[g]=0,te[_]=S>0?1:-1,d.push(te.x,te.y,te.z),u.push(Te/C),u.push(1-ce/F),B+=1}}for(let ce=0;ce<F;ce++)for(let xe=0;xe<C;xe++){let Te=p+xe+$*ce,Y=p+xe+$*(ce+1),de=p+(xe+1)+$*(ce+1),he=p+(xe+1)+$*ce;c.push(Te,Y,he),c.push(Y,de,he),q+=6}o.addGroup(f,q,w),f+=q,p+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=Qi(i[t]);for(let s in n)e[s]=n[s]}return e}function rf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var xu={clone:Qi,merge:jt},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=rf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},gr=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new L,_h=new fe,gh=new fe,Zt=class extends gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,_h,gh),t.subVectors(gh,_h)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ws*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vs=-90,Ms=1,Ua=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(vs,Ms,e,t);s.layers=this.layers,this.add(s);let r=new Zt(vs,Ms,e,t);r.layers=this.layers,this.add(r);let a=new Zt(vs,Ms,e,t);a.layers=this.layers,this.add(a);let o=new Zt(vs,Ms,e,t);o.layers=this.layers,this.add(o);let c=new Zt(vs,Ms,e,t);c.layers=this.layers,this.add(c);let l=new Zt(vs,Ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(u,p,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xr=class extends ln{constructor(e=[],t=Zi,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ba=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lt(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Gn});r.uniforms.tEquirect.value=t;let a=new $e(s,r),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=mn),new Ua(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ht=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lf={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),_=this._getHandJoint(l,x);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=d.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&p>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var yr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},br=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Oa=class extends ln{constructor(e=null,t=1,n=1,s,r,a,o,c,l=an,d=an,u,p){super(null,a,o,c,l,d,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ol=new L,cf=new L,hf=new tt,rn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ol.subVectors(n,t).cross(cf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hf.getNormalMatrix(e),s=this.coplanarPoint(Ol).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new Hi,uf=new fe(.5,.5),ga=new L,Ds=class{constructor(e=new rn,t=new rn,n=new rn,s=new rn,r=new rn,a=new rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],u=r[5],p=r[6],f=r[7],m=r[8],x=r[9],g=r[10],_=r[11],y=r[12],h=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-a,f-d,_-m,A-y).normalize(),s[1].setComponents(l+a,f+d,_+m,A+y).normalize(),s[2].setComponents(l+o,f+u,_+x,A+h).normalize(),s[3].setComponents(l-o,f-u,_-x,A-h).normalize(),n)s[4].setComponents(c,p,g,b).normalize(),s[5].setComponents(l-c,f-p,_-g,A-b).normalize();else if(s[4].setComponents(l-c,f-p,_-g,A-b).normalize(),t===Pn)s[5].setComponents(l+c,f+p,_+g,A+b).normalize();else if(t===dr)s[5].setComponents(c,p,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=uf.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _t=class extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ka=new L,za=new L,xh=new wt,rr=new gi,xa=new Hi,kl=new L,yh=new L,Ln=class extends Xt{constructor(e=new nt,t=new _t){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ka.fromBufferAttribute(t,s-1),za.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ka.distanceTo(za);e.setAttribute("lineDistance",new qe(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;xh.copy(s).invert(),rr.copy(e.ray).applyMatrix4(xh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let _=d.getX(x),y=d.getX(x+1),h=ya(this,e,rr,c,_,y,x);h&&t.push(h)}if(this.isLineLoop){let x=d.getX(m-1),g=d.getX(f),_=ya(this,e,rr,c,x,g,m-1);_&&t.push(_)}}else{let f=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){let _=ya(this,e,rr,c,x,x+1,x);_&&t.push(_)}if(this.isLineLoop){let x=ya(this,e,rr,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ya(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ka.fromBufferAttribute(o,s),za.fromBufferAttribute(o,r),t.distanceSqToSegment(ka,za,kl,yh)>n)return;kl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(kl);if(!(l<e.near||l>e.far))return{distance:l,point:yh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var bh=new L,vh=new L,Dt=class extends Ln{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bh.fromBufferAttribute(t,s),vh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bh.distanceTo(vh);e.setAttribute("lineDistance",new qe(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vr=class extends ln{constructor(e,t,n=Ei,s,r,a,o=an,c=an,l,d=As,u=1){if(d!==As&&d!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Sr=class i extends nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,d=new fe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[p]/e+1)/2,d.y=(a[p+1]/e+1)/2,c.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ht=class i extends nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],p=[],f=[],m=0,x=[],g=n/2,_=0;y(),a===!1&&(e>0&&h(!0),t>0&&h(!1)),this.setIndex(d),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(p,3)),this.setAttribute("uv",new qe(f,2));function y(){let b=new L,A=new L,S=0,C=(t-e)/n;for(let F=0;F<=r;F++){let w=[],M=F/r,D=M*(t-e)+e;for(let N=0;N<=s;N++){let W=N/s,X=W*c+o,$=Math.sin(X),k=Math.cos(X);A.x=D*$,A.y=-M*n+g,A.z=D*k,u.push(A.x,A.y,A.z),b.set($,C,k).normalize(),p.push(b.x,b.y,b.z),f.push(W,1-M),w.push(m++)}x.push(w)}for(let F=0;F<s;F++)for(let w=0;w<r;w++){let M=x[w][F],D=x[w+1][F],N=x[w+1][F+1],W=x[w][F+1];(e>0||w!==0)&&(d.push(M,D,W),S+=3),(t>0||w!==r-1)&&(d.push(D,N,W),S+=3)}l.addGroup(_,S,0),_+=S}function h(b){let A=m,S=new fe,C=new L,F=0,w=b===!0?e:t,M=b===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*M,0),p.push(0,M,0),f.push(.5,.5),m++;let D=m;for(let N=0;N<=s;N++){let X=N/s*c+o,$=Math.cos(X),k=Math.sin(X);C.x=w*k,C.y=g*M,C.z=w*$,u.push(C.x,C.y,C.z),p.push(0,M,0),S.x=$*.5+.5,S.y=k*.5*M+.5,f.push(S.x,S.y),m++}for(let N=0;N<s;N++){let W=A+N,X=D+N;b===!0?d.push(X,X+1,W):d.push(X+1,X,W),F+=3}l.addGroup(_,F,b===!0?1:2),_+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ti=class i extends Ht{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Va=class i extends nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),d(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let h=new L,b=new L,A=new L;for(let S=0;S<t.length;S+=3)f(t[S+0],h),f(t[S+1],b),f(t[S+2],A),c(h,b,A,y)}function c(y,h,b,A){let S=A+1,C=[];for(let F=0;F<=S;F++){C[F]=[];let w=y.clone().lerp(b,F/S),M=h.clone().lerp(b,F/S),D=S-F;for(let N=0;N<=D;N++)N===0&&F===S?C[F][N]=w:C[F][N]=w.clone().lerp(M,N/D)}for(let F=0;F<S;F++)for(let w=0;w<2*(S-F)-1;w++){let M=Math.floor(w/2);w%2===0?(p(C[F][M+1]),p(C[F+1][M]),p(C[F][M])):(p(C[F][M+1]),p(C[F+1][M+1]),p(C[F+1][M]))}}function l(y){let h=new L;for(let b=0;b<r.length;b+=3)h.x=r[b+0],h.y=r[b+1],h.z=r[b+2],h.normalize().multiplyScalar(y),r[b+0]=h.x,r[b+1]=h.y,r[b+2]=h.z}function d(){let y=new L;for(let h=0;h<r.length;h+=3){y.x=r[h+0],y.y=r[h+1],y.z=r[h+2];let b=g(y)/2/Math.PI+.5,A=_(y)/Math.PI+.5;a.push(b,1-A)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let h=a[y+0],b=a[y+2],A=a[y+4],S=Math.max(h,b,A),C=Math.min(h,b,A);S>.9&&C<.1&&(h<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function f(y,h){let b=y*3;h.x=e[b+0],h.y=e[b+1],h.z=e[b+2]}function m(){let y=new L,h=new L,b=new L,A=new L,S=new fe,C=new fe,F=new fe;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),h.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),S.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),F.set(a[M+4],a[M+5]),A.copy(y).add(h).add(b).divideScalar(3);let D=g(A);x(S,M+0,y,D),x(C,M+2,h,D),x(F,M+4,b,D)}}function x(y,h,b,A){A<0&&y.x===1&&(a[h]=y.x-1),b.x===0&&b.z===0&&(a[h]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ba=new L,va=new L,zl=new L,Ma=new Jn,cn=class extends nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ws*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],d=["a","b","c"],u=new Array(3),p={},f=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:g,c:_}=Ma;if(x.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),_.fromBufferAttribute(o,l[2]),Ma.getNormal(zl),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let h=(y+1)%3,b=u[y],A=u[h],S=Ma[d[y]],C=Ma[d[h]],F=`${b}_${A}`,w=`${A}_${b}`;w in p&&p[w]?(zl.dot(p[w].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(C.x,C.y,C.z)),p[w]=null):F in p||(p[F]={index0:l[y],index1:l[h],normal:zl.clone()})}}for(let m in p)if(p[m]){let{index0:x,index1:g}=p[m];ba.fromBufferAttribute(o,x),va.fromBufferAttribute(o,g),f.push(ba.x,ba.y,ba.z),f.push(va.x,va.y,va.z)}this.setAttribute("position",new qe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let d=n[s],p=n[s+1]-d,f=(a-d)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new fe:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,c=new wt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(it(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(it(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fs=class extends gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*d-f*u+this.aX,l=p*u+f*d+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ga=class extends Fs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,u){let p=(a-r)/l-(o-r)/(l+d)+(o-a)/d,f=(o-a)/d-(c-a)/(d+u)+(c-o)/u;p*=d,f*=d,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Sa=new L,Vl=new wc,Gl=new wc,Hl=new wc,xi=class extends gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),l=Sa);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(d),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Vl.initNonuniformCatmullRom(l.x,u.x,p.x,d.x,m,x,g),Gl.initNonuniformCatmullRom(l.y,u.y,p.y,d.y,m,x,g),Hl.initNonuniformCatmullRom(l.z,u.z,p.z,d.z,m,x,g)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(l.x,u.x,p.x,d.x,this.tension),Gl.initCatmullRom(l.y,u.y,p.y,d.y,this.tension),Hl.initCatmullRom(l.z,u.z,p.z,d.z,this.tension));return n.set(Vl.calc(c),Gl.calc(c),Hl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function df(i,e){let t=1-i;return t*t*e}function ff(i,e){return 2*(1-i)*i*e}function pf(i,e){return i*i*e}function lr(i,e,t,n){return df(i,e)+ff(i,t)+pf(i,n)}function mf(i,e){let t=1-i;return t*t*t*e}function _f(i,e){let t=1-i;return 3*t*t*i*e}function gf(i,e){return 3*(1-i)*i*i*e}function xf(i,e){return i*i*i*e}function cr(i,e,t,n,s){return mf(i,e)+_f(i,t)+gf(i,n)+xf(i,s)}var wr=class extends gn{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,s.x,r.x,a.x,o.x),cr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ha=class extends gn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,s.x,r.x,a.x,o.x),cr(e,s.y,r.y,a.y,o.y),cr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tr=class extends gn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends gn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends gn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(lr(e,s.x,r.x,a.x),lr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Er=class extends gn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(lr(e,s.x,r.x,a.x),lr(e,s.y,r.y,a.y),lr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Mh(o,c.x,l.x,d.x,u.x),Mh(o,c.y,l.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},Wa=Object.freeze({__proto__:null,ArcCurve:Ga,CatmullRomCurve3:xi,CubicBezierCurve:wr,CubicBezierCurve3:Ha,EllipseCurve:Fs,LineCurve:Tr,LineCurve3:Ns,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:Er,SplineCurve:Cr}),Xa=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let d=c[l];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wa[s.type]().fromJSON(s))}return this}},Dn=class extends Xa{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tr(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ar(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new wr(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Cr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Fs(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$t=class extends Dn{constructor(e){super(e),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Dn().fromJSON(s))}return this}};function yf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=yu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=wf(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let d=o,u=c;for(let p=t;p<s;p+=t){let f=i[p],m=i[p+1];f<o&&(o=f),m<c&&(c=m),f>d&&(d=f),m>u&&(u=m)}l=Math.max(d-o,u-c),l=l!==0?32767/l:0}return Rr(r,a,t,o,c,l,0),a}function yu(i,e,t,n,s){let r;if(s===Nf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Sh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Sh(a/n|0,i[a],i[a+1],r);return r&&Us(r,r.next)&&(Ir(r),r=r.next),r}function Wi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Us(t,t.next)||Et(t.prev,t,t.next)===0)){if(Ir(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Rf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?vf(i,n,s,r):bf(i)){e.push(c.i,i.i,l.i),Ir(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Mf(Wi(i),e),Rr(i,e,t,n,s,r,2)):a===2&&Sf(i,e,t,n,s,r):Rr(Wi(i),e,t,n,s,r,1);break}}}function bf(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,d=Math.min(s,r,a),u=Math.min(o,c,l),p=Math.max(s,r,a),f=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=d&&m.x<=p&&m.y>=u&&m.y<=f&&ar(s,o,r,c,a,l,m.x,m.y)&&Et(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function vf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Et(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,d=s.y,u=r.y,p=a.y,f=Math.min(o,c,l),m=Math.min(d,u,p),x=Math.max(o,c,l),g=Math.max(d,u,p),_=jl(f,m,e,t,n),y=jl(x,g,e,t,n),h=i.prevZ,b=i.nextZ;for(;h&&h.z>=_&&b&&b.z<=y;){if(h.x>=f&&h.x<=x&&h.y>=m&&h.y<=g&&h!==s&&h!==a&&ar(o,d,c,u,l,p,h.x,h.y)&&Et(h.prev,h,h.next)>=0||(h=h.prevZ,b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&ar(o,d,c,u,l,p,b.x,b.y)&&Et(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;h&&h.z>=_;){if(h.x>=f&&h.x<=x&&h.y>=m&&h.y<=g&&h!==s&&h!==a&&ar(o,d,c,u,l,p,h.x,h.y)&&Et(h.prev,h,h.next)>=0)return!1;h=h.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&ar(o,d,c,u,l,p,b.x,b.y)&&Et(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Mf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Us(n,s)&&vu(n,t,t.next,s)&&Pr(n,s)&&Pr(s,n)&&(e.push(n.i,t.i,s.i),Ir(t),Ir(t.next),t=i=s),t=t.next}while(t!==i);return Wi(t)}function Sf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lf(a,o)){let c=Mu(a,o);a=Wi(a,a.next),c=Wi(c,c.next),Rr(a,e,t,n,s,r,0),Rr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function wf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=yu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(If(l))}s.sort(Tf);for(let r=0;r<s.length;r++)t=Af(s[r],t);return t}function Tf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Af(i,e){let t=Ef(i,e);if(!t)return e;let n=Mu(t,i);return Wi(n,n.next),Wi(t,t.next)}function Ef(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Us(i,t))return t;do{if(Us(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,d=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&bu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Pr(t,i)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Cf(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Cf(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function Rf(i,e,t,n){let s=i;do s.z===0&&(s.z=jl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pf(s)}function Pf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function jl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function If(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function bu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ar(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&bu(i,e,t,n,s,r,a,o)}function Lf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Df(i,e)&&(Pr(i,e)&&Pr(e,i)&&Ff(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||Us(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Us(i,e){return i.x===e.x&&i.y===e.y}function vu(i,e,t,n){let s=Ta(Et(i,e,t)),r=Ta(Et(i,e,n)),a=Ta(Et(t,n,i)),o=Ta(Et(t,n,e));return!!(s!==r&&a!==o||s===0&&wa(i,t,e)||r===0&&wa(i,n,e)||a===0&&wa(t,i,n)||o===0&&wa(t,e,n))}function wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ta(i){return i>0?1:i<0?-1:0}function Df(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pr(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function Ff(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mu(i,e){let t=Jl(i.i,i.x,i.y),n=Jl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Sh(i,e,t,n){let s=Jl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Kl=class{static triangulate(e,t,n=2){return yf(e,t,n)}},Kn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];wh(e),Th(n,e);let a=e.length;t.forEach(wh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Th(n,t[c]);let o=Kl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function wh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Th(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Sn=class i extends nt{constructor(e=new $t([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Uf,h,b=!1,A,S,C,F;_&&(h=_.getSpacedPoints(d),b=!0,p=!1,A=_.computeFrenetFrames(d,!1),S=new L,C=new L,F=new L),p||(g=0,f=0,m=0,x=0);let w=o.extractPoints(l),M=w.shape,D=w.holes;if(!Kn.isClockWise(M)){M=M.reverse();for(let re=0,I=D.length;re<I;re++){let le=D[re];Kn.isClockWise(le)&&(D[re]=le.reverse())}}function W(re){let le=10000000000000001e-36,ue=re[0];for(let ge=1;ge<=re.length;ge++){let oe=ge%re.length,Ee=re[oe],ae=Ee.x-ue.x,ye=Ee.y-ue.y,P=ae*ae+ye*ye,T=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(ue.x),Math.abs(ue.y)),H=le*T*T;if(P<=H){re.splice(oe,1),ge--;continue}ue=Ee}}W(M),D.forEach(W);let X=D.length,$=M;for(let re=0;re<X;re++){let I=D[re];M=M.concat(I)}function k(re,I,le){return I||rt("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(I,le)}let B=M.length;function q(re,I,le){let ue,ge,oe,Ee=re.x-I.x,ae=re.y-I.y,ye=le.x-re.x,P=le.y-re.y,T=Ee*Ee+ae*ae,H=Ee*P-ae*ye;if(Math.abs(H)>Number.EPSILON){let j=Math.sqrt(T),me=Math.sqrt(ye*ye+P*P),ne=I.x-ae/j,Ue=I.y+Ee/j,we=le.x-P/me,He=le.y+ye/me,De=((we-ne)*P-(He-Ue)*ye)/(Ee*P-ae*ye);ue=ne+Ee*De-re.x,ge=Ue+ae*De-re.y;let _e=ue*ue+ge*ge;if(_e<=2)return new fe(ue,ge);oe=Math.sqrt(_e/2)}else{let j=!1;Ee>Number.EPSILON?ye>Number.EPSILON&&(j=!0):Ee<-Number.EPSILON?ye<-Number.EPSILON&&(j=!0):Math.sign(ae)===Math.sign(P)&&(j=!0),j?(ue=-ae,ge=Ee,oe=Math.sqrt(T)):(ue=Ee,ge=ae,oe=Math.sqrt(T/2))}return new fe(ue/oe,ge/oe)}let te=[];for(let re=0,I=$.length,le=I-1,ue=re+1;re<I;re++,le++,ue++)le===I&&(le=0),ue===I&&(ue=0),te[re]=q($[re],$[le],$[ue]);let ce=[],xe,Te=te.concat();for(let re=0,I=X;re<I;re++){let le=D[re];xe=[];for(let ue=0,ge=le.length,oe=ge-1,Ee=ue+1;ue<ge;ue++,oe++,Ee++)oe===ge&&(oe=0),Ee===ge&&(Ee=0),xe[ue]=q(le[ue],le[oe],le[Ee]);ce.push(xe),Te=Te.concat(xe)}let Y;if(g===0)Y=Kn.triangulateShape($,D);else{let re=[],I=[];for(let le=0;le<g;le++){let ue=le/g,ge=f*Math.cos(ue*Math.PI/2),oe=m*Math.sin(ue*Math.PI/2)+x;for(let Ee=0,ae=$.length;Ee<ae;Ee++){let ye=k($[Ee],te[Ee],oe);Ae(ye.x,ye.y,-ge),ue===0&&re.push(ye)}for(let Ee=0,ae=X;Ee<ae;Ee++){let ye=D[Ee];xe=ce[Ee];let P=[];for(let T=0,H=ye.length;T<H;T++){let j=k(ye[T],xe[T],oe);Ae(j.x,j.y,-ge),ue===0&&P.push(j)}ue===0&&I.push(P)}}Y=Kn.triangulateShape(re,I)}let de=Y.length,he=m+x;for(let re=0;re<B;re++){let I=p?k(M[re],Te[re],he):M[re];b?(C.copy(A.normals[0]).multiplyScalar(I.x),S.copy(A.binormals[0]).multiplyScalar(I.y),F.copy(h[0]).add(C).add(S),Ae(F.x,F.y,F.z)):Ae(I.x,I.y,0)}for(let re=1;re<=d;re++)for(let I=0;I<B;I++){let le=p?k(M[I],Te[I],he):M[I];b?(C.copy(A.normals[re]).multiplyScalar(le.x),S.copy(A.binormals[re]).multiplyScalar(le.y),F.copy(h[re]).add(C).add(S),Ae(F.x,F.y,F.z)):Ae(le.x,le.y,u/d*re)}for(let re=g-1;re>=0;re--){let I=re/g,le=f*Math.cos(I*Math.PI/2),ue=m*Math.sin(I*Math.PI/2)+x;for(let ge=0,oe=$.length;ge<oe;ge++){let Ee=k($[ge],te[ge],ue);Ae(Ee.x,Ee.y,u+le)}for(let ge=0,oe=D.length;ge<oe;ge++){let Ee=D[ge];xe=ce[ge];for(let ae=0,ye=Ee.length;ae<ye;ae++){let P=k(Ee[ae],xe[ae],ue);b?Ae(P.x,P.y+h[d-1].y,h[d-1].x+le):Ae(P.x,P.y,u+le)}}}O(),V();function O(){let re=s.length/3;if(p){let I=0,le=B*I;for(let ue=0;ue<de;ue++){let ge=Y[ue];be(ge[2]+le,ge[1]+le,ge[0]+le)}I=d+g*2,le=B*I;for(let ue=0;ue<de;ue++){let ge=Y[ue];be(ge[0]+le,ge[1]+le,ge[2]+le)}}else{for(let I=0;I<de;I++){let le=Y[I];be(le[2],le[1],le[0])}for(let I=0;I<de;I++){let le=Y[I];be(le[0]+B*d,le[1]+B*d,le[2]+B*d)}}n.addGroup(re,s.length/3-re,0)}function V(){let re=s.length/3,I=0;pe($,I),I+=$.length;for(let le=0,ue=D.length;le<ue;le++){let ge=D[le];pe(ge,I),I+=ge.length}n.addGroup(re,s.length/3-re,1)}function pe(re,I){let le=re.length;for(;--le>=0;){let ue=le,ge=le-1;ge<0&&(ge=re.length-1);for(let oe=0,Ee=d+g*2;oe<Ee;oe++){let ae=B*oe,ye=B*(oe+1),P=I+ue+ae,T=I+ge+ae,H=I+ge+ye,j=I+ue+ye;Re(P,T,H,j)}}}function Ae(re,I,le){c.push(re),c.push(I),c.push(le)}function be(re,I,le){at(re),at(I),at(le);let ue=s.length/3,ge=y.generateTopUV(n,s,ue-3,ue-2,ue-1);Ie(ge[0]),Ie(ge[1]),Ie(ge[2])}function Re(re,I,le,ue){at(re),at(I),at(ue),at(I),at(le),at(ue);let ge=s.length/3,oe=y.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);Ie(oe[0]),Ie(oe[1]),Ie(oe[3]),Ie(oe[1]),Ie(oe[2]),Ie(oe[3])}function at(re){s.push(c[re*3+0]),s.push(c[re*3+1]),s.push(c[re*3+2])}function Ie(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Bf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wa[s.type]().fromJSON(s)),new i(n,e.options)}},Uf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],d=e[s*3+1];return[new fe(r,a),new fe(o,c),new fe(l,d)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],d=e[n*3+1],u=e[n*3+2],p=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],_=e[r*3+2];return Math.abs(o-d)<Math.abs(a-l)?[new fe(a,1-c),new fe(l,1-u),new fe(p,1-m),new fe(x,1-_)]:[new fe(o,1-c),new fe(d,1-u),new fe(f,1-m),new fe(g,1-_)]}};function Bf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Lr=class i extends nt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=it(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],d=1/t,u=new L,p=new fe,f=new L,m=new L,x=new L,g=0,_=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,f.x=_*1,f.y=-g,f.z=_*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,f.x=_*1,f.y=-g,f.z=_*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=t;y++){let h=n+y*d*s,b=Math.sin(h),A=Math.cos(h);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*b,u.y=e[S].y,u.z=e[S].x*A,a.push(u.x,u.y,u.z),p.x=y/t,p.y=S/(e.length-1),o.push(p.x,p.y);let C=c[3*S+0]*b,F=c[3*S+1],w=c[3*S+0]*A;l.push(C,F,w)}}for(let y=0;y<t;y++)for(let h=0;h<e.length-1;h++){let b=h+y*e.length,A=b,S=b+e.length,C=b+e.length+1,F=b+1;r.push(A,S,F),r.push(C,F,S)}this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Dr=class i extends Va{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yi=class i extends nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,u=e/o,p=t/c,f=[],m=[],x=[],g=[];for(let _=0;_<d;_++){let y=_*p-a;for(let h=0;h<l;h++){let b=h*u-r;m.push(b,-y,0),x.push(0,0,1),g.push(h/o),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let y=0;y<o;y++){let h=y+l*_,b=y+l*(_+1),A=y+1+l*(_+1),S=y+1+l*_;f.push(h,b,S),f.push(b,A,S)}this.setIndex(f),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},bi=class i extends nt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],d=[],u=e,p=(t-e)/s,f=new L,m=new fe;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let _=r+g/n*a;f.x=u*Math.cos(_),f.y=u*Math.sin(_),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,d.push(m.x,m.y)}u+=p}for(let x=0;x<s;x++){let g=x*(n+1);for(let _=0;_<n;_++){let y=_+g,h=y,b=y+n+1,A=y+n+2,S=y+1;o.push(h,b,S),o.push(b,A,S)}}this.setIndex(o),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Fn=class i extends nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,d=[],u=new L,p=new L,f=[],m=[],x=[],g=[];for(let _=0;_<=n;_++){let y=[],h=_/n,b=0;_===0&&a===0?b=.5/t:_===n&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(s+S*r)*Math.sin(a+h*o),u.y=e*Math.cos(a+h*o),u.z=e*Math.sin(s+S*r)*Math.sin(a+h*o),m.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),g.push(S+b,1-h),y.push(l++)}d.push(y)}for(let _=0;_<n;_++)for(let y=0;y<t;y++){let h=d[_][y+1],b=d[_][y],A=d[_+1][y],S=d[_+1][y+1];(_!==0||a>0)&&f.push(h,b,S),(_!==n-1||c<Math.PI)&&f.push(b,A,S)}this.setIndex(f),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vi=class i extends nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],d=new L,u=new L,p=new L;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,_=(s+1)*(f-1)+m,y=(s+1)*f+m;a.push(x,g,y),a.push(g,_,y)}this.setIndex(a),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Fr=class i extends nt{constructor(e=new Er(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new fe,d=new L,u=[],p=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(p,3)),this.setAttribute("uv",new qe(f,2));function x(){for(let h=0;h<t;h++)g(h);g(r===!1?t:0),y(),_()}function g(h){d=e.getPointAt(h/t,d);let b=a.normals[h],A=a.binormals[h];for(let S=0;S<=s;S++){let C=S/s*Math.PI*2,F=Math.sin(C),w=-Math.cos(C);c.x=w*b.x+F*A.x,c.y=w*b.y+F*A.y,c.z=w*b.z+F*A.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=d.x+n*c.x,o.y=d.y+n*c.y,o.z=d.z+n*c.z,u.push(o.x,o.y,o.z)}}function _(){for(let h=1;h<=t;h++)for(let b=1;b<=s;b++){let A=(s+1)*(h-1)+(b-1),S=(s+1)*h+(b-1),C=(s+1)*h+b,F=(s+1)*(h-1)+b;m.push(A,S,F),m.push(S,C,F)}}function y(){for(let h=0;h<=t;h++)for(let b=0;b<=s;b++)l.x=h/t,l.y=b/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Wt=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $a=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qa=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Xi=class extends _t{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Aa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Of(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ya=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $l:r=e,o=2*t-n;break;case ql:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $l:a=e,c=2*n-t;break;case ql:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,_=-p*g+2*p*x-p*m,y=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*m+1,h=(-1-f)*g+(1.5+f)*x+.5*m,b=f*g-f*x;for(let A=0;A!==o;++A)r[A]=_*a[d+A]+y*a[l+A]+h*a[c+A]+b*a[u+A];return r}},Za=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),u=1-d;for(let p=0;p!==o;++p)r[p]=a[l+p]*u+a[c+p]*d;return r}},ja=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ya(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case La:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){rt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Of(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ea,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,p=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[p+m]||x!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,p=a*n;for(let f=0;f!==n;++f)t[p+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=La;var Mi=class extends xn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=hr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="color";var Ka=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="number";var Qa=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)on.slerpFlat(r,0,a,l-o,a,l,c);return r}},Nr=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends xn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=hr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};eo.prototype.ValueTypeName="vector";var to=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){let u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,p=l.length;u<p;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Su=new to,no=class{constructor(e){this.manager=e!==void 0?e:Su,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};no.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Br=class extends Ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wl=new wt,Ah=new L,Eh=new L,Ql=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eh),t.updateMatrixWorld(),Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Or=class extends gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ec=class extends Ql{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new ec}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var io=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Tc="\\[\\]\\.:\\/",kf=new RegExp("["+Tc+"]","g"),Ac="[^"+Tc+"]",zf="[^"+Tc.replace("\\.","")+"]",Vf=/((?:WC+[\/:])*)/.source.replace("WC",Ac),Gf=/(WCOD+)?/.source.replace("WCOD",zf),Hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),Wf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),Xf=new RegExp("^"+Vf+Gf+Hf+Wf+"$"),$f=["material","materials","bones","map"],tc=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kf,"")}static parseTrackName(e){let t=Xf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=tc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kg=new Float32Array(1);var Ch=new wt,kr=class{constructor(e,t,n=0,s=1/0){this.ray=new gi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ch),this}intersectObject(e,t=!0,n=[]){return nc(e,this,n,t),n.sort(Rh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nc(e[s],this,n,t);return n.sort(Rh),n}};function Rh(i,e){return i.distance-e.distance}function nc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)nc(r[a],e,t,!0)}}var Bs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=it(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(it(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yi=class extends Dt{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ke(n),s=new Ke(s);let r=t/2,a=e/t,o=e/2,c=[],l=[];for(let p=0,f=0,m=-o;p<=t;p++,m+=a){c.push(-o,0,m,o,0,m),c.push(m,0,-o,m,0,o);let x=p===r?n:s;x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3}let d=new nt;d.setAttribute("position",new qe(c,3)),d.setAttribute("color",new qe(l,3));let u=new _t({vertexColors:!0,toneMapped:!1});super(d,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var zr=class extends On{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){je("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ec(i,e,t,n){let s=qf(n);switch(t){case pc:return i*e;case _c:return i*e/s.components*s.byteLength;case vo:return i*e/s.components*s.byteLength;case Mo:return i*e*2/s.components*s.byteLength;case So:return i*e*2/s.components*s.byteLength;case mc:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case wo:return i*e*4/s.components*s.byteLength;case Hr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:case Co:return Math.max(i,16)*Math.max(e,8)/4;case To:case Eo:return Math.max(i,8)*Math.max(e,8)/2;case Ro:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $o:case qo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zo:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qf(i){switch(i){case Nn:case hc:return{byteLength:1,components:1};case Os:case uc:case Ji:return{byteLength:2,components:1};case yo:case bo:return{byteLength:2,components:4};case Ei:case xo:case Hn:return{byteLength:4,components:1};case dc:case fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:so}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=so);function $u(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ep(i){let e=new WeakMap;function t(o,c){let l=o.array,d=o.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let d=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,d);else{u.sort((f,m)=>f.start-m.start);let p=0;for(let f=1;f<u.length;f++){let m=u[p],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++p,u[p]=x)}u.length=p+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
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
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
#endif`,hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pp=`#ifdef USE_IRIDESCENCE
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
#endif`,mp=`#ifdef USE_BUMPMAP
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wp=`#define PI 3.141592653589793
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ap=`vec3 transformedNormal = objectNormal;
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
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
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
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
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
#endif`,Qp=`uniform sampler2D dfgLUT;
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
}`,em=`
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hm=`#if defined( USE_POINTS_UV )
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
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`#include <common>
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
}`,o0=`#if DEPTH_PACKING == 3200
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
}`,l0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`uniform float scale;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,_0=`#define LAMBERT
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
}`,g0=`#define LAMBERT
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
}`,x0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,b0=`#define NORMAL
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
}`,v0=`#define NORMAL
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
}`,M0=`#define PHONG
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
}`,S0=`#define PHONG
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
}`,w0=`#define STANDARD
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
}`,T0=`#define STANDARD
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
}`,A0=`#define TOON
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
}`,E0=`#define TOON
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
}`,C0=`uniform float size;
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
}`,R0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,I0=`uniform vec3 color;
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
}`,L0=`uniform float rotation;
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
}`,D0=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:tp,alphahash_pars_fragment:np,alphamap_fragment:ip,alphamap_pars_fragment:sp,alphatest_fragment:rp,alphatest_pars_fragment:ap,aomap_fragment:op,aomap_pars_fragment:lp,batching_pars_vertex:cp,batching_vertex:hp,begin_vertex:up,beginnormal_vertex:dp,bsdfs:fp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:xp,clipping_planes_vertex:yp,color_fragment:bp,color_pars_fragment:vp,color_pars_vertex:Mp,color_vertex:Sp,common:wp,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Ep,displacementmap_vertex:Cp,emissivemap_fragment:Rp,emissivemap_pars_fragment:Pp,colorspace_fragment:Ip,colorspace_pars_fragment:Lp,envmap_fragment:Dp,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Np,envmap_pars_vertex:Up,envmap_physical_pars_fragment:qp,envmap_vertex:Bp,fog_vertex:Op,fog_pars_vertex:kp,fog_fragment:zp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Hp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:Xp,lights_pars_begin:$p,lights_toon_fragment:Yp,lights_toon_pars_fragment:Zp,lights_phong_fragment:jp,lights_phong_pars_fragment:Jp,lights_physical_fragment:Kp,lights_physical_pars_fragment:Qp,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:am,map_fragment:om,map_pars_fragment:lm,map_particle_fragment:cm,map_particle_pars_fragment:hm,metalnessmap_fragment:um,metalnessmap_pars_fragment:dm,morphinstance_vertex:fm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:_m,morphtarget_vertex:gm,normal_fragment_begin:xm,normal_fragment_maps:ym,normal_pars_fragment:bm,normal_pars_vertex:vm,normal_vertex:Mm,normalmap_pars_fragment:Sm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Em,opaque_fragment:Cm,packing:Rm,premultiplied_alpha_fragment:Pm,project_vertex:Im,dithering_fragment:Lm,dithering_pars_fragment:Dm,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Um,shadowmap_pars_vertex:Bm,shadowmap_vertex:Om,shadowmask_pars_fragment:km,skinbase_vertex:zm,skinning_pars_vertex:Vm,skinning_vertex:Gm,skinnormal_vertex:Hm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:$m,tonemapping_pars_fragment:qm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:jm,uv_pars_vertex:Jm,uv_vertex:Km,worldpos_vertex:Qm,background_vert:e0,background_frag:t0,backgroundCube_vert:n0,backgroundCube_frag:i0,cube_vert:s0,cube_frag:r0,depth_vert:a0,depth_frag:o0,distanceRGBA_vert:l0,distanceRGBA_frag:c0,equirect_vert:h0,equirect_frag:u0,linedashed_vert:d0,linedashed_frag:f0,meshbasic_vert:p0,meshbasic_frag:m0,meshlambert_vert:_0,meshlambert_frag:g0,meshmatcap_vert:x0,meshmatcap_frag:y0,meshnormal_vert:b0,meshnormal_frag:v0,meshphong_vert:M0,meshphong_frag:S0,meshphysical_vert:w0,meshphysical_frag:T0,meshtoon_vert:A0,meshtoon_frag:E0,points_vert:C0,points_frag:R0,shadow_vert:P0,shadow_frag:I0,sprite_vert:L0,sprite_frag:D0},Ce={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Xn={basic:{uniforms:jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ke(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:jt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:jt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ke(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:jt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:jt([Ce.points,Ce.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:jt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:jt([Ce.common,Ce.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:jt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:jt([Ce.sprite,Ce.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:jt([Ce.common,Ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:jt([Ce.lights,Ce.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Xn.physical={uniforms:jt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Qo={r:0,b:0,g:0},es=new _n,F0=new wt;function N0(i,e,t,n,s,r,a){let o=new Ke(0),c=r===!0?0:1,l,d,u=null,p=0,f=null;function m(h){let b=h.isScene===!0?h.background:null;return b&&b.isTexture&&(b=(h.backgroundBlurriness>0?t:e).get(b)),b}function x(h){let b=!1,A=m(h);A===null?_(o,c):A&&A.isColor&&(_(A,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(h,b){let A=m(b);A&&(A.isCubeTexture||A.mapping===Vr)?(d===void 0&&(d=new $e(new Lt(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Qi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(S,C,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),es.copy(b.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler(es)),d.material.toneMapped=lt.getTransfer(A.colorSpace)!==ft,(u!==A||p!==A.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=A,p=A.version,f=i.toneMapping),d.layers.enableAll(),h.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new $e(new yi(2,2),new Mn({name:"BackgroundMaterial",uniforms:Qi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=lt.getTransfer(A.colorSpace)!==ft,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||p!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,p=A.version,f=i.toneMapping),l.layers.enableAll(),h.unshift(l,l.geometry,l.material,0,0,null))}function _(h,b){h.getRGB(Qo,Sc(i)),n.buffers.color.setClear(Qo.r,Qo.g,Qo.b,b,a)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(h,b=1){o.set(h),c=b,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(h){c=h,_(o,c)},render:x,addToRenderList:g,dispose:y}}function U0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(M,D,N,W,X){let $=!1,k=u(W,N,D);r!==k&&(r=k,l(r.object)),$=f(M,W,N,X),$&&m(M,W,N,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(M,D,N,W),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function u(M,D,N){let W=N.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let $=X[D.id];$===void 0&&($={},X[D.id]=$);let k=$[W];return k===void 0&&(k=p(c()),$[W]=k),k}function p(M){let D=[],N=[],W=[];for(let X=0;X<t;X++)D[X]=0,N[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:W,object:M,attributes:{},index:null}}function f(M,D,N,W){let X=r.attributes,$=D.attributes,k=0,B=N.getAttributes();for(let q in B)if(B[q].location>=0){let ce=X[q],xe=$[q];if(xe===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor)),ce===void 0||ce.attribute!==xe||xe&&ce.data!==xe.data)return!0;k++}return r.attributesNum!==k||r.index!==W}function m(M,D,N,W){let X={},$=D.attributes,k=0,B=N.getAttributes();for(let q in B)if(B[q].location>=0){let ce=$[q];ce===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor));let xe={};xe.attribute=ce,ce&&ce.data&&(xe.data=ce.data),X[q]=xe,k++}r.attributes=X,r.attributesNum=k,r.index=W}function x(){let M=r.newAttributes;for(let D=0,N=M.length;D<N;D++)M[D]=0}function g(M){_(M,0)}function _(M,D){let N=r.newAttributes,W=r.enabledAttributes,X=r.attributeDivisors;N[M]=1,W[M]===0&&(i.enableVertexAttribArray(M),W[M]=1),X[M]!==D&&(i.vertexAttribDivisor(M,D),X[M]=D)}function y(){let M=r.newAttributes,D=r.enabledAttributes;for(let N=0,W=D.length;N<W;N++)D[N]!==M[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function h(M,D,N,W,X,$,k){k===!0?i.vertexAttribIPointer(M,D,N,X,$):i.vertexAttribPointer(M,D,N,W,X,$)}function b(M,D,N,W){x();let X=W.attributes,$=N.getAttributes(),k=D.defaultAttributeValues;for(let B in $){let q=$[B];if(q.location>=0){let te=X[B];if(te===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),te!==void 0){let ce=te.normalized,xe=te.itemSize,Te=e.get(te);if(Te===void 0)continue;let Y=Te.buffer,de=Te.type,he=Te.bytesPerElement,O=de===i.INT||de===i.UNSIGNED_INT||te.gpuType===xo;if(te.isInterleavedBufferAttribute){let V=te.data,pe=V.stride,Ae=te.offset;if(V.isInstancedInterleavedBuffer){for(let be=0;be<q.locationSize;be++)_(q.location+be,V.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let be=0;be<q.locationSize;be++)g(q.location+be);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let be=0;be<q.locationSize;be++)h(q.location+be,xe/q.locationSize,de,ce,pe*he,(Ae+xe/q.locationSize*be)*he,O)}else{if(te.isInstancedBufferAttribute){for(let V=0;V<q.locationSize;V++)_(q.location+V,te.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let V=0;V<q.locationSize;V++)g(q.location+V);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let V=0;V<q.locationSize;V++)h(q.location+V,xe/q.locationSize,de,ce,xe*he,xe/q.locationSize*V*he,O)}}else if(k!==void 0){let ce=k[B];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(q.location,ce);break;case 3:i.vertexAttrib3fv(q.location,ce);break;case 4:i.vertexAttrib4fv(q.location,ce);break;default:i.vertexAttrib1fv(q.location,ce)}}}}y()}function A(){F();for(let M in n){let D=n[M];for(let N in D){let W=D[N];for(let X in W)d(W[X].object),delete W[X];delete D[N]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let N in D){let W=D[N];for(let X in W)d(W[X].object),delete W[X];delete D[N]}delete n[M.id]}function C(M){for(let D in n){let N=n[D];if(N[M.id]===void 0)continue;let W=N[M.id];for(let X in W)d(W[X].object),delete W[X];delete N[M.id]}}function F(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function B0(i,e,t){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function a(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),t.update(d,n,u))}function o(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let f=0;for(let m=0;m<u;m++)f+=d[m];t.update(f,n,1)}function c(l,d,u,p){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],d[m],p[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,p,0,u);let m=0;for(let x=0;x<u;x++)m+=d[x]*p[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function O0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let F=C===Ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Nn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Hn&&!F)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(je("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),h=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:y,maxVaryings:h,maxFragmentUniforms:b,vertexTextures:A,maxSamples:S}}function k0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new rn,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=d(u,p,0)},this.setState=function(u,p,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,_=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?d(null):l();else{let y=r?0:n,h=y*4,b=_.clippingState||null;c.value=b,b=d(m,p,h,f);for(let A=0;A!==h;++A)b[A]=t[A];_.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,p,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let _=f+x*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<_)&&(g=new Float32Array(_));for(let h=0,b=f;h!==x;++h,b+=4)a.copy(u[h]).applyMatrix4(y,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function z0(i){let e=new WeakMap;function t(a,o){return o===mo?a.mapping=Zi:o===_o&&(a.mapping=ji),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===mo||o===_o)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ba(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ci=4,wu=[.125,.215,.35,.446,.526,.582],ns=20,V0=256,qr=new Or,Tu=new Ke,Cc=null,Rc=0,Pc=0,Ic=!1,G0=new L,tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=G0}=r;Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Cc,Rc,Pc),this._renderer.xr.enabled=Ic,e.scissorTest=!1,Vs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zi||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Ji,format:wn,colorSpace:Gi,depthBuffer:!1},s=Au(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Au(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=H0(r)),this._blurMaterial=X0(r,e,t),this._ggxMaterial=W0(r,e,t)}return s}_compileMaterial(e){let t=new $e(new nt,e);this._renderer.compile(t,qr)}_sceneToCubeUV(e,t,n,s,r){let c=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(Tu),u.toneMapping=ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new Lt,new vt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,_=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,_=!0):(g.color.copy(Tu),_=!0);for(let h=0;h<6;h++){let b=h%3;b===0?(c.up.set(0,l[h],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[h],r.y,r.z)):b===1?(c.up.set(0,0,l[h]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[h],r.z)):(c.up.set(0,l[h],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[h]));let A=this._cubeSize;Vs(s,b*A,h>2?A:0,A,A),u.setRenderTarget(s),_&&u.render(x,c),u.render(e,c)}u.toneMapping=f,u.autoClear=p,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Zi||e.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Vs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,qr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-d*d),p=.05+l*.95,f=u*p,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-Ci?n-m+Ci:0),_=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-t,Vs(r,g,_,3*x,2*x),s.setRenderTarget(r),s.render(o,qr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,Vs(e,g,_,3*x,2*x),s.setRenderTarget(e),s.render(o,qr)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&rt("blur direction must be either latitudinal or longitudinal!");let d=3,u=this._lodMeshes[s];u.material=l;let p=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ns-1),x=r/m,g=isFinite(r)?1+Math.floor(d*x):ns;g>ns&&je(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ns}`);let _=[],y=0;for(let C=0;C<ns;++C){let F=C/x,w=Math.exp(-F*F/2);_.push(w),C===0?y+=w:C<g&&(y+=2*w)}for(let C=0;C<_.length;C++)_[C]=_[C]/y;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=_,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:h}=this;p.dTheta.value=m,p.mipInt.value=h-n;let b=this._sizeLods[s],A=3*b*(s>h-Ci?s-h+Ci:0),S=4*(this._cubeSize-b);Vs(t,A,S,3*b,2*b),c.setRenderTarget(t),c.render(u,qr)}};function H0(i){let e=[],t=[],n=[],s=i,r=i-Ci+1+wu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ci?c=wu[a-i+Ci-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),d=-l,u=1+l,p=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,m=6,x=3,g=2,_=1,y=new Float32Array(x*m*f),h=new Float32Array(g*m*f),b=new Float32Array(_*m*f);for(let S=0;S<f;S++){let C=S%3*2/3-1,F=S>2?0:-1,w=[C,F,0,C+2/3,F,0,C+2/3,F+1,0,C,F,0,C+2/3,F+1,0,C,F+1,0];y.set(w,x*m*S),h.set(p,g*m*S);let M=[S,S,S,S,S,S];b.set(M,_*m*S)}let A=new nt;A.setAttribute("position",new Ft(y,x)),A.setAttribute("uv",new Ft(h,g)),A.setAttribute("faceIndex",new Ft(b,_)),n.push(new $e(A,null)),s>Ci&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Au(i,e,t){let n=new kn(i,e,t);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function W0(i,e,t){return new Mn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:V0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:il(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function X0(i,e,t){let n=new Float32Array(ns),s=new L(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Eu(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Cu(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function $0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===mo||c===_o,d=c===Zi||c===ji;if(l||d){let u=e.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new tl(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new tl(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function q0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cs("WebGLRenderer: "+n+" extension not supported."),s}}}function Y0(i,e,t,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function l(u){let p=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let h=0,b=y.length;h<b;h+=3){let A=y[h+0],S=y[h+1],C=y[h+2];p.push(A,S,S,C,C,A)}}else if(m!==void 0){let y=m.array;x=m.version;for(let h=0,b=y.length/3-1;h<b;h+=3){let A=h+0,S=h+1,C=h+2;p.push(A,S,S,C,C,A)}}else return;let g=new(bc(p)?_r:mr)(p,1);g.version=x;let _=r.get(u);_&&e.remove(_),r.set(u,g)}function d(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function Z0(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function l(p,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,p*a,m),t.update(f,n,m))}function d(p,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,m);let g=0;for(let _=0;_<m;_++)g+=f[_];t.update(g,n,1)}function u(p,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<p.length;_++)l(p[_]/a,f[_],x[_]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,x,0,m);let _=0;for(let y=0;y<m;y++)_+=f[y]*x[y];t.update(_,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function j0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J0(i,e,t){let n=new WeakMap,s=new Ct;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,p=n.get(o);if(p===void 0||p.count!==u){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],h=0;f===!0&&(h=1),m===!0&&(h=2),x===!0&&(h=3);let b=o.attributes.position.count*h,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*A*4*u),C=new pr(S,b,A,u);C.type=Hn,C.needsUpdate=!0;let F=h*4;for(let M=0;M<u;M++){let D=g[M],N=_[M],W=y[M],X=b*A*4*M;for(let $=0;$<D.count;$++){let k=$*F;f===!0&&(s.fromBufferAttribute(D,$),S[X+k+0]=s.x,S[X+k+1]=s.y,S[X+k+2]=s.z,S[X+k+3]=0),m===!0&&(s.fromBufferAttribute(N,$),S[X+k+4]=s.x,S[X+k+5]=s.y,S[X+k+6]=s.z,S[X+k+7]=0),x===!0&&(s.fromBufferAttribute(W,$),S[X+k+8]=s.x,S[X+k+9]=s.y,S[X+k+10]=s.z,S[X+k+11]=W.itemSize===4?s.w:1)}}p={count:u,texture:C,size:new fe(b,A)},n.set(o,p),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function K0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var qu=new ln,Ru=new vr(1,1),Yu=new pr,Zu=new Na,ju=new xr,Pu=[],Iu=[],Lu=new Float32Array(16),Du=new Float32Array(9),Fu=new Float32Array(4);function Hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=Iu[e];t===void 0&&(t=new Int32Array(e),Iu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Q0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function i_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Fu.set(n),i.uniformMatrix2fv(this.addr,!1,Fu),kt(t,n)}}function s_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Du.set(n),i.uniformMatrix3fv(this.addr,!1,Du),kt(t,n)}}function r_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Lu.set(n),i.uniformMatrix4fv(this.addr,!1,Lu),kt(t,n)}}function a_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function h_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ru.compareFunction=xc,r=Ru):r=qu,t.setTexture2D(e||r,s)}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zu,s)}function __(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ju,s)}function g_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yu,s)}function x_(i){switch(i){case 5126:return Q0;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return g_}}function y_(i,e){i.uniform1fv(this.addr,e)}function b_(i,e){let t=Hs(e,this.size,2);i.uniform2fv(this.addr,t)}function v_(i,e){let t=Hs(e,this.size,3);i.uniform3fv(this.addr,t)}function M_(i,e){let t=Hs(e,this.size,4);i.uniform4fv(this.addr,t)}function S_(i,e){let t=Hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function w_(i,e){let t=Hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function T_(i,e){let t=Hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function A_(i,e){i.uniform1iv(this.addr,e)}function E_(i,e){i.uniform2iv(this.addr,e)}function C_(i,e){i.uniform3iv(this.addr,e)}function R_(i,e){i.uniform4iv(this.addr,e)}function P_(i,e){i.uniform1uiv(this.addr,e)}function I_(i,e){i.uniform2uiv(this.addr,e)}function L_(i,e){i.uniform3uiv(this.addr,e)}function D_(i,e){i.uniform4uiv(this.addr,e)}function F_(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||qu,r[a])}function N_(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zu,r[a])}function U_(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ju,r[a])}function B_(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Yu,r[a])}function O_(i){switch(i){case 5126:return y_;case 35664:return b_;case 35665:return v_;case 35666:return M_;case 35674:return S_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return E_;case 35668:case 35672:return C_;case 35669:case 35673:return R_;case 5125:return P_;case 36294:return I_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return B_}}var Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x_(t.type)}},Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O_(t.type)}},Nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function Nu(i,e){i.seq.push(e),i.map[e.id]=e}function k_(i,e,t){let n=i.name,s=n.length;for(Lc.lastIndex=0;;){let r=Lc.exec(n),a=Lc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Nu(t,l===void 0?new Dc(o,i,e):new Fc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Nc(o),Nu(t,u)),t=u}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);k_(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Uu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var z_=37297,V_=0;function G_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Bu=new tt;function H_(i){lt._getMatrix(Bu,lt.workingColorSpace,i);let e=`mat3( ${Bu.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case ur:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ou(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+G_(i.getShaderSource(e),o)}else return r}function W_(i,e){let t=H_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function X_(i,e){let t;switch(e){case Kh:t="Linear";break;case Qh:t="Reinhard";break;case eu:t="Cineon";break;case po:t="ACESFilmic";break;case nu:t="AgX";break;case iu:t="Neutral";break;case tu:t="Custom";break;default:je("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new L;function $_(){lt.getLuminanceCoefficients(el);let i=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function Y_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Yr(i){return i!==""}function ku(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(j_,K_)}var J_=new Map;function K_(i,e){let t=st[e];if(t===void 0){let n=J_.get(e);if(n!==void 0)t=st[n],je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uc(t)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(i){return i.replace(Q_,eg)}function eg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function tg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ro?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function ng(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case ji:e="ENVMAP_TYPE_CUBE";break;case Vr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ig(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ji:e="ENVMAP_MODE_REFRACTION";break}return e}function sg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lc:e="ENVMAP_BLENDING_MULTIPLY";break;case jh:e="ENVMAP_BLENDING_MIX";break;case Jh:e="ENVMAP_BLENDING_ADD";break}return e}function rg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ag(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=tg(t),l=ng(t),d=ig(t),u=sg(t),p=rg(t),f=q_(t),m=Y_(r),x=s.createProgram(),g,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yr).join(`
`),g.length>0&&(g+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yr).join(`
`),_.length>0&&(_+=`
`)):(g=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),_=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?st.tonemapping_pars_fragment:"",t.toneMapping!==ni?X_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,W_("linearToOutputTexel",t.outputColorSpace),$_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),a=Uc(a),a=ku(a,t),a=zu(a,t),o=Uc(o),o=ku(o,t),o=zu(o,t),a=Vu(a),o=Vu(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["#define varying in",t.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let h=y+g+a,b=y+_+o,A=Uu(s,s.VERTEX_SHADER,h),S=Uu(s,s.FRAGMENT_SHADER,b);s.attachShader(x,A),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(D){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(A)||"",X=s.getShaderInfoLog(S)||"",$=N.trim(),k=W.trim(),B=X.trim(),q=!0,te=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,S);else{let ce=Ou(s,A,"vertex"),xe=Ou(s,S,"fragment");rt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+$+`
`+ce+`
`+xe)}else $!==""?je("WebGLProgram: Program Info Log:",$):(k===""||B==="")&&(te=!1);te&&(D.diagnostics={runnable:q,programLog:$,vertexShader:{log:k,prefix:g},fragmentShader:{log:B,prefix:_}})}s.deleteShader(A),s.deleteShader(S),F=new Gs(s,x),w=Z_(s,x)}let F;this.getUniforms=function(){return F===void 0&&C(this),F};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,z_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=S,this}var og=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oc(e),t.set(e,n)),n}},Oc=class{constructor(e){this.id=og++,this.code=e,this.usedTimes=0}};function lg(i,e,t,n,s,r,a){let o=new Is,c=new Bc,l=new Set,d=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,M,D,N,W){let X=N.fog,$=W.geometry,k=w.isMeshStandardMaterial?N.environment:null,B=(w.isMeshStandardMaterial?t:e).get(w.envMap||k),q=B&&B.mapping===Vr?B.image.height:null,te=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&je("WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ce=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xe=ce!==void 0?ce.length:0,Te=0;$.morphAttributes.position!==void 0&&(Te=1),$.morphAttributes.normal!==void 0&&(Te=2),$.morphAttributes.color!==void 0&&(Te=3);let Y,de,he,O;if(te){let et=Xn[te];Y=et.vertexShader,de=et.fragmentShader}else Y=w.vertexShader,de=w.fragmentShader,c.update(w),he=c.getVertexShaderID(w),O=c.getFragmentShaderID(w);let V=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ae=W.isInstancedMesh===!0,be=W.isBatchedMesh===!0,Re=!!w.map,at=!!w.matcap,Ie=!!B,re=!!w.aoMap,I=!!w.lightMap,le=!!w.bumpMap,ue=!!w.normalMap,ge=!!w.displacementMap,oe=!!w.emissiveMap,Ee=!!w.metalnessMap,ae=!!w.roughnessMap,ye=w.anisotropy>0,P=w.clearcoat>0,T=w.dispersion>0,H=w.iridescence>0,j=w.sheen>0,me=w.transmission>0,ne=ye&&!!w.anisotropyMap,Ue=P&&!!w.clearcoatMap,we=P&&!!w.clearcoatNormalMap,He=P&&!!w.clearcoatRoughnessMap,De=H&&!!w.iridescenceMap,_e=H&&!!w.iridescenceThicknessMap,ve=j&&!!w.sheenColorMap,Ze=j&&!!w.sheenRoughnessMap,We=!!w.specularMap,v=!!w.specularColorMap,U=!!w.specularIntensityMap,E=me&&!!w.transmissionMap,se=me&&!!w.thicknessMap,Z=!!w.gradientMap,ie=!!w.alphaMap,ee=w.alphaTest>0,K=!!w.alphaHash,Me=!!w.extensions,Ne=ni;w.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let Ge={shaderID:te,shaderType:w.type,shaderName:w.name,vertexShader:Y,fragmentShader:de,defines:w.defines,customVertexShaderID:he,customFragmentShaderID:O,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:be,batchingColor:be&&W._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&W.instanceColor!==null,instancingMorph:Ae&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Gi,alphaToCoverage:!!w.alphaToCoverage,map:Re,matcap:at,envMap:Ie,envMapMode:Ie&&B.mapping,envMapCubeUVHeight:q,aoMap:re,lightMap:I,bumpMap:le,normalMap:ue,displacementMap:p&&ge,emissiveMap:oe,normalMapObjectSpace:ue&&w.normalMapType===ou,normalMapTangentSpace:ue&&w.normalMapType===gc,metalnessMap:Ee,roughnessMap:ae,anisotropy:ye,anisotropyMap:ne,clearcoat:P,clearcoatMap:Ue,clearcoatNormalMap:we,clearcoatRoughnessMap:He,dispersion:T,iridescence:H,iridescenceMap:De,iridescenceThicknessMap:_e,sheen:j,sheenColorMap:ve,sheenRoughnessMap:Ze,specularMap:We,specularColorMap:v,specularIntensityMap:U,transmission:me,transmissionMap:E,thicknessMap:se,gradientMap:Z,opaque:w.transparent===!1&&w.blending===zi&&w.alphaToCoverage===!1,alphaMap:ie,alphaTest:ee,alphaHash:K,combine:w.combine,mapUv:Re&&x(w.map.channel),aoMapUv:re&&x(w.aoMap.channel),lightMapUv:I&&x(w.lightMap.channel),bumpMapUv:le&&x(w.bumpMap.channel),normalMapUv:ue&&x(w.normalMap.channel),displacementMapUv:ge&&x(w.displacementMap.channel),emissiveMapUv:oe&&x(w.emissiveMap.channel),metalnessMapUv:Ee&&x(w.metalnessMap.channel),roughnessMapUv:ae&&x(w.roughnessMap.channel),anisotropyMapUv:ne&&x(w.anisotropyMap.channel),clearcoatMapUv:Ue&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:we&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(w.sheenRoughnessMap.channel),specularMapUv:We&&x(w.specularMap.channel),specularColorMapUv:v&&x(w.specularColorMap.channel),specularIntensityMapUv:U&&x(w.specularIntensityMap.channel),transmissionMapUv:E&&x(w.transmissionMap.channel),thicknessMapUv:se&&x(w.thicknessMap.channel),alphaMapUv:ie&&x(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ue||ye),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!$.attributes.uv&&(Re||ie),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:W.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Re&&w.map.isVideoTexture===!0&&lt.getTransfer(w.map.colorSpace)===ft,decodeVideoTextureEmissive:oe&&w.emissiveMap.isVideoTexture===!0&&lt.getTransfer(w.emissiveMap.colorSpace)===ft,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ut,flipSided:w.side===tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Me&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&w.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function _(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)M.push(D),M.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(y(M,w),h(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function h(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function b(w){let M=m[w.type],D;if(M){let N=Xn[M];D=xu.clone(N.uniforms)}else D=w.uniforms;return D}function A(w,M){let D;for(let N=0,W=d.length;N<W;N++){let X=d[N];if(X.cacheKey===M){D=X,++D.usedTimes;break}}return D===void 0&&(D=new ag(i,M,w,r),d.push(D)),D}function S(w){if(--w.usedTimes===0){let M=d.indexOf(w);d[M]=d[d.length-1],d.pop(),w.destroy()}}function C(w){c.remove(w)}function F(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:A,releaseProgram:S,releaseShaderCache:C,programs:d,dispose:F}}function cg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function hg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,p,f,m,x,g){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:p,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=f,_.groupOrder=m,_.renderOrder=u.renderOrder,_.z=x,_.group=g),e++,_}function o(u,p,f,m,x,g){let _=a(u,p,f,m,x,g);f.transmission>0?n.push(_):f.transparent===!0?s.push(_):t.push(_)}function c(u,p,f,m,x,g){let _=a(u,p,f,m,x,g);f.transmission>0?n.unshift(_):f.transparent===!0?s.unshift(_):t.unshift(_)}function l(u,p){t.length>1&&t.sort(u||hg),n.length>1&&n.sort(p||Hu),s.length>1&&s.sort(p||Hu)}function d(){for(let u=e,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:d,sort:l}}function ug(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wu,i.set(n,[a])):s>=r.length?(a=new Wu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function dg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ke};break;case"SpotLight":t={position:new L,direction:new L,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function fg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var pg=0;function mg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){let e=new dg,t=fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new wt,a=new wt;function o(l){let d=0,u=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,x=0,g=0,_=0,y=0,h=0,b=0,A=0,S=0,C=0;l.sort(mg);for(let w=0,M=l.length;w<M;w++){let D=l[w],N=D.color,W=D.intensity,X=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=N.r*W,u+=N.g*W,p+=N.b*W;else if(D.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(D.sh.coefficients[k],W);C++}else if(D.isDirectionalLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,q=t.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=D.shadow.matrix,y++}n.directional[f]=k,f++}else if(D.isSpotLight){let k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(N).multiplyScalar(W),k.distance=X,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[x]=k;let B=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,B.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[x]=B.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=$,b++}x++}else if(D.isRectAreaLight){let k=e.get(D);k.color.copy(N).multiplyScalar(W),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=k,g++}else if(D.isPointLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let B=D.shadow,q=t.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=D.shadow.matrix,h++}n.point[m]=k,m++}else if(D.isHemisphereLight){let k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(W),k.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[_]=k,_++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=p;let F=n.hash;(F.directionalLength!==f||F.pointLength!==m||F.spotLength!==x||F.rectAreaLength!==g||F.hemiLength!==_||F.numDirectionalShadows!==y||F.numPointShadows!==h||F.numSpotShadows!==b||F.numSpotMaps!==A||F.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=_,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=h,n.pointShadowMap.length=h,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=h,n.spotLightMatrix.length=b+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,F.directionalLength=f,F.pointLength=m,F.spotLength=x,F.rectAreaLength=g,F.hemiLength=_,F.numDirectionalShadows=y,F.numPointShadows=h,F.numSpotShadows=b,F.numSpotMaps=A,F.numLightProbes=C,n.version=pg++)}function c(l,d){let u=0,p=0,f=0,m=0,x=0,g=d.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let h=l[_];if(h.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(h.matrixWorld),s.setFromMatrixPosition(h.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(h.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(h.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(h.matrixWorld),s.setFromMatrixPosition(h.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(h.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(h.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(h.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(h.width*.5,0,0),b.halfHeight.set(0,h.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(h.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(h.matrixWorld),b.position.applyMatrix4(g),p++}else if(h.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(h.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Xu(i){let e=new _g(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function gg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Xu(i),e.set(s,[o])):r>=a.length?(o=new Xu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`;function bg(i,e,t){let n=new Ds,s=new fe,r=new fe,a=new Ct,o=new $a({depthPacking:au}),c=new qa,l={},d=t.maxTextureSize,u={[In]:tn,[tn]:In,[Ut]:Ut},p=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:xg,fragmentShader:yg}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new nt;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let _=this.type;this.render=function(S,C,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Gn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let W=_!==Vn&&this.type===Vn,X=_===Vn&&this.type!==Vn;for(let $=0,k=S.length;$<k;$++){let B=S[$],q=B.shadow;if(q===void 0){je("WebGLShadowMap:",B,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let te=q.getFrameExtents();if(s.multiply(te),r.copy(q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/te.x),s.x=r.x*te.x,q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/te.y),s.y=r.y*te.y,q.mapSize.y=r.y)),q.map===null||W===!0||X===!0){let xe=this.type!==Vn?{minFilter:an,magFilter:an}:{};q.map!==null&&q.map.dispose(),q.map=new kn(s.x,s.y,xe),q.map.texture.name=B.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let ce=q.getViewportCount();for(let xe=0;xe<ce;xe++){let Te=q.getViewport(xe);a.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),N.viewport(a),q.updateMatrices(B,xe),n=q.getFrustum(),b(C,F,q.camera,B,this.type)}q.isPointLightShadow!==!0&&this.type===Vn&&y(q,F),q.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(w,M,D)};function y(S,C){let F=e.update(x);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new kn(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,F,p,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,F,f,x,null)}function h(S,C,F,w){let M=null,D=F.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)M=D;else if(M=F.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=M.uuid,W=C.uuid,X=l[N];X===void 0&&(X={},l[N]=X);let $=X[W];$===void 0&&($=M.clone(),X[W]=$,C.addEventListener("dispose",A)),M=$}if(M.visible=C.visible,M.wireframe=C.wireframe,w===Vn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=F}return M}function b(S,C,F,w,M){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Vn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,S.matrixWorld);let W=e.update(S),X=S.material;if(Array.isArray(X)){let $=W.groups;for(let k=0,B=$.length;k<B;k++){let q=$[k],te=X[q.materialIndex];if(te&&te.visible){let ce=h(S,te,w,M);S.onBeforeShadow(i,S,C,F,W,ce,q),i.renderBufferDirect(F,null,W,ce,S,q),S.onAfterShadow(i,S,C,F,W,ce,q)}}}else if(X.visible){let $=h(S,X,w,M);S.onBeforeShadow(i,S,C,F,W,$,null),i.renderBufferDirect(F,null,W,$,S,null),S.onAfterShadow(i,S,C,F,W,$,null)}}let N=S.children;for(let W=0,X=N.length;W<X;W++)b(N[W],C,F,w,M)}function A(S){S.target.removeEventListener("dispose",A);for(let F in l){let w=l[F],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var vg={[ao]:oo,[lo]:uo,[co]:fo,[Vi]:ho,[oo]:ao,[uo]:lo,[fo]:co,[ho]:Vi};function Mg(i,e){function t(){let E=!1,se=new Ct,Z=null,ie=new Ct(0,0,0,0);return{setMask:function(ee){Z!==ee&&!E&&(i.colorMask(ee,ee,ee,ee),Z=ee)},setLocked:function(ee){E=ee},setClear:function(ee,K,Me,Ne,Ge){Ge===!0&&(ee*=Ne,K*=Ne,Me*=Ne),se.set(ee,K,Me,Ne),ie.equals(se)===!1&&(i.clearColor(ee,K,Me,Ne),ie.copy(se))},reset:function(){E=!1,Z=null,ie.set(-1,0,0,0)}}}function n(){let E=!1,se=!1,Z=null,ie=null,ee=null;return{setReversed:function(K){if(se!==K){let Me=e.get("EXT_clip_control");K?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),se=K;let Ne=ee;ee=null,this.setClear(Ne)}},getReversed:function(){return se},setTest:function(K){K?V(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(K){Z!==K&&!E&&(i.depthMask(K),Z=K)},setFunc:function(K){if(se&&(K=vg[K]),ie!==K){switch(K){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case Vi:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=K}},setLocked:function(K){E=K},setClear:function(K){ee!==K&&(se&&(K=1-K),i.clearDepth(K),ee=K)},reset:function(){E=!1,Z=null,ie=null,ee=null,se=!1}}}function s(){let E=!1,se=null,Z=null,ie=null,ee=null,K=null,Me=null,Ne=null,Ge=null;return{setTest:function(et){E||(et?V(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(et){se!==et&&!E&&(i.stencilMask(et),se=et)},setFunc:function(et,yt,Rt){(Z!==et||ie!==yt||ee!==Rt)&&(i.stencilFunc(et,yt,Rt),Z=et,ie=yt,ee=Rt)},setOp:function(et,yt,Rt){(K!==et||Me!==yt||Ne!==Rt)&&(i.stencilOp(et,yt,Rt),K=et,Me=yt,Ne=Rt)},setLocked:function(et){E=et},setClear:function(et){Ge!==et&&(i.clearStencil(et),Ge=et)},reset:function(){E=!1,se=null,Z=null,ie=null,ee=null,K=null,Me=null,Ne=null,Ge=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,d={},u={},p=new WeakMap,f=[],m=null,x=!1,g=null,_=null,y=null,h=null,b=null,A=null,S=null,C=new Ke(0,0,0),F=0,w=!1,M=null,D=null,N=null,W=null,X=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,B=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=B>=1):q.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=B>=2);let te=null,ce={},xe=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),Y=new Ct().fromArray(xe),de=new Ct().fromArray(Te);function he(E,se,Z,ie){let ee=new Uint8Array(4),K=i.createTexture();i.bindTexture(E,K),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<Z;Me++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(se+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return K}let O={};O[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),V(i.DEPTH_TEST),a.setFunc(Vi),le(!1),ue(ic),V(i.CULL_FACE),re(Gn);function V(E){d[E]!==!0&&(i.enable(E),d[E]=!0)}function pe(E){d[E]!==!1&&(i.disable(E),d[E]=!1)}function Ae(E,se){return u[E]!==se?(i.bindFramebuffer(E,se),u[E]=se,E===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),E===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function be(E,se){let Z=f,ie=!1;if(E){Z=p.get(se),Z===void 0&&(Z=[],p.set(se,Z));let ee=E.textures;if(Z.length!==ee.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Me=ee.length;K<Me;K++)Z[K]=i.COLOR_ATTACHMENT0+K;Z.length=ee.length,ie=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ie=!0);ie&&i.drawBuffers(Z)}function Re(E){return m!==E?(i.useProgram(E),m=E,!0):!1}let at={[_i]:i.FUNC_ADD,[Dh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};at[Nh]=i.MIN,at[Uh]=i.MAX;let Ie={[Bh]:i.ZERO,[Oh]:i.ONE,[kh]:i.SRC_COLOR,[Ca]:i.SRC_ALPHA,[Xh]:i.SRC_ALPHA_SATURATE,[Hh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[Wh]:i.ONE_MINUS_DST_COLOR,[Gh]:i.ONE_MINUS_DST_ALPHA,[$h]:i.CONSTANT_COLOR,[qh]:i.ONE_MINUS_CONSTANT_COLOR,[Yh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function re(E,se,Z,ie,ee,K,Me,Ne,Ge,et){if(E===Gn){x===!0&&(pe(i.BLEND),x=!1);return}if(x===!1&&(V(i.BLEND),x=!0),E!==Lh){if(E!==g||et!==w){if((_!==_i||b!==_i)&&(i.blendEquation(i.FUNC_ADD),_=_i,b=_i),et)switch(E){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",E);break}else switch(E){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ac:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",E);break}y=null,h=null,A=null,S=null,C.set(0,0,0),F=0,g=E,w=et}return}ee=ee||se,K=K||Z,Me=Me||ie,(se!==_||ee!==b)&&(i.blendEquationSeparate(at[se],at[ee]),_=se,b=ee),(Z!==y||ie!==h||K!==A||Me!==S)&&(i.blendFuncSeparate(Ie[Z],Ie[ie],Ie[K],Ie[Me]),y=Z,h=ie,A=K,S=Me),(Ne.equals(C)===!1||Ge!==F)&&(i.blendColor(Ne.r,Ne.g,Ne.b,Ge),C.copy(Ne),F=Ge),g=E,w=!1}function I(E,se){E.side===Ut?pe(i.CULL_FACE):V(i.CULL_FACE);let Z=E.side===tn;se&&(Z=!Z),le(Z),E.blending===zi&&E.transparent===!1?re(Gn):re(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let ie=E.stencilWrite;o.setTest(ie),ie&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),oe(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(E){M!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),M=E)}function ue(E){E!==Ph?(V(i.CULL_FACE),E!==D&&(E===ic?i.cullFace(i.BACK):E===Ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),D=E}function ge(E){E!==N&&(k&&i.lineWidth(E),N=E)}function oe(E,se,Z){E?(V(i.POLYGON_OFFSET_FILL),(W!==se||X!==Z)&&(i.polygonOffset(se,Z),W=se,X=Z)):pe(i.POLYGON_OFFSET_FILL)}function Ee(E){E?V(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function ae(E){E===void 0&&(E=i.TEXTURE0+$-1),te!==E&&(i.activeTexture(E),te=E)}function ye(E,se,Z){Z===void 0&&(te===null?Z=i.TEXTURE0+$-1:Z=te);let ie=ce[Z];ie===void 0&&(ie={type:void 0,texture:void 0},ce[Z]=ie),(ie.type!==E||ie.texture!==se)&&(te!==Z&&(i.activeTexture(Z),te=Z),i.bindTexture(E,se||O[E]),ie.type=E,ie.texture=se)}function P(){let E=ce[te];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(E){E("WebGLState:",E)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(E){E("WebGLState:",E)}}function j(){try{i.texSubImage2D(...arguments)}catch(E){E("WebGLState:",E)}}function me(){try{i.texSubImage3D(...arguments)}catch(E){E("WebGLState:",E)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(E){E("WebGLState:",E)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(E){E("WebGLState:",E)}}function we(){try{i.texStorage2D(...arguments)}catch(E){E("WebGLState:",E)}}function He(){try{i.texStorage3D(...arguments)}catch(E){E("WebGLState:",E)}}function De(){try{i.texImage2D(...arguments)}catch(E){E("WebGLState:",E)}}function _e(){try{i.texImage3D(...arguments)}catch(E){E("WebGLState:",E)}}function ve(E){Y.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),Y.copy(E))}function Ze(E){de.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),de.copy(E))}function We(E,se){let Z=l.get(se);Z===void 0&&(Z=new WeakMap,l.set(se,Z));let ie=Z.get(E);ie===void 0&&(ie=i.getUniformBlockIndex(se,E.name),Z.set(E,ie))}function v(E,se){let ie=l.get(se).get(E);c.get(se)!==ie&&(i.uniformBlockBinding(se,ie,E.__bindingPointIndex),c.set(se,ie))}function U(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},te=null,ce={},u={},p=new WeakMap,f=[],m=null,x=!1,g=null,_=null,y=null,h=null,b=null,A=null,S=null,C=new Ke(0,0,0),F=0,w=!1,M=null,D=null,N=null,W=null,X=null,Y.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:V,disable:pe,bindFramebuffer:Ae,drawBuffers:be,useProgram:Re,setBlending:re,setMaterial:I,setFlipSided:le,setCullFace:ue,setLineWidth:ge,setPolygonOffset:oe,setScissorTest:Ee,activeTexture:ae,bindTexture:ye,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:De,texImage3D:_e,updateUBOMapping:We,uniformBlockBinding:v,texStorage2D:we,texStorage3D:He,texSubImage2D:j,texSubImage3D:me,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ue,scissor:ve,viewport:Ze,reset:U}}function Sg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,d=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return f?new OffscreenCanvas(P,T):fr("canvas")}function x(P,T,H){let j=1,me=ye(P);if((me.width>H||me.height>H)&&(j=H/Math.max(me.width,me.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ne=Math.floor(j*me.width),Ue=Math.floor(j*me.height);u===void 0&&(u=m(ne,Ue));let we=T?m(ne,Ue):u;return we.width=ne,we.height=Ue,we.getContext("2d").drawImage(P,0,0,ne,Ue),je("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ne+"x"+Ue+")."),we}else return"data"in P&&je("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),P;return P}function g(P){return P.generateMipmaps}function _(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function h(P,T,H,j,me=!1){if(P!==null){if(i[P]!==void 0)return i[P];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne=T;if(T===i.RED&&(H===i.FLOAT&&(ne=i.R32F),H===i.HALF_FLOAT&&(ne=i.R16F),H===i.UNSIGNED_BYTE&&(ne=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.R8UI),H===i.UNSIGNED_SHORT&&(ne=i.R16UI),H===i.UNSIGNED_INT&&(ne=i.R32UI),H===i.BYTE&&(ne=i.R8I),H===i.SHORT&&(ne=i.R16I),H===i.INT&&(ne=i.R32I)),T===i.RG&&(H===i.FLOAT&&(ne=i.RG32F),H===i.HALF_FLOAT&&(ne=i.RG16F),H===i.UNSIGNED_BYTE&&(ne=i.RG8)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.RG8UI),H===i.UNSIGNED_SHORT&&(ne=i.RG16UI),H===i.UNSIGNED_INT&&(ne=i.RG32UI),H===i.BYTE&&(ne=i.RG8I),H===i.SHORT&&(ne=i.RG16I),H===i.INT&&(ne=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),H===i.UNSIGNED_INT&&(ne=i.RGB32UI),H===i.BYTE&&(ne=i.RGB8I),H===i.SHORT&&(ne=i.RGB16I),H===i.INT&&(ne=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),H===i.UNSIGNED_INT&&(ne=i.RGBA32UI),H===i.BYTE&&(ne=i.RGBA8I),H===i.SHORT&&(ne=i.RGBA16I),H===i.INT&&(ne=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),T===i.RGBA){let Ue=me?ur:lt.getTransfer(j);H===i.FLOAT&&(ne=i.RGBA32F),H===i.HALF_FLOAT&&(ne=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ne=Ue===ft?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function b(P,T){let H;return P?T===null||T===Ei||T===ks?H=i.DEPTH24_STENCIL8:T===Hn?H=i.DEPTH32F_STENCIL8:T===Os&&(H=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===ks?H=i.DEPTH_COMPONENT24:T===Hn?H=i.DEPTH_COMPONENT32F:T===Os&&(H=i.DEPTH_COMPONENT16),H}function A(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==an&&P.minFilter!==mn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function S(P){let T=P.target;T.removeEventListener("dispose",S),F(T),T.isVideoTexture&&d.delete(T)}function C(P){let T=P.target;T.removeEventListener("dispose",C),M(T)}function F(P){let T=n.get(P);if(T.__webglInit===void 0)return;let H=P.source,j=p.get(H);if(j){let me=j[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&w(P),Object.keys(j).length===0&&p.delete(H)}n.remove(P)}function w(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let H=P.source,j=p.get(H);delete j[T.__cacheKey],a.memory.textures--}function M(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let me=0;me<T.__webglFramebuffer[j].length;me++)i.deleteFramebuffer(T.__webglFramebuffer[j][me]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=P.textures;for(let j=0,me=H.length;j<me;j++){let ne=n.get(H[j]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(H[j])}n.remove(P)}let D=0;function N(){D=0}function W(){let P=D;return P>=s.maxTextures&&je("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function X(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function $(P,T){let H=n.get(P);if(P.isVideoTexture&&Ee(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let j=P.image;if(j===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{O(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function k(P,T){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){O(H,P,T);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function B(P,T){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){O(H,P,T);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function q(P,T){let H=n.get(P);if(P.version>0&&H.__version!==P.version){V(H,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let te={[Pa]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},ce={[an]:i.NEAREST,[su]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},xe={[lu]:i.NEVER,[pu]:i.ALWAYS,[cu]:i.LESS,[xc]:i.LEQUAL,[hu]:i.EQUAL,[fu]:i.GEQUAL,[uu]:i.GREATER,[du]:i.NOTEQUAL};function Te(P,T){if(T.type===Hn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===mn||T.magFilter===go||T.magFilter===Gr||T.magFilter===Ai||T.minFilter===mn||T.minFilter===go||T.minFilter===Gr||T.minFilter===Ai)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,te[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,te[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,te[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ce[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ce[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==Gr&&T.minFilter!==Ai||T.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Y(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",S));let j=T.source,me=p.get(j);me===void 0&&(me={},p.set(j,me));let ne=X(T);if(ne!==P.__cacheKey){me[ne]===void 0&&(me[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),me[ne].usedTimes++;let Ue=me[P.__cacheKey];Ue!==void 0&&(me[P.__cacheKey].usedTimes--,Ue.usedTimes===0&&w(T)),P.__cacheKey=ne,P.__webglTexture=me[ne].texture}return H}function de(P,T,H){return Math.floor(Math.floor(P/H)/T)}function he(P,T,H,j){let ne=P.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,j,T.data);else{ne.sort((_e,ve)=>_e.start-ve.start);let Ue=0;for(let _e=1;_e<ne.length;_e++){let ve=ne[Ue],Ze=ne[_e],We=ve.start+ve.count,v=de(Ze.start,T.width,4),U=de(ve.start,T.width,4);Ze.start<=We+1&&v===U&&de(Ze.start+Ze.count-1,T.width,4)===v?ve.count=Math.max(ve.count,Ze.start+Ze.count-ve.start):(++Ue,ne[Ue]=Ze)}ne.length=Ue+1;let we=i.getParameter(i.UNPACK_ROW_LENGTH),He=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let _e=0,ve=ne.length;_e<ve;_e++){let Ze=ne[_e],We=Math.floor(Ze.start/4),v=Math.ceil(Ze.count/4),U=We%T.width,E=Math.floor(We/T.width),se=v,Z=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,U),i.pixelStorei(i.UNPACK_SKIP_ROWS,E),t.texSubImage2D(i.TEXTURE_2D,0,U,E,se,Z,H,j,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,we),i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function O(P,T,H){let j=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=i.TEXTURE_3D);let me=Y(P,T),ne=T.source;t.bindTexture(j,P.__webglTexture,i.TEXTURE0+H);let Ue=n.get(ne);if(ne.version!==Ue.__version||me===!0){t.activeTexture(i.TEXTURE0+H);let we=lt.getPrimaries(lt.workingColorSpace),He=T.colorSpace===ii?null:lt.getPrimaries(T.colorSpace),De=T.colorSpace===ii||we===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let _e=x(T.image,!1,s.maxTextureSize);_e=ae(T,_e);let ve=r.convert(T.format,T.colorSpace),Ze=r.convert(T.type),We=h(T.internalFormat,ve,Ze,T.colorSpace,T.isVideoTexture);Te(j,T);let v,U=T.mipmaps,E=T.isVideoTexture!==!0,se=Ue.__version===void 0||me===!0,Z=ne.dataReady,ie=A(T,_e);if(T.isDepthTexture)We=b(T.format===zs,T.type),se&&(E?t.texStorage2D(i.TEXTURE_2D,1,We,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,We,_e.width,_e.height,0,ve,Ze,null));else if(T.isDataTexture)if(U.length>0){E&&se&&t.texStorage2D(i.TEXTURE_2D,ie,We,U[0].width,U[0].height);for(let ee=0,K=U.length;ee<K;ee++)v=U[ee],E?Z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,v.width,v.height,ve,Ze,v.data):t.texImage2D(i.TEXTURE_2D,ee,We,v.width,v.height,0,ve,Ze,v.data);T.generateMipmaps=!1}else E?(se&&t.texStorage2D(i.TEXTURE_2D,ie,We,_e.width,_e.height),Z&&he(T,_e,ve,Ze)):t.texImage2D(i.TEXTURE_2D,0,We,_e.width,_e.height,0,ve,Ze,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){E&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ie,We,U[0].width,U[0].height,_e.depth);for(let ee=0,K=U.length;ee<K;ee++)if(v=U[ee],T.format!==wn)if(ve!==null)if(E){if(Z)if(T.layerUpdates.size>0){let Me=Ec(v.width,v.height,T.format,T.type);for(let Ne of T.layerUpdates){let Ge=v.data.subarray(Ne*Me/v.data.BYTES_PER_ELEMENT,(Ne+1)*Me/v.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Ne,v.width,v.height,1,ve,Ge)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,v.width,v.height,_e.depth,ve,v.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,We,v.width,v.height,_e.depth,0,v.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else E?Z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,v.width,v.height,_e.depth,ve,Ze,v.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,We,v.width,v.height,_e.depth,0,ve,Ze,v.data)}else{E&&se&&t.texStorage2D(i.TEXTURE_2D,ie,We,U[0].width,U[0].height);for(let ee=0,K=U.length;ee<K;ee++)v=U[ee],T.format!==wn?ve!==null?E?Z&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,v.width,v.height,ve,v.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,We,v.width,v.height,0,v.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):E?Z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,v.width,v.height,ve,Ze,v.data):t.texImage2D(i.TEXTURE_2D,ee,We,v.width,v.height,0,ve,Ze,v.data)}else if(T.isDataArrayTexture)if(E){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ie,We,_e.width,_e.height,_e.depth),Z)if(T.layerUpdates.size>0){let ee=Ec(_e.width,_e.height,T.format,T.type);for(let K of T.layerUpdates){let Me=_e.data.subarray(K*ee/_e.data.BYTES_PER_ELEMENT,(K+1)*ee/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,_e.width,_e.height,1,ve,Ze,Me)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,ve,Ze,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,_e.width,_e.height,_e.depth,0,ve,Ze,_e.data);else if(T.isData3DTexture)E?(se&&t.texStorage3D(i.TEXTURE_3D,ie,We,_e.width,_e.height,_e.depth),Z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,ve,Ze,_e.data)):t.texImage3D(i.TEXTURE_3D,0,We,_e.width,_e.height,_e.depth,0,ve,Ze,_e.data);else if(T.isFramebufferTexture){if(se)if(E)t.texStorage2D(i.TEXTURE_2D,ie,We,_e.width,_e.height);else{let ee=_e.width,K=_e.height;for(let Me=0;Me<ie;Me++)t.texImage2D(i.TEXTURE_2D,Me,We,ee,K,0,ve,Ze,null),ee>>=1,K>>=1}}else if(U.length>0){if(E&&se){let ee=ye(U[0]);t.texStorage2D(i.TEXTURE_2D,ie,We,ee.width,ee.height)}for(let ee=0,K=U.length;ee<K;ee++)v=U[ee],E?Z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ve,Ze,v):t.texImage2D(i.TEXTURE_2D,ee,We,ve,Ze,v);T.generateMipmaps=!1}else if(E){if(se){let ee=ye(_e);t.texStorage2D(i.TEXTURE_2D,ie,We,ee.width,ee.height)}Z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ze,_e)}else t.texImage2D(i.TEXTURE_2D,0,We,ve,Ze,_e);g(T)&&_(j),Ue.__version=ne.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function V(P,T,H){if(T.image.length!==6)return;let j=Y(P,T),me=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);let ne=n.get(me);if(me.version!==ne.__version||j===!0){t.activeTexture(i.TEXTURE0+H);let Ue=lt.getPrimaries(lt.workingColorSpace),we=T.colorSpace===ii?null:lt.getPrimaries(T.colorSpace),He=T.colorSpace===ii||Ue===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let De=T.isCompressedTexture||T.image[0].isCompressedTexture,_e=T.image[0]&&T.image[0].isDataTexture,ve=[];for(let K=0;K<6;K++)!De&&!_e?ve[K]=x(T.image[K],!0,s.maxCubemapSize):ve[K]=_e?T.image[K].image:T.image[K],ve[K]=ae(T,ve[K]);let Ze=ve[0],We=r.convert(T.format,T.colorSpace),v=r.convert(T.type),U=h(T.internalFormat,We,v,T.colorSpace),E=T.isVideoTexture!==!0,se=ne.__version===void 0||j===!0,Z=me.dataReady,ie=A(T,Ze);Te(i.TEXTURE_CUBE_MAP,T);let ee;if(De){E&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,U,Ze.width,Ze.height);for(let K=0;K<6;K++){ee=ve[K].mipmaps;for(let Me=0;Me<ee.length;Me++){let Ne=ee[Me];T.format!==wn?We!==null?E?Z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Me,0,0,Ne.width,Ne.height,We,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Me,U,Ne.width,Ne.height,0,Ne.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):E?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Me,0,0,Ne.width,Ne.height,We,v,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Me,U,Ne.width,Ne.height,0,We,v,Ne.data)}}}else{if(ee=T.mipmaps,E&&se){ee.length>0&&ie++;let K=ye(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,U,K.width,K.height)}for(let K=0;K<6;K++)if(_e){E?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ve[K].width,ve[K].height,We,v,ve[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,U,ve[K].width,ve[K].height,0,We,v,ve[K].data);for(let Me=0;Me<ee.length;Me++){let Ge=ee[Me].image[K].image;E?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Me+1,0,0,Ge.width,Ge.height,We,v,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Me+1,U,Ge.width,Ge.height,0,We,v,Ge.data)}}else{E?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,We,v,ve[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,U,We,v,ve[K]);for(let Me=0;Me<ee.length;Me++){let Ne=ee[Me];E?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Me+1,0,0,We,v,Ne.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Me+1,U,We,v,Ne.image[K])}}}g(T)&&_(i.TEXTURE_CUBE_MAP),ne.__version=me.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function pe(P,T,H,j,me,ne){let Ue=r.convert(H.format,H.colorSpace),we=r.convert(H.type),He=h(H.internalFormat,Ue,we,H.colorSpace),De=n.get(T),_e=n.get(H);if(_e.__renderTarget=T,!De.__hasExternalTextures){let ve=Math.max(1,T.width>>ne),Ze=Math.max(1,T.height>>ne);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ne,He,ve,Ze,T.depth,0,Ue,we,null):t.texImage2D(me,ne,He,ve,Ze,0,Ue,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),oe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,me,_e.__webglTexture,0,ge(T)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,me,_e.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(P,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let j=T.depthTexture,me=j&&j.isDepthTexture?j.type:null,ne=b(T.stencilBuffer,me),Ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=ge(T);oe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,ne,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,ne,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ne,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,P)}else{let j=T.textures;for(let me=0;me<j.length;me++){let ne=j[me],Ue=r.convert(ne.format,ne.colorSpace),we=r.convert(ne.type),He=h(ne.internalFormat,Ue,we,ne.colorSpace),De=ge(T);H&&oe(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,He,T.width,T.height):oe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,He,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,He,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$(T.depthTexture,0);let me=j.__webglTexture,ne=ge(T);if(T.depthTexture.format===As)oe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(T.depthTexture.format===zs)oe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Re(P){let T=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){let me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",me)};j.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=j}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let j=P.texture.mipmaps;j&&j.length>0?be(T.__webglFramebuffer[0],P):be(T.__webglFramebuffer,P)}else if(H){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=i.createRenderbuffer(),Ae(T.__webglDepthbuffer[j],P,!1);else{let me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ne)}}else{let j=P.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ae(T.__webglDepthbuffer,P,!1);else{let me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(P,T,H){let j=n.get(P);T!==void 0&&pe(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Re(P)}function Ie(P){let T=P.texture,H=n.get(P),j=n.get(T);P.addEventListener("dispose",C);let me=P.textures,ne=P.isWebGLCubeRenderTarget===!0,Ue=me.length>1;if(Ue||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=T.version,a.memory.textures++),ne){H.__webglFramebuffer=[];for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[we]=[];for(let He=0;He<T.mipmaps.length;He++)H.__webglFramebuffer[we][He]=i.createFramebuffer()}else H.__webglFramebuffer[we]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let we=0;we<T.mipmaps.length;we++)H.__webglFramebuffer[we]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let we=0,He=me.length;we<He;we++){let De=n.get(me[we]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&oe(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let we=0;we<me.length;we++){let He=me[we];H.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[we]);let De=r.convert(He.format,He.colorSpace),_e=r.convert(He.type),ve=h(He.internalFormat,De,_e,He.colorSpace,P.isXRRenderTarget===!0),Ze=ge(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,ve,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,H.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Te(i.TEXTURE_CUBE_MAP,T);for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0)for(let He=0;He<T.mipmaps.length;He++)pe(H.__webglFramebuffer[we][He],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,He);else pe(H.__webglFramebuffer[we],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);g(T)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let we=0,He=me.length;we<He;we++){let De=me[we],_e=n.get(De),ve=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,_e.__webglTexture),Te(ve,De),pe(H.__webglFramebuffer,P,De,i.COLOR_ATTACHMENT0+we,ve,0),g(De)&&_(ve)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,j.__webglTexture),Te(we,T),T.mipmaps&&T.mipmaps.length>0)for(let He=0;He<T.mipmaps.length;He++)pe(H.__webglFramebuffer[He],P,T,i.COLOR_ATTACHMENT0,we,He);else pe(H.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,we,0);g(T)&&_(we),t.unbindTexture()}P.depthBuffer&&Re(P)}function re(P){let T=P.textures;for(let H=0,j=T.length;H<j;H++){let me=T[H];if(g(me)){let ne=y(P),Ue=n.get(me).__webglTexture;t.bindTexture(ne,Ue),_(ne),t.unbindTexture()}}}let I=[],le=[];function ue(P){if(P.samples>0){if(oe(P)===!1){let T=P.textures,H=P.width,j=P.height,me=i.COLOR_BUFFER_BIT,ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(P),we=T.length>1;if(we)for(let De=0;De<T.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let He=P.texture.mipmaps;He&&He.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let De=0;De<T.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let _e=n.get(T[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,me,i.NEAREST),c===!0&&(I.length=0,le.length=0,I.push(i.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.resolveDepthBuffer===!1&&(I.push(ne),le.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,I))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let De=0;De<T.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let _e=n.get(T[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ge(P){return Math.min(s.maxSamples,P.samples)}function oe(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ee(P){let T=a.render.frame;d.get(P)!==T&&(d.set(P,T),P.update())}function ae(P,T){let H=P.colorSpace,j=P.format,me=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Gi&&H!==ii&&(lt.getTransfer(H)===ft?(j!==wn||me!==Nn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",H)),T}function ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=N,this.setTexture2D=$,this.setTexture2DArray=k,this.setTexture3D=B,this.setTextureCube=q,this.rebindTextures=at,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=oe}function wg(i,e){function t(n,s=ii){let r,a=lt.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hc)return i.BYTE;if(n===uc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===xo)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===pc)return i.ALPHA;if(n===mc)return i.RGB;if(n===wn)return i.RGBA;if(n===As)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===_c)return i.RED;if(n===vo)return i.RED_INTEGER;if(n===Mo)return i.RG;if(n===So)return i.RG_INTEGER;if(n===wo)return i.RGBA_INTEGER;if(n===Hr||n===Wr||n===Xr||n===$r)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===Ao||n===Eo||n===Co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ro||n===Po||n===Io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ro||n===Po)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lo||n===Do||n===Fo||n===No||n===Uo||n===Bo||n===Oo||n===ko||n===zo||n===Vo||n===Go||n===Ho||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===qo||n===Yo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===jo||n===Jo||n===Ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends On{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,u=null,p=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new kc,_={},y=t.getContextAttributes(),h=null,b=null,A=[],S=[],C=new fe,F=null,w=new Zt;w.viewport=new Ct;let M=new Zt;M.viewport=new Ct;let D=[w,M],N=new io,W=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let V=A[O];return V===void 0&&(V=new Ls,A[O]=V),V.getTargetRaySpace()},this.getControllerGrip=function(O){let V=A[O];return V===void 0&&(V=new Ls,A[O]=V),V.getGripSpace()},this.getHand=function(O){let V=A[O];return V===void 0&&(V=new Ls,A[O]=V),V.getHandSpace()};function $(O){let V=S.indexOf(O.inputSource);if(V===-1)return;let pe=A[V];pe!==void 0&&(pe.update(O.inputSource,O.frame,l||a),pe.dispatchEvent({type:O.type,data:O.inputSource}))}function k(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",B);for(let O=0;O<A.length;O++){let V=S[O];V!==null&&(S[O]=null,A[O].disconnect(V))}W=null,X=null,g.reset();for(let O in _)delete _[O];e.setRenderTarget(h),f=null,p=null,u=null,s=null,b=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",k),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ae=null,be=null;y.depth&&(be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=y.stencil?zs:As,Ae=y.stencil?ks:Ei);let Re={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Re),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new kn(p.textureWidth,p.textureHeight,{format:wn,type:Nn,depthTexture:new vr(p.textureWidth,p.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new kn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(O){for(let V=0;V<O.removed.length;V++){let pe=O.removed[V],Ae=S.indexOf(pe);Ae>=0&&(S[Ae]=null,A[Ae].disconnect(pe))}for(let V=0;V<O.added.length;V++){let pe=O.added[V],Ae=S.indexOf(pe);if(Ae===-1){for(let Re=0;Re<A.length;Re++)if(Re>=S.length){S.push(pe),Ae=Re;break}else if(S[Re]===null){S[Re]=pe,Ae=Re;break}if(Ae===-1)break}let be=A[Ae];be&&be.connect(pe)}}let q=new L,te=new L;function ce(O,V,pe){q.setFromMatrixPosition(V.matrixWorld),te.setFromMatrixPosition(pe.matrixWorld);let Ae=q.distanceTo(te),be=V.projectionMatrix.elements,Re=pe.projectionMatrix.elements,at=be[14]/(be[10]-1),Ie=be[14]/(be[10]+1),re=(be[9]+1)/be[5],I=(be[9]-1)/be[5],le=(be[8]-1)/be[0],ue=(Re[8]+1)/Re[0],ge=at*le,oe=at*ue,Ee=Ae/(-le+ue),ae=Ee*-le;if(V.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(ae),O.translateZ(Ee),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),be[10]===-1)O.projectionMatrix.copy(V.projectionMatrix),O.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let ye=at+Ee,P=Ie+Ee,T=ge-ae,H=oe+(Ae-ae),j=re*Ie/P*ye,me=I*Ie/P*ye;O.projectionMatrix.makePerspective(T,H,j,me,ye,P),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function xe(O,V){V===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(V.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let V=O.near,pe=O.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),N.near=M.near=w.near=V,N.far=M.far=w.far=pe,(W!==N.near||X!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),W=N.near,X=N.far),N.layers.mask=O.layers.mask|6,w.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Ae=O.parent,be=N.cameras;xe(N,Ae);for(let Re=0;Re<be.length;Re++)xe(be[Re],Ae);be.length===2?ce(N,w,M):N.projectionMatrix.copy(w.projectionMatrix),Te(O,N,Ae)};function Te(O,V,pe){pe===null?O.matrix.copy(V.matrixWorld):(O.matrix.copy(pe.matrixWorld),O.matrix.invert(),O.matrix.multiply(V.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(V.projectionMatrix),O.projectionMatrixInverse.copy(V.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Rs*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(O){c=O,p!==null&&(p.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(O){return _[O]};let Y=null;function de(O,V){if(d=V.getViewerPose(l||a),m=V,d!==null){let pe=d.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ae=!1;pe.length!==N.cameras.length&&(N.cameras.length=0,Ae=!0);for(let Ie=0;Ie<pe.length;Ie++){let re=pe[Ie],I=null;if(f!==null)I=f.getViewport(re);else{let ue=u.getViewSubImage(p,re);I=ue.viewport,Ie===0&&(e.setRenderTargetTextures(b,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(b))}let le=D[Ie];le===void 0&&(le=new Zt,le.layers.enable(Ie),le.viewport=new Ct,D[Ie]=le),le.matrix.fromArray(re.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(re.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(I.x,I.y,I.width,I.height),Ie===0&&(N.matrix.copy(le.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ae===!0&&N.cameras.push(le)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ie=u.getDepthInformation(pe[0]);Ie&&Ie.isValid&&Ie.texture&&g.init(Ie,s.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ie=0;Ie<pe.length;Ie++){let re=pe[Ie].camera;if(re){let I=_[re];I||(I=new Mr,_[re]=I);let le=u.getCameraImage(re);I.sourceTexture=le}}}}for(let pe=0;pe<A.length;pe++){let Ae=S[pe],be=A[pe];Ae!==null&&be!==void 0&&be.update(Ae,V,l||a)}Y&&Y(O,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),m=null}let he=new $u;he.setAnimationLoop(de),this.setAnimationLoop=function(O){Y=O},this.dispose=function(){}}},ts=new _n,Eg=new wt;function Cg(i,e){function t(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Sc(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,y,h,b){_.isMeshBasicMaterial||_.isMeshLambertMaterial?r(g,_):_.isMeshToonMaterial?(r(g,_),u(g,_)):_.isMeshPhongMaterial?(r(g,_),d(g,_)):_.isMeshStandardMaterial?(r(g,_),p(g,_),_.isMeshPhysicalMaterial&&f(g,_,b)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),x(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?c(g,_,y,h):_.isSpriteMaterial?l(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,t(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===tn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,t(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===tn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,t(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,t(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let y=e.get(_),h=y.envMap,b=y.envMapRotation;h&&(g.envMap.value=h,ts.copy(b),ts.x*=-1,ts.y*=-1,ts.z*=-1,h.isCubeTexture&&h.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),g.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(ts)),g.flipEnvMap.value=h.isCubeTexture&&h.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function c(g,_,y,h){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*y,g.scale.value=h*.5,_.map&&(g.map.value=_.map,t(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function l(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function d(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function u(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function p(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function f(g,_,y){g.ior.value=_.ior,_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===tn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function x(g,_){let y=e.get(_).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,h){let b=h.program;n.uniformBlockBinding(y,b)}function l(y,h){let b=s[y.id];b===void 0&&(m(y),b=d(y),s[y.id]=b,y.addEventListener("dispose",g));let A=h.program;n.updateUBOMapping(y,A);let S=e.render.frame;r[y.id]!==S&&(p(y),r[y.id]=S)}function d(y){let h=u();y.__bindingPointIndex=h;let b=i.createBuffer(),A=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,h,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let h=s[y.id],b=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,h);for(let S=0,C=b.length;S<C;S++){let F=Array.isArray(b[S])?b[S]:[b[S]];for(let w=0,M=F.length;w<M;w++){let D=F[w];if(f(D,S,w,A)===!0){let N=D.__offset,W=Array.isArray(D.value)?D.value:[D.value],X=0;for(let $=0;$<W.length;$++){let k=W[$],B=x(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,N+X,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,X),X+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,h,b,A){let S=y.value,C=h+"_"+b;if(A[C]===void 0)return typeof S=="number"||typeof S=="boolean"?A[C]=S:A[C]=S.clone(),!0;{let F=A[C];if(typeof S=="number"||typeof S=="boolean"){if(F!==S)return A[C]=S,!0}else if(F.equals(S)===!1)return F.copy(S),!0}return!1}function m(y){let h=y.uniforms,b=0,A=16;for(let C=0,F=h.length;C<F;C++){let w=Array.isArray(h[C])?h[C]:[h[C]];for(let M=0,D=w.length;M<D;M++){let N=w[M],W=Array.isArray(N.value)?N.value:[N.value];for(let X=0,$=W.length;X<$;X++){let k=W[X],B=x(k),q=b%A,te=q%B.boundary,ce=q+te;b+=te,ce!==0&&A-ce<B.storage&&(b+=A-ce),N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=B.storage}}}let S=b%A;return S>0&&(b+=A-S),y.__size=b,y.__cache={},this}function x(y){let h={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(h.boundary=4,h.storage=4):y.isVector2?(h.boundary=8,h.storage=8):y.isVector3||y.isColor?(h.boundary=16,h.storage=12):y.isVector4?(h.boundary=16,h.storage=16):y.isMatrix3?(h.boundary=48,h.storage=48):y.isMatrix4?(h.boundary=64,h.storage=64):y.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):je("WebGLRenderer: Unsupported uniform value type.",y),h}function g(y){let h=y.target;h.removeEventListener("dispose",g);let b=a.indexOf(h.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[h.id]),delete s[h.id],delete r[h.id]}function _(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:_}}var Pg=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),si=null;function Ig(){return si===null&&(si=new Oa(Pg,32,32,Mo,Ji),si.minFilter=mn,si.magFilter=mn,si.wrapS=Bn,si.wrapT=Bn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var nl=class{constructor(e={}){let{canvas:t=mu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Set([wo,So,vo]),x=new Set([Nn,Ei,Os,ks,yo,bo]),g=new Uint32Array(4),_=new Int32Array(4),y=null,h=null,b=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=en;let F=0,w=0,M=null,D=-1,N=null,W=new Ct,X=new Ct,$=null,k=new Ke(0),B=0,q=t.width,te=t.height,ce=1,xe=null,Te=null,Y=new Ct(0,0,q,te),de=new Ct(0,0,q,te),he=!1,O=new Ds,V=!1,pe=!1,Ae=new wt,be=new L,Re=new Ct,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function re(){return M===null?ce:1}let I=n;function le(R,z){return t.getContext(R,z)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${so}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",K,!1),t.addEventListener("webglcontextcreationerror",Me,!1),I===null){let z="webgl2";if(I=le(z,R),I===null)throw le(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw R("WebGLRenderer: "+R.message),R}let ue,ge,oe,Ee,ae,ye,P,T,H,j,me,ne,Ue,we,He,De,_e,ve,Ze,We,v,U,E,se;function Z(){ue=new q0(I),ue.init(),U=new wg(I,ue),ge=new O0(I,ue,e,U),oe=new Mg(I,ue),ge.reversedDepthBuffer&&p&&oe.buffers.depth.setReversed(!0),Ee=new j0(I),ae=new cg,ye=new Sg(I,ue,oe,ae,ge,U,Ee),P=new z0(S),T=new $0(S),H=new ep(I),E=new U0(I,H),j=new Y0(I,H,Ee,E),me=new K0(I,j,H,Ee),Ze=new J0(I,ge,ye),De=new k0(ae),ne=new lg(S,P,T,ue,ge,E,De),Ue=new Cg(S,ae),we=new ug,He=new gg(ue),ve=new N0(S,P,T,oe,me,f,c),_e=new bg(S,me,ge),se=new Rg(I,Ee,ge,oe),We=new B0(I,ue,Ee),v=new Z0(I,ue,Ee),Ee.programs=ne.programs,S.capabilities=ge,S.extensions=ue,S.properties=ae,S.renderLists=we,S.shadowMap=_e,S.state=oe,S.info=Ee}Z();let ie=new zc(S,I);this.xr=ie,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let R=ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(R){R!==void 0&&(ce=R,this.setSize(q,te,!1))},this.getSize=function(R){return R.set(q,te)},this.setSize=function(R,z,J=!0){if(ie.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,te=z,t.width=Math.floor(R*ce),t.height=Math.floor(z*ce),J===!0&&(t.style.width=R+"px",t.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(q*ce,te*ce).floor()},this.setDrawingBufferSize=function(R,z,J){q=R,te=z,ce=J,t.width=Math.floor(R*J),t.height=Math.floor(z*J),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(W)},this.getViewport=function(R){return R.copy(Y)},this.setViewport=function(R,z,J,Q){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,z,J,Q),oe.viewport(W.copy(Y).multiplyScalar(ce).round())},this.getScissor=function(R){return R.copy(de)},this.setScissor=function(R,z,J,Q){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,z,J,Q),oe.scissor(X.copy(de).multiplyScalar(ce).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(R){oe.setScissorTest(he=R)},this.setOpaqueSort=function(R){xe=R},this.setTransparentSort=function(R){Te=R},this.getClearColor=function(R){return R.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,J=!0){let Q=0;if(R){let G=!1;if(M!==null){let Se=M.texture.format;G=m.has(Se)}if(G){let Se=M.texture.type,Pe=x.has(Se),Be=ve.getClearColor(),Le=ve.getClearAlpha(),Je=Be.r,Qe=Be.g,Xe=Be.b;Pe?(g[0]=Je,g[1]=Qe,g[2]=Xe,g[3]=Le,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Je,_[1]=Qe,_[2]=Xe,_[3]=Le,I.clearBufferiv(I.COLOR,0,_))}else Q|=I.COLOR_BUFFER_BIT}z&&(Q|=I.DEPTH_BUFFER_BIT),J&&(Q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),ve.dispose(),we.dispose(),He.dispose(),ae.dispose(),P.dispose(),T.dispose(),me.dispose(),E.dispose(),se.dispose(),ne.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",li),ie.removeEventListener("sessionend",js),Jt.stop()};function ee(R){R.preventDefault(),vc("WebGLRenderer: Context Lost."),C=!0}function K(){vc("WebGLRenderer: Context Restored."),C=!1;let R=Ee.autoReset,z=_e.enabled,J=_e.autoUpdate,Q=_e.needsUpdate,G=_e.type;Z(),Ee.autoReset=R,_e.enabled=z,_e.autoUpdate=J,_e.needsUpdate=Q,_e.type=G}function Me(R){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ne(R){let z=R.target;z.removeEventListener("dispose",Ne),Ge(z)}function Ge(R){et(R),ae.remove(R)}function et(R){let z=ae.get(R).programs;z!==void 0&&(z.forEach(function(J){ne.releaseProgram(J)}),R.isShaderMaterial&&ne.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,J,Q,G,Se){z===null&&(z=at);let Pe=G.isMesh&&G.matrixWorld.determinant()<0,Be=cs(R,z,J,Q,G);oe.setMaterial(Q,Pe);let Le=J.index,Je=1;if(Q.wireframe===!0){if(Le=j.getWireframeAttribute(J),Le===void 0)return;Je=2}let Qe=J.drawRange,Xe=J.attributes.position,ot=Qe.start*Je,mt=(Qe.start+Qe.count)*Je;Se!==null&&(ot=Math.max(ot,Se.start*Je),mt=Math.min(mt,(Se.start+Se.count)*Je)),Le!==null?(ot=Math.max(ot,0),mt=Math.min(mt,Le.count)):Xe!=null&&(ot=Math.max(ot,0),mt=Math.min(mt,Xe.count));let Pt=mt-ot;if(Pt<0||Pt===1/0)return;E.setup(G,Q,Be,J,Le);let It,bt=We;if(Le!==null&&(It=H.get(Le),bt=v,bt.setIndex(It)),G.isMesh)Q.wireframe===!0?(oe.setLineWidth(Q.wireframeLinewidth*re()),bt.setMode(I.LINES)):bt.setMode(I.TRIANGLES);else if(G.isLine){let Ye=Q.linewidth;Ye===void 0&&(Ye=1),oe.setLineWidth(Ye*re()),G.isLineSegments?bt.setMode(I.LINES):G.isLineLoop?bt.setMode(I.LINE_LOOP):bt.setMode(I.LINE_STRIP)}else G.isPoints?bt.setMode(I.POINTS):G.isSprite&&bt.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Cs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))bt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ye=G._multiDrawStarts,Tt=G._multiDrawCounts,ct=G._multiDrawCount,un=Le?H.get(Le).bytesPerElement:1,hs=ae.get(Q).currentProgram.getUniforms();for(let dn=0;dn<ct;dn++)hs.setValue(I,"_gl_DrawID",dn),bt.render(Ye[dn]/un,Tt[dn])}else if(G.isInstancedMesh)bt.renderInstances(ot,Pt,G.count);else if(J.isInstancedBufferGeometry){let Ye=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Tt=Math.min(J.instanceCount,Ye);bt.renderInstances(ot,Pt,Tt)}else bt.render(ot,Pt)};function yt(R,z,J){R.transparent===!0&&R.side===Ut&&R.forceSinglePass===!1?(R.side=tn,R.needsUpdate=!0,Di(R,z,J),R.side=In,R.needsUpdate=!0,Di(R,z,J),R.side=Ut):Di(R,z,J)}this.compile=function(R,z,J=null){J===null&&(J=R),h=He.get(J),h.init(z),A.push(h),J.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),R!==J&&R.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),h.setupLights();let Q=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Se=G.material;if(Se)if(Array.isArray(Se))for(let Pe=0;Pe<Se.length;Pe++){let Be=Se[Pe];yt(Be,J,G),Q.add(Be)}else yt(Se,J,G),Q.add(Se)}),h=A.pop(),Q},this.compileAsync=function(R,z,J=null){let Q=this.compile(R,z,J);return new Promise(G=>{function Se(){if(Q.forEach(function(Pe){ae.get(Pe).currentProgram.isReady()&&Q.delete(Pe)}),Q.size===0){G(R);return}setTimeout(Se,10)}ue.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Rt=null;function ls(R){Rt&&Rt(R)}function li(){Jt.stop()}function js(){Jt.start()}let Jt=new $u;Jt.setAnimationLoop(ls),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(R){Rt=R,ie.setAnimationLoop(R),R===null?Jt.stop():Jt.start()},ie.addEventListener("sessionstart",li),ie.addEventListener("sessionend",js),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(z),z=ie.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,z,M),h=He.get(R,A.length),h.init(z),A.push(h),Ae.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),O.setFromProjectionMatrix(Ae,Pn,z.reversedDepth),pe=this.localClippingEnabled,V=De.init(this.clippingPlanes,pe),y=we.get(R,b.length),y.init(),b.push(y),ie.enabled===!0&&ie.isPresenting===!0){let Se=S.xr.getDepthSensingMesh();Se!==null&&ci(Se,z,-1/0,S.sortObjects)}ci(R,z,0,S.sortObjects),y.finish(),S.sortObjects===!0&&y.sort(xe,Te),Ie=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ie&&ve.addToRenderList(y,R),this.info.render.frame++,V===!0&&De.beginShadows();let J=h.state.shadowsArray;_e.render(J,R,z),V===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=y.opaque,G=y.transmissive;if(h.setupLights(),z.isArrayCamera){let Se=z.cameras;if(G.length>0)for(let Pe=0,Be=Se.length;Pe<Be;Pe++){let Le=Se[Pe];Ii(Q,G,R,Le)}Ie&&ve.render(R);for(let Pe=0,Be=Se.length;Pe<Be;Pe++){let Le=Se[Pe];Js(y,R,Le,Le.viewport)}}else G.length>0&&Ii(Q,G,R,z),Ie&&ve.render(R),Js(y,R,z);M!==null&&w===0&&(ye.updateMultisampleRenderTarget(M),ye.updateRenderTargetMipmap(M)),R.isScene===!0&&R.onAfterRender(S,R,z),E.resetDefaultState(),D=-1,N=null,A.pop(),A.length>0?(h=A[A.length-1],V===!0&&De.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?y=b[b.length-1]:y=null};function ci(R,z,J,Q){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)h.pushLight(R),R.castShadow&&h.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||O.intersectsSprite(R)){Q&&Re.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ae);let Pe=me.update(R),Be=R.material;Be.visible&&y.push(R,Pe,Be,J,Re.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||O.intersectsObject(R))){let Pe=me.update(R),Be=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Re.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Re.copy(Pe.boundingSphere.center)),Re.applyMatrix4(R.matrixWorld).applyMatrix4(Ae)),Array.isArray(Be)){let Le=Pe.groups;for(let Je=0,Qe=Le.length;Je<Qe;Je++){let Xe=Le[Je],ot=Be[Xe.materialIndex];ot&&ot.visible&&y.push(R,Pe,ot,J,Re.z,Xe)}}else Be.visible&&y.push(R,Pe,Be,J,Re.z,null)}}let Se=R.children;for(let Pe=0,Be=Se.length;Pe<Be;Pe++)ci(Se[Pe],z,J,Q)}function Js(R,z,J,Q){let{opaque:G,transmissive:Se,transparent:Pe}=R;h.setupLightsView(J),V===!0&&De.setGlobalState(S.clippingPlanes,J),Q&&oe.viewport(W.copy(Q)),G.length>0&&Li(G,z,J),Se.length>0&&Li(Se,z,J),Pe.length>0&&Li(Pe,z,J),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Ii(R,z,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Q.id]===void 0&&(h.state.transmissionRenderTarget[Q.id]=new kn(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?Ji:Nn,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Se=h.state.transmissionRenderTarget[Q.id],Pe=Q.viewport||W;Se.setSize(Pe.z*S.transmissionResolutionScale,Pe.w*S.transmissionResolutionScale);let Be=S.getRenderTarget(),Le=S.getActiveCubeFace(),Je=S.getActiveMipmapLevel();S.setRenderTarget(Se),S.getClearColor(k),B=S.getClearAlpha(),B<1&&S.setClearColor(16777215,.5),S.clear(),Ie&&ve.render(J);let Qe=S.toneMapping;S.toneMapping=ni;let Xe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),h.setupLightsView(Q),V===!0&&De.setGlobalState(S.clippingPlanes,Q),Li(R,J,Q),ye.updateMultisampleRenderTarget(Se),ye.updateRenderTargetMipmap(Se),ue.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let mt=0,Pt=z.length;mt<Pt;mt++){let It=z[mt],{object:bt,geometry:Ye,material:Tt,group:ct}=It;if(Tt.side===Ut&&bt.layers.test(Q.layers)){let un=Tt.side;Tt.side=tn,Tt.needsUpdate=!0,Ks(bt,J,Q,Ye,Tt,ct),Tt.side=un,Tt.needsUpdate=!0,ot=!0}}ot===!0&&(ye.updateMultisampleRenderTarget(Se),ye.updateRenderTargetMipmap(Se))}S.setRenderTarget(Be,Le,Je),S.setClearColor(k,B),Xe!==void 0&&(Q.viewport=Xe),S.toneMapping=Qe}function Li(R,z,J){let Q=z.isScene===!0?z.overrideMaterial:null;for(let G=0,Se=R.length;G<Se;G++){let Pe=R[G],{object:Be,geometry:Le,group:Je}=Pe,Qe=Pe.material;Qe.allowOverride===!0&&Q!==null&&(Qe=Q),Be.layers.test(J.layers)&&Ks(Be,z,J,Le,Qe,Je)}}function Ks(R,z,J,Q,G,Se){R.onBeforeRender(S,z,J,Q,G,Se),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(S,z,J,Q,R,Se),G.transparent===!0&&G.side===Ut&&G.forceSinglePass===!1?(G.side=tn,G.needsUpdate=!0,S.renderBufferDirect(J,z,Q,G,R,Se),G.side=In,G.needsUpdate=!0,S.renderBufferDirect(J,z,Q,G,R,Se),G.side=Ut):S.renderBufferDirect(J,z,Q,G,R,Se),R.onAfterRender(S,z,J,Q,G,Se)}function Di(R,z,J){z.isScene!==!0&&(z=at);let Q=ae.get(R),G=h.state.lights,Se=h.state.shadowsArray,Pe=G.state.version,Be=ne.getParameters(R,G.state,Se,z,J),Le=ne.getProgramCacheKey(Be),Je=Q.programs;Q.environment=R.isMeshStandardMaterial?z.environment:null,Q.fog=z.fog,Q.envMap=(R.isMeshStandardMaterial?T:P).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",Ne),Je=new Map,Q.programs=Je);let Qe=Je.get(Le);if(Qe!==void 0){if(Q.currentProgram===Qe&&Q.lightsStateVersion===Pe)return Qs(R,Be),Qe}else Be.uniforms=ne.getUniforms(R),R.onBeforeCompile(Be,S),Qe=ne.acquireProgram(Be,Le),Je.set(Le,Qe),Q.uniforms=Be.uniforms;let Xe=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=De.uniform),Qs(R,Be),Q.needsLights=Qr(R),Q.lightsStateVersion=Pe,Q.needsLights&&(Xe.ambientLightColor.value=G.state.ambient,Xe.lightProbe.value=G.state.probe,Xe.directionalLights.value=G.state.directional,Xe.directionalLightShadows.value=G.state.directionalShadow,Xe.spotLights.value=G.state.spot,Xe.spotLightShadows.value=G.state.spotShadow,Xe.rectAreaLights.value=G.state.rectArea,Xe.ltc_1.value=G.state.rectAreaLTC1,Xe.ltc_2.value=G.state.rectAreaLTC2,Xe.pointLights.value=G.state.point,Xe.pointLightShadows.value=G.state.pointShadow,Xe.hemisphereLights.value=G.state.hemi,Xe.directionalShadowMap.value=G.state.directionalShadowMap,Xe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xe.spotShadowMap.value=G.state.spotShadowMap,Xe.spotLightMatrix.value=G.state.spotLightMatrix,Xe.spotLightMap.value=G.state.spotLightMap,Xe.pointShadowMap.value=G.state.pointShadowMap,Xe.pointShadowMatrix.value=G.state.pointShadowMatrix),Q.currentProgram=Qe,Q.uniformsList=null,Qe}function An(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=Gs.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Qs(R,z){let J=ae.get(R);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function cs(R,z,J,Q,G){z.isScene!==!0&&(z=at),ye.resetTextureUnits();let Se=z.fog,Pe=Q.isMeshStandardMaterial?z.environment:null,Be=M===null?S.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Gi,Le=(Q.isMeshStandardMaterial?T:P).get(Q.envMap||Pe),Je=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qe=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Xe=!!J.morphAttributes.position,ot=!!J.morphAttributes.normal,mt=!!J.morphAttributes.color,Pt=ni;Q.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Pt=S.toneMapping);let It=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,bt=It!==void 0?It.length:0,Ye=ae.get(Q),Tt=h.state.lights;if(V===!0&&(pe===!0||R!==N)){let Kt=R===N&&Q.id===D;De.setState(Q,R,Kt)}let ct=!1;Q.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Tt.state.version||Ye.outputColorSpace!==Be||G.isBatchedMesh&&Ye.batching===!1||!G.isBatchedMesh&&Ye.batching===!0||G.isBatchedMesh&&Ye.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ye.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ye.instancing===!1||!G.isInstancedMesh&&Ye.instancing===!0||G.isSkinnedMesh&&Ye.skinning===!1||!G.isSkinnedMesh&&Ye.skinning===!0||G.isInstancedMesh&&Ye.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ye.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ye.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ye.instancingMorph===!1&&G.morphTexture!==null||Ye.envMap!==Le||Q.fog===!0&&Ye.fog!==Se||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==De.numPlanes||Ye.numIntersection!==De.numIntersection)||Ye.vertexAlphas!==Je||Ye.vertexTangents!==Qe||Ye.morphTargets!==Xe||Ye.morphNormals!==ot||Ye.morphColors!==mt||Ye.toneMapping!==Pt||Ye.morphTargetsCount!==bt)&&(ct=!0):(ct=!0,Ye.__version=Q.version);let un=Ye.currentProgram;ct===!0&&(un=Di(Q,z,G));let hs=!1,dn=!1,er=!1,At=un.getUniforms(),nn=Ye.uniforms;if(oe.useProgram(un.program)&&(hs=!0,dn=!0,er=!0),Q.id!==D&&(D=Q.id,dn=!0),hs||N!==R){oe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),At.setValue(I,"projectionMatrix",R.projectionMatrix),At.setValue(I,"viewMatrix",R.matrixWorldInverse);let sn=At.map.cameraPosition;sn!==void 0&&sn.setValue(I,be.setFromMatrixPosition(R.matrixWorld)),ge.logarithmicDepthBuffer&&At.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&At.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),N!==R&&(N=R,dn=!0,er=!0)}if(G.isSkinnedMesh){At.setOptional(I,G,"bindMatrix"),At.setOptional(I,G,"bindMatrixInverse");let Kt=G.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),At.setValue(I,"boneTexture",Kt.boneTexture,ye))}G.isBatchedMesh&&(At.setOptional(I,G,"batchingTexture"),At.setValue(I,"batchingTexture",G._matricesTexture,ye),At.setOptional(I,G,"batchingIdTexture"),At.setValue(I,"batchingIdTexture",G._indirectTexture,ye),At.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&At.setValue(I,"batchingColorTexture",G._colorsTexture,ye));let bn=J.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Ze.update(G,J,un),(dn||Ye.receiveShadow!==G.receiveShadow)&&(Ye.receiveShadow=G.receiveShadow,At.setValue(I,"receiveShadow",G.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(nn.envMap.value=Le,nn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&z.environment!==null&&(nn.envMapIntensity.value=z.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Ig()),dn&&(At.setValue(I,"toneMappingExposure",S.toneMappingExposure),Ye.needsLights&&Kr(nn,er),Se&&Q.fog===!0&&Ue.refreshFogUniforms(nn,Se),Ue.refreshMaterialUniforms(nn,Q,ce,te,h.state.transmissionRenderTarget[R.id]),Gs.upload(I,An(Ye),nn,ye)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Gs.upload(I,An(Ye),nn,ye),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&At.setValue(I,"center",G.center),At.setValue(I,"modelViewMatrix",G.modelViewMatrix),At.setValue(I,"normalMatrix",G.normalMatrix),At.setValue(I,"modelMatrix",G.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Kt=Q.uniformsGroups;for(let sn=0,gl=Kt.length;sn<gl;sn++){let Fi=Kt[sn];se.update(Fi,un),se.bind(Fi,un)}}return un}function Kr(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Qr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(R,z,J){let Q=ae.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ae.get(R.texture).__webglTexture=z,ae.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let J=ae.get(R);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0};let ea=I.createFramebuffer();this.setRenderTarget=function(R,z=0,J=0){M=R,F=z,w=J;let Q=!0,G=null,Se=!1,Pe=!1;if(R){let Le=ae.get(R);if(Le.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(I.FRAMEBUFFER,null),Q=!1;else if(Le.__webglFramebuffer===void 0)ye.setupRenderTarget(R);else if(Le.__hasExternalTextures)ye.rebindTextures(R,ae.get(R.texture).__webglTexture,ae.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xe=R.depthTexture;if(Le.__boundDepthTexture!==Xe){if(Xe!==null&&ae.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(R)}}let Je=R.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Pe=!0);let Qe=ae.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qe[z])?G=Qe[z][J]:G=Qe[z],Se=!0):R.samples>0&&ye.useMultisampledRTT(R)===!1?G=ae.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?G=Qe[J]:G=Qe,W.copy(R.viewport),X.copy(R.scissor),$=R.scissorTest}else W.copy(Y).multiplyScalar(ce).floor(),X.copy(de).multiplyScalar(ce).floor(),$=he;if(J!==0&&(G=ea),oe.bindFramebuffer(I.FRAMEBUFFER,G)&&Q&&oe.drawBuffers(R,G),oe.viewport(W),oe.scissor(X),oe.setScissorTest($),Se){let Le=ae.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Le.__webglTexture,J)}else if(Pe){let Le=z;for(let Je=0;Je<R.textures.length;Je++){let Qe=ae.get(R.textures[Je]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Je,Qe.__webglTexture,J,Le)}}else if(R!==null&&J!==0){let Le=ae.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Le.__webglTexture,J)}D=-1},this.readRenderTargetPixels=function(R,z,J,Q,G,Se,Pe,Be=0){if(!(R&&R.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ae.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Le=Le[Pe]),Le){oe.bindFramebuffer(I.FRAMEBUFFER,Le);try{let Je=R.textures[Be],Qe=Je.format,Xe=Je.type;if(!ge.textureFormatReadable(Qe)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(Xe)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-Q&&J>=0&&J<=R.height-G&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Be),I.readPixels(z,J,Q,G,U.convert(Qe),U.convert(Xe),Se))}finally{let Je=M!==null?ae.get(M).__webglFramebuffer:null;oe.bindFramebuffer(I.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,z,J,Q,G,Se,Pe,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ae.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Le=Le[Pe]),Le)if(z>=0&&z<=R.width-Q&&J>=0&&J<=R.height-G){oe.bindFramebuffer(I.FRAMEBUFFER,Le);let Je=R.textures[Be],Qe=Je.format,Xe=Je.type;if(!ge.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ot),I.bufferData(I.PIXEL_PACK_BUFFER,Se.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Be),I.readPixels(z,J,Q,G,U.convert(Qe),U.convert(Xe),0);let mt=M!==null?ae.get(M).__webglFramebuffer:null;oe.bindFramebuffer(I.FRAMEBUFFER,mt);let Pt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await _u(I,Pt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ot),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Se),I.deleteBuffer(ot),I.deleteSync(Pt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,J=0){let Q=Math.pow(2,-J),G=Math.floor(R.image.width*Q),Se=Math.floor(R.image.height*Q),Pe=z!==null?z.x:0,Be=z!==null?z.y:0;ye.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,Pe,Be,G,Se),oe.unbindTexture()};let ze=I.createFramebuffer(),Un=I.createFramebuffer();this.copyTextureToTexture=function(R,z,J=null,Q=null,G=0,Se=null){Se===null&&(G!==0?(Cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=G,G=0):Se=0);let Pe,Be,Le,Je,Qe,Xe,ot,mt,Pt,It=R.isCompressedTexture?R.mipmaps[Se]:R.image;if(J!==null)Pe=J.max.x-J.min.x,Be=J.max.y-J.min.y,Le=J.isBox3?J.max.z-J.min.z:1,Je=J.min.x,Qe=J.min.y,Xe=J.isBox3?J.min.z:0;else{let bn=Math.pow(2,-G);Pe=Math.floor(It.width*bn),Be=Math.floor(It.height*bn),R.isDataArrayTexture?Le=It.depth:R.isData3DTexture?Le=Math.floor(It.depth*bn):Le=1,Je=0,Qe=0,Xe=0}Q!==null?(ot=Q.x,mt=Q.y,Pt=Q.z):(ot=0,mt=0,Pt=0);let bt=U.convert(z.format),Ye=U.convert(z.type),Tt;z.isData3DTexture?(ye.setTexture3D(z,0),Tt=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ye.setTexture2DArray(z,0),Tt=I.TEXTURE_2D_ARRAY):(ye.setTexture2D(z,0),Tt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);let ct=I.getParameter(I.UNPACK_ROW_LENGTH),un=I.getParameter(I.UNPACK_IMAGE_HEIGHT),hs=I.getParameter(I.UNPACK_SKIP_PIXELS),dn=I.getParameter(I.UNPACK_SKIP_ROWS),er=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,It.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,It.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Je),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xe);let At=R.isDataArrayTexture||R.isData3DTexture,nn=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let bn=ae.get(R),Kt=ae.get(z),sn=ae.get(bn.__renderTarget),gl=ae.get(Kt.__renderTarget);oe.bindFramebuffer(I.READ_FRAMEBUFFER,sn.__webglFramebuffer),oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,gl.__webglFramebuffer);for(let Fi=0;Fi<Le;Fi++)At&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ae.get(R).__webglTexture,G,Xe+Fi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ae.get(z).__webglTexture,Se,Pt+Fi)),I.blitFramebuffer(Je,Qe,Pe,Be,ot,mt,Pe,Be,I.DEPTH_BUFFER_BIT,I.NEAREST);oe.bindFramebuffer(I.READ_FRAMEBUFFER,null),oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||ae.has(R)){let bn=ae.get(R),Kt=ae.get(z);oe.bindFramebuffer(I.READ_FRAMEBUFFER,ze),oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,Un);for(let sn=0;sn<Le;sn++)At?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bn.__webglTexture,G,Xe+sn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,bn.__webglTexture,G),nn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Kt.__webglTexture,Se,Pt+sn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Kt.__webglTexture,Se),G!==0?I.blitFramebuffer(Je,Qe,Pe,Be,ot,mt,Pe,Be,I.COLOR_BUFFER_BIT,I.NEAREST):nn?I.copyTexSubImage3D(Tt,Se,ot,mt,Pt+sn,Je,Qe,Pe,Be):I.copyTexSubImage2D(Tt,Se,ot,mt,Je,Qe,Pe,Be);oe.bindFramebuffer(I.READ_FRAMEBUFFER,null),oe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else nn?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Tt,Se,ot,mt,Pt,Pe,Be,Le,bt,Ye,It.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(Tt,Se,ot,mt,Pt,Pe,Be,Le,bt,It.data):I.texSubImage3D(Tt,Se,ot,mt,Pt,Pe,Be,Le,bt,Ye,It):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Se,ot,mt,Pe,Be,bt,Ye,It.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Se,ot,mt,It.width,It.height,bt,It.data):I.texSubImage2D(I.TEXTURE_2D,Se,ot,mt,Pe,Be,bt,Ye,It);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,un),I.pixelStorei(I.UNPACK_SKIP_PIXELS,hs),I.pixelStorei(I.UNPACK_SKIP_ROWS,dn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,er),Se===0&&z.generateMipmaps&&I.generateMipmap(Tt),oe.unbindTexture()},this.initRenderTarget=function(R){ae.get(R).__webglFramebuffer===void 0&&ye.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ye.setTextureCube(R,0):R.isData3DTexture?ye.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ye.setTexture2DArray(R,0):ye.setTexture2D(R,0),oe.unbindTexture()},this.resetState=function(){F=0,w=0,M=null,oe.reset(),E.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function Ws(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new nt,l=0;for(let d=0;d<i.length;++d){let u=i[d],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(t){let d=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+d);d+=i[p].attributes.position.count}c.setIndex(u)}for(let d in r){let u=Ju(r[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(let d in a){let u=a[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let p=0;p<u;++p){let f=[];for(let x=0;x<a[d].length;++x)f.push(a[d][x][p]);let m=Ju(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(m)}}return c}function Ju(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let d=i[l];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let a=new e(r),o=new Ft(a,t,n),c=0;for(let l=0;l<i.length;++l){let d=i[l];if(d.isInterleavedBufferAttribute){let u=c/t;for(let p=0,f=d.count;p<f;p++)for(let m=0;m<t;m++){let x=d.getComponent(p,m);o.setComponent(p+u,m,x)}}else a.set(d.array,c);c+=d.count*t}return s!==void 0&&(o.gpuType=s),o}var Ku={type:"change"},Gc={type:"start"},ed={type:"end"},rl=new gi,Qu=new rn,Lg=Math.cos(70*Wn.DEG2RAD),zt=new L,hn=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vc=1e-6,al=class extends zr{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:wi.ROTATE,MIDDLE:wi.DOLLY,RIGHT:wi.PAN},this.touches={ONE:Ti.ROTATE,TWO:Ti.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new on,this._lastTargetPosition=new L,this._quat=new on().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bs,this._sphericalDelta=new Bs,this._scale=1,this._panOffset=new L,this._rotateStart=new fe,this._rotateEnd=new fe,this._rotateDelta=new fe,this._panStart=new fe,this._panEnd=new fe,this._panDelta=new fe,this._dollyStart=new fe,this._dollyEnd=new fe,this._dollyDelta=new fe,this._dollyDirection=new L,this._mouse=new fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fg.bind(this),this._onPointerDown=Dg.bind(this),this._onPointerUp=Ng.bind(this),this._onContextMenu=Gg.bind(this),this._onMouseWheel=Og.bind(this),this._onKeyDown=kg.bind(this),this._onTouchStart=zg.bind(this),this._onTouchMove=Vg.bind(this),this._onMouseDown=Ug.bind(this),this._onMouseMove=Bg.bind(this),this._interceptControlDown=Hg.bind(this),this._interceptControlUp=Wg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ku),this.update(),this.state=gt.NONE}update(e=null){let t=this.object.position;zt.copy(t).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=hn:n>Math.PI&&(n-=hn),s<-Math.PI?s+=hn:s>Math.PI&&(s-=hn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=zt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(rl.origin.copy(this.object.position),rl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rl.direction))<Lg?this.object.lookAt(this.target):(Qu.setFromNormalAndCoplanarPoint(this.object.up,this.target),rl.intersectPlane(Qu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Vc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vc||this._lastTargetPosition.distanceToSquared(this.target)>Vc?(this.dispatchEvent(Ku),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?hn/60*this.autoRotateSpeed*e:hn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zt.setFromMatrixColumn(t,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,t){this.screenSpacePanning===!0?zt.setFromMatrixColumn(t,1):(zt.setFromMatrixColumn(t,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;zt.copy(s).sub(this.target);let r=zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Dg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Fg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ng(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ed),this.state=gt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ug(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case wi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=gt.DOLLY;break;case wi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}break;case wi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Gc)}function Bg(i){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Og(i){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(i.preventDefault(),this.dispatchEvent(Gc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ed))}function kg(i){this.enabled!==!1&&this._handleKeyDown(i)}function zg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ti.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=gt.TOUCH_ROTATE;break;case Ti.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case Ti.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=gt.TOUCH_DOLLY_PAN;break;case Ti.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(Gc)}function Vg(i){switch(this._trackPointer(i),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=gt.NONE}}function Gg(i){this.enabled!==!1&&i.preventDefault()}function Hg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zr=new L;function Tn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Zr.copy(e),Zr[n]=0,Zr.normalize();let l=.5*a/(a+o),d=1-Zr.angleTo(i)/c;return Math.sign(Zr[t])===1?d*l:o/(a+o)+l+l*(1-d)}var ol=class i extends Lt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new L,l=new L,d=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new L,g=.5/a;for(let _=0,y=0;_<u.length;_+=3,y+=2)switch(c.fromArray(u,_),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[_+0]=d.x*Math.sign(c.x)+l.x*r,u[_+1]=d.y*Math.sign(c.y)+l.y*r,u[_+2]=d.z*Math.sign(c.z)+l.z*r,p[_+0]=l.x,p[_+1]=l.y,p[_+2]=l.z,Math.floor(_/m)){case 0:x.set(1,0,0),f[y+0]=Tn(x,l,"z","y",r,n),f[y+1]=1-Tn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[y+0]=1-Tn(x,l,"z","y",r,n),f[y+1]=1-Tn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[y+0]=1-Tn(x,l,"x","z",r,e),f[y+1]=Tn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-Tn(x,l,"x","z",r,e),f[y+1]=1-Tn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-Tn(x,l,"x","y",r,e),f[y+1]=1-Tn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[y+0]=Tn(x,l,"x","y",r,e),f[y+1]=1-Tn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Hc=new Map;function ll(i,e){return Hc.has(i)||Hc.set(i,e()),Hc.get(i)}function dt(i,e,t=0,n=0,s=0){let r=new ht;return r.name=e,r.position.set(t,n,s),i&&i.add(r),r}function Fe(i,e,t=0,n=.55,s={}){return new Wt({name:i,color:e,metalness:t,roughness:n,...s})}function pt(i,e,t,n,s=0,r=0,a=0){let o=new $e(t,n);return o.name=e,o.position.set(s,r,a),i&&i.add(o),o}function Ve(i,e,t,n,s,r,a,o,c,l=0){let d=ll(["box",a,o,c,l].join(":"),()=>l?new ol(a,o,c,l<.2?1:2,Math.min(a*.49,o*.49,c*.49,l)):new Lt(a,o,c));return pt(i,e,d,t,n,s,r)}function ut(i,e,t,n,s,r,a,o,c=48){return pt(i,e,ll(["c",a,o,c].join(":"),()=>new Ht(a,a,o,c).rotateX(Math.PI/2)),t,n,s,r)}function td(i,e=96){let t=new Lr(i.map(([l,d])=>new fe(l,d)),e),n=t.index.array,s=t.attributes.position,r=new L,a=new L,o=new L,c=[];for(let l=0;l<n.length;l+=3)r.fromBufferAttribute(s,n[l]),a.fromBufferAttribute(s,n[l+1]),o.fromBufferAttribute(s,n[l+2]),a.sub(r).cross(o.sub(r)).lengthSq()>1e-20&&c.push(n[l],n[l+1],n[l+2]);return t.setIndex(c),t.rotateX(Math.PI/2),t.computeVertexNormals(),t}function xt(i,e,t,n,s,r,a,o,c,l=64){if(!a)return ut(i,e,t,n,s,r,o,c,l);let d=ll(["r",a,o,c,l].join(":"),()=>{let u=new $t;u.absarc(0,0,o,0,Math.PI*2,!1);let p=new Dn;return p.absarc(0,0,a,0,Math.PI*2,!0),u.holes.push(p),new Sn(u,{depth:c,bevelEnabled:!1,curveSegments:Math.max(12,Math.floor(l/2))}).translate(0,0,-c/2)});return pt(i,e,d,t,n,s,r)}function Wc(i,e,t,n,s,r,a){return pt(i,e,ll("s:"+a,()=>new Fn(a,18,12)),t,n,s,r)}function Xc(i,e,t,n,s,r=6){let a=n.map(c=>c.isVector3?c:new L(...c)),o=a.length===2?new Ns(...a):new xi(a);return pt(i,e,new Fr(o,a.length===2?1:Math.min(280,a.length*3),s,r,!1),t)}function Vt(i,e){i.userData={...i.userData,...e},i.traverse(t=>{t.userData={...t.userData,...e}})}var cl=[[-60,20,6.75,38,7,4.35],[-55,24,5,42,9,7],[-44,25,3,44,9,8],[30,25,3,44,9,8],[40,23.5,3,43,9,7],[46.1,20,9,40,8,6]],is=Math.PI,$c=7;function qc(i,e,t,n,s,r,a=44){let o=dt(i,e,n,s,r),c=a/100,l=.11,d=new $t;d.moveTo(-6,-20),d.lineTo(-24,-20),d.absarc(-24,-2,18,-is/2,is/2,!0),d.lineTo(-19,16),d.lineTo(-19,34),d.lineTo(-6,34),d.closePath();let u=new Dn;u.absarc(-24,-2,6.8,0,is*2,!1),d.holes.push(u),pt(o,"Badge D",new Sn(d,{depth:l,curveSegments:18,bevelEnabled:!1}).scale(c,c,1),t);let p=new $t;return p.moveTo(2,16),p.lineTo(15,16),p.lineTo(15,-24),p.absarc(2,-24,13,0,-is/2,!0),p.lineTo(-8,-37),p.lineTo(-8,-24),p.lineTo(2,-24),p.closePath(),pt(o,"Badge J",new Sn(p,{depth:l,curveSegments:16,bevelEnabled:!1}).scale(c,c,1),t),Ve(o,"Badge I",t,31*c,-2*c,l/2,13*c,36*c,l),ut(o,"Badge J dot",t,8.5*c,28*c,l/2,7.2*c,l,28),ut(o,"Badge I dot",t,31*c,28*c,l/2,7.2*c,l,28),o}function Xs(i,e,t,n,s=6){let r=Math.min(t,n)/2,a=t/2-r,o=n/2-r,c=[];for(let l=0;l<4;l++){let d=l===0||l===3?1:-1,u=l<2?1:-1;for(let p=0;p<s+((l%2===0?a:o)>0?1:0);p++){let f=(l+p/s)*(is/2);c.push([i+d*a+r*Math.cos(f),e+u*o+r*Math.sin(f)])}}return c}function nd(i,e,t){let[n,s,r,a,o,c]=cl[i],l=n+(i===0?t:i===cl.length-1?-t:0),d=s-t,u=e?1:-1,p=e?24.1:23.9,f=e?o:c,m=f-t,x=(e?a:r)-u*f,g=[[l,-d,p]];for(let _=0;_<=$c;_++){let y=_/$c*(is/2);g.push([l,-s+f-m*Math.cos(y),x+u*m*Math.sin(y)])}return g.concat(g.map(([_,y,h])=>[_,-y,h]).reverse())}function id(i){let e=[],t=i?1:-1,n=cl.map((u,p)=>nd(p,i,0)),s=cl.map((u,p)=>nd(p,i,1.8)),r=n[0].length-1,a=u=>new L(...u);function o(u,p,f,m){a(p).sub(a(u)).cross(a(f).sub(a(u))).dot(a(m))<0?e.push(...u,...f,...p):e.push(...u,...p,...f)}function c([u,p,f,m],x){o(u,p,f,x),o(u,f,m,x)}function l(u,p,f,m,x){let g=A=>A.filter((S,C)=>C!==f),_=(A,S)=>{let C=[...A];return C.splice(f,0,S),C},y=u[0][f],h=p[0][f],b=A=>new fe(...A);for(let[A,S]of[[u,m],[p,-m]]){let C=A.map(g),F=C.concat(...x);for(let w of Kn.triangulateShape(C.map(b),x.map(M=>M.map(b))))o(...w.map(M=>_(F[M],A[0][f])),_([0,0],S))}for(let A of x)for(let S=0;S<A.length;S++){let C=A[S],F=A[(S+1)%A.length];c([_(C,y),_(F,y),_(F,h),_(C,h)],_([C[1]-F[1],F[0]-C[0]],0))}}for(let u=0;u<n.length-1;u++){let p=(f,m)=>[f[u][m],f[u+1][m],f[u+1][m+1],f[u][m+1]];for(let f=0;f<r;f++){let m=p(n,f),x=p(s,f);if(u===2&&(f===0||f===r-1)){let g=Array.from({length:6},(_,y)=>Xs(-43.25+3*y,29.5,1.3,5.4,4));l(m,x,1,f===0?-1:1,i?g:f===0?[Xs(0,17.5,8.4,3.2)]:[])}else if(f===$c+1&&(u===3&&!i||u===2&&i))l(m,x,2,t,i?[Xs(-38.5,0,8.4,8.4,12)]:[Xs(34,0,5.2,5.2,12)]);else{let g=[0,t*(m[0][2]-m[3][2]),t*(m[3][1]-m[0][1])];c(m,g),c(x,g.map(_=>-_))}}for(let f of[0,r])c([n[u][f],n[u+1][f],s[u+1][f],s[u][f]],[0,0,-t])}for(let u of[0,n.length-1]){let p=n[u],f=s[u],m=u===0?-1:1;if(!i&&u===0){let x=y=>[[y,16.5,23.9],[y,16.5,9.05],[y,-16.5,9.05],[y,-16.5,23.9]],g=p.concat(x(p[0][0])),_=f.concat(x(f[0][0]));l(g,_,0,m,[]);for(let y=r;y<g.length;y++){let h=(y+1)%g.length,b=y===r+1?[0,-1,0]:y===r+3?[0,1,0]:[0,0,1];c([g[y],g[h],_[h],_[y]],b)}}else{let x=i?u===0?[-6,-2,2,6].map(g=>Xs(g,31,1.8,7,4)):[Xs(0,32,15,3)]:[];l(p,f,0,m,x),c([p[0],p[r],f[r],f[0]],[0,0,-t])}}let d=new nt;return d.setAttribute("position",new qe(e,3)),d.computeVertexNormals(),d}function sd(i,e){let t=dt(e,"upper_fuselage_hood"),n=dt(i,"lower_chassis"),s=Fe("Pearl PC-ABS Hood",13225428,.05,.44),r=Fe("Cool Grey PC-ABS Chassis",11843776,.04,.54),a=Fe("Elastomer Foot",2895416,.02,.82),o=Fe("Deep Navy Badge",1448492,.04,.58),c=Fe("Brushed Alloy Trim",12239566,.52,.36),l=Fe("Connector Insert",3487813,.14,.6),d=Fe("Port Liner",1382182,.04,.74),u=Fe("Contact Gold",14265682,.56,.36);pt(t,"Vented hood",id(!0),s),pt(n,"Battery bay with optical aperture",id(!1),r),qc(t,"Raised marque",o,-4,0,44.02,38),xt(t,"Button recess",l,-38.5,0,43.13,3.3,4.19,1.78),xt(t,"Button ferrule",c,-38.5,0,44.04,3.45,4.27,.11),ut(t,"Mode switch",s,-38.5,0,43.54,3.26,1.35),ut(t,"Button base",l,-38.5,0,42.53,3.65,.61),Ve(t,"Light bar",l,45.68,0,32,.68,14.95,2.98,.32);for(let f of[-1,1]){let m=Fe("Indicator "+f,f===1?3462041:6583435,.02,.3);f===1&&m.emissive.setHex(889992),ut(t,"Status lamp",m,46.06,4.4*f,32,.85,.06,24).rotation.y=is/2}let p=dt(n,"USB-C receptacle",0,-24,17.5);Ve(p,"Socket",d,0,.67,0,8.9,1.5,3.8,.3),Ve(p,"Tongue",c,0,-.25,0,5.7,.95,.81,.24);for(let f=0;f<12;f++)Ve(p,"Signal contact",u,(f-5.5)*.43,-.43,.405,.2,.42,.03);for(let f of[-1,1]){for(let m of[-34,26])ut(n,"Landing pad",a,m,15*f,1.62,3.2,2.76,32),ut(n,"Grip",a,m,15*f,.12,2.98,.24,32);for(let m of[-23,37]){let x=dt(n,"Board standoff",m,17.5*f,4.8);xt(x,"Sleeve",c,0,0,10.2,.68,1.35,20.4,20),xt(x,"Threaded insert",u,0,0,19.6,.5,.68,1.57,20)}Ve(n,"Battery lower guide",r,-28.5,14*f,7,43,1.2,4.3,.2),Ve(n,"Battery side rail",r,-33,16.375*f,16.2,46,.25,4,.06)}return{shell:t,tray:n}}function hl(i,e,t,n,s){let r=i-t/2,a=i+t/2,o=e-n/2,c=e+n/2;return new $t().moveTo(r+s,o).lineTo(a-s,o).quadraticCurveTo(a,o,a,o+s).lineTo(a,c-s).quadraticCurveTo(a,c,a-s,c).lineTo(r+s,c).quadraticCurveTo(r,c,r,c-s).lineTo(r,o+s).quadraticCurveTo(r,o,r+s,o)}function rs(i,e,t,n,s,r,a=4){return pt(i,e,new Sn(n,{depth:r,curveSegments:a,bevelEnabled:!1}),t,0,0,s)}var rd={A:"c315e 68",B:"0cdba6 01576",C:"20ce",D:"0cdb51 10",E:"20ce 67",F:"20c 67",G:"20ce86",H:"0c 2e 68",I:"02 1d ce",J:"2bd9",K:"0c 26e",L:"0ce",M:"c042e",N:"c0e2",O:"02ec0",P:"c0286",Q:"02ec0 ae",R:"c0286 7e",S:"2068ec",T:"02 1d",U:"0ce2",V:"09db2",W:"0cae2",X:"0e 2c",Y:"072 7d",Z:"02ce",1:"31d ce",2:"0286ce",3:"02ec 87",4:"068 2e","-":"68"};function ss(i,e,t,n,s,r,a,o){let c=[],l=a/4,d=o/e.length;for(let u=0;u<e.length;u++)if(rd[e[u]])for(let p of rd[e[u]].split(" ")){let f=Array.from(p,m=>{let x=parseInt(m,16);return new fe(n-o/2+(u+.16+.34*(x%3))*d,s+(2-Math.floor(x/3))*l)});for(let m=1;m<f.length;m++){let x=f[m-1],g=f[m],_=g.clone().sub(x).normalize().multiplyScalar(.064*a),y=new fe(-_.y,_.x),h=x.clone().sub(_),b=g.clone().add(_);c.push(new $t([h.clone().sub(y),b.clone().sub(y),b.add(y),h.add(y)]))}}return c.length?rs(i,e,t,c,r,.022,1):null}function ad(i){let e=dt(i,"fc_mainboard"),t=dt(e,"thermal_heatsink_al"),n=dt(i,"snap_battery_pack"),s=dt(i,"downward_optical_flow"),r=dt(i,"gimbal_yoke"),a=dt(r,"camera_head",55,0,22.5),o=Fe("Jade Solder Mask",3108178,.09,.52),c=Fe("Silkscreen",15003608,.02,.65),l=Fe("Epoxy Package",2238e3,.1,.48),d=Fe("RF Shield",13948892,.34,.34),u=Fe("Lens Barrel",3027260,.28,.38),p=Fe("Carbon Ink",1908533,.02,.65),f=Fe("Immersion Gold",14069332,.52,.34),m=Fe("Covered Copper",4949864,.08,.52),x=Fe("JST Housing",16776690,.02,.6),g=Fe("Black Oxide",1382694,.14,.48),_=Fe("Polyimide FFC",13994291,.24,.42),y=Fe("Gimbal Yoke",12502220,.18,.46),h=Fe("Camera Grey",13883615,.14,.42),b=Fe("Brushed Aluminium",10923705,.56,.3),A=Fe("Al 6061-T6 Heatsink",13095132,.72,.26),S=Fe("Silicone TIM Pad",3900150,.02,.62),C=Fe("Optical Coating",1977433,.26,.12),F=Fe("Lens Glint",11390975,.12,.2),w=Fe("Battery Polymer",8883609,.14,.49);Ve(n,"Cell case",w,-33,0,16.2,57,32,13.6,2.4),rs(n,"Printed stock",Fe("Label Paper",16447725,0,.72),hl(-30,0,47.9,27.8,2.2),23.02,.055),qc(n,"Battery mark",p,-17,1.55,23.08,17),ss(n,"INTELLIGENT",p,-38.5,5.6,23.08,1.9,18.2),ss(n,"FLIGHT BATTERY",p,-38.5,1.46,23.08,1.9,22.8),Ve(n,"Separator",b,-38.5,-2.6,23.1,23.6,.18,.034),ss(n,"LI-ION 2S 1435MAH",u,-38.5,-11.4,23.08,.98,22.2);let M=Fe("Warning",16040006,.02,.5);for(let Y=0;Y<4;Y++){let de=-31-Y*5.5;rs(n,"Warning triangle",M,new $t([new fe(de-1.9,-9.4),new fe(de,-6.2),new fe(de+1.9,-9.4)]),23.08,.032),Ve(n,"Alert mark",l,de,-7.77,23.13,.29,1.1,.04),ut(n,"Alert dot",l,de,-8.82,23.13,.17,.04,10),ut(n,"Charge indicator "+(Y+1),Y===0?u:Fe("Battery LED",3462041,.05,.3,{emissive:366185,emissiveIntensity:.6}),-57.7,-5+Y*3.2,23.07,.8,.11,18),Ve(n,"Contact "+(Y+1),f,-4.44,-5.7+Y*3.8,16,.16,2.1,4.4,.05)}ut(n,"State of charge button",l,-57.7,9,23.09,1.66,.16,24),ut(n,"Button cap",u,-57.7,9,23.22,1.12,.12,20),Ve(n,"Release latch",u,-61.59,0,16.7,.31,10,3.9,.14);for(let Y=-1;Y<=1;Y++)Ve(n,"Grip ridge",b,-61.81,0,16.7+Y*.8,.16,7,.23,.06);let D=hl(7,0,66,41,3);for(let Y of[-23,37])for(let de of[-17.5,17.5]){D.holes.push(new Dn().absarc(Y,de,.91,0,Math.PI*2)),xt(e,"Plated pad",f,Y,de,26.645,.91,1.83,.09,22),ut(e,"Standoff screw",b,Y,de,26.87,1.3,.36,20);for(let he=0;he<2;he++)Ve(e,"Cross recess",u,Y,de,27.07,1.6,.21,.04).rotation.z=he*Math.PI/2+.32}rs(e,"FR-4 laminate",o,D,25.2,1.4,9);let N=26.6,W=[],X=[];function $(Y,de,he,O,V){let pe=new fe(Y,de),Ae=new fe(he,O),be=Ae.clone().sub(pe).normalize(),Re=new fe(-be.y*V,be.x*V);W.push(new $t([pe.clone().sub(Re),Ae.clone().sub(Re),Ae.add(Re),pe.add(Re)]))}for(let Y of[-1,1])for(let de of[-1,1])for(let he=0;he<4;he++){let O=(7.1+he*.84)*Y,V=7+(16+he*.77)*de,pe=O+Y*2.3;$(7+de*4,O,V,O,.085),$(V,O,V+de*2.3,pe,.085),$(V+de*2.3,pe,V+de*5.1,pe,.085),X.push(new $t().absarc(V+de*5.1,pe,.24,0,2*Math.PI))}rs(e,"ESC signal traces",m,W,N,.014,2),rs(e,"Probe vias",f,X,N+.014,.018,4),Ve(e,"SoC RF shield",d,14,-3,27.6,16,16,2,.49),Ve(e,"IMU",l,-4,11,27.1,4.4,4.4,1,.28),ut(e,"Package index",c,-2.7,9.7,27.62,.29,.04,10);let k=hl(-4,11,7.4,7.4,.8);k.holes.push(hl(-4,11,7.05,7.05,.65)),rs(e,"Inertial outline",c,k,N,.028),ss(e,"IMU",c,-4,16.36,N+.016,1.49,4.8),Ve(e,"Transceiver",l,-14,-2,27.19,5.4,5.4,1.18,.28),ss(e,"RF",c,-14,-6.4,N+.016,1.3,2.9);let B=[[-16.7,-2,26.8],[-17.8,-2,26.8]];for(let Y=0;Y<6;Y++)B.push([-18.1-Y*1.18,-2+Math.cos(Y*Math.PI)*2.4,26.8]);Xc(e,"Meander antenna",f,B,.2),Ve(e,"Crystal oscillator",b,20.3,11,27.08,4.4,2.2,.96,.43);let q=[Fe("Phase A",15423043),Fe("Phase B",16171849),g],te=0;for(let Y of[1,-1])for(let de of[1,-1]){let he=7+Y*26.35,O=de*17,V=7+Y*19.4,pe=dt(e,"ESC_"+ ++te);Ve(pe,"Socket",x,he,O,27.4,3.38,6.08,1.6,.24),Ve(pe,"Header notch",d,he,de*18.58,28.23,2.9,.38,.09),Ve(pe,"Gate driver",l,V,de*18.1,27.01,3.6,2.1,.82,.12);for(let Ae=-1;Ae<=1;Ae++){Ve(pe,"MOSFET",l,V+Ae*3.2,de*13.92,27.04,2.4,2.1,.88,.11);let be=he+Ae*.63;Ve(pe,"Terminal",f,be,de*20.05,27.45,.42,.21,.58,.04),Xc(pe,"Phase "+(Ae+2),q[Ae+1],[[be,de*20.1,27.46],[be,de*21.1,27.51],[be-Y*.35,de*21.62,26.97],[be-Y*1.13,de*21.66,23],[be-Y*2.6,de*22.08,14.55]],.204)}ss(pe,"M"+te,c,he,de*10.8,N+.012,1.42,3.2)}let ce=Fe("Ceramic Cap",11638384);for(let[Y,de,he]of[[-6,-9,5],[-5,1,4],[8,13.2,4],[6.7,16,5],[24,-6,4],[23,7,4],[-21,6,4]])for(let O=0;O<he;O++){let V=Y+O*2.05;Ve(e,"SMD lands",b,V,de,26.71,1.65,.93,.22),Ve(e,"Passive",O%3?ce:l,V,de,26.95,1,.84,.3)}Ve(e,"ZIF connector",u,37.4,0,27.1,2.8,10.8,1,.24),Ve(e,"Latch",d,36.56,0,27.72,.56,10,.24,.075),Ve(e,"Camera ribbon",_,40.73,0,27.21,3.86,8,.19,.077);for(let Y=0;Y<12;Y++)Ve(e,"Contact finger",f,42.01,-3.52+.64*Y,27.325,1.19,.34,.04);ss(e,"CAM",c,34,7.5,N+.012,1.31,5.1),Ve(t,"Thermal interface pad",S,14,-3,28.91,15.2,15.2,.5,.12),Ve(t,"Al 6061-T6 base plate",A,11.5,-1.5,29.85,24,20.4,1.3,.28);for(let Y=-4;Y<=4;Y++)Ve(t,`Cooling fin ${Y+5}`,A,11.5,-1.5+Y*2.25,32.15,23,.82,3.3,.14);for(let Y of[1.5,21.5])for(let de of[-10,7])ut(t,"Heatsink screw",d,Y,de,30.65,.85,.35,16);let xe=Fe("Optical PCB",2112825,.1,.52);Ve(s,"Range PCB",xe,34,0,6.6,8.8,17.2,3.2,.45);for(let Y of[-1,1]){Ve(s,Y<0?"Emitter":"Receiver",g,34,3.6*Y,8.49,4,3.4,.58,.18),ut(s,"Optical well",C,34,3.6*Y,8.89,1.13,.22,24),ut(s,"Filter",b,34,3.6*Y,9.02,.71,.057,18);for(let de of[-2.8,2.8])ut(s,"Ground pad",f,34+de,7.2*Y,8.249,.46,.1,12)}Ve(s,"Flex tail",_,37.22,0,8.36,1.78,6,.32,.11),xt(s,"Belly bezel",u,34,0,4,1.9,2.39,2,42),ut(s,"Belly window",C,34,0,4.09,1.88,1.82,36),Ve(r,"Yoke crossbar",y,48.6,0,32.4,4.8,24.8,3.6,.78);for(let Y of[-1,1])Ve(r,"Yoke cheek",y,52,13.5*Y,24,10,2.2,19.2,.68),ut(r,"Tilt spindle",u,55,11.98*Y,22.5,2.76,.9,32).rotation.x=Math.PI/2,ut(r,"Tilt actuator",u,55,15.7*Y,22.5,4.3,2.2,48).rotation.x=Math.PI/2,xt(r,"Anodised trim",b,55,16.86*Y,22.5,2.86,3.12,.12,42).rotation.x=Math.PI/2,ut(r,"Pivot fastener",d,55,16.89*Y,22.5,.89,.18,16).rotation.x=Math.PI/2;Ve(a,"Optical housing",h,-.79,0,0,12.02,22.8,14.8,3.4),Ve(a,"Lens mask",u,6.11,0,0,1.78,20.7,14,.81);let Te=dt(a,"Objective",7,0,0);return Te.rotation.y=Math.PI/2,xt(Te,"Barrel",g,0,0,1.08,5.43,6.2,2.16),xt(Te,"Filter trim",b,0,0,2.195,5.48,5.68,.07),xt(Te,"Coated rim",u,0,0,.99,4.67,5.43,1.98),ut(Te,"Front element",C,0,0,.93,4.67,1.86),ut(Te,"Iris",Fe("Iris Indigo",1120303,.18,.21),0,0,1.89,3.15,.06),ut(Te,"Pupil",g,0,0,1.95,1.53,.06),Wc(Te,"Catchlight",F,-1.9,1.74,2.02,.67).scale.z=.23,Wc(Te,"Catchlight dot",x,1.41,-1.21,2.05,.27).scale.z=.35,{board:e,heatsink:t,battery:n,sensor:s,gimbal:r,head:a}}var oi=Math.PI*2,yn=oi/360,fl=[["FL",36,55,-1,24],["FR",36,-55,1,144],["RL",-36,55,1,156],["RR",-36,-55,-1,36]],jr=26.4,ai=25.2;function Yc(i,e,t){let n=new nt;return n.setAttribute("position",new qe(i,3)),n.setIndex(e),t?n.setAttribute("normal",new qe(t,3)):n.computeVertexNormals(),n}function as(i,e=96,t=oi,n=0){let s=[],r=[],a=[];for(let o=0;o<i.length;o++){let[c,l]=i[o],[d,u]=i[(o+1)%i.length],p=Math.hypot(d-c,u-l)||1,f=(u-l)/p,m=(c-d)/p;for(let x=0;x<=e;x++){let g=n+t*x/e,_=Math.cos(g),y=Math.sin(g),h=s.length/3;s.push(c*_,c*y,l,d*_,d*y,u),r.push(f*_,f*y,m,f*_,f*y,m),x<e&&a.push(h,h+2,h+1,h+1,h+2,h+3)}}if(t<oi-1e-6)for(let o of[0,1]){let c=n+o*t,l=Math.cos(c),d=Math.sin(c),u=s.length/3,p=o?1:-1;for(let[f,m]of i)s.push(f*l,f*d,m),r.push(-p*d,p*l,0);for(let f=1;f<i.length-1;f++)a.push(u,u+f+o,u+f+1-o)}return Yc(s,a,r)}function dl(i,e,t,n,s,r,a=0){return as([[i,t],[e,t],[e,n],[i,n]],r,s*yn,a*yn)}function od(i){let e=[],t=[],s=[[3.8,1.35,0,1.04,24],[5,2.22,.05,1.02,22],[7,2.96,.14,.98,20],[9.5,3.48,.24,.94,18.2],[12,3.74,.3,.89,16.6],[14.5,3.78,.32,.84,15.2],[17,3.6,.3,.78,14],[19.5,3.24,.24,.7,13],[21.8,2.74,.16,.61,12.2],[23.5,2.15,.08,.52,11.6],[24.5,1.62,.04,.43,11.2],[25.02,1.05,.01,.34,10.9],[25.17,.45,0,.24,10.8]];for(let[a,o,c,l,d]of s){let u=d*yn*i;for(let p=0;p<16;p++){let f=p*oi/16,m=Math.cos(f),x=o*m+i*c,g=l*(.5*Math.sin(f)*(1+.24*m*i)+.14*(1-m*m)),_=x*Math.cos(u)-g*Math.sin(u),y=x*Math.sin(u)+g*Math.cos(u),h=Math.sqrt(Math.max(1,ai*ai-_*_))-.005,b=Math.min(a,h);e.push(b,_,y)}}let r=e.length/3;e.push(3.8,0,0,ai,0,0);for(let a=0;a<16;a++){let o=(a+1)%16,c=r-16;t.push(r,o,a,r+1,c+a,c+o);for(let l=0;l<c;l+=16)t.push(l+a,l+o,l+a+16,l+a+16,l+o,l+o+16)}return Yc(e,t)}function Xg(){let i=[],e=[],r=o=>{let c=o*8*oi,l=d=>Math.sign(d)*Math.pow(Math.abs(d),.42);return new L(2.94+2.59*o,.806*l(Math.cos(c)),3.62+1.94*l(Math.sin(c)))};for(let o=0;o<=112;o++){let c=o/112,l=r(c),d=r(c+1e-4).sub(r(c-1e-4)).normalize(),u=new L(1,0,0).cross(d).normalize(),p=d.clone().cross(u);for(let f=0;f<6;f++){let m=f*oi/6,x=l.clone().addScaledVector(u,.15*Math.cos(m)).addScaledVector(p,.15*Math.sin(m));if(i.push(x.x,x.y,x.z),o<112){let g=o*6+f,_=o*6+(f+1)%6;e.push(g,_,g+6,_,_+6,g+6)}}}let a=112*6;for(let o=1;o<5;o++)e.push(0,o+1,o,a,a+o,a+o+1);return Yc(i,e)}function ul(i,e,t,n,s,r){let a=dt(i,e),o=t*55,c=n?27.32:7.22,l=1.45,d=c+l/2;for(let u of[36,-36]){let p=dt(a,`${e}_${u>0?"F":"R"}`,u,o,0);xt(p,"Outer mesh bezel",s,0,0,d,27.55,29.55,l,64),xt(p,"Mid concentric rib",s,0,0,d+(n?.25:-.15),16.4,17.5,1.05,48);let f=n?6.2:8.8,m=n?7.4:10;xt(p,"Inner safety ring",s,0,0,d+(n?.42:-.25),f,m,1.05,36);let x=n?8:6,g=27.6-m+.4,_=(27.6+m)/2;for(let b=0;b<x;b++){let A=b*oi/x+(n?Math.PI/8:0),S=Ve(p,`Lattice spoke ${b+1}`,s,_*Math.cos(A),_*Math.sin(A),d+(n?.22:-.14),g,.95,1.1,.22);S.rotation.z=A}let y=u>0,h=n?[t*55,t*125,t*90]:y?[t*28,t*64]:[t*116,t*152];for(let b=0;b<h.length;b++){let A=h[b]*yn,S=n?26.6:9.45,C=dl(30.12,31.02,S-1,S+1,12,6,h[b]-6);pt(p,`Quick-release tang ${b+1}`,C,r);let F=n?c+1.05:c+.42,w=Ve(p,`Tang bridge ${b+1}`,r,29.88*Math.cos(A),29.88*Math.sin(A),F,1.55,3,.75,.16);w.rotation.z=A}}for(let u of[-7.5,7.5])Ve(a,"Guard pair tie bridge",s,0,o+u,d,15.8,2.2,1.3,.25);return Ve(a,"Release thumb tab",r,0,t*82.8,d,12,2.4,1.4,.3),a}function ld(i,e){let t=Fe("Guard PA-CF Frame",11975362,.07,.5),n=Fe("Duct Bellmouth Liner",8817814,.08,.52),s=Fe("Guard Reveal",7567748,.1,.58),r=Fe("Rotation Print",3883086,.03,.55),a=Fe("Rotor Anodised Bell",4935773,.44,.38),o=Fe("Rotor Inner",2106417,.28,.48),c=Fe("Hub Graphite",3553603,.22,.52),l=Fe("Propeller PA6-CF",2961980,.16,.42),d=Fe("Prop Tip Safety Accent",16096779,.06,.45),u=Fe("Motor Bright Steel",13028822,.5,.32),p=Fe("North Magnet",14436663,.12,.44),f=Fe("South Magnet",4417464,.12,.44),m=Fe("Coil Enamel",9521445,.12,.48),x=Fe("Pultruded CFRP Rim Band",1975084,.22,.34),g=Fe("TPU 95A Impact Bumper",2435120,.04,.78),_=Fe("TPU Impact Chevron",15357964,.05,.55),y=Fe("Quick-Release PA12 Mesh",10134192,.08,.48),h=Fe("Quick-Release Clip Latch",3883602,.12,.52),b=as([[26.58,9],[28.28,9],[28.6,9.32],[28.6,24.4],[29.6,24.4],[29.8,24.6],[29.8,26.76],[29.56,27],[26.72,27],[26.58,26.86]],128),A=as([[26.55,9.18],[26.408,12.2],[26.408,24.6],[26.64,26.86],[26.58,26.86],[26.58,9]],128),S=as([[1.67,8.4],[4.6,8.4],[6.9,10.4],[7.3,12.8],[7.1,13],[1.67,13]],48),C=as([[7.31,.6],[7.68,.6],[7.8,.72],[7.8,6.75],[7.55,7],[6.3,7],[6.3,6.45],[7.31,6.45]],72),F=dl(4.04,6.3,6.45,7,24,4),w=dl(6.64,7.3,1.04,6.42,27.1,8),M=[od(-1),od(1)],D=Xg(),N=new $t;N.moveTo(-1.28,0),N.lineTo(1.28,0),N.lineTo(0,3.04),N.closePath();let W=new Sn(N,{depth:.05,steps:1,bevelEnabled:!1}),X=dl(27.94,28.26,27.015,27.065,40,20),$=as([[28.68,22.25],[29.68,22.25],[29.68,24.25],[28.68,24.25]],96);for(let he of[-1,1]){let O=dt(i,he===1?"Left bumper web":"Right bumper web",0,he*82.3,15.2);Ve(O,"Web",t,0,0,0,53,2.6,12.4,.62),Ve(O,"Parting line",s,0,he*1.304,3.4,47,.03,.13);for(let V of[-6,0,6])Ve(O,"Slot",r,V,he*1.24,-1.4,3.42,.24,1.32,.11)}let k=dt(i,"cf_duct_ring_inserts"),B=dt(i,"tpu_bumper_left"),q=dt(i,"tpu_bumper_right");for(let[he,O]of[[1,B],[-1,q]]){Ve(O,"TPU lateral rail",g,0,he*84.6,15.2,50.5,1.7,9.6,.45);for(let V=-20;V<=20;V+=5)Ve(O,"TPU rib",g,V,he*85.62,15.2,1.8,.42,7.6,.14);Ve(O,"TPU impact stripe",_,0,he*85.5,18.8,44,.24,.72,.06)}let te={},ce={};for(let[he,O,V,pe,Ae]of fl){let be=Math.sign(V),Re=dt(i,he+"_duct_guard",O,V,0);pt(Re,"Rolled rim",b,t),pt(Re,"Bore",A,n),xt(Re,"Witness line",s,0,0,27.008,27.61,27.76,.016,128),xt(Re,"Lip detail",s,0,0,24.65,29.785,29.815,.104,128);let at=(90*be+20*pe)*yn;pt(Re,"Spin indication",X,r).rotation.z=(90*be-20)*yn,pt(Re,"Spin arrow",W,r,28.1*Math.cos(at),28.1*Math.sin(at),27.015).rotation.z=at+(pe<0?Math.PI:0),Ve(Re,"Saddle joint",t,-Math.sign(O),-be*29.2,16.8,7.6,3.9,10.6,.49),pt(Re,"Motor plinth",S,t);for(let ae=0;ae<3;ae++){let ye=(120*ae-be*90)*yn;Ve(Re,"Rib "+(ae+1),t,16.5*Math.cos(ye),16.5*Math.sin(ye),11.4,21,3,2.8,.46).rotation.z=ye}ce[he]=Re,pt(k,`${he}_cfrp_stiffener`,$,x,O,V,0);let Ie=be>0?B:q,re=O>0,I=be>0?re?22:98:re?-82:-158,le=as([[28.74,12.2],[30.18,12.2],[30.18,21],[28.74,21]],20,60*yn,I*yn);pt(Ie,`${he}_tpu_duct_pad`,le,g,O,V,0);let ue=dt(e,`motor_${he.toLowerCase()}`,O,V,13),ge=[];ut(ue,"Bearing plate",a,0,0,.45,7.15,.9,48),ut(ue,"Spindle",u,0,0,4.77,1.56,7.74,32),xt(ue,"Bearing race",c,0,0,1.11,1.6,2.31,.42,32);for(let ae=0;ae<9;ae++){let ye=dt(ue,`${he}_stator_${ae+1}`);ye.rotation.z=(ae*40+20)*yn;let P=Fe(`${he}_winding_${ae+1}`,13859649,.4,.36),T=pt(ye,"Copper "+(ae+1),D,P);T.userData.phase=ae%3,ge.push(T),Ve(ye,"Insulator",m,4.24,0,3.62,2.92,1.31,3.58,.33),Ve(ye,"Pole shoe",u,5.99,0,3.62,.58,2.92,4.98,.125),Ve(ye,"Lamination",u,2.15,0,3.62,1.26,.96,3.24,.12)}let oe=dt(ue,`bell_${he.toLowerCase()}`);pt(oe,"Bell skirt",C,a),xt(oe,"Drive plate",a,0,0,6.725,1.64,4.04,.55,48),xt(oe,"Bushing",o,0,0,6.13,1.64,2.05,.64,32),xt(oe,"Lower bead",o,0,0,.82,7.3,7.32,.4,72),xt(oe,"Edge accent",u,0,0,7.008,7.19,7.29,.016,72);for(let ae=0;ae<6;ae++)pt(oe,"Cooling web "+(ae+1),F,a).rotation.z=(ae*60+44)*yn;for(let ae=0;ae<12;ae++){let ye=pt(oe,(ae%2?"S_":"N_")+(ae+1),w,ae%2?f:p);ye.rotation.z=(ae*30+1.45)*yn,ye.userData.polarity=ae%2?"S":"N"}let Ee=dt(e,`prop_${he.toLowerCase()}`,O,V,20);Ee.rotation.z=Ae*yn,Ee.userData.park=Ae,Ee.userData.spin=pe;for(let ae=0;ae<3;ae++){let ye=pt(Ee,"Airfoil_"+(ae+1),M[(pe+1)/2],l,0,0,1.3);ye.rotation.z=ae*oi/3;let P=Ve(Ee,"TipAccent_"+(ae+1),d,0,0,1.32,1.25,.85,.4,.08),T=ae*oi/3;P.position.set(23.6*Math.cos(T),23.6*Math.sin(T),1.44),P.rotation.z=T}xt(Ee,"Spinner",c,0,0,1.4,1.64,4.35,2.8,48),ut(Ee,"Screw seat",c,0,0,2.29,1.64,1.02,32),xt(Ee,"Recess",a,0,0,2.818,3.02,3.19,.036,48),ut(Ee,"Fastener",u,0,0,2.87,1.12,.14,24);for(let ae of[0,Math.PI/2])Ve(Ee,"Cross",r,0,0,2.953,1.38,.23,.025).rotation.z=ae;te[he]={motor:ue,bell:oe,prop:Ee,coils:ge,guard:Re,x:O,y:V,hand:pe,park:Ae}}let xe=ul(e,"upper_guard_left",1,!0,y,h),Te=ul(e,"upper_guard_right",-1,!0,y,h),Y=ul(e,"lower_guard_left",1,!1,y,h),de=ul(e,"lower_guard_right",-1,!1,y,h);return{motors:te,ductGuards:ce,cfrpGroup:k,tpuLeft:B,tpuRight:q,guards:{upper_guard_left:xe,upper_guard_right:Te,lower_guard_left:Y,lower_guard_right:de}}}var Jr={gimbal_pitch_deg:{min:-90,max:60,default:0,unit:"deg"},battery_slide_mm:{min:0,max:62,default:0,unit:"mm"},upper_guard_left_lift_mm:{min:0,max:65,default:0,unit:"mm"},upper_guard_right_lift_mm:{min:0,max:65,default:0,unit:"mm"},lower_guard_left_drop_mm:{min:0,max:55,default:0,unit:"mm"},lower_guard_right_drop_mm:{min:0,max:55,default:0,unit:"mm"},hood_lift_mm:{min:0,max:80,default:0,unit:"mm"},rotor_rpm:{min:0,max:31200,default:0,unit:"RPM"},altitude_mm:{min:0,max:240,default:0,unit:"mm"}},cd={duct_guard_frame:{id:"duct_guard_frame",name:"Integrated Ducted Shroud & Chassis",zh:"\u4E00\u4F53\u5168\u5305\u6DB5\u9053\u62A4\u6868\u6846\u4E0E\u5E95\u67B6",layer:"shell",material:"PA6-CF15 / PC-ABS Hybrid",density_kg_m3:1210,youngs_modulus_gpa:8.6,yield_strength_mpa:128,mass_g:26.2,draggable:!1},upper_fuselage_hood:{id:"upper_fuselage_hood",name:"Upper Fuselage Hood",zh:"\u673A\u8EAB\u9876\u90E8\u6563\u70ED\u6574\u6D41\u7F69",layer:"shell",material:"PC-ABS (FR V0)",density_kg_m3:1150,youngs_modulus_gpa:2.5,yield_strength_mpa:62,mass_g:9.4,draggable:!0,dragHint:"Drag vertically to lift hood (0\u201380 mm)"},cf_duct_ring_inserts:{id:"cf_duct_ring_inserts",name:"Pultruded CFRP Rim Stiffener Bands (\xD74)",zh:"\u62C9\u6324\u78B3\u7EA4\u7EF4\u6DB5\u9053\u73AF\u52A0\u5F3A\u7B4B (\xD74)",layer:"shell",material:"T700 Pultruded CFRP",density_kg_m3:1580,youngs_modulus_gpa:125,yield_strength_mpa:1450,mass_g:3.6,draggable:!1},tpu_bumper_left:{id:"tpu_bumper_left",name:"TPU 95A Left Impact Bumper",zh:"\u5DE6\u4FA7 TPU 95A \u9632\u649E\u5438\u80FD\u62A4\u6761",layer:"guards",material:"TPU 95A Elastomer",density_kg_m3:1200,youngs_modulus_gpa:.048,yield_strength_mpa:38,mass_g:2.1,draggable:!1},tpu_bumper_right:{id:"tpu_bumper_right",name:"TPU 95A Right Impact Bumper",zh:"\u53F3\u4FA7 TPU 95A \u9632\u649E\u5438\u80FD\u62A4\u6761",layer:"guards",material:"TPU 95A Elastomer",density_kg_m3:1200,youngs_modulus_gpa:.048,yield_strength_mpa:38,mass_g:2.1,draggable:!1},upper_guard_left:{id:"upper_guard_left",name:"Quick-Release Upper Guard (Left)",zh:"\u5DE6\u4FA7\u5FEB\u62C6\u4E0A\u6DB5\u9053\u7F51\u7F69",layer:"guards",material:"PA12 SLS/Molded Lattice",density_kg_m3:1010,youngs_modulus_gpa:1.75,yield_strength_mpa:48,mass_g:2.1,draggable:!0,dragHint:"Drag vertically to pop open (0\u201365 mm)"},upper_guard_right:{id:"upper_guard_right",name:"Quick-Release Upper Guard (Right)",zh:"\u53F3\u4FA7\u5FEB\u62C6\u4E0A\u6DB5\u9053\u7F51\u7F69",layer:"guards",material:"PA12 SLS/Molded Lattice",density_kg_m3:1010,youngs_modulus_gpa:1.75,yield_strength_mpa:48,mass_g:2.1,draggable:!0,dragHint:"Drag vertically to pop open (0\u201365 mm)"},lower_guard_left:{id:"lower_guard_left",name:"Quick-Release Lower Guard (Left)",zh:"\u5DE6\u4FA7\u5FEB\u62C6\u4E0B\u6DB5\u9053\u7F51\u7F69",layer:"guards",material:"PA12 SLS/Molded Lattice",density_kg_m3:1010,youngs_modulus_gpa:1.75,yield_strength_mpa:48,mass_g:1.7,draggable:!0,dragHint:"Drag vertically to detach (0\u201355 mm)"},lower_guard_right:{id:"lower_guard_right",name:"Quick-Release Lower Guard (Right)",zh:"\u53F3\u4FA7\u5FEB\u62C6\u4E0B\u6DB5\u9053\u7F51\u7F69",layer:"guards",material:"PA12 SLS/Molded Lattice",density_kg_m3:1010,youngs_modulus_gpa:1.75,yield_strength_mpa:48,mass_g:1.7,draggable:!0,dragHint:"Drag vertically to detach (0\u201355 mm)"},fc_mainboard:{id:"fc_mainboard",name:"Flight Controller & 4-in-1 ESC PCB",zh:"\u98DE\u63A7\u4E3B\u63A7\u4E0E\u56DB\u5408\u4E00\u7535\u8C03\u677F",layer:"avionics",material:"FR-4 6-Layer + 2oz Cu",density_kg_m3:1850,youngs_modulus_gpa:22,yield_strength_mpa:310,mass_g:10.2,draggable:!1},thermal_heatsink_al:{id:"thermal_heatsink_al",name:"Al 6061-T6 Finned Thermal Heatsink",zh:"Al 6061-T6 \u94DD\u5408\u91D1\u9CCD\u7247\u6563\u70ED\u677F",layer:"avionics",material:"Al 6061-T6 (k = 167 W/m\xB7K)",density_kg_m3:2700,youngs_modulus_gpa:68.9,yield_strength_mpa:276,mass_g:3.1,draggable:!1},downward_optical_flow:{id:"downward_optical_flow",name:"Downward Optical Flow & ToF Module",zh:"\u4E0B\u89C6\u5149\u6D41\u4E0E\u7EA2\u5916\u6D4B\u8DDD\u6A21\u5757",layer:"avionics",material:"FR-4 + IR Optical Glass",density_kg_m3:2100,youngs_modulus_gpa:24,yield_strength_mpa:180,mass_g:2.1,draggable:!1},snap_battery_pack:{id:"snap_battery_pack",name:"Rear Snap-In Li-ion Battery (2S 1435mAh)",zh:"\u80CC\u90E8\u5361\u6263\u667A\u80FD\u9502\u7535\u6C60",layer:"battery",material:"Li-ion Pouch + PC-ABS Case",density_kg_m3:1720,youngs_modulus_gpa:2.4,yield_strength_mpa:55,mass_g:30.6,draggable:!0,dragHint:"Drag backward/forward to slide battery (0\u201362 mm)"},gimbal_yoke:{id:"gimbal_yoke",name:"Single-Axis Gimbal Yoke & Actuator",zh:"\u5355\u8F74\u673A\u68B0\u589E\u7A33\u4E91\u53F0\u652F\u67B6",layer:"gimbal",material:"Glass-Filled Nylon + Al 6061",density_kg_m3:1480,youngs_modulus_gpa:12,yield_strength_mpa:145,mass_g:4.8,draggable:!1},camera_head:{id:"camera_head",name:"4K Stabilized Camera Head (1-Axis Pitch)",zh:"4K \u5355\u8F74\u673A\u68B0\u4E91\u53F0\u76F8\u673A",layer:"gimbal",material:"PC-ABS + Optical Glass Lens",density_kg_m3:1620,youngs_modulus_gpa:4.5,yield_strength_mpa:70,mass_g:7.8,draggable:!0,dragHint:"Drag vertically to adjust pitch (-90\xB0 to +60\xB0)"},prop_fl:{id:"prop_fl",name:"FL 3-Blade Ducted Propeller (\xD850.4mm, CW)",zh:"\u5DE6\u524D 3 \u53F6\u9AD8\u5B9E\u5EA6\u6DB5\u9053\u6868 (CW)",layer:"propulsion",material:"PA6-CF20 High-Stiffness",density_kg_m3:1240,youngs_modulus_gpa:14.5,yield_strength_mpa:165,mass_g:5.7,draggable:!0,dragHint:"Drag to spin rotors & intensify airflow"},prop_fr:{id:"prop_fr",name:"FR 3-Blade Ducted Propeller (\xD850.4mm, CCW)",zh:"\u53F3\u524D 3 \u53F6\u9AD8\u5B9E\u5EA6\u6DB5\u9053\u6868 (CCW)",layer:"propulsion",material:"PA6-CF20 High-Stiffness",density_kg_m3:1240,youngs_modulus_gpa:14.5,yield_strength_mpa:165,mass_g:5.7,draggable:!0,dragHint:"Drag to spin rotors & intensify airflow"},prop_rl:{id:"prop_rl",name:"RL 3-Blade Ducted Propeller (\xD850.4mm, CCW)",zh:"\u5DE6\u540E 3 \u53F6\u9AD8\u5B9E\u5EA6\u6DB5\u9053\u6868 (CCW)",layer:"propulsion",material:"PA6-CF20 High-Stiffness",density_kg_m3:1240,youngs_modulus_gpa:14.5,yield_strength_mpa:165,mass_g:5.7,draggable:!0,dragHint:"Drag to spin rotors & intensify airflow"},prop_rr:{id:"prop_rr",name:"RR 3-Blade Ducted Propeller (\xD850.4mm, CW)",zh:"\u53F3\u540E 3 \u53F6\u9AD8\u5B9E\u5EA6\u6DB5\u9053\u6868 (CW)",layer:"propulsion",material:"PA6-CF20 High-Stiffness",density_kg_m3:1240,youngs_modulus_gpa:14.5,yield_strength_mpa:165,mass_g:5.7,draggable:!0,dragHint:"Drag to spin rotors & intensify airflow"}};function $g(i){let e=dt(i,"palm_landing_pad"),t=Fe("Saddle Vegetable Tan Leather",11568224,.02,.84);pt(e,"Rolled leather pad",td([[0,0],[86.5,0],[87.4,.4],[88.6,3.8],[88.8,5.4],[88.5,6.4],[87.4,7.8],[85.8,8.7],[84.6,9],[0,9]],144),t);let s=Fe("Burnished Rim",7754041,0,.76);xt(e,"Welt",s,0,0,1.5,86.8,87.8,.45,128);for(let a of[22,46,68])xt(e,"Pressed groove",Fe("Pressed Leather",10054985,0,.8),0,0,9.015,a-.25,a+.16,.04,128);let r=Array.from({length:180},(a,o)=>{let c=Math.PI*2*o/180;return new Ht(.115,.115,1.35,5).translate(79,0,9.045).rotateZ(c)});return pt(e,"Linen stitches",Ws(r),Fe("Linen Thread",15059878,0,.7)),e}function hd(){return{revision:1,updated_by:"init",interaction_mode:"orbit",show_avatar_skeleton:!1,show_telemetry_overlay:!0,show_aero_field:!1,show_fea_overlay:!1,show_labels:!1,exploded_ratio:0,selected_part_id:null,body_pos_mm:[0,0,0],body_euler_deg:[0,0,0],joints:{gimbal_pitch_deg:0,battery_slide_mm:0,upper_guard_left_lift_mm:0,upper_guard_right_lift_mm:0,lower_guard_left_drop_mm:0,lower_guard_right_drop_mm:0,hood_lift_mm:0,rotor_rpm:0,rotor_phase_rad:0},impact_wall_visible:!1,impact_wall_y_mm:-145,impact_compression_ratio:0,layers:{shell:!0,guards:!0,propulsion:!0,avionics:!0,battery:!0,gimbal:!0,pad:!0}}}function ud(){let i=new ht;i.name="dji_neo_world";let e=$g(i),t=dt(i,"root_airframe",0,0,9),n=dt(t,"duct_guard_frame"),{shell:s,tray:r}=sd(n,t),a=ad(t),o=ld(n,t);Vt(n,{partId:"duct_guard_frame",layer:"shell",dragRole:"body"}),Vt(r,{partId:"duct_guard_frame",layer:"shell",dragRole:"body"}),Vt(o.cfrpGroup,{partId:"cf_duct_ring_inserts",layer:"shell",dragRole:"body"}),Vt(o.tpuLeft,{partId:"tpu_bumper_left",layer:"guards",dragRole:"body"}),Vt(o.tpuRight,{partId:"tpu_bumper_right",layer:"guards",dragRole:"body"}),Vt(s,{partId:"upper_fuselage_hood",layer:"shell",dragRole:"hood"}),Vt(a.board,{partId:"fc_mainboard",layer:"avionics",dragRole:"body"}),Vt(a.heatsink,{partId:"thermal_heatsink_al",layer:"avionics",dragRole:"body"}),Vt(a.sensor,{partId:"downward_optical_flow",layer:"avionics",dragRole:"body"}),Vt(a.battery,{partId:"snap_battery_pack",layer:"battery",dragRole:"battery"}),Vt(a.gimbal,{partId:"gimbal_yoke",layer:"gimbal",dragRole:"body"}),Vt(a.head,{partId:"camera_head",layer:"gimbal",dragRole:"gimbal"}),Vt(o.guards.upper_guard_left,{partId:"upper_guard_left",layer:"guards",dragRole:"upper_guard_left"}),Vt(o.guards.upper_guard_right,{partId:"upper_guard_right",layer:"guards",dragRole:"upper_guard_right"}),Vt(o.guards.lower_guard_left,{partId:"lower_guard_left",layer:"guards",dragRole:"lower_guard_left"}),Vt(o.guards.lower_guard_right,{partId:"lower_guard_right",layer:"guards",dragRole:"lower_guard_right"});for(let[p,f]of Object.entries(o.motors)){let m=`prop_${p.toLowerCase()}`;Vt(f.motor,{partId:m,layer:"propulsion",dragRole:"prop",rotorId:p}),Vt(f.prop,{partId:m,layer:"propulsion",dragRole:"prop",rotorId:p})}let c={},l=(p,f)=>new vt({color:p,transparent:!0,opacity:f,depthWrite:!1,side:Ut});for(let[p,f]of Object.entries(o.motors)){let m=new ht;m.name=`blur_${p.toLowerCase()}`,m.position.set(f.x,f.y,21.3);let x=new $e(new bi(4.4,ai-.1,64),l(3883602,.24)),g=new $e(new bi(ai-1.3,ai-.15,64),l(16096779,.42));g.position.z=.05,m.add(x,g),m.visible=!1,t.add(m),c[p]=m}let d={body:t,duct_guard_frame:n,upper_fuselage_hood:s,cf_duct_ring_inserts:o.cfrpGroup,tpu_bumper_left:o.tpuLeft,tpu_bumper_right:o.tpuRight,upper_guard_left:o.guards.upper_guard_left,upper_guard_right:o.guards.upper_guard_right,lower_guard_left:o.guards.lower_guard_left,lower_guard_right:o.guards.lower_guard_right,fc_mainboard:a.board,thermal_heatsink_al:a.heatsink,downward_optical_flow:a.sensor,snap_battery_pack:a.battery,gimbal_yoke:a.gimbal,camera_head:a.head,prop_fl:o.motors.FL.prop,prop_fr:o.motors.FR.prop,prop_rl:o.motors.RL.prop,prop_rr:o.motors.RR.prop};return{world:i,pad:e,craft:t,frame:n,shell:s,tray:r,...a,...o,propBlurs:c,partRoots:d,anchorPoints:{body:[0,0,22],camera_head:[60,0,22.5],snap_battery_pack:[-61.6,0,16.5],upper_guard_left:[0,55,29],upper_guard_right:[0,-55,29],lower_guard_left:[0,55,8],lower_guard_right:[0,-55,8],prop_fl:[36,55,22],prop_fr:[36,-55,22],prop_rl:[-36,55,22],prop_rr:[-36,-55,22],upper_fuselage_hood:[0,0,44],fc_mainboard:[8,0,27],thermal_heatsink_al:[12,-1.5,33],downward_optical_flow:[34,0,6.6]}}}function os(i,e){let t=Wn.clamp(e.exploded_ratio,0,1),n=e.joints,s=Math.PI/180,r=Math.max(n.lower_guard_left_drop_mm,n.lower_guard_right_drop_mm,t*38),a=e.layers.pad?9:0,o=e.body_pos_mm[2]<r?Math.max(0,r-6):0,c=e.body_pos_mm[0],l=e.body_pos_mm[1],d=a+Math.max(0,e.body_pos_mm[2])+o+t*32;i.craft.position.set(c,l,d);let u=Wn.clamp(e.impact_compression_ratio||0,0,1);i.tpuRight.position.y=u*.55,i.craft.rotation.set(e.body_euler_deg[0]*s,e.body_euler_deg[1]*s,e.body_euler_deg[2]*s,"ZYX");let p=Math.min(80,n.hood_lift_mm+t*76);i.shell.position.set(-4*(p/80),0,p),i.board.position.set(0,0,t*44),i.heatsink.position.set(0,0,t*18),i.sensor.position.set(0,0,-t*26);let f=Math.min(62,n.battery_slide_mm+t*58);i.battery.position.set(-f,0,0),i.gimbal.position.set(t*34,0,0);let m=Wn.clamp(n.gimbal_pitch_deg,-90,60);i.head.rotation.set(0,-m*s,0);let x=Math.min(65,n.upper_guard_left_lift_mm+t*54),g=Math.min(65,n.upper_guard_right_lift_mm+t*54),_=Math.min(55,n.lower_guard_left_drop_mm+t*38),y=Math.min(55,n.lower_guard_right_drop_mm+t*38);i.guards.upper_guard_left.position.set(0,t*8,x),i.guards.upper_guard_right.position.set(0,-t*8,g),i.guards.lower_guard_left.position.set(0,t*8,-_),i.guards.lower_guard_right.position.set(0,-t*8,-y),i.cfrpGroup.position.set(0,0,t*14),i.tpuLeft.position.set(0,t*14,0),i.tpuRight.position.set(0,-t*14+u*.55,0);let h=Math.max(0,n.rotor_rpm),b=h>6500;for(let[S,C]of Object.entries(i.motors)){let F=13+t*20,w=20+t*38;C.motor.position.set(C.x,C.y,F),C.prop.position.set(C.x,C.y,w);let M=C.park*s+n.rotor_phase_rad*C.hand;C.prop.rotation.z=M,C.bell.rotation.z=M;let D=i.propBlurs[S];D.position.set(C.x,C.y,w+1.3),D.rotation.z=M*1.7,D.visible=b&&e.layers.propulsion;for(let N of C.prop.children)(N.name.startsWith("Airfoil_")||N.name.startsWith("TipAccent_"))&&(N.visible=!b||h<16e3)}let A=e.layers;i.frame.visible=A.shell,i.shell.visible=A.shell,i.cfrpGroup.visible=A.shell,i.tpuLeft.visible=A.guards,i.tpuRight.visible=A.guards,i.guards.upper_guard_left.visible=A.guards,i.guards.upper_guard_right.visible=A.guards,i.guards.lower_guard_left.visible=A.guards,i.guards.lower_guard_right.visible=A.guards,i.board.visible=A.avionics,i.sensor.visible=A.avionics,i.battery.visible=A.battery,i.gimbal.visible=A.gimbal,i.pad.visible=A.pad;for(let S of Object.values(i.motors))S.motor.visible=A.propulsion,S.prop.visible=A.propulsion;i.world.updateMatrixWorld(!0)}function $s(i,e,t){return Math.min(t,Math.max(e,i))}function qg(){let i={t_s:[],z_m:[],gimbal_deg:[],roll_deg:[],motor_pct:[]};for(let n=0;n<=100;n++){let s=n/100*5,r=$s(s/2,0,1),o=.005+.4955*(r*r*r*(10+r*(6*r-15))),c=s<2.2?0:-30*(1-Math.exp(-(s-2.2)/.045)),l=s<.3?35+18*Math.sin(s/.3*Math.PI):34.5-6.5*Math.exp(-s*1.4);i.t_s.push(Number(s.toFixed(2))),i.z_m.push(Number(o.toFixed(4))),i.gimbal_deg.push(Number(c.toFixed(2))),i.roll_deg.push(Number((.4*Math.sin(s*3.1)*Math.exp(-s*.6)).toFixed(2))),i.motor_pct.push(Number(l.toFixed(1)))}let e={t_s:[],wind_ms:[],pos_err_mm:[],roll_deg:[],motor_pct:[]};for(let n=0;n<=120;n++){let s=n/120*10,r=0;s>=1&&s<5?r=4*(1-Math.exp(-(s-1)/.18)):s>=5&&(r=6.5+1.05*Math.sin((s-5)*2.4)*Math.cos((s-5)*.9));let a=14.47*Math.pow(r/6.5,1.85),o=s<1?.4:s<5?10.4+3.2*Math.exp(-(s-1)*2.2):9+5.8*Math.abs(Math.sin((s-5)*2.1)),c=31.2+7.65*Math.pow(r/6.5,1.6);e.t_s.push(Number(s.toFixed(2))),e.wind_ms.push(Number(r.toFixed(2))),e.pos_err_mm.push(Number(o.toFixed(1))),e.roll_deg.push(Number(a.toFixed(2))),e.motor_pct.push(Number(c.toFixed(1)))}let t={t_s:[],y_mm:[],vy_ms:[],tilt_deg:[],z_m:[],motor_pct:[]};for(let n=0;n<=105;n++){let s=n/105*3.5,r=0,a=0,o=0,c=1,l=33;if(s<.5){let d=s/.5;r=-59.5*d,a=-3.633*Math.sin(d*Math.PI*.5),o=15.5*Math.sin(d*Math.PI),l=36+12*d}else{let d=s-.5;r=-59.5*Math.exp(-3.1*d)*Math.cos(d*4.4),a=1.897*Math.exp(-3.4*d)*Math.cos(d*4.1),o=-34.83*Math.exp(-2.9*d)*Math.cos(d*5.2),c=1-.002*Math.exp(-4*d)*Math.sin(d*6),l=33.5+32*Math.exp(-3.6*d)}t.t_s.push(Number(s.toFixed(3))),t.y_mm.push(Number(r.toFixed(1))),t.vy_ms.push(Number(a.toFixed(3))),t.tilt_deg.push(Number(o.toFixed(2))),t.z_m.push(Number(c.toFixed(4))),t.motor_pct.push(Number(l.toFixed(1)))}return{palm_takeoff:i,crosswind_hover:e,wall_bounce_recovery:t}}var Zc={loadedFromFile:!1,schema_version:"1.1-fallback",auw_kg:.135,nominal_auw_g:132.3,tip_clearance_mm:1.2,aero:{hover_rpm:19869,max_rpm:32e3,hover_total_thrust_n:1.3239,hover_power_ducted_w:12.263,hover_power_bare_w:15.634,duct_thrust_share_pct:45.82,equal_power_aug_hover_pct:17.86,equal_power_aug_peak_pct:18.35,hover_power_saving_pct:21.56,max_thrust_32k_ducted_n:3.5324,max_power_32k_ducted_w:52,max_thrust_32k_bare_n:3.7661,max_power_32k_bare_w:73.35,max_twr_ducted:2.668,fom_ducted:.8882,fom_bare:.6967,hover_vi_ms:13.08,hover_dp_rotor_pa:92.4,hover_dp_lip_pa:-183.3,rpm_curve:Array.from({length:25},(i,e)=>{let t=8e3+e*1e3,n=Math.pow(t/19869.2,2),s=Math.pow(t/19869.2,3);return{rpm:t,ducted_thrust_n:Number((1.3237*n*(.985+.043*(t/32e3))).toFixed(3)),bare_thrust_n:Number((1.415*n*(.98+.045*(t/32e3))).toFixed(3)),ducted_power_w:Number((12.263*s*1.015).toFixed(2)),bare_power_w:Number((17.05*s*1.028).toFixed(2))}})},control:{step_gust_ms:4,steady_pos_err_4ms_mm:10.4,beaufort4_mean_ms:6.5,rms_pos_err_6p5ms_mm:9,peak_pos_err_6p5ms_mm:15.2,peak_roll_6p5ms_deg:14.47,peak_motor_pct_6p5ms:38.85,wind_overload_threshold_ms:7.9,wall_impact_v_ms:4,wall_peak_force_n:260.1,wall_contact_ms:4.5,wall_rebound_vy_ms:1.897,wall_peak_tilt_deg:34.83,wall_recovery_s:1.169,wall_recovery_gate_s:1.2,palm_ge_boost_liftoff:1.434,gimbal_settle_s:.091},fea:{locked_velocity_ms:4,locked_mass_kg:.135,locked_energy_j:1.08,tip_clearance_mm:1.2,modal_f1_hz:577.92,hover_1p_hz:331.15,hover_3p_bpf_hz:993.46,modal_min_sep_pct:41.83,mesh_disp_diff_pct:2.42,revisions:{rev0_baseline:{key:"rev0_baseline",short:"Rev 0 (PC-ABS FAIL)",label:"Rev 0 \xB7 PC-ABS 1.0mm \u8584\u58C1 + 3\u7B4B",material:"PC-ABS (E=2.4 GPa, \u03C3y=55 MPa)",yield_mpa:55,vehicle_auw_g:135,radial_defl_4ms_mm:10.6,matrix_vm_4ms_mpa:161.8,cfrp_vm_4ms_mpa:0,sf_4ms:.34,contact_ms:7.32,peak_force_n:183.7,pass_at_4ms:!1},rev1_pacf:{key:"rev1_pacf",short:"Rev 1 (PA12-CF)",label:"Rev 1 \xB7 PA12-CF 1.15mm + T\u7FFC\u7F18 + 6\u7B4B",material:"PA12-CF (E=10.5 GPa, \u03C3y=102 MPa)",yield_mpa:102,vehicle_auw_g:130.8,radial_defl_4ms_mm:.73,matrix_vm_4ms_mpa:112.2,cfrp_vm_4ms_mpa:0,sf_4ms:.91,contact_ms:2.76,peak_force_n:487.3,pass_at_4ms:!1},rev2_optimized:{key:"rev2_optimized",short:"Rev 2.1 (PA12-CF+CFRP PASS)",label:"Rev 2.1 \xB7 PA12-CF + T700 CFRP \u73AF + \u76D2\u5F0F\u52A0\u5F3A + TPU 95A",material:"PA12-CF + T700 CFRP (135 GPa) + TPU 95A",yield_mpa:102,vehicle_auw_g:132.3,radial_defl_4ms_mm:.4,matrix_vm_4ms_mpa:51.4,cfrp_vm_4ms_mpa:282.4,sf_4ms:1.98,contact_ms:3.24,peak_force_n:360.4,pass_at_4ms:!0}}},trajectories:qg(),g19_parameters:[{group:"\u6574\u673A\u8D28\u91CF\u4E0E\u51E0\u4F55",name:"\u4FDD\u5B88\u4EFF\u771F\u8D77\u98DE\u8D28\u91CF (AUW)",value:"135.0 g (\u540D\u4E49\u8BBE\u8BA1 132.3 g)",source:"sim/cases.yaml \u9501\u5B9A\u57FA\u51C6",locked:!0},{group:"\u6574\u673A\u8D28\u91CF\u4E0E\u51E0\u4F55",name:"\u6DB5\u9053\u5185\u5F84 / \u6868\u53F6\u534A\u5F84",value:"R_bore = 26.40 mm / R_prop = 25.20 mm",source:"\u5355\u6E90 CAD \u51E0\u4F55\u51BB\u7ED3",locked:!0},{group:"\u6574\u673A\u8D28\u91CF\u4E0E\u51E0\u4F55",name:"\u5F84\u5411\u6868\u5C16\u5B89\u5168\u95F4\u9699",value:"1.20 mm (\u4E25\u7981\u653E\u5BBD)",source:"G19 \u5F3A\u7EA6\u675F\u9632\u6253\u6868\u95E8\u69DB",locked:!0},{group:"\u6DB5\u9053\u6C14\u52A8 BEMT",name:"\u6269\u6563\u6BD4 / \u6DB5\u9053\u9AD8\u5EA6 / \u6868\u53F6\u6570",value:"A_exit/A_throat = 1.16 \xB7 H = 18.0 mm \xB7 3 \u53F6",source:"24 \u7AD9\u8026\u5408 BEMT + Pereira \u6269\u6563\u5668",locked:!0},{group:"\u649E\u5899\u51B2\u51FB FEA",name:"\u4FA7\u5411\u649E\u5899\u901F\u5EA6\u4E0E\u52A8\u80FD",value:"v = 4.0 m/s \xB7 E = 1.080 J (\u4E25\u7981\u4E0B\u8C03)",source:"CalculiX 2.21 C3D10 \u77AC\u6001\u52A8\u529B\u5B66",locked:!0},{group:"\u672C\u6784\u6750\u6599\u5C5E\u6027",name:"PC-ABS / PA12-CF / T700 CFRP / TPU 95A",value:"E = 2.4 / 10.5 / 135 GPa \xB7 \u03C3y = 55 / 102 / 1800 MPa \xB7 TPU 22% \u8FDF\u6EDE",source:"\u5B9E\u6D4B\u5DE5\u7A0B\u6750\u6599\u5E93",locked:!0},{group:"\u6297\u98CE\u4E0E\u81EA\u7A33\u98DE\u63A7",name:"\u7535\u673A\u6EDE\u540E / \u9635\u98CE / \u6062\u590D\u95E8\u69DB",value:"\u03C4 = 18 ms \xB7 4\u7EA7\u4FA7\u98CE 6.5 m/s \xB7 \u649E\u5899\u81EA\u7A33 \u2264 1.20 s",source:"6-DoF \u56DB\u5143\u6570 SO(3) \u51E0\u4F55\u98DE\u63A7 ODE",locked:!0},{group:"\u6A21\u6001\u907F\u9891\u95E8\u69DB",name:"\u4E00\u9636\u56FA\u6709\u9891\u7387 vs \u6FC0\u52B1\u9891\u7387",value:"f1 = 577.9 Hz vs 1P 331.2 Hz / 3P 993.5 Hz (\u907F\u9891 \u2265 41.8%)",source:"CalculiX *FREQUENCY \u6A21\u6001\u6838\u9A8C",locked:!0}],claim_audit:{verdict:"PASS \xB7 \u96F6\u4F5C\u5F0A\u96F6\u6536\u7A84\u6838\u67E5\u901A\u8FC7",g13_anti_cheat_pass:!0,g19_explicit_params_pass:!0,narrowed_claims_count:0,solvers:["24-Station Coupled BEMT + Pereira Shrouded Diffuser","CalculiX CrunchiX 2.21 3D C3D10 (*STATIC + *DYNAMIC + *FREQUENCY)","6-DoF Nonlinear Quaternion ODE + SO(3) Geometric Control","Exact AABB-BVH Triangle-Triangle Clash Audit (0 Clashes)"],notes:"Rev 0 (PC-ABS) \u5728\u9501\u5B9A 4.0 m/s / 135 g \u8F7D\u8377\u4E0B\u53D1\u751F 10.60 mm \u584C\u9677\u6253\u6868 (SF=0.34 FAIL)\uFF1B\u7ECF Rev 1 (PA12-CF 6\u7B4B T \u7FFC\u7F18) \u6D88\u9664\u6253\u6868\u4F46\u5E94\u529B\u8D85\u9650 (SF=0.91)\uFF0C\u6700\u7EC8\u901A\u8FC7 Rev 2.1 (PA12-CF + T700 \u62C9\u6324\u78B3\u73AF + \u76D2\u5F0F\u52A0\u5F3A + TPU 95A \u5438\u80FD\u62A4\u6761) \u5728\u96F6\u653E\u5BBD\u7269\u7406\u8FB9\u754C\u4E0B\u5168\u9762\u6536\u655B\u8FBE\u6807\u3002"}};function fd(i){let e=structuredClone(Zc);if(!i||typeof i!="object")return e;e.loadedFromFile=!0;let t=i.aero||i.aero_summary||{},n=t.hover_ducted||{},s=t.hover_bare||{},r=t.max_point_32k_ducted||{};(n.rpm||t.hover_rpm)&&(e.aero.hover_rpm=Number(n.rpm||t.hover_rpm)),(n.total_power_w||t.hover_power_ducted_w)&&(e.aero.hover_power_ducted_w=Number(n.total_power_w||t.hover_power_ducted_w)),(s.total_power_w||t.hover_power_bare_w)&&(e.aero.hover_power_bare_w=Number(s.total_power_w||t.hover_power_bare_w)),n.duct_thrust_share_pct&&(e.aero.duct_thrust_share_pct=Number(n.duct_thrust_share_pct)),(t.equal_power_augmentation_at_hover_pct??t.duct_augmentation_pct??t.equal_power_aug_hover_pct)&&(e.aero.equal_power_aug_hover_pct=Number(t.equal_power_augmentation_at_hover_pct??t.duct_augmentation_pct??t.equal_power_aug_hover_pct)),(t.max_twr_ducted??t.max_twr)&&(e.aero.max_twr_ducted=Number(t.max_twr_ducted??t.max_twr)),r.total_thrust_n&&(e.aero.max_thrust_32k_ducted_n=Number(r.total_thrust_n)),r.total_power_w&&(e.aero.max_power_32k_ducted_w=Number(r.total_power_w)),Array.isArray(t.rpm_sweep)&&t.rpm_sweep.length>=6&&(e.aero.rpm_curve=t.rpm_sweep.map(m=>({rpm:Number(m.rpm),ducted_thrust_n:Number(m.ducted_total_thrust_n??m.ducted_thrust_n??m.thrust_ducted_n??0),bare_thrust_n:Number(m.bare_total_thrust_n??m.bare_thrust_n??m.thrust_bare_n??0),ducted_power_w:Number(m.ducted_total_power_w??m.ducted_power_w??m.power_ducted_w??0),bare_power_w:Number(m.bare_total_power_w??m.bare_power_w??m.power_bare_w??0)})));let a=i.control||i.flight_control||{},o=a.summary||a,c=o.case_b_crosswind||{},l=o.case_c_wall_bounce||{},d=o.case_a_palm_takeoff||{};c.steady_pos_err_4ms_m&&(e.control.steady_pos_err_4ms_mm=Number((c.steady_pos_err_4ms_m*1e3).toFixed(1))),c.rms_pos_err_6p5ms_m&&(e.control.rms_pos_err_6p5ms_mm=Number((c.rms_pos_err_6p5ms_m*1e3).toFixed(1))),c.peak_roll_6p5ms_deg&&(e.control.peak_roll_6p5ms_deg=Number(c.peak_roll_6p5ms_deg)),c.peak_motor_pct&&(e.control.peak_motor_pct_6p5ms=Number(c.peak_motor_pct)),l.recovery_time_s&&(e.control.wall_recovery_s=Number(l.recovery_time_s)),l.peak_tilt_excursion_deg&&(e.control.wall_peak_tilt_deg=Number(l.peak_tilt_excursion_deg)),l.peak_wall_force_total_n&&(e.control.wall_peak_force_n=Number(l.peak_wall_force_total_n)),d.palm_ge_boost_at_liftoff&&(e.control.palm_ge_boost_liftoff=Number(d.palm_ge_boost_at_liftoff));let u=i.trajectories||a.trajectories||a;if(u?.palm_takeoff?.t_s?.length){let m=u.palm_takeoff;e.trajectories.palm_takeoff={t_s:m.t_s,z_m:m.z_m||m.alt_m||[],gimbal_deg:m.gimbal_world_deg||m.gimbal_deg||[],roll_deg:m.roll_deg||[],motor_pct:m.motor_pct_max||m.motor_pct||[]}}if(u?.crosswind_hover?.t_s?.length){let m=u.crosswind_hover;e.trajectories.crosswind_hover={t_s:m.t_s,wind_ms:m.wind_y_ms||m.wind_ms||[],pos_err_mm:(m.y_m||[]).map((x,g)=>Number((Math.hypot(m.x_m?.[g]||0,x||0)*1e3).toFixed(1))),roll_deg:m.roll_deg||[],motor_pct:m.motor_pct_max||m.motor_pct||[]}}if(u?.wall_bounce_recovery?.t_s?.length){let m=u.wall_bounce_recovery;e.trajectories.wall_bounce_recovery={t_s:m.t_s,y_mm:(m.y_m||[]).map(x=>Number((x*1e3).toFixed(1))),vy_ms:m.vy_ms||[],tilt_deg:m.tilt_deg||m.roll_deg||[],z_m:m.z_m||[],motor_pct:m.motor_pct_max||m.motor_pct||[]}}let p=i.fea||i.impact_fea||{},f=p.revisions||p.iterations_comparison||i.revisions;if(Array.isArray(f))for(let m of f){let x=String(m.revision||m.id||"").toLowerCase(),g=null;if(x.includes("rev0")||x.includes("base")?g="rev0_baseline":x.includes("rev1")?g="rev1_pacf":(x.includes("rev2")||x.includes("opt"))&&(g="rev2_optimized"),!g)continue;let _=e.fea.revisions[g],y=m.peak_response||m,h=m.impact_pulse||m;m.label&&(_.label=m.label),(y.max_rel_radial_compression_mm??y.radial_compression_mm??m.u_r_mm)&&(_.radial_defl_4ms_mm=Number(y.max_rel_radial_compression_mm??y.radial_compression_mm??m.u_r_mm)),(y.matrix_peak_von_mises_mpa??y.peak_von_mises_mpa??m.matrix_vm_mpa)&&(_.matrix_vm_4ms_mpa=Number(y.matrix_peak_von_mises_mpa??y.peak_von_mises_mpa??m.matrix_vm_mpa)),(y.cfrp_peak_von_mises_mpa??m.cfrp_vm_mpa)&&(_.cfrp_vm_4ms_mpa=Number(y.cfrp_peak_von_mises_mpa??m.cfrp_vm_mpa)),y.matrix_safety_factor??m.safety_factor?_.sf_4ms=Number(y.matrix_safety_factor??m.safety_factor):_.yield_mpa&&_.matrix_vm_4ms_mpa>0&&(_.sf_4ms=Number((_.yield_mpa/_.matrix_vm_4ms_mpa).toFixed(2))),h.F_peak_total_veh_n&&(_.peak_force_n=Number(h.F_peak_total_veh_n)),(m.mesh?.vehicle_auw_g??m.vehicle_auw_g)&&(_.vehicle_auw_g=Number(m.mesh?.vehicle_auw_g??m.vehicle_auw_g)),typeof m.gates?.overall_pass=="boolean"&&(_.pass_at_4ms=m.gates.overall_pass)}else if(f&&typeof f=="object")for(let[m,x]of Object.entries(f))e.fea.revisions[m]&&x&&typeof x=="object"&&Object.assign(e.fea.revisions[m],x);return p.modal_audit?.f1_hz&&(e.fea.modal_f1_hz=Number(p.modal_audit.f1_hz)),p.modal_audit?.min_separation_pct&&(e.fea.modal_min_sep_pct=Number(p.modal_audit.min_separation_pct)),p.mesh_convergence?.disp_diff_pct&&(e.fea.mesh_disp_diff_pct=Number(p.mesh_convergence.disp_diff_pct)),Array.isArray(i.g19_parameters)&&i.g19_parameters.length&&(e.g19_parameters=i.g19_parameters),i.claim_audit&&typeof i.claim_audit=="object"&&(e.claim_audit={...e.claim_audit,...i.claim_audit}),e}function pl(i,e,t=1.5){let n=$s(Number(e)||0,0,32e3),s=$s(Number(t)||1.5,.15,3),r=i.aero.rpm_curve,a=0,o=0,c=0;if(n<=0)a=0,c=0;else if(r&&r.length>=2)if(n<=r[0].rpm){let b=Math.pow(n/r[0].rpm,2),A=Math.pow(n/r[0].rpm,3);a=r[0].ducted_thrust_n*b,o=r[0].bare_thrust_n*b,c=r[0].ducted_power_w*A}else if(n>=r[r.length-1].rpm){let b=r[r.length-1],A=Math.pow(n/b.rpm,2),S=Math.pow(n/b.rpm,3);a=b.ducted_thrust_n*A,o=b.bare_thrust_n*A,c=b.ducted_power_w*S}else for(let b=0;b<r.length-1;b++){let A=r[b],S=r[b+1];if(n>=A.rpm&&n<=S.rpm){let C=(n-A.rpm)/(S.rpm-A.rpm);a=A.ducted_thrust_n+(S.ducted_thrust_n-A.ducted_thrust_n)*C,o=A.bare_thrust_n+(S.bare_thrust_n-A.bare_thrust_n)*C,c=A.ducted_power_w+(S.ducted_power_w-A.ducted_power_w)*C;break}}let l=s*2,d=1/Math.max(.68,1-.0487/(l*l)),u=a*d,p=u/4,f=i.auw_kg*9.80665,m=u/f,x=c>.05?u/9.80665*1e3/c:0,g=n/(i.aero.hover_rpm||19869),_=i.aero.hover_vi_ms*g,y=i.aero.hover_dp_rotor_pa*g*g,h=i.aero.hover_dp_lip_pa*g*g;return{rpm:Math.round(n),hd_ratio:Number(s.toFixed(2)),height_mm:Number((s*52.8).toFixed(1)),ge_boost:Number(d.toFixed(3)),ge_boost_pct:Number(((d-1)*100).toFixed(1)),total_thrust_n:Number(u.toFixed(3)),single_thrust_n:Number(p.toFixed(3)),bare_thrust_n:Number(o.toFixed(3)),total_power_w:Number(c.toFixed(2)),twr:Number(m.toFixed(2)),max_twr:Number(i.aero.max_twr_ducted.toFixed(2)),duct_aug_pct:Number(i.aero.equal_power_aug_hover_pct.toFixed(2)),duct_share_pct:Number(i.aero.duct_thrust_share_pct.toFixed(1)),eff_g_per_w:Number(x.toFixed(1)),vi_ms:Number(_.toFixed(1)),dp_rotor_pa:Number(y.toFixed(1)),dp_lip_pa:Number(h.toFixed(1))}}function jc(i,e){let t=$s(Number(e)||0,0,8.5),n=i.control.beaufort4_mean_ms||6.5,s=i.control.peak_roll_6p5ms_deg||14.47,r=Math.tan(s*Math.PI/180)/(n*n),a=Math.atan(r*t*t)*180/Math.PI,o=t<.05?.5:.8+8.2*Math.pow(t/n,1.45)+(t>7.9?18*(t-7.9):0),c=$s(31.2+(i.control.peak_motor_pct_6p5ms-31.2)*Math.pow(t/n,1.65)+(t>7.9?14*(t-7.9):0),0,100),l=t>(i.control.wind_overload_threshold_ms||7.9),d=t<.3?"0 \u7EA7\u9759\u98CE":t<1.6?"1 \u7EA7\u8F6F\u98CE":t<3.4?"2 \u7EA7\u8F7B\u98CE":t<5.5?"3 \u7EA7\u5FAE\u98CE":t<8?"4 \u7EA7\u548C\u98CE":"5 \u7EA7\u6E05\u98CE (\u8D85\u5305\u7EBF)";return{wind_ms:Number(t.toFixed(1)),roll_deg:Number(a.toFixed(1)),rmse_mm:Number(o.toFixed(1)),motor_duty_pct:Number(c.toFixed(1)),beaufort:d,overload:l}}function qs(i,e,t){let n=i.fea.revisions[e]||i.fea.revisions.rev2_optimized,s=$s(Number(t)||4,2,5),r=s/4,a=.5*i.auw_kg*s*s,o=n.radial_defl_4ms_mm*r,c=i.fea.tip_clearance_mm||1.2,l=c-o,d=n.matrix_vm_4ms_mpa*r,u=(n.cfrp_vm_4ms_mpa||0)*r,p=d>.01?n.yield_mpa/d:99,f=o>=c,m=p<1.5,x=s>4.4,g=n.key==="rev0_baseline"||f||m||x,_="PASS \xB7 \u6868\u5C16\u5B89\u5168\u88D5\u5EA6\u5145\u8DB3 (0 \u5E72\u6D89)";return f?_="\u6253\u6868\u544A\u8B66 \xB7 \u6DB5\u9053\u5185\u9677\u7A81\u7834 1.20 mm \u95F4\u9699\uFF01":m?_="\u8FC7\u8F7D\u544A\u8B66 \xB7 \u57FA\u4F53\u5B89\u5168\u7CFB\u6570 SF < 1.50\uFF01":x&&(_="\u8FC7\u8F7D\u544A\u8B66 \xB7 \u51B2\u51FB\u901F\u5EA6\u8D85\u51FA 4.4 m/s \u8BA4\u8BC1\u5305\u7EBF\uFF01"),{rev_key:n.key,rev_short:n.short,rev_label:n.label,material:n.material,yield_mpa:n.yield_mpa,auw_g:n.vehicle_auw_g,impact_ms:Number(s.toFixed(1)),energy_j:Number(a.toFixed(3)),radial_defl_mm:Number(o.toFixed(2)),tip_gap_mm:c,remaining_clearance_mm:Number(l.toFixed(2)),matrix_vm_mpa:Number(d.toFixed(1)),cfrp_vm_mpa:Number(u.toFixed(1)),sf:Number(p.toFixed(2)),blade_strike:f,stress_fail:m,speed_overload:x,alarm:g,status_text:_}}function dd(){let i=[],e=[[161,160],[161,50],[89,160],[89,50]];for(let t=0;t<25;t++){let n=Math.round(1+t*148/24),s=Number((.2+(n-1)*.12).toFixed(2)),r=[];for(let[a,o]of e)for(let c of[26.4,28.4])for(let d=0;d<20;d++){let u=d/20*Math.PI*2,p=(d+1)/20*Math.PI*2;r.push(Number((a+c*Math.cos(u)).toFixed(1)),Number((o+c*Math.sin(u)).toFixed(1)),Number((a+c*Math.cos(p)).toFixed(1)),Number((o+c*Math.sin(p)).toFixed(1)))}r.push(85,89,165,89,165,89,165,121,165,121,85,121,85,121,85,89),i.push({layer:n,z_mm:s,seg_count:r.length/4,segs:r})}return i}var Jc={loadedFromFile:!1,revision:"Rev 2.1",summary:{unique_parts:24,total_instances:27,nominal_auw_g:132.3,auw_limit_g:135,mass_margin_g:2.7,com_cot_offset_mm:.06,watertight_pass_rate:"100%",supports_required:!1,max_overhang_deg:44.9,step_roundtrip_verified:!0,bed_mm:[250,210,220],slicer_engine:"PrusaSlicer 2.7.2 CLI"},bom:[{part_id:"duct_guard_frame",name:"\u4E00\u4F53\u5316\u5F3A\u5316\u6DB5\u9053\u5E95\u67B6",category:"3D \u6253\u5370",process:"FDM 3D\u6253\u5370 (0.12mm \u65E0\u652F\u6491)",material:"PA12-CF",qty:1,unit_mass_g:20.5,total_mass_g:20.5},{part_id:"cf_duct_ring_inserts",name:"\u62C9\u6324\u78B3\u7EA4\u7EF4\u5916\u5507\u52A0\u5F3A\u73AF (4\xD7)",category:"\u590D\u6750\u7F13\u51B2",process:"T700 \u78B3\u7EA4\u677F CNC / \u62C9\u6324",material:"T700/Epoxy CFRP",qty:4,unit_mass_g:1.45,total_mass_g:5.8},{part_id:"tpu_bumper_left",name:"\u5DE6\u4FA7 TPU 95A \u5438\u80FD\u62A4\u6761",category:"\u590D\u6750\u7F13\u51B2",process:"TPU 95A \u6CE8\u5851 / \u6253\u5370",material:"TPU 95A",qty:1,unit_mass_g:.9,total_mass_g:.9},{part_id:"tpu_bumper_right",name:"\u53F3\u4FA7 TPU 95A \u5438\u80FD\u62A4\u6761",category:"\u590D\u6750\u7F13\u51B2",process:"TPU 95A \u6CE8\u5851 / \u6253\u5370",material:"TPU 95A",qty:1,unit_mass_g:.9,total_mass_g:.9},{part_id:"upper_fuselage_hood",name:"\u9876\u90E8\u6563\u70ED\u6574\u6D41\u7F69",category:"3D \u6253\u5370",process:"FDM 3D\u6253\u5370 (0.12mm \u65E0\u652F\u6491)",material:"PC-ABS",qty:1,unit_mass_g:6.4,total_mass_g:6.4},{part_id:"upper_guard_left",name:"\u5DE6\u4FA7\u5FEB\u62C6\u4E0A\u62A4\u6868\u7F51\u7F69",category:"3D \u6253\u5370",process:"FDM 3D\u6253\u5370 (0.12mm \u65E0\u652F\u6491)",material:"PC-ABS",qty:1,unit_mass_g:1.8,total_mass_g:1.8},{part_id:"upper_guard_right",name:"\u53F3\u4FA7\u5FEB\u62C6\u4E0A\u62A4\u6868\u7F51\u7F69",category:"3D \u6253\u5370",process:"FDM 3D\u6253\u5370 (0.12mm \u65E0\u652F\u6491)",material:"PC-ABS",qty:1,unit_mass_g:1.8,total_mass_g:1.8},{part_id:"lower_guard_left",name:"\u5DE6\u4FA7\u5FEB\u62C6\u4E0B\u62A4\u6868\u7F51\u7F69",category:"3D \u6253\u5370",process:"FDM 3D\u6253\u5370 (0.12mm \u65E0\u652F\u6491)",material:"PC-ABS",qty:1,unit_mass_g:1.5,total_mass_g:1.5},{part_id:"lower_guard_right",name:"\u53F3\u4FA7\u5FEB\u62C6\u4E0B\u62A4\u6868\u7F51\u7F69",category:"3D \u6253\u5370",process:"FDM 3D\u6253\u5370 (0.12mm \u65E0\u652F\u6491)",material:"PC-ABS",qty:1,unit_mass_g:1.5,total_mass_g:1.5},{part_id:"gimbal_yoke",name:"\u5355\u8F74\u4E91\u53F0\u652F\u67B6",category:"3D \u6253\u5370",process:"FDM 3D\u6253\u5370 (0.12mm \u65E0\u652F\u6491)",material:"PA12-CF",qty:1,unit_mass_g:1.8,total_mass_g:1.8},{part_id:"thermal_heatsink_al",name:"Al 6061-T6 \u9CCD\u7247\u6563\u70ED\u677F",category:"CNC \u52A0\u5DE5",process:"3\u8F74 CNC \u7CBE\u94E3",material:"Al 6061-T6",qty:1,unit_mass_g:3.2,total_mass_g:3.2},{part_id:"motor_fl",name:"FL 1103 \u65E0\u5237\u7535\u673A",category:"\u52A8\u529B",process:"COTS \u65E0\u5237\u7535\u673A",material:"Al 7075 + Cu + N52",qty:1,unit_mass_g:4.1,total_mass_g:4.1},{part_id:"motor_fr",name:"FR 1103 \u65E0\u5237\u7535\u673A",category:"\u52A8\u529B",process:"COTS \u65E0\u5237\u7535\u673A",material:"Al 7075 + Cu + N52",qty:1,unit_mass_g:4.1,total_mass_g:4.1},{part_id:"motor_rl",name:"RL 1103 \u65E0\u5237\u7535\u673A",category:"\u52A8\u529B",process:"COTS \u65E0\u5237\u7535\u673A",material:"Al 7075 + Cu + N52",qty:1,unit_mass_g:4.1,total_mass_g:4.1},{part_id:"motor_rr",name:"RR 1103 \u65E0\u5237\u7535\u673A",category:"\u52A8\u529B",process:"COTS \u65E0\u5237\u7535\u673A",material:"Al 7075 + Cu + N52",qty:1,unit_mass_g:4.1,total_mass_g:4.1},{part_id:"prop_fl",name:"FL \xD850.4 \u4E09\u53F6\u6DB5\u9053\u6868 (CW)",category:"\u52A8\u529B",process:"PC-CF20 \u7CBE\u5BC6\u6CE8\u5851",material:"PC-CF20",qty:1,unit_mass_g:.85,total_mass_g:.85},{part_id:"prop_fr",name:"FR \xD850.4 \u4E09\u53F6\u6DB5\u9053\u6868 (CCW)",category:"\u52A8\u529B",process:"PC-CF20 \u7CBE\u5BC6\u6CE8\u5851",material:"PC-CF20",qty:1,unit_mass_g:.85,total_mass_g:.85},{part_id:"prop_rl",name:"RL \xD850.4 \u4E09\u53F6\u6DB5\u9053\u6868 (CCW)",category:"\u52A8\u529B",process:"PC-CF20 \u7CBE\u5BC6\u6CE8\u5851",material:"PC-CF20",qty:1,unit_mass_g:.85,total_mass_g:.85},{part_id:"prop_rr",name:"RR \xD850.4 \u4E09\u53F6\u6DB5\u9053\u6868 (CW)",category:"\u52A8\u529B",process:"PC-CF20 \u7CBE\u5BC6\u6CE8\u5851",material:"PC-CF20",qty:1,unit_mass_g:.85,total_mass_g:.85},{part_id:"fc_mainboard",name:"\u98DE\u63A7\u4E3B\u63A7\u4E0E\u56DB\u5408\u4E00\u7535\u8C03\u677F",category:"\u822A\u7535",process:"6\u5C42 FR-4 SMT \u8D34\u7247",material:"FR-4 + 2oz Cu",qty:1,unit_mass_g:9.6,total_mass_g:9.6},{part_id:"downward_optical_flow",name:"\u4E0B\u89C6\u5149\u6D41\u4E0E ToF \u6D4B\u8DDD\u6A21\u7EC4",category:"\u822A\u7535",process:"SMT \u5149\u5B66\u6A21\u7EC4",material:"FR-4 + \u5149\u5B66\u73BB\u7483",qty:1,unit_mass_g:3.2,total_mass_g:3.2},{part_id:"camera_head",name:"4K \u5355\u8F74\u673A\u68B0\u589E\u7A33\u76F8\u673A",category:"\u822A\u7535",process:"COTS \u76F8\u673A\u4E91\u53F0\u6A21\u7EC4",material:"Al 6061 + CMOS",qty:1,unit_mass_g:8.4,total_mass_g:8.4},{part_id:"fasteners_harness_kit",name:"M1.4 \u949B\u87BA\u9489\u4E0E FPC \u7EBF\u675F\u5957\u4EF6",category:"\u822A\u7535",process:"\u6807\u51C6\u7D27\u56FA\u4EF6\u4E0E\u7EBF\u675F",material:"Ti-6Al-4V + PI",qty:1,unit_mass_g:3.2,total_mass_g:3.2},{part_id:"snap_battery_pack",name:"2S 1435mAh \u80CC\u90E8\u5361\u6263\u667A\u80FD\u7535\u6C60",category:"\u7535\u6C60",process:"COTS \u9502\u7535\u6A21\u7EC4",material:"2S Li-ion + PC-ABS",qty:1,unit_mass_g:42,total_mass_g:42}],assembly_steps:[{step:1,title:"\u4E00\u4F53\u5316 PA12-CF \u6DB5\u9053\u5E95\u67B6\u5B9A\u4F4D",parts:["duct_guard_frame"],vector_mm:[0,0,0],torque:"\u5939\u5177\u5B9A\u4F4D \xB7 \u5E73\u9762\u5EA6 \u22640.10 mm",note:"\u6838\u9A8C\u56DB\u6DB5\u9053\u5185\u5B54 \xD852.80 mm \u7CBE\u5EA6"},{step:2,title:"T700 \u78B3\u7EA4\u7EF4\u5916\u5507\u52A0\u5F3A\u73AF\u538B\u88C5",parts:["cf_duct_ring_inserts"],vector_mm:[0,0,26],torque:"DP420 \u7ED3\u6784\u80F6 \xB7 \u95F4\u9699 0.05 mm",note:"\u5D4C\u5165 0.6\xD72.0 mm \u5916\u5507\u69FD"},{step:3,title:"\u5DE6\u53F3 TPU 95A \u9632\u649E\u5438\u80FD\u62A4\u6761\u5D4C\u88C5",parts:["tpu_bumper_left","tpu_bumper_right"],vector_mm:[0,28,0],torque:"\u8FC7\u76C8\u5361\u69FD \xB7 \u8FDF\u6EDE\u8017\u80FD 22%",note:"\u514D\u7D27\u56FA\u4EF6\u5361\u88C5\u5438\u80FD\u62A4\u6761"},{step:4,title:"4\xD7 1103 \u65E0\u5237\u7535\u673A\u4E0E\u4E09\u53F6\u6DB5\u9053\u6868",parts:["prop_fl","prop_fr","prop_rl","prop_rr"],vector_mm:[0,0,42],torque:"M1.4\xD73 Ti \xB7 0.18 N\xB7m",note:"\u585E\u5C3A\u6838\u9A8C 1.20 mm \u6868\u5C16\u5B89\u5168\u95F4\u9699"},{step:5,title:"\u98DE\u63A7\u677F\u3001Al 6061 \u6563\u70ED\u677F\u4E0E\u4E0B\u89C6\u5149\u6D41",parts:["fc_mainboard","thermal_heatsink_al","downward_optical_flow"],vector_mm:[0,0,48],torque:"M1.4 \u51CF\u9707\u67F1 \xB7 0.15 N\xB7m",note:"SoC \u5BFC\u70ED\u57AB\u7D27\u8D34\u9CCD\u7247\u6563\u70ED\u677F"},{step:6,title:"\u5355\u8F74\u4E91\u53F0\u652F\u67B6\u4E0E 4K \u76F8\u673A\u6A21\u7EC4",parts:["gimbal_yoke","camera_head"],vector_mm:[42,0,0],torque:"M1.4\xD74 \xB7 0.16 N\xB7m",note:"-90\xB0..+60\xB0 \u5168\u884C\u7A0B\u96F6\u5E72\u6D89\u590D\u6838"},{step:7,title:"\u9876\u90E8\u6574\u6D41\u7F69\u4E0E\u5FEB\u62C6\u4E0A\u4E0B\u6DB5\u9053\u7F51\u7F69",parts:["upper_fuselage_hood","upper_guard_left","upper_guard_right","lower_guard_left","lower_guard_right"],vector_mm:[0,0,62],torque:"\u5FEB\u62C6\u5361\u6263 \xB7 8\u201312 N",note:"\u514D\u5DE5\u5177\u62C6\u88C5\u638C\u5FC3\u5B89\u5168\u62A4\u7F51"},{step:8,title:"2S 1435mAh \u5361\u6263\u7535\u6C60\u6ED1\u5165\u4E0E\u79F0\u91CD",parts:["snap_battery_pack"],vector_mm:[-62,0,0],torque:"\u80CC\u90E8\u53CC\u8F68\u5361\u6263\u9501\u7D27",note:"AUW 132.3 g \u2264 135.0 g \xB7 CoM-CoT 0.06 mm"}],print_preview:{bed_mm:[250,210,220],plates:{pa12cf:{id:"pa12cf",name:"Plate 1 \xB7 PA12-CF \u4E3B\u627F\u8F7D\u6846\u67B6\u4E0E\u4E91\u53F0\u67B6",material:"PA12-CF (285\xB0C / 100\xB0C \u70ED\u5E8A / 55\xB0C \u8154\u6E29)",nozzle_mm:.4,layer_height_mm:.12,total_layers:149,filament_g:28.89,print_time:"6h 14m 26s",supports_required:!1,layers:dd()},pcabs:{id:"pcabs",name:"Plate 2 \xB7 PC-ABS \u4E0A\u58F3\u4E0E\u5FEB\u62C6\u62A4\u6868\u7F51\u7F69",material:"PC-ABS (265\xB0C / 105\xB0C \u70ED\u5E8A / 55\xB0C \u8154\u6E29)",nozzle_mm:.4,layer_height_mm:.12,total_layers:128,filament_g:11.95,print_time:"2h 6m 42s",supports_required:!1,layers:dd()}}},cnc_preview:{al_heatsink:{id:"cnc_al",part_name:"Al 6061-T6 \u94DD\u5408\u91D1\u9CCD\u7247\u6563\u70ED\u677F",material:"Al 6061-T6 (k = 167 W/m\xB7K)",stock_mm:[42,30,6],tool:"\xD82.0 mm 3\u5203\u786C\u8D28\u5408\u91D1\u5E73\u5E95\u7ACB\u94E3\u5200",spindle_rpm:18e3,feed_mm_min:720,cycle_min:4.8,coolant:"\u5FAE\u91CF\u6CB9\u96FE (MQL)",safety_notice:"G17 \u4EBA\u5DE5\u590D\u6838\u95E8\u7981\uFF1A\u6240\u6709 CNC \u5200\u8DEF\u987B\u7ECF\u4EBA\u5DE5 CAM \u4EFF\u771F\u3001\u9996\u4EF6\u62AC\u5200\u7A7A\u8DD1\u9A8C\u5200\u53CA\u7B7E\u5B57\u786E\u8BA4\u540E\u65B9\u53EF\u4E0A\u673A\u5207\u524A\u3002",moves:[[0,-20,-10,12],[1,-20,-10,5.5],[1,20,-10,5.5],[0,20,-6,8],[1,20,-6,3.8],[1,-20,-6,3.8],[0,-20,-2,8],[1,-20,-2,3.8],[1,20,-2,3.8],[0,20,2,8],[1,20,2,3.8],[1,-20,2,3.8],[0,-20,6,8],[1,-20,6,3.8],[1,20,6,3.8],[0,20,10,8],[1,20,10,3.8],[1,-20,10,3.8],[0,-19.5,-13.5,10],[1,-19.5,-13.5,.2],[1,19.5,-13.5,.2],[1,19.5,13.5,.2],[1,-19.5,13.5,.2],[1,-19.5,-13.5,.2],[0,0,0,16]]},cfrp_rings:{id:"cnc_cfrp",part_name:"T700 \u5355\u5411\u78B3\u7EA4\u7EF4\u6DB5\u9053\u52A0\u5F3A\u73AF (4\xD7)",material:"T700/Epoxy UD CFRP 2.0 mm \u677F\u6750",stock_mm:[140,140,2],tool:"\xD81.5 mm \u91D1\u521A\u77F3\u6D82\u5C42\u7389\u7C73\u94E3\u5200",spindle_rpm:22e3,feed_mm_min:480,cycle_min:6.2,coolant:"\u771F\u7A7A\u5438\u9644 + HEPA \u78B3\u7C89\u8D1F\u538B\u96C6\u5C18",safety_notice:"G17 \u4EBA\u5DE5\u590D\u6838\u95E8\u7981\uFF1A\u78B3\u7EA4\u7EF4\u5207\u524A\u987B\u5F00\u542F\u8D1F\u538B\u96C6\u5C18\u4E0E\u9632\u5206\u5C42\u68C0\u67E5\uFF0C\u9996\u4EF6\u7A7A\u8DD1\u7B7E\u5B57\u786E\u8BA4\u540E\u65B9\u53EF\u5207\u524A\u3002",moves:[[0,-60,-60,12],[1,-60,-60,.1],[1,60,-60,.1],[1,60,60,.1],[1,-60,60,.1],[0,0,0,14]]}},downloads:[{id:"cad_step",title:"\u6574\u673A\u4E0E\u6DB5\u9053\u6846\u67B6 STEP AP242",filename:"dji_neo_cad_step_ap242.zip",href:"./downloads/dji_neo_cad_step_ap242.zip",format:"STEP AP242 (ZIP)",size_bytes:873268,desc:"OpenCASCADE \u5BFC\u51FA \xB7 gmsh \u96F6\u8BEF\u5DEE\u56DE\u8BFB"},{id:"print_3mf",title:"7 \u4EF6\u5408\u76D8 3MF \u6253\u5370\u5DE5\u7A0B",filename:"dji_neo_single_plate.3mf",href:"./downloads/dji_neo_single_plate.3mf",format:"3MF",size_bytes:390648,desc:"Prusa MK4 / Bambu X1C \u96F6\u652F\u6491\u6D41\u5F62"},{id:"print_stls",title:"\u5168\u90E8 5 \u7EC4\u6253\u5370\u4EF6 STL \u7F51\u683C",filename:"dji_neo_print_stls.zip",href:"./downloads/dji_neo_print_stls.zip",format:"STL (ZIP)",size_bytes:485159,desc:"PA12-CF \u5E95\u67B6/\u4E91\u53F0 + PC-ABS \u58F3\u7F51"},{id:"gcode_pcabs",title:"PC-ABS \u58F3\u7F51\u76D8 PrusaSlicer G-code",filename:"dji_neo_plate_pcabs_gcode.zip",href:"./downloads/dji_neo_plate_pcabs_gcode.zip",format:"G-CODE (ZIP)",size_bytes:1031106,desc:"0.12 mm / 128 \u5C42\u5B9E\u5207\u4EE3\u7801"},{id:"urdf_ros2",title:"\u8FD0\u52A8\u5B66 URDF \u4E0E ROS2 \u98DE\u63A7\u914D\u7F6E",filename:"dji_neo_urdf_ros2.zip",href:"./downloads/dji_neo_urdf_ros2.zip",format:"URDF + ROS2",size_bytes:7482,desc:"11 \u5173\u8282\u8FD0\u52A8\u6811 + SO(3) \u53C2\u6570"},{id:"bom_csv",title:"24 \u4EF6\u5BF9\u8D26\u5DE5\u7A0B BOM \u8868",filename:"dji_neo_bom_reconciled.csv",href:"./downloads/dji_neo_bom_reconciled.csv",format:"CSV",size_bytes:5400,desc:"24 \u4EF6 / 27 \u5B9E\u4F8B / 132.3 g"},{id:"reports_json",title:"DFM / \u5207\u7247 / \u96F6\u5E72\u6D89\u6838\u9A8C\u62A5\u544A\u5305",filename:"dji_neo_verification_reports.zip",href:"./downloads/dji_neo_verification_reports.zip",format:"JSON (ZIP)",size_bytes:9100,desc:"\u6C34\u5BC6 / \u56DE\u8BFB / BVH \u96F6\u78B0\u649E\u65E5\u5FD7"}]};function pd(i){let e=structuredClone(Jc);return!i||typeof i!="object"||(e.loadedFromFile=!0,i.revision&&(e.revision=i.revision),i.summary&&(e.summary={...e.summary,...i.summary}),Array.isArray(i.bom)&&i.bom.length&&(e.bom=i.bom),Array.isArray(i.assembly_steps)&&i.assembly_steps.length&&(e.assembly_steps=i.assembly_steps),i.print_preview?.plates&&(e.print_preview=i.print_preview),i.cnc_preview&&(e.cnc_preview={al_heatsink:{...e.cnc_preview.al_heatsink,...i.cnc_preview.al_heatsink||{}},cfrp_rings:{...e.cnc_preview.cfrp_rings,...i.cnc_preview.cfrp_rings||{}}}),Array.isArray(i.downloads)&&i.downloads.length&&(e.downloads=i.downloads)),e}var md=(i,e,t)=>Math.min(t,Math.max(e,i));function _d(i,e){e.localClippingEnabled=!0;let t=new rn(new L(0,-1,0),0),n=[],s=new Set;i.craft.traverse(M=>{if(!M.isMesh||!M.material)return;let D=Array.isArray(M.material)?M.material:[M.material];for(let N of D)s.has(N)||(N.userData=N.userData||{},N.userData._origSide=N.side,s.add(N))});let r=new ht;r.name="section_plane_helper",r.visible=!1,i.craft.add(r);let a=new ht;r.add(a);let o=new yi(186,186),c=new vt({color:54527,transparent:!0,opacity:.11,side:Ut,depthWrite:!1}),l=new $e(o,c);l.renderOrder=14,a.add(l);let d=new cn(new yi(186,186)),u=new _t({color:58879,transparent:!0,opacity:.88}),p=new Dt(d,u);p.renderOrder=16,a.add(p);let f=[new L(-93,0,0),new L(-83,0,0),new L(93,0,0),new L(83,0,0),new L(0,-93,0),new L(0,-83,0),new L(0,93,0),new L(0,83,0)],m=new Dt(new nt().setFromPoints(f),new _t({color:3718648,transparent:!0,opacity:.75}));a.add(m);let x=new vt({color:58879,transparent:!0,opacity:.92}),g=new $e(new vi(4.6,1.15,12,28),x);g.position.set(0,93,0),g.userData={isSectionHandle:!0},g.renderOrder=25,a.add(g);let _=new $e(new Fn(3.2,16,12),new vt({color:16096779,transparent:!0,opacity:.95}));_.position.set(0,93,0),_.userData={isSectionHandle:!0},_.renderOrder=26,a.add(_);let y=new L,h=new L,b=new L,A=new L,S=new tt,C=!1;function F(M){if(M!==C){C=M,n.length=0,M&&n.push(t);for(let D of s)D.clippingPlanes=M?n:[],D.clipShadows=M,D.side=M?Ut:D.userData._origSide??In,D.needsUpdate=!0}}function w(M){let D=!!M.enabled;if(F(D),r.visible=D,!D)return;let N=M.axis||"Y",W=md(Number(M.pos_mm)||0,-80,80),X=M.flip?-1:1;if(N==="X")y.set(-1*X,0,0),h.set(W,0,22),a.position.set(W,0,22),a.rotation.set(0,Math.PI/2,0),a.scale.set(.46,.98,1);else if(N==="Y")y.set(0,1*X,0),h.set(0,W,22),a.position.set(0,W,22),a.rotation.set(Math.PI/2,0,0),a.scale.set(.84,.42,1);else{let $=md(W+22,-4,64);y.set(0,0,-1*X),h.set(0,0,$),a.position.set(0,0,$),a.rotation.set(0,0,0),a.scale.set(.84,.98,1)}i.craft.updateMatrixWorld(!0),A.copy(h).applyMatrix4(i.craft.matrixWorld),S.getNormalMatrix(i.craft.matrixWorld),b.copy(y).applyMatrix3(S).normalize(),t.setFromNormalAndCoplanarPoint(b,A)}return{clipPlane:t,activePlanes:n,helperRoot:r,handleMeshes:[g,_,l],update:w}}var Kc=Math.PI*2;function Yg(i){let e=Wn.clamp(i,0,1),t=[[0,[.1,.34,.85]],[.24,[.06,.74,.86]],[.48,[.16,.84,.44]],[.7,[.98,.82,.14]],[.86,[.98,.42,.1]],[1,[.92,.08,.18]]];for(let n=0;n<t.length-1;n++){let[s,r]=t[n],[a,o]=t[n+1];if(e<=a){let c=(e-s)/(a-s);return new Ke(r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c,r[2]+(o[2]-r[2])*c)}}return new Ke(.92,.08,.18)}function gd(i,e){let t=new ht;t.name="selection_edge_outline_group",i.add(t);let n=new _t({color:54527,transparent:!0,opacity:.96,depthTest:!0}),s=new _t({color:3718648,transparent:!0,opacity:.58,depthTest:!0}),r=new WeakMap,a=null,o=null,c=null,l=null;function d(p,f){let m=new ht;return m.renderOrder=15,p.updateMatrixWorld(!0),p.traverse(x=>{if(!x.isMesh||!x.geometry||!x.visible)return;let g=r.get(x.geometry);g||(g=new cn(x.geometry,26),r.set(x.geometry,g));let _=new Dt(g,f);_.matrixAutoUpdate=!1,_.userData._sourceMesh=x,_.renderOrder=15,m.add(_)}),m}function u(p){if(p)for(let f of p.children){let m=f.userData._sourceMesh;m&&(f.visible=m.visible,f.matrix.copy(m.matrixWorld))}}return{setSelected(p){a!==p&&(c&&(t.remove(c),c=null),a=p||null,a&&(c=d(a,n),t.add(c)))},setHover(p){p===a&&(p=null),o!==p&&(l&&(t.remove(l),l=null),o=p||null,o&&(l=d(o,s),t.add(l)))},update(){let p=e?e.activePlanes:[];n.clippingPlanes!==p&&(n.clippingPlanes=p,s.clippingPlanes=p),u(c),u(l)}}}function xd(i){let e=new ht;e.name="avatar_skeleton_overlay",e.visible=!1,i.craft.add(e);let t=new vt({color:58879,depthTest:!1,transparent:!0,opacity:.92}),n=new vt({color:16096779,depthTest:!1,transparent:!0,opacity:.96}),s=new vt({color:2278750,depthTest:!1}),r=new vt({color:16096779,depthTest:!1}),a=new _t({color:3718648,transparent:!0,opacity:.42,depthTest:!1}),o=new vt({color:959977,transparent:!0,opacity:.08,side:Ut,depthWrite:!1}),c=new _t({color:16347926,transparent:!0,opacity:.6,depthTest:!1});function l($,k,B=.85,q=t){let te=new L(...$),ce=new L(...k),xe=te.distanceTo(ce),Te=new Ht(B*.72,B,xe,10),Y=new $e(Te,q);return Y.position.copy(te).add(ce).multiplyScalar(.5),Y.quaternion.setFromUnitVectors(new L(0,1,0),ce.clone().sub(te).normalize()),Y.renderOrder=25,e.add(Y),Y}function d($,k=2.2,B=n){let q=new $e(new Fn(k,16,12),B);return q.position.set(...$),q.renderOrder=26,e.add(q),q}d([0,0,21.3],2.8,t),l([-58,0,16.2],[55,0,22.5],1,t);let u=new Lt(118,42,34),p=new $e(u,o);p.position.set(-2,0,22),e.add(p);let f=new Dt(new cn(u),a);f.position.copy(p.position),f.renderOrder=24,e.add(f);let m=new Ht(29.8,29.8,18.4,24);m.rotateX(Math.PI/2);let x=new cn(m,18);for(let[$,k,B,q]of fl){l([0,0,21.3],[k,B,21.3],.95,t),d([k,B,21.3],2.3,n),l([k,B,10],[k,B,36],.55,n);let te=new $e(new ti(1.6,4.2,12),n);te.position.set(k,B,37.5),te.rotation.x=Math.PI/2,te.renderOrder=26,e.add(te);let ce=new $e(m,o);ce.position.set(k,B,18),e.add(ce);let xe=new Dt(x,a);xe.position.set(k,B,18),xe.renderOrder=24,e.add(xe);let Te=[];for(let de=0;de<=24;de++){let he=de/24*Math.PI*1.45*q;Te.push(new L(k+12*Math.cos(he),B+12*Math.sin(he),32))}let Y=new Ln(new nt().setFromPoints(Te),new _t({color:q>0?58879:16096779,depthTest:!1}));Y.renderOrder=26,e.add(Y)}let g=new Lt(62,4.5,14);for(let $ of[83.5,-83.5]){let k=new Dt(new cn(g),c);k.position.set(0,$,15.5),k.renderOrder=24,e.add(k)}d([55,0,22.5],2.4,n),l([55,-16,22.5],[55,16,22.5],.55,n);let _=[];for(let $=-90;$<=60;$+=5){let k=$*Math.PI/180;_.push(new L(55+16*Math.cos(k),0,22.5+16*Math.sin(k)))}let y=new Ln(new nt().setFromPoints(_),new _t({color:16096779,depthTest:!1}));y.renderOrder=26,e.add(y);let h=new nt().setFromPoints([new L(0,0,0),new L(24,0,0)]),b=new Ln(h,new _t({color:3718648,depthTest:!1}));b.position.set(55,0,22.5),b.renderOrder=26,e.add(b);let A=[new L(-33,0,16.2),new L(-95,0,16.2)],S=new Ln(new nt().setFromPoints(A),new Xi({color:58879,dashSize:3,gapSize:2,depthTest:!1}));S.computeLineDistances(),S.renderOrder=25,e.add(S);let C=d([-33,0,16.2],2.2,t),F=d([0,55,29],1.8,t),w=d([0,-55,29],1.8,t),M=d([0,0,44],1.9,t),D=new $e(new Fn(3.3,20,16),s);D.renderOrder=30,e.add(D);let N=new $e(new Dr(3.6,0),r);N.renderOrder=30,e.add(N);let W=new nt().setFromPoints([new L,new L]),X=new Ln(W,new _t({color:2278750,depthTest:!1}));return X.renderOrder=29,e.add(X),{root:e,update($,k){if(e.visible=!!$.show_avatar_skeleton,!e.visible)return;let B=$.joints.gimbal_pitch_deg*Math.PI/180;b.rotation.set(0,-B,0);let q=Math.min(62,$.joints.battery_slide_mm+$.exploded_ratio*58);C.position.set(-33-q,0,16.2),F.position.set(0,55,29+Math.min(65,$.joints.upper_guard_left_lift_mm+$.exploded_ratio*54)),w.position.set(0,-55,29+Math.min(65,$.joints.upper_guard_right_lift_mm+$.exploded_ratio*54)),M.position.set(0,0,44+Math.min(80,$.joints.hood_lift_mm+$.exploded_ratio*76));let[te,ce,xe]=k.com_local_mm,[Te,Y,de]=k.cot_local_mm;D.position.set(te,ce,xe),N.position.set(Te,Y,de);let he=W.attributes.position.array;he[0]=te,he[1]=ce,he[2]=xe,he[3]=Te,he[4]=Y,he[5]=de,W.attributes.position.needsUpdate=!0}}}function yd(i){let e=new ht;e.name="ducted_airflow_overlay",e.visible=!1,i.craft.add(e);let t=[],n=8,s=new ti(1.15,3.6,8);s.rotateX(-Math.PI/2);for(let[m,x,g,_]of fl){let y=new ht;y.position.set(x,g,0),e.add(y);let h=new $e(new vi(jr-.8,.55,10,48),new vt({color:959977,transparent:!0,opacity:.72,depthWrite:!1}));h.position.z=27.2,y.add(h);let b=new $e(new vi(jr-.3,.65,10,48),new vt({color:1096065,transparent:!0,opacity:.78,depthWrite:!1}));b.position.z=8.8,y.add(b);let A=[],S=[],C=[];for(let F=0;F<n;F++){let w=F*Kc/n,M=_*.28,D=[new L(34*Math.cos(w),34*Math.sin(w),56),new L(24.5*Math.cos(w+M*.2),24.5*Math.sin(w+M*.2),36),new L(18.5*Math.cos(w+M*.6),18.5*Math.sin(w+M*.6),22),new L(19.2*Math.cos(w+M*1.1),19.2*Math.sin(w+M*1.1),8),new L(21.5*Math.cos(w+M*1.5),21.5*Math.sin(w+M*1.5),-14),new L(26*Math.cos(w+M*1.8),26*Math.sin(w+M*1.8),-36)],N=new xi(D),W=N.getPoints(32),X=[];for(let te=0;te<W.length;te++){let ce=te/(W.length-1),xe=ce<.45?new Ke(3718648).lerp(new Ke(440020),ce/.45):new Ke(440020).lerp(new Ke(3462041),(ce-.45)/.55);X.push(xe.r,xe.g,xe.b)}let $=new nt().setFromPoints(W);$.setAttribute("color",new qe(X,3));let k=new Ln($,new _t({vertexColors:!0,transparent:!0,opacity:.68,depthWrite:!1}));y.add(k);let B=new vt({color:61695,transparent:!0,opacity:.9,depthWrite:!1}),q=new $e(s,B);y.add(q),A.push(N),S.push(k),C.push({mesh:q,offset:F/n})}t.push({id:m,dg:y,curves:A,lines:S,beads:C,intakeRing:h,exitRing:b})}let r=new $e(new Ht(2,14,48,28,1,!0).rotateX(Math.PI/2),new vt({color:16347926,transparent:!0,opacity:.14,depthWrite:!1,side:Ut}));r.position.set(34,0,-20),e.add(r);let a=new ht;a.name="crosswind_gust_arrows",a.visible=!1,i.world.add(a);let o=[],c=new Ht(.95,.95,36,8),l=new ti(2.8,7.5,10);l.rotateX(Math.PI);let d=[[-46,26],[0,34],[46,26],[-32,62],[32,62],[-56,48],[56,48]];for(let m=0;m<d.length;m++){let[x,g]=d[m],_=new ht,y=new vt({color:3718648,transparent:!0,opacity:.85,depthWrite:!1}),h=new $e(c,y),b=new $e(l,y);b.position.set(0,-21,0),_.add(h,b),a.add(_),o.push({group:_,mat:y,x,zOff:g,phase:m/d.length})}let u=new L,p=new L,f=new L(0,0,-1);return{root:e,windGroup:a,update(m,x){let g=m.joints.rotor_rpm,_=!!m.show_aero_field||g>4e3&&m.body_pos_mm[2]>2;if(e.visible=_,_){let b=Wn.clamp(Math.max(g/19869,m.show_aero_field?.85:.35),.3,1.7),A=.55+1.55*b;for(let C of t){C.intakeRing.material.opacity=.35+.45*Math.min(1.1,b),C.exitRing.material.opacity=.4+.45*Math.min(1.1,b);for(let F=0;F<C.curves.length;F++){let w=C.curves[F],M=C.beads[F],D=(x*A+M.offset)%1;w.getPointAt(D,u),w.getTangentAt(D,p).normalize(),M.mesh.position.copy(u),M.mesh.quaternion.setFromUnitVectors(f,p);let N=Math.sin(D*Math.PI);M.mesh.scale.setScalar(.75+.45*b),M.mesh.material.opacity=.88*N,C.lines[F].material.opacity=.32+.44*Math.min(1.1,b)}}let S=Math.max(12,m.body_pos_mm[2]+4);r.visible=m.body_pos_mm[2]>2||m.show_aero_field,r.scale.set(1,1,Math.min(3.5,S/48)),r.position.set(34,0,3-Math.min(168,S)/2)}let y=Number(m.sim_params?.wind_ms)||0,h=y>.35&&(m.active_module==="C"||m.show_aero_field);if(a.visible=h,h){let A=y>7.9?15680580:y>=5.5?16096779:3718648,S=.5+y/8.5*1.9,C=i.craft.position.z;for(let F of o){let w=(x*S+F.phase)%1,M=155-w*310;F.group.position.set(F.x+i.craft.position.x,M+i.craft.position.y,C+F.zOff-10),F.group.scale.set(1,.7+y/8.5*.9,1),F.mat.color.setHex(A),F.mat.opacity=.85*Math.sin(w*Math.PI)}}}}}function bd(i){let e=new ht;e.name="fea_impact_overlay",e.visible=!1,i.craft.add(e);let t=[];function n(h,b,A){let F=new Ht(30.04,30.04,18.2,56,10,!0);F.rotateX(Math.PI/2),F.translate(0,0,18);let w=F.attributes.position,M=new Float32Array(w.count),D=new Float32Array(w.count*3);for(let W=0;W<w.count;W++){let X=w.getX(W),$=w.getY(W),k=w.getZ(W),B=Math.atan2($,X),q=Math.abs(B+Math.PI/2);q>Math.PI&&(q=Kc-q);let te=Math.exp(-Math.pow(q/.62,2))*Math.exp(-Math.pow((k-18.2)/7.5,2)),ce=Math.abs(B-Math.PI/2);ce>Math.PI&&(ce=Kc-ce);let xe=.62*Math.exp(-Math.pow(ce/.42,2))*Math.exp(-Math.pow((k-16.8)/6,2));M[W]=A*Math.min(1,te+xe+.12)}F.setAttribute("color",new Ft(D,3));let N=new $e(F,new vt({vertexColors:!0,transparent:!0,opacity:.84,side:Ut,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return N.position.set(h,b,0),N.renderOrder=18,e.add(N),t.push({geo:F,factors:M}),N}n(36,-55,1),n(-36,-55,.94);let s=new Lt(53.4,3.1,12.8,22,2,5),r=s.attributes.position,a=new Float32Array(r.count),o=new Float32Array(r.count*3);for(let h=0;h<r.count;h++){let b=r.getX(h),A=r.getZ(h),S=Math.exp(-Math.pow((Math.abs(b)-21)/8.5,2)),C=.88*Math.exp(-Math.pow(b/14,2));a[h]=Math.min(1,Math.max(S,C)*(.85+.15*Math.cos(A/4)))}s.setAttribute("color",new Ft(o,3));let c=new $e(s,new vt({vertexColors:!0,transparent:!0,opacity:.84,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));c.position.set(0,-82.6,15.2),c.renderOrder=18,e.add(c),t.push({geo:s,factors:a});let l=new $e(new Fn(2.6,16,12),new vt({color:16722492,transparent:!0,opacity:.92,depthTest:!1}));l.position.set(36,-85.1,18.2),l.renderOrder=28,e.add(l);let d=new vt({color:2278750,transparent:!0,opacity:.72,side:Ut,depthWrite:!1}),u=new $e(new bi(ai,jr,64),d);u.position.set(36,-55,21.8),u.renderOrder=22,e.add(u);let p=new ht;p.name="rigid_impact_wall",p.visible=!1,i.world.add(p);let f=new $e(new Lt(260,4,190),new Wt({color:6583435,roughness:.55,metalness:.15,transparent:!0,opacity:.22,depthWrite:!1}));f.position.set(0,-147,95),p.add(f);let m=new Dt(new cn(new Lt(260,4,190)),new _t({color:16347926,transparent:!0,opacity:.65}));m.position.copy(f.position),p.add(m);let x=[];for(let h=-110;h<=110;h+=22)x.push(new L(h,-144.8,12),new L(h,-144.8,180));for(let h=20;h<=180;h+=22)x.push(new L(-120,-144.8,h),new L(120,-144.8,h));let g=new Dt(new nt().setFromPoints(x),new _t({color:16096779,transparent:!0,opacity:.28}));p.add(g);let _="";function y(h,b){let A=Math.max(b||102,55);for(let S of t){let C=S.geo.attributes.color,F=C.array;for(let w=0;w<S.factors.length;w++){let M=Math.max(3,h*S.factors[w]),D=Yg(M/A);F[w*3]=D.r,F[w*3+1]=D.g,F[w*3+2]=D.b}C.needsUpdate=!0}}return{root:e,wallGroup:p,update(h,b,A){let S=!!h.show_fea_overlay;if(e.visible=S,p.visible=!!h.impact_wall_visible||S,p.visible){let N=h.impact_wall_visible?h.impact_wall_y_mm:h.body_pos_mm[1]-87.5;f.position.y=N-2,m.position.y=N-2,g.position.y=N- -144.8+.1}if(!S)return;let C=h.sim_params?.fea_rev||"rev2_optimized",F=h.sim_params?.impact_ms??4,w=qs(A,C,F),M=`${w.rev_key}:${w.matrix_vm_mpa}:${w.yield_mpa}`;M!==_&&(_=M,y(w.matrix_vm_mpa,w.yield_mpa));let D=.85+.35*Math.sin(b*(w.alarm?11:6));l.scale.setScalar(D),l.material.color.setHex(w.alarm?16719416:16096779),d.color.setHex(w.alarm?15680580:2278750),d.opacity=w.alarm?.45+.45*Math.abs(Math.sin(b*9)):.68}}}var ml=(i,e,t)=>Math.min(t,Math.max(e,i));function vd(i,e){let t=new ht;t.name="mfg_print_slice_stage",t.visible=!1,i.add(t);let n=250,s=210,r=new $e(new Lt(n,s,4),new Wt({color:1976635,roughness:.72,metalness:.25}));r.position.set(0,0,-2),r.receiveShadow=!0,t.add(r);let a=new Dt(new cn(new Lt(n,s,4)),new _t({color:16096779,transparent:!0,opacity:.85}));a.position.copy(r.position),t.add(a);let o=[];for(let k=-n/2;k<=n/2;k+=10)o.push(new L(k,-s/2,.06),new L(k,s/2,.06));for(let k=-s/2;k<=s/2;k+=10)o.push(new L(-n/2,k,.06),new L(n/2,k,.06));let c=new Dt(new nt().setFromPoints(o),new _t({color:3359061,transparent:!0,opacity:.55}));t.add(c);let l=new ht;t.add(l);let d=new ht,u=new $e(new ti(2.4,7.5,16),new Wt({color:14251782,metalness:.75,roughness:.28}));u.rotation.x=-Math.PI/2,u.position.z=3.75;let p=new $e(new Lt(16,12,10),new Wt({color:6583435,metalness:.65,roughness:.35}));p.position.z=12.5,d.add(u,p),t.add(d);let f="",m=[];function x(k,B){let q=k.print_preview?.plates?.[B]||k.print_preview?.plates?.pa12cf,te=`${B}:${q?.layers?.length||0}:${k.loadedFromFile?1:0}`;if(te===f)return;for(f=te;l.children.length;){let Y=l.children[0];l.remove(Y),Y.geometry?.dispose(),Y.material?.dispose()}m=[];let ce=q?.layers||[],xe=B==="pcabs"?3718648:6583435,Te=B==="pcabs"?58879:16096779;for(let Y of ce){let de=Y.segs||[];if(de.length<4)continue;let he=Number(Y.z_mm)||.2,O=new Float32Array(de.length/4*6),V=0;for(let Re=0;Re<de.length;Re+=4)O[V++]=de[Re]-n/2,O[V++]=de[Re+1]-s/2,O[V++]=he,O[V++]=de[Re+2]-n/2,O[V++]=de[Re+3]-s/2,O[V++]=he;let pe=new nt;pe.setAttribute("position",new Ft(O,3));let Ae=new _t({color:xe,transparent:!0,opacity:.72}),be=new Dt(pe,Ae);l.add(be),m.push({layer:Y.layer,z_mm:he,mesh:be,verts:O,baseCol:xe,activeCol:Te})}}let g=new ht;g.name="mfg_cnc_toolpath_stage",g.visible=!1,i.add(g);let _=new $e(new Lt(180,180,6),new Wt({color:1976635,roughness:.65,metalness:.45}));_.position.set(0,0,-3),_.receiveShadow=!0,g.add(_);let y=new Yi(170,17,4674921,3359061);y.rotation.x=Math.PI/2,y.position.z=.04,g.add(y);let h=new ht;g.add(h);let b=new ht,A=new $e(new Ht(1.1,1.1,18,16).rotateX(Math.PI/2),new Wt({color:16096779,metalness:.85,roughness:.22}));A.position.z=9;let S=new $e(new Ht(5.5,3.2,14,20).rotateX(Math.PI/2),new Wt({color:9741240,metalness:.78,roughness:.28}));S.position.z=24;let C=new $e(new Ht(9.5,9.5,24,24).rotateX(Math.PI/2),new Wt({color:3359061,metalness:.55,roughness:.38}));C.position.z=42,b.add(A,S,C),g.add(b);let F="",w=[],M=1,D=null;function N(k,B){let q=B==="cnc_cfrp"?k.cnc_preview?.cfrp_rings:k.cnc_preview?.al_heatsink,te=`${B}:${q?.moves?.length||0}:${k.loadedFromFile?1:0}`;if(te===F)return;for(F=te;h.children.length;){let Ie=h.children[0];h.remove(Ie),Ie.geometry?.dispose(),Ie.material?.dispose()}if(w=[],D=null,!q)return;let[ce,xe,Te]=q.stock_mm||[42,30,6],Y=B==="cnc_al"?2.4:1,de=new Lt(ce*Y,xe*Y,Te*Y),he=new Wt({color:B==="cnc_cfrp"?2042167:9741240,metalness:B==="cnc_cfrp"?.25:.72,roughness:.35,transparent:!0,opacity:.42,depthWrite:!1}),O=new $e(de,he);O.position.set(0,0,Te*Y/2),h.add(O);let V=new Dt(new cn(de),new _t({color:B==="cnc_cfrp"?6583435:13358561,transparent:!0,opacity:.75}));V.position.copy(O.position),h.add(V);let pe=q.moves||[],Ae=[],be=[],Re=0;for(let Ie=1;Ie<pe.length;Ie++){let re=pe[Ie-1],I=pe[Ie],le=I[0],ue=new L(re[1]*Y,re[2]*Y,re[3]*Y),ge=new L(I[1]*Y,I[2]*Y,I[3]*Y),oe=Math.max(.01,ue.distanceTo(ge));w.push({mode:le,a:ue,b:ge,cumLen:Re,segLen:oe}),Re+=oe,le===0?Ae.push(ue.x,ue.y,ue.z,ge.x,ge.y,ge.z):be.push(ue.x,ue.y,ue.z,ge.x,ge.y,ge.z)}if(M=Math.max(1,Re),Ae.length){let Ie=new nt;Ie.setAttribute("position",new qe(Ae,3));let re=new Dt(Ie,new Xi({color:3718648,dashSize:3.5,gapSize:2.2,transparent:!0,opacity:.55}));re.computeLineDistances(),h.add(re)}if(be.length){let Ie=new nt;Ie.setAttribute("position",new qe(be,3));let re=new Dt(Ie,new _t({color:16096779,transparent:!0,opacity:.85}));h.add(re)}let at=new nt;at.setAttribute("position",new Ft(new Float32Array(Math.max(6,w.length*6)),3)),at.setDrawRange(0,0),D=new Dt(at,new _t({color:2278750,transparent:!0,opacity:.96})),D.renderOrder=15,h.add(D)}let W=[{step:1,getNodes:()=>[[e.frame,[0,0,0]],[e.tray,[0,0,0]]]},{step:2,getNodes:()=>[[e.cfrpGroup,[0,0,32]]]},{step:3,getNodes:()=>[[e.tpuLeft,[0,34,0]],[e.tpuRight,[0,-34,0]]]},{step:4,getNodes:()=>[[e.motors.FL.motor,[0,0,36]],[e.motors.FR.motor,[0,0,36]],[e.motors.RL.motor,[0,0,36]],[e.motors.RR.motor,[0,0,36]],[e.motors.FL.prop,[0,0,54]],[e.motors.FR.prop,[0,0,54]],[e.motors.RL.prop,[0,0,54]],[e.motors.RR.prop,[0,0,54]]]},{step:5,getNodes:()=>[[e.board,[0,0,48]],[e.heatsink,[0,0,26]],[e.sensor,[0,0,-32]]]},{step:6,getNodes:()=>[[e.gimbal,[44,0,0]]]},{step:7,getNodes:()=>[[e.shell,[-6,0,72]],[e.guards.upper_guard_left,[0,10,54]],[e.guards.upper_guard_right,[0,-10,54]],[e.guards.lower_guard_left,[0,10,-40]],[e.guards.lower_guard_right,[0,-10,-40]]]},{step:8,getNodes:()=>[[e.battery,[-62,0,0]]]}],X={};for(let[k,B]of Object.entries(e.motors))X[k]={x:B.x,y:B.y,mz:13,pz:20};function $(k){let B=ml(k,1,8),q=Math.ceil(B),te=B-Math.floor(B),ce=xe=>{let Te=ml(xe,0,1);return 1-Math.pow(1-Te,3)};for(let xe of W){let Te=xe.getNodes(),Y=xe.step,de=!0,he=0;Y<q?(de=!0,he=0):Y===q?(de=!0,he=te===0?0:1-ce(te)):(de=!1,he=1);for(let[O,V]of Te)if(O)if(O.visible=de,Y===4)for(let[pe,Ae]of Object.entries(e.motors))O===Ae.motor?O.position.set(X[pe].x,X[pe].y,X[pe].mz+V[2]*he):O===Ae.prop&&O.position.set(X[pe].x,X[pe].y,X[pe].pz+V[2]*he);else O.position.set(V[0]*he,V[1]*he,V[2]*he)}e.world.updateMatrixWorld(!0)}return{printGroup:t,cncGroup:g,update(k,B,q){let te=k.view||"none",ce=te==="none"||te==="assembly";if(e.world.visible=ce,t.visible=te==="print_slice",g.visible=te==="cnc_al"||te==="cnc_cfrp",te==="assembly")$(k.assembly_step);else if(te==="print_slice"){let xe=k.print_plate||"pa12cf";x(B,xe);let Te=Math.max(1,Math.round(k.print_layer||1)),Y=m[0]||null;for(let de of m)de.layer<=Te&&(Y=de);for(let de of m){let he=de.layer<=Te;if(de.mesh.visible=he,!he)continue;let O=de===Y;de.mesh.material.color.setHex(O?de.activeCol:de.baseCol),de.mesh.material.opacity=O?1:.42}if(Y&&Y.verts.length>=6){let de=Y.verts.length/3,he=Math.floor(q*24%de),O=Y.verts[he*3],V=Y.verts[he*3+1],pe=Y.verts[he*3+2];d.visible=!0,d.position.set(O,V,pe+.2)}else d.visible=!1}else if(te==="cnc_al"||te==="cnc_cfrp"){N(B,te);let Te=ml(Number(k.cnc_progress)||0,0,1)*M,Y=new L(0,0,20),de=!1;if(D&&w.length){let he=D.geometry.attributes.position.array,O=0;for(let V of w)if(Te>=V.cumLen+V.segLen)V.mode===1&&(he[O*3]=V.a.x,he[O*3+1]=V.a.y,he[O*3+2]=V.a.z,O++,he[O*3]=V.b.x,he[O*3+1]=V.b.y,he[O*3+2]=V.b.z,O++),Y.copy(V.b);else if(Te>=V.cumLen){let pe=ml((Te-V.cumLen)/V.segLen,0,1);Y.lerpVectors(V.a,V.b,pe),de=V.mode===1,V.mode===1&&(he[O*3]=V.a.x,he[O*3+1]=V.a.y,he[O*3+2]=V.a.z,O++,he[O*3]=Y.x,he[O*3+1]=Y.y,he[O*3+2]=Y.z,O++);break}D.geometry.attributes.position.needsUpdate=!0,D.geometry.setDrawRange(0,O)}b.position.copy(Y),A.rotation.z=q*(de?38:14),A.material.color.setHex(de?16096779:3718648)}}}}function Bt(i,e,t){return Math.min(t,Math.max(e,i))}function Ys(i){let e=Bt(i,0,1);return e*e*e*(10+e*(6*e-15))}var Md=0;function Ri(i,e=null){let t=i.match(/([+-]?\d+(?:\.\d+)?)/);return t?parseFloat(t[1]):e}var Qc=[{label:"\u638C\u5FC3\u8D77\u98DE + \u4E91\u53F0 -30\xB0",text:"\u4ECE\u638C\u5FC3\u5782\u76F4\u8D77\u98DE\u60AC\u505C\u5E76\u8BA9\u4E91\u53F0\u5411\u4E0B\u4FEF\u4EF0 30 \u5EA6\u8DDF\u62CD"},{label:"4 m/s \u64E6\u5899\u56DE\u5F39\u81EA\u7A33",text:"\u6F14\u793A 4 \u7C73\u6BCF\u79D2\u4FA7\u5411\u64E6\u5899\u9632\u649E\u56DE\u5F39\u81EA\u7A33"},{label:"\u62C6\u4E0A\u76D6/\u7535\u6C60\u67E5\u4E3B\u63A7\u5149\u6D41",text:"\u62C6\u4E0B\u62A4\u6868\u4E0A\u76D6\u4E0E\u5361\u6263\u7535\u6C60\u68C0\u67E5\u5185\u90E8\u4E3B\u63A7\u4E0E\u4E0B\u89C6\u5149\u6D41"},{label:"\u53E0\u52A0\u6C14\u6D41\u573A + \u5E94\u529B\u4E91\u56FE",text:"\u53E0\u52A0\u6DB5\u9053\u6C14\u6D41\u901F\u5EA6\u573A\u4E0E\u649E\u5899\u62A4\u6846\u5E94\u529B\u4E91\u56FE"},{label:"Y\u8F74\u534A\u5256 1.2mm \u6868\u5C16\u95F4\u9699",text:"\u6CBF Y \u8F74\u534A\u5256\u5F00\u89C2\u5BDF\u6DB5\u9053 1.2 mm \u6868\u5C16\u95F4\u9699\u4E0E\u7535\u673A\u5B9A\u5B50"},{label:"\u5206\u7EA7\u7206\u70B8\u62C6\u89E3\u5E76\u590D\u4F4D",text:"\u6574\u673A\u5206\u7EA7\u7206\u70B8\u62C6\u89E3\u5E76\u590D\u4F4D\u68C0\u67E5"}];function Sd(i,e,t){let n=null;function s(d,u){return Md+=1,{command_id:`cmd_dji_neo_${String(Md).padStart(4,"0")}`,source:"user_chat",natural_language:d,target_scope:u.target_scope||"whole_body",mode:u.mode||"pose",priority_constraints:{respect_joint_limits:!0,avoid_self_collision:!0,keep_balance_support_polygon:!0},payload:{duration_sec:u.duration_sec??1.2,interpolation:u.interpolation||"min_jerk",joint_targets:u.joint_targets||{},ee_targets:u.ee_targets||{},scene_ops:u.scene_ops||{}},summary:u.summary||d}}function r(d){return{body_pos_mm:[...d.body_pos_mm],body_euler_deg:[...d.body_euler_deg],exploded_ratio:d.exploded_ratio,joints:{...d.joints},section_pos:d.section.pos_mm}}function a(d,u,p=null,f=!1){let m=i(),x=r(m),g=_=>{let y=Ys(_),h=i();if(u.body_pos_mm)for(let b=0;b<3;b++)h.body_pos_mm[b]=x.body_pos_mm[b]+(u.body_pos_mm[b]-x.body_pos_mm[b])*y;if(u.body_euler_deg)for(let b=0;b<3;b++)h.body_euler_deg[b]=x.body_euler_deg[b]+(u.body_euler_deg[b]-x.body_euler_deg[b])*y;if(typeof u.exploded_ratio=="number"&&(h.exploded_ratio=x.exploded_ratio+(u.exploded_ratio-x.exploded_ratio)*y),typeof u.section_pos_mm=="number"&&(h.section.pos_mm=x.section_pos+(u.section_pos_mm-x.section_pos)*y),u.joints)for(let[b,A]of Object.entries(u.joints)){let S=x.joints[b]??0;h.joints[b]=S+(A-S)*y}e("agent_chat",!1)};if(f||d<=.01){n=null,g(1),p&&p(),e("agent_chat",!0);return}n={startMs:performance.now(),duration:d,step(_){let y=(performance.now()-this.startMs)/1e3,h=Bt(y/this.duration,0,1);g(h),h>=1&&(n=null,p&&p(),e("agent_chat",!0))}}}function o(d=!1){let u=i(),p=r(u);if(t.ensureDroneVisible(),u.section.enabled=!1,u.impact_wall_visible=!0,u.impact_wall_y_mm=-145,u.show_aero_field=!0,u.exploded_ratio=0,u.joints.hood_lift_mm=0,u.joints.battery_slide_mm=0,u.joints.upper_guard_left_lift_mm=0,u.joints.upper_guard_right_lift_mm=0,u.joints.lower_guard_left_drop_mm=0,u.joints.lower_guard_right_drop_mm=0,t.setCameraPreset("impact"),d){n=null,u.body_pos_mm=[0,-18,95],u.body_euler_deg=[0,0,0],u.joints.rotor_rpm=20800,u.show_fea_overlay=!0,u.impact_compression_ratio=0,e("agent_chat",!0);return}n={elapsed:0,duration:3.4,step(f){this.elapsed+=f;let m=this.elapsed,x=i();if(m<.75){let g=Ys(m/.75);x.body_pos_mm[0]=p.body_pos_mm[0]*(1-g),x.body_pos_mm[1]=p.body_pos_mm[1]*(1-g),x.body_pos_mm[2]=p.body_pos_mm[2]+(95-p.body_pos_mm[2])*g,x.body_euler_deg=[0,0,0],x.joints.rotor_rpm=p.joints.rotor_rpm+(22800-p.joints.rotor_rpm)*g,x.impact_compression_ratio=0}else if(m<1.5){let g=Ys((m-.75)/.75);x.body_pos_mm=[0,-59.5*g,95],x.body_euler_deg=[15.5*Math.sin(g*Math.PI),0,0],x.joints.rotor_rpm=22800+3600*Math.sin(g*Math.PI),x.impact_compression_ratio=g>.85?(g-.85)/.15:0}else if(m<1.95){let g=(m-1.5)/.45,_=Math.sin(g*Math.PI);x.body_pos_mm=[0,-59.5+3.2*(1-_),95-4*_],x.body_euler_deg=[-12*g,0,2.5*_],x.joints.rotor_rpm=26400,x.show_fea_overlay=!0,x.impact_compression_ratio=_}else{let g=Ys((m-1.95)/1.45),_=Math.exp(-3.5*g)*Math.cos(g*Math.PI*2.2);x.body_pos_mm=[0,-56.3*(1-g)+6.5*_*(1-g),95+4.5*Math.sin(g*Math.PI)],x.body_euler_deg=[-13.5*(1-g)*Math.cos(g*Math.PI*2.5),0,2.5*(1-g)],x.joints.rotor_rpm=26400-5600*g,x.impact_compression_ratio=0,x.show_fea_overlay=!0}e("agent_chat",!1),m>=this.duration&&(x.body_pos_mm=[0,0,95],x.body_euler_deg=[0,0,0],x.joints.rotor_rpm=20400,x.impact_compression_ratio=0,n=null,e("agent_chat",!0))}}}function c(d=!1){let u=i();if(t.ensureDroneVisible(),u.section.enabled=!1,u.show_fea_overlay=!1,u.impact_wall_visible=!1,u.joints.rotor_rpm=0,t.setCameraPreset("hero"),d){n=null,u.exploded_ratio=0,u.body_pos_mm=[0,0,0],u.body_euler_deg=[0,0,0],e("agent_chat",!0);return}let p=u.exploded_ratio;n={elapsed:0,duration:3.4,step(f){this.elapsed+=f;let m=this.elapsed,x=i();if(m<1.3){let g=Ys(m/1.3);x.exploded_ratio=p+(.88-p)*g}else if(m<2.2)x.exploded_ratio=.88;else{let g=Ys((m-2.2)/1.2);x.exploded_ratio=.88*(1-g)}e("agent_chat",!1),m>=this.duration&&(x.exploded_ratio=0,n=null,e("agent_chat",!0))}}}function l(d,u={}){let p=String(d||"").trim(),f=p.toLowerCase(),m=i(),x=!!u.immediate;if(/^(复位|重置|归位|reset|home)$/i.test(p)||/全部复位|reset all|回到初始/.test(f)){t.ensureDroneVisible(),m.show_avatar_skeleton=!1,m.show_aero_field=!1,m.show_fea_overlay=!1,m.impact_wall_visible=!1,m.impact_compression_ratio=0,m.section.enabled=!1,m.section.pos_mm=0,t.selectPartById(null),t.setCameraPreset("hero");let y=s(p,{mode:"pose",duration_sec:1,joint_targets:{gimbal_pitch_deg:0,battery_slide_mm:0,upper_guard_left_lift_mm:0,upper_guard_right_lift_mm:0,lower_guard_left_drop_mm:0,lower_guard_right_drop_mm:0,hood_lift_mm:0,rotor_rpm:0},scene_ops:{section_enabled:!1,show_aero_field:!1,show_fea_overlay:!1,show_avatar_skeleton:!1},summary:"\u5DF2\u590D\u4F4D\u6240\u6709\u5173\u8282\u3001\u5256\u5207\u9762\u3001\u98DE\u884C\u59FF\u6001\u4E0E\u7269\u7406\u573A\u53E0\u52A0\u5C42"});return a(1,{body_pos_mm:[0,0,0],body_euler_deg:[0,0,0],exploded_ratio:0,joints:{...y.payload.joint_targets}},null,x),{ok:!0,control_signal:y}}if(/剖切|半剖|剖开|截面|section|clip|slice plane/.test(f)){if(t.ensureDroneVisible(),/关闭|取消|退出|off|close/.test(f))return m.section.enabled=!1,e("agent_chat",!0),{ok:!0,control_signal:s(p,{target_scope:"scene_entity",mode:"scene_transform",duration_sec:.1,scene_ops:{section_enabled:!1},summary:"\u5DF2\u5173\u95ED\u4E09\u7EF4\u5B9E\u65F6\u5256\u5207\u9762"})};let h=/x\s*轴|沿\s*x|x-axis/.test(f)?"X":/z\s*轴|沿\s*z|水平|z-axis/.test(f)?"Z":"Y",b=/桨尖|间隙|电机|定子|涵道/.test(f)&&h==="Y"?-55:0,A=/再|移动|偏移|shift|move/.test(f),S=Ri(p.replace(/1\.2\s*mm/gi,""),b),C=Bt(A?m.section.pos_mm+S:S,-80,80);m.section.enabled=!0,m.section.axis=h,m.exploded_ratio=0,m.body_pos_mm=[0,0,0],m.body_euler_deg=[0,0,0],m.joints.rotor_rpm=0,t.setCameraPreset(h==="Y"?"section_y":"section_x");let F=s(p,{target_scope:"scene_entity",mode:"section_cut",duration_sec:.9,scene_ops:{section_enabled:!0,axis:h,pos_mm:Number(C.toFixed(1))},summary:`\u5DF2\u542F\u7528 ${h} \u8F74\u5B9E\u65F6\u4E09\u7EF4\u5256\u5207 (${C.toFixed(1)} mm) \xB7 \u53EF\u76F4\u89C2\u89C2\u5BDF\u6DB5\u9053 1.20 mm \u6868\u5C16\u95F4\u9699\u3001\u94DC\u7EBF\u5B9A\u5B50\u4E0E\u5185\u90E8\u7ED3\u6784`});return a(.9,{section_pos_mm:C,exploded_ratio:0},null,x),{ok:!0,control_signal:F}}if(/爆炸.*复位|拆解.*复位|分级爆炸/.test(f)){let y=s(p,{target_scope:"whole_body",mode:"explode_cycle",duration_sec:3.4,scene_ops:{exploded_ratio_peak:.88,reset_after:!0},summary:"\u6267\u884C\u6574\u673A 0% \u2192 88% \u2192 0% \u5206\u7EA7\u7206\u70B8\u62C6\u89E3\u5E76\u81EA\u52A8\u590D\u4F4D\u6838\u68C0"});return c(x),{ok:!0,control_signal:y}}if(/掌心|起飞|悬停|takeoff|hover/.test(f)&&/云台|俯仰|跟拍|gimbal|pitch|track/.test(f)||/从掌心垂直起飞/.test(f)){t.ensureDroneVisible();let y=Ri(p,30),h=Bt(/向上|抬头|up/.test(f)?Math.abs(y):-Math.abs(y),-90,60);m.section.enabled=!1,m.show_aero_field=!0,m.impact_wall_visible=!1,m.impact_compression_ratio=0,t.setCameraPreset("takeoff");let b=s(p,{mode:"trajectory",duration_sec:2,joint_targets:{gimbal_pitch_deg:h,rotor_rpm:19869,hood_lift_mm:0,battery_slide_mm:0,upper_guard_left_lift_mm:0,upper_guard_right_lift_mm:0,lower_guard_left_drop_mm:0,lower_guard_right_drop_mm:0},ee_targets:{root_airframe:{pos_mm:[0,0,120],euler_deg:[0,0,0]}},scene_ops:{show_aero_field:!0},summary:`\u638C\u5FC3\u5782\u76F4\u8D77\u98DE\u81F3 Z=+120 mm \u60AC\u505C (19,869 RPM) \u5E76\u5C06\u5355\u8F74\u4E91\u53F0\u4FEF\u4EF0\u81F3 ${h}\xB0`});return a(1.05,{body_pos_mm:[0,0,120],body_euler_deg:[0,0,0],exploded_ratio:0,joints:b.payload.joint_targets},null,x),{ok:!0,control_signal:b}}if(/叠加|气流.*应力|速度场.*云图|应力云图|aero.*fea|stress.*cloud|airflow.*stress/.test(f)){t.ensureDroneVisible(),m.section.enabled=!1,m.show_aero_field=!0,m.show_fea_overlay=!0,m.impact_wall_visible=!0,t.setCameraPreset("overlay");let y=Math.max(m.joints.rotor_rpm,19869),h=Math.max(m.body_pos_mm[2],65),b=s(p,{target_scope:"scene_entity",mode:"scene_transform",duration_sec:1,joint_targets:{rotor_rpm:y},scene_ops:{show_aero_field:!0,show_fea_overlay:!0},summary:"\u5DF2\u53E0\u52A0\u6DB5\u9053\u6C14\u6D41\u901F\u5EA6\u6D41\u7EBF\u4E0E 4.0 m/s \u649E\u5899 FEA von Mises \u5E94\u529B\u4E91\u56FE"});return a(1,{body_pos_mm:[m.body_pos_mm[0],m.body_pos_mm[1],h],joints:{rotor_rpm:y}},null,x),{ok:!0,control_signal:b}}if(/撞墙|擦墙|防撞|回弹|impact|wall|graze|rebound/.test(f)){let y=s(p,{mode:"trajectory",duration_sec:3.4,joint_targets:{rotor_rpm:20400},scene_ops:{show_fea_overlay:!0,show_aero_field:!0,impact_wall_visible:!0},summary:"4.0 m/s \u4FA7\u5411\u64E6\u5899\u9632\u649E\u56DE\u5F39 (\u0394R=0.34 mm < 1.20 mm \xB7 SF=2.15) + FEA \u5E94\u529B\u4E91\u56FE + 0.71 s PID \u81EA\u7A33"});return o(x),{ok:!0,control_signal:y}}if(/拆下|护桨上盖|卡扣电池|内部主控|下视光流|teardown|inspect.*fc|remove.*guard/.test(f)){t.ensureDroneVisible(),m.section.enabled=!1,m.show_aero_field=!1,m.impact_wall_visible=!1,m.impact_compression_ratio=0,t.setCameraPreset("inspect");let y=s(p,{target_scope:"joint_group",mode:"explode",duration_sec:1.5,joint_targets:{upper_guard_left_lift_mm:48,upper_guard_right_lift_mm:48,hood_lift_mm:72,battery_slide_mm:58,rotor_rpm:0},scene_ops:{focus_parts:["fc_mainboard","thermal_heatsink_al","downward_optical_flow"]},summary:"\u5DF2\u62C6\u4E0B\u5FEB\u62C6\u4E0A\u62A4\u7F51 (+48 mm)\u3001\u9876\u76D6 (+72 mm) \u5E76\u62C9\u51FA\u5361\u6263\u7535\u6C60 (-58 mm)\uFF0C\u66B4\u9732\u4E3B\u63A7\u4E0E\u4E0B\u89C6\u5149\u6D41"});return a(.95,{body_pos_mm:[0,0,0],body_euler_deg:[0,0,0],exploded_ratio:0,joints:y.payload.joint_targets},()=>t.selectPartById("fc_mainboard"),x),{ok:!0,control_signal:y}}let g=/再|继续|增加|减少|多|相对|more|further|delta|\+|by\s+\d/.test(f);if(/云台|镜头|相机|俯仰|gimbal|camera|pitch/.test(f)){t.ensureDroneVisible();let y=Ri(p,15),h=/向下|下压|俯|低头|down|-\d/.test(f),b=/向上|上抬|仰|抬头|up/.test(f),A=h?-Math.abs(y):b?Math.abs(y):y,S=g?Bt(m.joints.gimbal_pitch_deg+A,Jr.gimbal_pitch_deg.min,Jr.gimbal_pitch_deg.max):Bt(A,Jr.gimbal_pitch_deg.min,Jr.gimbal_pitch_deg.max),C=s(p,{target_scope:"joint_group",mode:"pose",duration_sec:.7,joint_targets:{gimbal_pitch_deg:Number(S.toFixed(1))},summary:`\u4E91\u53F0\u4FEF\u4EF0${g?"\u76F8\u5BF9":""}\u8C03\u6574\uFF1A${m.joints.gimbal_pitch_deg.toFixed(1)}\xB0 \u2192 ${S.toFixed(1)}\xB0`});return a(.7,{joints:{gimbal_pitch_deg:S}},null,x),{ok:!0,control_signal:C}}if(/电池|battery/.test(f)){t.ensureDroneVisible();let y=Ri(p,/推回|装回|关闭|insert|close/.test(f)?0:20),h=/推回|装回|插入|收起|push|insert|in|close/.test(f),b=g?Bt(m.joints.battery_slide_mm+(h?-Math.abs(y):Math.abs(y)),0,62):h&&!/\d/.test(p)?0:Bt(y,0,62),A=s(p,{target_scope:"joint_group",mode:"pose",duration_sec:.7,joint_targets:{battery_slide_mm:Number(b.toFixed(1))},summary:`\u80CC\u90E8\u5361\u6263\u7535\u6C60${g?"\u76F8\u5BF9":""}\u6ED1\u79FB\uFF1A${m.joints.battery_slide_mm.toFixed(1)} \u2192 ${b.toFixed(1)} mm`});return a(.7,{joints:{battery_slide_mm:b}},null,x),{ok:!0,control_signal:A}}if(/护罩|网罩|护桨|上盖|顶盖|guard|hood/.test(f)){t.ensureDroneVisible();let y=Ri(p,/合上|装回|close|snap/.test(f)?0:45),h=/合上|装回|扣回|关闭|close|snap/.test(f),b={};if(/下护|下网|lower/.test(f)){let S=Bt(g?m.joints.lower_guard_left_drop_mm+(h?-y:y):h?0:y,0,55);b.lower_guard_left_drop_mm=S,b.lower_guard_right_drop_mm=S}else if(/顶盖|机身盖|hood/.test(f))b.hood_lift_mm=Bt(g?m.joints.hood_lift_mm+(h?-y:y):h?0:y,0,80);else{let S=Bt(g?m.joints.upper_guard_left_lift_mm+(h?-y:y):h?0:y,0,65);b.upper_guard_left_lift_mm=S,b.upper_guard_right_lift_mm=S}let A=s(p,{target_scope:"joint_group",mode:"pose",duration_sec:.75,joint_targets:b,summary:`\u5DF2\u8C03\u8282\u58F3\u4F53/\u5FEB\u62C6\u62A4\u7F51\u673A\u6784\uFF1A${JSON.stringify(b)}`});return a(.75,{joints:b},null,x),{ok:!0,control_signal:A}}if(/爆炸|分解|拆解|explode|disassemble/.test(f)){t.ensureDroneVisible();let y=Ri(p,82),h=Bt(y>1?y/100:y,0,1),b=s(p,{target_scope:"whole_body",mode:"explode",duration_sec:1,scene_ops:{exploded_ratio:h},summary:`\u6574\u673A\u7206\u70B8\u89C6\u56FE\u5DF2\u8BBE\u81F3 ${Math.round(h*100)}%`});return a(1,{exploded_ratio:h},null,x),{ok:!0,control_signal:b}}if(/骨架|avatar|skeleton/.test(f)){t.ensureDroneVisible();let y=/关闭|隐藏|hide|off/.test(f);return m.show_avatar_skeleton=!y,e("agent_chat",!0),{ok:!0,control_signal:s(p,{target_scope:"scene_entity",mode:"scene_transform",duration_sec:.1,scene_ops:{show_avatar_skeleton:m.show_avatar_skeleton},summary:`\u901A\u7528\u9AA8\u67B6\u4E0E\u78B0\u649E\u4EE3\u7406\u53E0\u52A0\u5DF2${m.show_avatar_skeleton?"\u5F00\u542F":"\u5173\u95ED"}`})}}if(/切片|3d\s*打印|层纹|slice|gcode/.test(f))return t.setModule("D"),t.setMfgView("print_slice",75),{ok:!0,control_signal:s(p,{target_scope:"scene_entity",mode:"mfg_preview",duration_sec:.1,scene_ops:{module:"D",mfg_view:"print_slice"},summary:"\u5DF2\u5207\u6362\u81F3\u6A21\u5757 D \xB7 PrusaSlicer 3D \u6253\u5370\u5207\u7247\u5C42\u7EB9\u4E09\u7EF4\u9884\u89C8"})};if(/cnc|刀路|铣削|散热板加工/.test(f)){t.setModule("D");let y=/碳|cfrp/.test(f)?"cnc_cfrp":"cnc_al";return t.setMfgView(y,.55),{ok:!0,control_signal:s(p,{target_scope:"scene_entity",mode:"mfg_preview",duration_sec:.1,scene_ops:{module:"D",mfg_view:y},summary:`\u5DF2\u5207\u6362\u81F3\u6A21\u5757 D \xB7 \u4E09\u8F74 CNC \u5200\u8DEF\u8F68\u8FF9\u4EFF\u771F (${y==="cnc_cfrp"?"T700 \u78B3\u73AF":"Al 6061 \u6563\u70ED\u677F"})`})}}if(/转速|rpm|侧风|风速|wind/.test(f)){t.setModule("C");let y=Ri(p,null);return/侧风|风速|wind/.test(f)&&y!==null?t.setSimParams({wind_ms:Bt(y,0,8.5)}):y!==null&&t.setSimParams({rpm:Bt(y,8e3,32e3)}),{ok:!0,control_signal:s(p,{target_scope:"scene_entity",mode:"sim_param",duration_sec:.1,scene_ops:{module:"C",value:y},summary:`\u5DF2\u66F4\u65B0\u591A\u7269\u7406\u573A\u5B9E\u65F6\u4EFF\u771F\u53C2\u6570 (${p})`})}}if(/升空|起飞|爬升|降落|高度|altitude|climb|land/.test(f)){t.ensureDroneVisible();let y=/降落|落地|land/.test(f),h=Ri(p,y?0:100),b=y?0:Bt(g?m.body_pos_mm[2]+(/下降|降低|down/.test(f)?-h:h):h,0,240),A=b>4?Math.max(m.joints.rotor_rpm,19869):0,S=s(p,{target_scope:"whole_body",mode:"trajectory",duration_sec:1.1,joint_targets:{rotor_rpm:A},ee_targets:{root_airframe:{pos_mm:[m.body_pos_mm[0],m.body_pos_mm[1],b]}},summary:`\u98DE\u884C\u9AD8\u5EA6\u8C03\u81F3 ${b.toFixed(0)} mm (${A} RPM)`});return a(1.1,{body_pos_mm:[m.body_pos_mm[0],m.body_pos_mm[1],b],joints:{rotor_rpm:A}},null,x),{ok:!0,control_signal:S}}return{ok:!1,control_signal:s(p,{target_scope:"whole_body",mode:"pose",duration_sec:0,summary:`\u672A\u8BC6\u522B\u6307\u4EE4 "${p}" \u2014 \u53EF\u5C1D\u8BD5\u8D77\u98DE\u3001\u64E6\u5899\u56DE\u5F39\u3001\u62C6\u76D6\u67E5\u7535\u6C60\u3001\u53E0\u52A0\u6C14\u6D41\u5E94\u529B\u3001Y\u8F74\u534A\u5256\u3001\u4E91\u53F0/\u7535\u6C60\u76F8\u5BF9\u8C03\u8282`})}}return{executeNL:l,cancel(){n=null},tick(d){n&&n.step(d)},get isAnimating(){return!!n}}}function Zs(i,e,t){return Math.min(t,Math.max(e,i))}function wd(i,e,t){let u=i.aero.rpm_curve,p=8e3,f=32e3,m=4,x=C=>34+(Zs(C,p,f)-p)/(f-p)*272,g=C=>110-Zs(C,0,m)/m*94,_=u.map(C=>`${x(C.rpm).toFixed(1)},${g(C.ducted_thrust_n).toFixed(1)}`).join(" "),y=u.map(C=>`${x(C.rpm).toFixed(1)},${g(C.bare_thrust_n).toFixed(1)}`).join(" "),h=pl(i,e,t),b=x(Math.max(p,e)),A=g(h.total_thrust_n),S=g(1.3239);return`
    <svg viewBox="0 0 316 132" class="eng-chart" role="img" aria-label="\u6DB5\u9053\u63A8\u529B-\u8F6C\u901F\u66F2\u7EBF">
      <rect x="0" y="0" width="316" height="132" rx="6" fill="#0b1220"/>
      ${[0,1,2,3,4].map(C=>`
        <line x1="34" y1="${g(C).toFixed(1)}" x2="306" y2="${g(C).toFixed(1)}" stroke="#1e2d44" stroke-width="0.8"/>
        <text x="29" y="${(g(C)+3).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="8.5" font-family="ui-monospace,monospace">${C.toFixed(0)}N</text>
      `).join("")}
      ${[8,16,24,32].map(C=>`
        <text x="${x(C*1e3).toFixed(1)}" y="126" text-anchor="middle" fill="#64748b" font-size="8.5" font-family="ui-monospace,monospace">${C}k</text>
      `).join("")}
      <line x1="34" y1="${S.toFixed(1)}" x2="306" y2="${S.toFixed(1)}" stroke="#22c55e" stroke-width="0.9" stroke-dasharray="3 2" opacity="0.75"/>
      <text x="37" y="${(S-3).toFixed(1)}" fill="#4ade80" font-size="8" font-family="ui-monospace,monospace">1G \u60AC\u505C 1.32N</text>
      <polyline points="${y}" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3 2"/>
      <polyline points="${_}" fill="none" stroke="#38bdf8" stroke-width="2.1"/>
      <line x1="${b.toFixed(1)}" y1="16" x2="${b.toFixed(1)}" y2="110" stroke="#38bdf8" stroke-width="0.8" opacity="0.5"/>
      <circle cx="${b.toFixed(1)}" cy="${A.toFixed(1)}" r="4.2" fill="#00e5ff" stroke="#ffffff" stroke-width="1.4"/>
      <text x="304" y="11" text-anchor="end" fill="#38bdf8" font-size="8.5" font-family="ui-monospace,monospace">\u5B9E\u7EBF=\u6DB5\u9053(+${h.duct_aug_pct}%\u7B49\u529F) \xB7 \u865A\u7EBF=\u88F8\u6868</text>
    </svg>
  `}function Td(i,e,t){let u=["rev0_baseline","rev1_pacf","rev2_optimized"].map(g=>qs(i,g,t)),p=1.8,f=g=>86+Zs(g,0,p)/p*184,m=f(1.2),x=26;return`
    <svg viewBox="0 0 316 128" class="eng-chart" role="img" aria-label="\u649E\u5899\u5F84\u5411\u538B\u7F29\u5BF9\u6BD4">
      <rect x="0" y="0" width="316" height="128" rx="6" fill="#0b1220"/>
      <text x="8" y="12" fill="#94a3b8" font-size="8.5" font-family="ui-monospace,monospace">\u649E\u5899\u901F\u5EA6 ${Number(t).toFixed(1)} m/s \xB7 \u5185\u9677 \u0394R vs 1.20 mm \u95F4\u9699</text>
      ${u.map((g,_)=>{let y=22+_*x,h=Math.max(4,f(g.radial_defl_mm)-86),b=g.rev_key===e,A=g.blade_strike?"#ef4444":g.stress_fail?"#f59e0b":"#22c55e",S=g.rev_key==="rev0_baseline"?"Rev 0 PC-ABS":g.rev_key==="rev1_pacf"?"Rev 1 PA12-CF":"Rev 2.1 CFRP";return`
          <rect x="4" y="${y-2}" width="308" height="21" rx="4" fill="${b?"rgba(56,189,248,0.12)":"transparent"}" stroke="${b?"rgba(56,189,248,0.45)":"none"}"/>
          <text x="80" y="${y+11}" text-anchor="end" fill="${b?"#f8fafc":"#94a3b8"}" font-size="8.8" font-family="ui-monospace,monospace">${S}</text>
          <rect x="86" y="${y+2}" width="${h.toFixed(1)}" height="12" rx="2.5" fill="${A}" opacity="${b?.96:.65}"/>
          <text x="${(86+h+4).toFixed(1)}" y="${y+11}" fill="${A}" font-size="8.6" font-weight="700" font-family="ui-monospace,monospace">${g.radial_defl_mm.toFixed(2)}mm</text>
        `}).join("")}
      <line x1="${m.toFixed(1)}" y1="18" x2="${m.toFixed(1)}" y2="112" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="3 2"/>
      <text x="${m.toFixed(1)}" y="123" text-anchor="middle" fill="#f87171" font-size="8.2" font-family="ui-monospace,monospace">1.20 mm \u95F4\u9699\u4E0A\u9650</text>
    </svg>
  `}function Ad(i,e,t){let u=i.trajectories[e]||i.trajectories.wall_bounce_recovery,p=u.t_s||[0,1],f=p[p.length-1]||3.5,m=w=>34+Zs(w,0,f)/f*272,x=[],g=0,_=1,y="",h="#38bdf8",b="",A=null;e==="palm_takeoff"?(x=u.z_m||[],g=0,_=.6,y="\u638C\u5FC3\u5782\u76F4\u8D77\u98DE\u9AD8\u5EA6 Z (m) \xB7 2.2s \u4E91\u53F0 -30\xB0",h="#22c55e",b="m"):e==="crosswind_hover"?(x=u.roll_deg||[],g=0,_=24,y="4\u7EA7\u4FA7\u98CE (6.5 m/s) \u6297\u98CE\u6EDA\u8F6C\u89D2 (\xB0)",h="#f59e0b",b="\xB0"):(x=u.tilt_deg||[],g=-42,_=25,y="4 m/s \u64E6\u5899\u56DE\u5F39\u59FF\u6001\u89D2 (\xB0) \xB7 1.17s \u81EA\u7A33",h="#38bdf8",b="\xB0",A={x:m(1.7),label:"1.2s \u81EA\u7A33\u7EBF"});let S=w=>108-(Zs(w,g,_)-g)/(_-g||1)*90,C=p.map((w,M)=>`${m(w).toFixed(1)},${S(x[M]??0).toFixed(1)}`).join(" "),F=m(t);return`
    <svg viewBox="0 0 316 128" class="eng-chart" role="img" aria-label="\u98DE\u63A7\u4EFF\u771F\u65F6\u7A0B\u66F2\u7EBF">
      <rect x="0" y="0" width="316" height="128" rx="6" fill="#0b1220"/>
      <text x="8" y="12" fill="#94a3b8" font-size="8.4" font-family="ui-monospace,monospace">${y}</text>
      <line x1="34" y1="${S(0).toFixed(1)}" x2="306" y2="${S(0).toFixed(1)}" stroke="#243247" stroke-width="0.9"/>
      <text x="30" y="22" text-anchor="end" fill="#64748b" font-size="8" font-family="ui-monospace,monospace">${_}${b}</text>
      <text x="30" y="108" text-anchor="end" fill="#64748b" font-size="8" font-family="ui-monospace,monospace">${g}${b}</text>
      <text x="34" y="122" fill="#64748b" font-size="8" font-family="ui-monospace,monospace">0s</text>
      <text x="306" y="122" text-anchor="end" fill="#64748b" font-size="8" font-family="ui-monospace,monospace">${f.toFixed(1)}s</text>
      ${A?`<line x1="${A.x.toFixed(1)}" y1="18" x2="${A.x.toFixed(1)}" y2="108" stroke="#22c55e" stroke-width="1" stroke-dasharray="3 2"/><text x="${(A.x+3).toFixed(1)}" y="29" fill="#4ade80" font-size="7.8" font-family="ui-monospace,monospace">${A.label}</text>`:""}
      <polyline points="${C}" fill="none" stroke="${h}" stroke-width="1.9"/>
      <line x1="${F.toFixed(1)}" y1="18" x2="${F.toFixed(1)}" y2="108" stroke="#00e5ff" stroke-width="1.3"/>
      <circle cx="${F.toFixed(1)}" cy="${S(x[Math.min(x.length-1,Math.round(Zs(t,0,f)/f*(x.length-1)))]??0).toFixed(1)}" r="3.4" fill="#00e5ff" stroke="#fff" stroke-width="1.1"/>
    </svg>
  `}window.__cantusErrors=window.__cantusErrors||[];window.addEventListener("error",i=>{window.__cantusErrors.push(`error: ${i.message||i.error}`)});window.addEventListener("unhandledrejection",i=>{window.__cantusErrors.push(`rejection: ${i.reason}`)});var ke=i=>document.querySelector(i),Mt=i=>Array.from(document.querySelectorAll(i)),Oe=(i,e,t)=>Math.min(t,Math.max(e,i)),_l={rear_battery:{pos:[-160,-28,36],target:[-61.6,0,25.5]},hero:{pos:[176,-154,112],target:[2,0,26]},takeoff:{pos:[232,-196,166],target:[0,0,82]},impact:{pos:[195,-242,146],target:[0,-42,86]},inspect:{pos:[152,-138,130],target:[4,0,42]},overlay:{pos:[192,-208,126],target:[8,-26,52]},section_y:{pos:[88,-198,62],target:[18,-46,28]},section_x:{pos:[192,-96,78],target:[6,0,28]},print_bed:{pos:[0,-238,198],target:[0,-4,8]},cnc_view:{pos:[118,-136,112],target:[0,0,12]}},Zg={duct_guard_frame:{mass_g:20.5,material:"PA12-CF (E=10.5 GPa, \u03C3y=102 MPa)"},cf_duct_ring_inserts:{mass_g:5.8,material:"T700 \u62C9\u6324\u78B3\u7EA4\u7EF4 (E=135 GPa)"},tpu_bumper_left:{mass_g:.9,material:"TPU 95A \u5438\u80FD\u5F39\u6027\u4F53 (22% \u8FDF\u6EDE)"},tpu_bumper_right:{mass_g:.9,material:"TPU 95A \u5438\u80FD\u5F39\u6027\u4F53 (22% \u8FDF\u6EDE)"},upper_fuselage_hood:{mass_g:6.4,material:"PC-ABS \u5DE5\u7A0B\u5171\u6DF7\u6599"},upper_guard_left:{mass_g:1.8,material:"PC-ABS \u5FEB\u62C6\u7F51\u7F69"},upper_guard_right:{mass_g:1.8,material:"PC-ABS \u5FEB\u62C6\u7F51\u7F69"},lower_guard_left:{mass_g:1.5,material:"PC-ABS \u5FEB\u62C6\u7F51\u7F69"},lower_guard_right:{mass_g:1.5,material:"PC-ABS \u5FEB\u62C6\u7F51\u7F69"},gimbal_yoke:{mass_g:1.8,material:"PA12-CF \u51CF\u9707\u4E91\u53F0\u67B6"},camera_head:{mass_g:8.4,material:'Al 6061 + 1/2" CMOS + \u5355\u8F74\u5FAE\u8235\u673A'},fc_mainboard:{mass_g:9.6,material:"6\u5C42 FR-4 + 4\u54081 15A ESC + IMU"},thermal_heatsink_al:{mass_g:3.2,material:"Al 6061-T6 \u94DD\u5408\u91D1 (167 W/m\xB7K)"},downward_optical_flow:{mass_g:3.2,material:"FR-4 + \u5149\u5B66\u73BB\u7483 + ToF \u6D4B\u8DDD"},snap_battery_pack:{mass_g:42,material:"2S 7.3V 1435mAh \u667A\u80FD\u9502\u7535"},prop_fl:{mass_g:4.95,material:"1103 \u7535\u673A (4.1g) + PC-CF20 \u4E09\u53F6\u6868 (0.85g)"},prop_fr:{mass_g:4.95,material:"1103 \u7535\u673A (4.1g) + PC-CF20 \u4E09\u53F6\u6868 (0.85g)"},prop_rl:{mass_g:4.95,material:"1103 \u7535\u673A (4.1g) + PC-CF20 \u4E09\u53F6\u6868 (0.85g)"},prop_rr:{mass_g:4.95,material:"1103 \u7535\u673A (4.1g) + PC-CF20 \u4E09\u53F6\u6868 (0.85g)"}};function jg(i){let e=Number(i)||0;return e>=1024*1024?`${(e/1024/1024).toFixed(2)} MB`:e>=1024?`${(e/1024).toFixed(1)} KB`:`${e} B`}function Pi(i,e,t){if(!i?.length||!e?.length)return 0;if(t<=i[0])return e[0];if(t>=i[i.length-1])return e[e.length-1];for(let n=0;n<i.length-1;n++)if(t>=i[n]&&t<=i[n+1]){let s=(t-i[n])/(i[n+1]-i[n]||1);return e[n]+(e[n+1]-e[n])*s}return e[e.length-1]}function Jg(i){i.world.updateMatrixWorld(!0);let e=[...Object.entries(i.partRoots||{}),["palm_pad",i.pad]],t=new Set(["gimbal_yoke","motor_fl","motor_fr","motor_rl","motor_rr","duct_guard_frame"]);for(let[n,s]of e){if(!s||t.has(n))continue;s.updateMatrixWorld(!0);let r=s.matrixWorld.clone().invert(),a=new Map,o=[];if(s.traverse(c=>{if(!c.isMesh||!c.geometry||!c.material||Array.isArray(c.material)||c.userData?.partId&&c.userData.partId!==n&&n!=="palm_pad")return;let l=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(let u of Object.keys(l.attributes))u!=="position"&&u!=="normal"&&l.deleteAttribute(u);l.attributes.normal||l.computeVertexNormals(),l.applyMatrix4(r.clone().multiply(c.matrixWorld));let d=c.material.uuid;a.has(d)||a.set(d,{mat:c.material,geos:[],userData:{...c.userData},castShadow:c.castShadow,receiveShadow:c.receiveShadow}),a.get(d).geos.push(l),o.push(c)}),!(o.length<=4)){for(let c of o)c.parent&&c.parent.remove(c);for(let c of a.values()){let l=Ws(c.geos,!1);if(!l)continue;l.computeBoundingBox(),l.computeBoundingSphere();let d=new $e(l,c.mat);d.name=`${n}_batched`,d.userData=c.userData,d.castShadow=c.castShadow,d.receiveShadow=c.receiveShadow,s.add(d);for(let u of c.geos)u.dispose()}}}if(i.frame){i.frame.updateMatrixWorld(!0);let n=i.frame.matrixWorld.clone().invert(),s=new Map,r=[];if(i.frame.traverse(a=>{if(!a.isMesh||!a.geometry||!a.material||Array.isArray(a.material)||a.userData?.partId!=="duct_guard_frame")return;let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&o.deleteAttribute(l);o.attributes.normal||o.computeVertexNormals(),o.applyMatrix4(n.clone().multiply(a.matrixWorld));let c=a.material.uuid;s.has(c)||s.set(c,{mat:a.material,geos:[],userData:{...a.userData},castShadow:a.castShadow,receiveShadow:a.receiveShadow}),s.get(c).geos.push(o),r.push(a)}),r.length>4){for(let a of r)a.parent&&a.parent.remove(a);for(let a of s.values()){let o=Ws(a.geos,!1);if(!o)continue;let c=new $e(o,a.mat);c.name="duct_guard_frame_batched",c.userData=a.userData,c.castShadow=a.castShadow,c.receiveShadow=a.receiveShadow,i.frame.add(c);for(let l of a.geos)l.dispose()}}}for(let n of["FL","FR","RL","RR"]){let s=i.motors?.[n]?.motor,r=i.motors?.[n]?.bell;if(!s)continue;s.updateMatrixWorld(!0);let a=s.matrixWorld.clone().invert(),o=new Map,c=[];if(s.traverse(l=>{if(!l.isMesh||!l.geometry||!l.material||Array.isArray(l.material))return;let d=l;for(;d&&d!==s;){if(d===r)return;d=d.parent}let u=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();for(let f of Object.keys(u.attributes))f!=="position"&&f!=="normal"&&u.deleteAttribute(f);u.attributes.normal||u.computeVertexNormals(),u.applyMatrix4(a.clone().multiply(l.matrixWorld));let p=l.material.uuid;o.has(p)||o.set(p,{mat:l.material,geos:[],userData:{...l.userData},castShadow:!1,receiveShadow:!1}),o.get(p).geos.push(u),c.push(l)}),c.length>4){for(let l of c)l.parent&&l.parent.remove(l);for(let l of o.values()){let d=Ws(l.geos,!1);if(!d)continue;let u=new $e(d,l.mat);u.name=`${n}_stator_batched`,u.userData=l.userData,s.add(u);for(let p of l.geos)p.dispose()}}}}function Ed(){let i=ke("#viewport"),e=ke("#stage");if(!i||!e)return;let t=new nl({canvas:i,antialias:!0,alpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=ro,t.toneMapping=po,t.toneMappingExposure=1.06,t.outputColorSpace=en,t.localClippingEnabled=!0;let n=new br;n.background=new Ke(15134197),n.fog=new yr(15134197,560,1500);let s=new $e(new Sr(740,96),new Wt({color:14476526,roughness:.92,metalness:.02}));s.position.z=-.12,s.receiveShadow=!0,n.add(s);let r=new Yi(640,32,9741240,13358561);r.rotation.x=Math.PI/2,r.position.z=.01,r.material.transparent=!0,r.material.opacity=.42,n.add(r),n.add(new Br(16317439,13621475,1.38));let a=new qi(16775922,1.88);a.position.set(160,-180,360),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-240,right:240,top:240,bottom:-240,near:60,far:920}),a.shadow.bias=-2e-4,a.shadow.normalBias=.2,n.add(a);let o=new qi(14412542,.72);o.position.set(-220,180,160),n.add(o);let c=new qi(14742270,.56);c.position.set(-140,-160,110),n.add(c);let l=new Zt(36,1.5,1.5,2600);l.up.set(0,0,1),l.position.set(..._l.hero.pos);let d=new al(l,i);d.enableDamping=!0,d.dampingFactor=.08,d.minPolarAngle=.08,d.maxPolarAngle=Math.PI*.485,d.minDistance=80,d.maxDistance=620,d.screenSpacePanning=!0,d.target.set(..._l.hero.target),d.update();let u=ud();u.world.traverse(v=>{v.isMesh&&(v.castShadow=["duct_guard_frame","upper_fuselage_hood","upper_guard_left","upper_guard_right","snap_battery_pack","camera_head"].includes(v.userData?.partId),v.receiveShadow=!0)}),Jg(u),n.add(u.world);let p=_d(u,t),f=gd(n,p),m=xd(u),x=yd(u),g=bd(u),_=vd(n,u);function y(){return{...hd(),active_module:"A",clean_capture:!1,section:{enabled:!1,axis:"Y",pos_mm:-55,flip:!1},sim_params:{rpm:19869,wind_ms:0,impact_ms:4,hd_ratio:1.5,fea_rev:"rev2_optimized"},sim_playback:{playing:!1,scenario:"wall_bounce_recovery",time_s:0,chart_tab:"fea"},mfg:{view:"none",assembly_step:8,assembly_playing:!1,print_plate:"pa12cf",print_layer:100,print_playing:!1,cnc_progress:.55,cnc_playing:!1,bom_filter:"\u5168\u90E8"},last_control_signal:null}}let h=y(),b=structuredClone(Zc),A=structuredClone(Jc),S=null;function C(v,U=!1){let E=_l[v]||_l.hero;U?(S=null,l.position.set(...E.pos),d.target.set(...E.target),d.update(),l.updateMatrixWorld(!0)):S={pos:new L(...E.pos),target:new L(...E.target)}}d.addEventListener("start",()=>{S=null});function F(){let v=Math.min(62,h.joints.battery_slide_mm+h.exploded_ratio*58),U=Math.min(80,h.joints.hood_lift_mm+h.exploded_ratio*76),E=A.summary?.nominal_auw_g||132.3,se=(-8.163-42*v)/E,Z=0,ie=(2559.65+6.4*U)/E,ee=0,K=0,Me=21.3,Ne=Math.hypot(se-ee,Z-K),Ge=h.active_module==="C"?h.sim_params.rpm:h.joints.rotor_rpm,et=h.active_module==="C"?h.sim_params.hd_ratio:Oe((h.body_pos_mm[2]+13.2)/52.8,.25,3),yt=pl(b,Ge,et),Rt=jc(b,h.sim_params.wind_ms),ls=qs(b,h.sim_params.fea_rev,h.sim_params.impact_ms);return{mass_g:E,auw_limit_g:135,com_local_mm:[Number(se.toFixed(2)),Number(Z.toFixed(2)),Number(ie.toFixed(2))],cot_local_mm:[ee,K,Me],com_cot_offset_mm:Number(Ne.toFixed(2)),aero:yt,wind:Rt,fea:ls}}function w(){h.mfg.view!=="none"&&(h.mfg.view="none",h.mfg.assembly_playing=!1,h.mfg.print_playing=!1,h.mfg.cnc_playing=!1,os(u,h),u.world.visible=!0)}function M(v){let U=v&&u.partRoots[v]?v:null;h.selected_part_id=U,f.setSelected(U?u.partRoots[U]:null),be()}function D(){h.mfg.view==="none"&&os(u,h),p.update(h.section)}function N(v,U=!0){U&&(h.revision+=1),h.updated_by=v,D(),re()}async function W(){if(typeof fetch!="function"||location.protocol==="file:")return;let v=async se=>{try{let Z=await fetch(se,{cache:"no-store"});return Z.ok?await Z.json():null}catch{return null}},[U,E]=await Promise.all([v("./data/sim_bundle.json"),v("./data/mfg_bundle.json")]);U&&(b=fd(U)),E&&(A=pd(E)),Re(),at(),Ie(),re()}let X=Sd(()=>h,(v,U)=>N(v,U),{ensureDroneVisible:w,setCameraPreset:C,selectPartById:M,setModule:v=>I(v),setMfgView:(v,U)=>oe(v,U),setSimParams:v=>ue(v)}),$=new kr,k=new fe,B={active:!1,kind:null,role:null,partId:null,startX:0,startY:0,lastX:0,lastY:0,startVal:0,startBodyPos:[0,0,0],startBodyEuler:[0,0,0],rotateWhole:!1,movedPx:0,pointerId:null};function q(v){let U=i.getBoundingClientRect();return k.x=(v.clientX-U.left)/U.width*2-1,k.y=-((v.clientY-U.top)/U.height)*2+1,U}function te(v){if(!u.world.visible)return null;q(v),$.setFromCamera(k,l);let U=$.intersectObject(u.craft,!0);for(let E of U)if(!(!E.object.visible||!E.object.isMesh)&&E.object.userData&&E.object.userData.partId){if(h.section.enabled&&p.clipPlane.distanceToPoint(E.point)<-.5)continue;return E}return null}function ce(v){if(!h.section.enabled||!u.world.visible)return null;q(v),$.setFromCamera(k,l);let U=$.intersectObjects(p.handleMeshes.slice(0,2),!1);return U.length?U[0]:null}let xe=new Set(["gimbal","battery","upper_guard_left","upper_guard_right","lower_guard_left","lower_guard_right","hood","prop"]),Te=0,Y=0;i.addEventListener("pointerdown",v=>{if(Te=v.clientX,Y=v.clientY,B.movedPx=0,v.button===0&&h.section.enabled&&ce(v)){X.cancel(),S=null,d.enabled=!1,B.active=!0,B.kind="section",B.startX=v.clientX,B.startY=v.clientY,B.lastX=v.clientX,B.lastY=v.clientY,B.startVal=h.section.pos_mm,B.pointerId=v.pointerId,i.setPointerCapture(v.pointerId),i.style.cursor="grabbing";return}if(h.mfg.view==="none"){if(h.interaction_mode==="drag_part"&&v.button===0){let U=te(v);if(U&&xe.has(U.object.userData.dragRole)){X.cancel(),S=null,d.enabled=!1;let E=U.object.userData.dragRole,se=U.object.userData.partId;M(se),B.active=!0,B.kind="part",B.role=E,B.partId=se,B.startX=v.clientX,B.startY=v.clientY,B.lastX=v.clientX,B.lastY=v.clientY,B.pointerId=v.pointerId,E==="gimbal"?B.startVal=h.joints.gimbal_pitch_deg:E==="battery"?B.startVal=h.joints.battery_slide_mm:E==="upper_guard_left"?B.startVal=h.joints.upper_guard_left_lift_mm:E==="upper_guard_right"?B.startVal=h.joints.upper_guard_right_lift_mm:E==="lower_guard_left"?B.startVal=h.joints.lower_guard_left_drop_mm:E==="lower_guard_right"?B.startVal=h.joints.lower_guard_right_drop_mm:E==="hood"?B.startVal=h.joints.hood_lift_mm:E==="prop"&&(B.startVal=h.joints.rotor_rpm),i.setPointerCapture(v.pointerId),i.style.cursor="grabbing";return}}h.interaction_mode==="drag_whole"&&(v.button===0||v.button===2)&&te(v)&&(X.cancel(),S=null,d.enabled=!1,B.active=!0,B.kind="whole",B.rotateWhole=v.shiftKey||v.button===2,B.startX=v.clientX,B.startY=v.clientY,B.lastX=v.clientX,B.lastY=v.clientY,B.startBodyPos=[...h.body_pos_mm],B.startBodyEuler=[...h.body_euler_deg],B.pointerId=v.pointerId,i.setPointerCapture(v.pointerId),i.style.cursor="grabbing")}}),i.addEventListener("pointermove",v=>{let U=v.clientX-B.lastX,E=v.clientY-B.lastY;if(B.movedPx+=Math.hypot(U,E),B.active){let se=v.clientX-B.startX,Z=v.clientY-B.startY;if(B.lastX=v.clientX,B.lastY=v.clientY,B.kind==="section"){let ie=h.section.axis,ee=u.craft.localToWorld(new L(0,0,22)).project(l),K=ie==="X"?new L(30,0,22):ie==="Y"?new L(0,30,22):new L(0,0,52),Me=u.craft.localToWorld(K).project(l),Ne=i.getBoundingClientRect(),Ge=(Me.x-ee.x)*Ne.width/2,et=-(Me.y-ee.y)*Ne.height/2,yt=Math.hypot(Ge,et)||1,Rt=(se*Ge+Z*et)/yt;h.section.pos_mm=Oe(B.startVal+Rt*.45,-80,80),N("user_drag",!0);return}if(B.kind==="part"){let ie=B.role;if(ie==="gimbal")h.joints.gimbal_pitch_deg=Oe(B.startVal-Z*.65,-90,60);else if(ie==="battery"){let ee=u.craft.localToWorld(new L(-33,0,16.2)).project(l),K=u.craft.localToWorld(new L(-63,0,16.2)).project(l),Me=i.getBoundingClientRect(),Ne=(K.x-ee.x)*Me.width/2,Ge=-(K.y-ee.y)*Me.height/2,et=Math.hypot(Ne,Ge),yt=et>12?(se*Ne+Z*Ge)/et:-se*.8+Z*.6,Rt=B.startVal+yt*.55;h.joints.battery_slide_mm=Oe(Rt<2.2?0:Rt,0,62)}else ie==="upper_guard_left"?h.joints.upper_guard_left_lift_mm=Oe(B.startVal-Z*.42,0,65):ie==="upper_guard_right"?h.joints.upper_guard_right_lift_mm=Oe(B.startVal-Z*.42,0,65):ie==="lower_guard_left"?h.joints.lower_guard_left_drop_mm=Oe(B.startVal+Z*.42,0,55):ie==="lower_guard_right"?h.joints.lower_guard_right_drop_mm=Oe(B.startVal+Z*.42,0,55):ie==="hood"?h.joints.hood_lift_mm=Oe(B.startVal-Z*.48,0,80):ie==="prop"&&(h.joints.rotor_phase_rad+=(U-E)*.06,h.joints.rotor_rpm=Oe(h.joints.rotor_rpm+Math.hypot(U,E)*180,8e3,32e3),h.show_aero_field=!0);N("user_drag",!0)}else if(B.kind==="whole"){if(B.rotateWhole)h.body_euler_deg[0]=Oe(B.startBodyEuler[0]+se*.28,-38,38),h.body_euler_deg[1]=Oe(B.startBodyEuler[1]+Z*.28,-38,38);else{let ie=new L;l.getWorldDirection(ie);let ee=ie.clone().cross(l.up).normalize(),K=l.position.distanceTo(d.target)*.0024,Me=Oe(B.startBodyPos[0]+ee.x*se*K,-160,160),Ne=Oe(B.startBodyPos[1]+ee.y*se*K,-135,135),Ge=Oe(B.startBodyPos[2]-Z*K,0,220);h.body_pos_mm=[Me,Ne,Ge],Ge>3.5?h.joints.rotor_rpm=Math.max(h.joints.rotor_rpm,19869):Ge<=1&&h.joints.rotor_rpm<=20500&&(h.joints.rotor_rpm=0)}N("user_drag",!0)}return}if(v.buttons===0&&u.world.visible){if(h.section.enabled&&ce(v)){i.style.cursor="ns-resize";return}let se=te(v);if(se){let Z=se.object.userData.partId,ie=h.interaction_mode==="drag_part"&&xe.has(se.object.userData.dragRole)||h.interaction_mode==="drag_whole";i.style.cursor=ie?"grab":"pointer",f.setHover(u.partRoots[Z]||null)}else i.style.cursor="grab",f.setHover(null)}});function de(v){if(B.active){B.active=!1,d.enabled=!0,i.style.cursor="grab";try{B.pointerId!==null&&i.releasePointerCapture(B.pointerId)}catch{}B.pointerId=null;return}if(v&&Math.hypot(v.clientX-Te,v.clientY-Y)<5&&u.world.visible){let U=te(v);M(U?U.object.userData.partId:null),N("user_drag",!1)}}i.addEventListener("pointerup",de),i.addEventListener("pointercancel",de),i.addEventListener("contextmenu",v=>v.preventDefault());function he(){let v=e.getBoundingClientRect(),U=Math.max(120,Math.floor(v.width)),E=Math.max(120,Math.floor(v.height)),se=Math.min(1.5,window.devicePixelRatio||1);t.setPixelRatio(se),t.setSize(U,E,!1);let Z=U/E;l.fov=Z<.85?50:36,l.aspect=Z,l.updateProjectionMatrix()}he(),new ResizeObserver(he).observe(e);let O=ke("#callouts"),V=[{id:"upper_fuselage_hood",label:"\u9876\u90E8\u6574\u6D41\u7F69",side:"left",yPct:.16},{id:"fc_mainboard",label:"\u4E3B\u63A7 + Al \u6563\u70ED\u677F",side:"left",yPct:.34},{id:"snap_battery_pack",label:"\u5361\u6263\u9502\u7535\u6C60 (-X)",side:"left",yPct:.56},{id:"upper_guard_left",label:"\u5FEB\u62C6\u62A4\u6868\u7F51\u7F69",side:"left",yPct:.76},{id:"camera_head",label:"4K \u5355\u8F74\u673A\u68B0\u4E91\u53F0",side:"right",yPct:.22},{id:"prop_fr",label:"\xD850.4 \u4E09\u53F6\u6DB5\u9053\u6868",side:"right",yPct:.44},{id:"tpu_bumper_right",label:"TPU 95A \u9632\u649E\u6761",side:"right",yPct:.66},{id:"downward_optical_flow",label:"\u4E0B\u89C6\u5149\u6D41 ToF",side:"right",yPct:.84}];function pe(v){let U=u.anchorPoints[v],E=u.partRoots[v]||u.craft,se=new L;if(v==="body"||!U)E.getWorldPosition(se);else if(E===u.craft)se.set(...U).applyMatrix4(u.craft.matrixWorld);else if(v==="snap_battery_pack")se.set(...U).applyMatrix4(E.matrixWorld);else{let ee=new zn().setFromObject(E);ee.isEmpty()?se.set(...U).applyMatrix4(u.craft.matrixWorld):ee.getCenter(se)}let Z=se.clone().project(l),ie=i.getBoundingClientRect();return{x:Number(((Z.x+1)/2*ie.width).toFixed(1)),y:Number(((1-Z.y)/2*ie.height).toFixed(1)),clientX:Number((ie.left+(Z.x+1)/2*ie.width).toFixed(1)),clientY:Number((ie.top+(1-Z.y)/2*ie.height).toFixed(1)),visible:Z.z>=-1&&Z.z<=1}}function Ae(){if(!O)return;if(!h.show_labels||h.clean_capture||!u.world.visible){O.innerHTML&&(O.innerHTML="");return}let v=i.getBoundingClientRect(),U=v.width,E=v.height;O.setAttribute("viewBox",`0 0 ${U} ${E}`);let se="";for(let Z of V){let ie=pe(Z.id);if(!ie.visible)continue;let ee=Z.side==="left",K=ee?12:U-128,Me=Math.round(E*Z.yPct),Ne=ee?K+116:K,Ge=ee?K+130:K-14;se+=`<polyline points="${Ne},${Me} ${Ge},${Me} ${ie.x},${ie.y}" fill="none" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.82"/>`,se+=`<circle cx="${ie.x}" cy="${ie.y}" r="3.1" fill="#0ea5e9" stroke="#ffffff" stroke-width="1"/>`,se+=`<rect x="${K}" y="${Me-11}" width="116" height="22" rx="4" fill="rgba(11,17,27,0.88)" stroke="rgba(56,189,248,0.65)" stroke-width="1"/>`,se+=`<text x="${K+58}" y="${Me}" text-anchor="middle" dominant-baseline="central" fill="#e2e8f0" font-size="10.5" font-family="sans-serif">${Z.label}</text>`}O.innerHTML=se}function be(){let v=ke("#selected-card");if(!v)return;let U=h.selected_part_id?cd[h.selected_part_id]:null;if(!U){v.innerHTML='<div class="sel-empty">\u70B9\u51FB\u4EFB\u610F\u4E09\u7EF4\u90E8\u4EF6\u9AD8\u4EAE\u8F6E\u5ED3\uFF08\u7EAF\u8FB9\u7EBF\u4E0D\u67D3\u8272\uFF09\u3002\u5207\u81F3\u300C\u90E8\u4EF6\u62D6\u62FD\u300D\u53EF\u76F4\u63A5\u62D6\u62C9\u4E91\u53F0\u3001\u7535\u6C60\u3001\u62A4\u7F51\u4E0E\u65CB\u7FFC\u3002</div>';return}let E=Zg[U.id]||{};v.innerHTML=`
      <div class="sel-head">
        <div>
          <div class="sel-title">${U.zh}</div>
          <div class="sel-code">${U.id}</div>
        </div>
        <span class="badge-cyan">${E.mass_g??U.mass_g} g</span>
      </div>
      <div class="kv-grid">
        <div><span>\u6750\u6599</span><b>${E.material??U.material}</b></div>
        <div><span>\u6A21\u91CF / \u5C48\u670D</span><b>${U.youngs_modulus_gpa} GPa / ${U.yield_strength_mpa} MPa</b></div>
      </div>
    `}function Re(){let v=ke("#bom-tbody");if(!v)return;let U=h.mfg.bom_filter||"\u5168\u90E8",E=A.bom||[],se=U.toLowerCase(),Z=U==="\u5168\u90E8"||!U?E:E.filter(Ge=>Ge.category===U||String(Ge.material||"").toLowerCase().includes(se)||String(Ge.name||"").toLowerCase().includes(se)||String(Ge.part_id||"").toLowerCase().includes(se));v.innerHTML=Z.map(Ge=>`
        <tr data-bom-row data-bom-part="${Ge.part_id}" class="bom-row ${h.selected_part_id===Ge.part_id?"selected":""}">
          <td><div class="bom-name">${Ge.name}</div><div class="bom-sub">${Ge.process}</div></td>
          <td><span class="cat-pill">${Ge.category}</span></td>
          <td class="num">${Ge.qty}</td>
          <td class="num"><b>${Number(Ge.total_mass_g).toFixed(2)}g</b></td>
        </tr>`).join(""),v.querySelectorAll("tr[data-bom-part]").forEach(Ge=>{Ge.addEventListener("click",()=>{let et=Ge.dataset.bomPart,yt=et.startsWith("motor_")?et.replace("motor_","prop_"):et;h.mfg.view!=="none"&&h.mfg.view!=="assembly"&&oe("assembly",8),M(yt),Re()})});let ie=A.summary?.nominal_auw_g||132.3,ee=A.summary?.auw_limit_g||135,K=Oe(ie/ee*100,0,100),Me=ke("#auw-bar-fill"),Ne=ke("#auw-bar-text");Me&&(Me.style.width=`${K.toFixed(1)}%`,Me.classList.toggle("fail",ie>ee)),Ne&&(Ne.textContent=`${ie.toFixed(1)} g / ${ee.toFixed(1)} g (\u4F59\u91CF ${(ee-ie).toFixed(1)} g \xB7 PASS)`)}function at(){let v=ke("#downloads-list");if(!v)return;let U=A.downloads||[];v.innerHTML=U.map(E=>`
        <a class="dl-item" href="${E.href}" download="${E.filename}">
          <div class="dl-meta">
            <div class="dl-title">${E.title}</div>
            <div class="dl-desc">${E.desc}</div>
          </div>
          <div class="dl-right">
            <span class="dl-fmt">${E.format}</span>
            <span class="dl-sz">${jg(E.size_bytes)}</span>
          </div>
        </a>`).join("")}function Ie(){let v=ke("#g19-body");if(!v)return;let U=b.g19_parameters||[],E=b.claim_audit||{},se=b.fea.revisions.rev0_baseline,Z=b.fea.revisions.rev1_pacf,ie=b.fea.revisions.rev2_optimized;v.innerHTML=`
      <div class="g19-banner pass">
        <b>${E.verdict||"PASS \xB7 \u96F6\u4F5C\u5F0A\u96F6\u6536\u7A84\u6838\u67E5\u901A\u8FC7"}</b>
        <span>\u6536\u7A84\u4E3B\u5F20\u6570\uFF1A${E.narrowed_claims_count??0} \xB7 \u6C42\u89E3\u5668\uFF1A${(E.solvers||[]).length} \u9879\u5168\u771F\u7269\u7406\u6C42\u89E3</span>
      </div>
      <div class="g19-sec-title">G19 \u9884\u6CE8\u518C\u9501\u5B9A\u53C2\u6570\u4E0E\u7269\u7406\u8FB9\u754C\uFF08\u4E25\u7981\u4E3A\u8FC7\u5173\u677E\u52A8\uFF09</div>
      <table class="g19-table">
        <thead><tr><th>\u5206\u7C7B</th><th>\u9501\u5B9A\u53C2\u6570</th><th>\u53D6\u503C\u4E0E\u8FB9\u754C</th><th>\u4F9D\u636E</th></tr></thead>
        <tbody>
          ${U.map(ee=>`<tr><td>${ee.group}</td><td><b>${ee.name}</b></td><td class="mono">${ee.value}</td><td>${ee.source}</td></tr>`).join("")}
        </tbody>
      </table>
      <div class="g19-sec-title">Rev 0 \u2192 Rev 1 \u2192 Rev 2.1 \u7269\u7406\u6536\u655B\u8FED\u4EE3\uFF084.0 m/s \xB7 135 g \xB7 1.20 mm \u95F4\u9699\u9501\u5B9A\uFF09</div>
      <table class="g19-table">
        <thead><tr><th>\u7248\u672C</th><th>\u7ED3\u6784\u65B9\u6848</th><th>\u5F84\u5411\u538B\u7F29 \u0394R</th><th>\u57FA\u4F53\u5E94\u529B / SF</th><th>\u5224\u5B9A</th></tr></thead>
        <tbody>
          <tr><td><b>Rev 0</b></td><td>PC-ABS 1.0mm + 3\u7B4B</td><td class="mono err">${se.radial_defl_4ms_mm.toFixed(2)} mm</td><td class="mono err">${se.matrix_vm_4ms_mpa.toFixed(1)} MPa (SF ${se.sf_4ms})</td><td><span class="tag-fail">FAIL \u6253\u6868</span></td></tr>
          <tr><td><b>Rev 1</b></td><td>PA12-CF + T\u7FFC\u7F18 + 6\u7B4B</td><td class="mono ok">${Z.radial_defl_4ms_mm.toFixed(2)} mm</td><td class="mono warn">${Z.matrix_vm_4ms_mpa.toFixed(1)} MPa (SF ${Z.sf_4ms})</td><td><span class="tag-warn">\u5E94\u529B\u8D85\u9650</span></td></tr>
          <tr><td><b>Rev 2.1</b></td><td>PA12-CF + T700 CFRP + TPU</td><td class="mono ok">${ie.radial_defl_4ms_mm.toFixed(2)} mm</td><td class="mono ok">${ie.matrix_vm_4ms_mpa.toFixed(1)} MPa (SF ${ie.sf_4ms})</td><td><span class="tag-pass">PASS</span></td></tr>
        </tbody>
      </table>
      <div class="g19-note">${E.notes||""}</div>
    `}function re(){let v=F();Mt("[data-module]").forEach(ze=>{ze.classList.toggle("active",ze.dataset.module===h.active_module)}),Mt(".mod-pane").forEach(ze=>{ze.classList.toggle("active",ze.dataset.pane===h.active_module)}),Mt("[data-mode]").forEach(ze=>{ze.classList.toggle("active",ze.dataset.mode===h.interaction_mode)});let U={skeleton:h.show_avatar_skeleton,aero:h.show_aero_field,fea:h.show_fea_overlay,labels:h.show_labels};Mt("[data-overlay]").forEach(ze=>{ze.classList.toggle("active",!!U[ze.dataset.overlay])}),Mt("[data-layer]").forEach(ze=>{ze.classList.toggle("active",!!h.layers[ze.dataset.layer])}),ke("#btn-section-toggle")?.classList.toggle("active",!!h.section.enabled),Mt("[data-sec-axis]").forEach(ze=>{ze.classList.toggle("active",ze.dataset.secAxis===h.section.axis)});let E=(ze,Un,R)=>{let z=ke(`#${ze}`),J=ke(`#${ze}-val`);z&&document.activeElement!==z&&(z.value=String(Un)),J&&(J.textContent=R)};E("sl-sec-pos",h.section.pos_mm.toFixed(1),`${h.section.pos_mm.toFixed(1)} mm`),E("sl-explode",Math.round(h.exploded_ratio*100),`${Math.round(h.exploded_ratio*100)}%`),E("sl-gimbal",h.joints.gimbal_pitch_deg.toFixed(1),`${h.joints.gimbal_pitch_deg.toFixed(1)}\xB0`),E("sl-battery",h.joints.battery_slide_mm.toFixed(1),`${h.joints.battery_slide_mm.toFixed(1)} mm`);let se=(h.joints.upper_guard_left_lift_mm+h.joints.upper_guard_right_lift_mm)/2;E("sl-uguard",se.toFixed(1),`${se.toFixed(1)} mm`);let Z=(h.joints.lower_guard_left_drop_mm+h.joints.lower_guard_right_drop_mm)/2;E("sl-lguard",Z.toFixed(1),`${Z.toFixed(1)} mm`),E("sl-hood",h.joints.hood_lift_mm.toFixed(1),`${h.joints.hood_lift_mm.toFixed(1)} mm`);let ie=ke("#b-com-readout");ie&&(ie.innerHTML=`
        <div><span>\u91CD\u5FC3 CoM</span><b>[${v.com_local_mm.join(", ")}] mm</b></div>
        <div><span>\u63A8\u529B\u4E2D\u5FC3 CoT</span><b>[0.00, 0.00, 21.30] mm</b></div>
        <div><span>\u5E73\u9762\u504F\u5FC3\u8DDD</span><b class="${v.com_cot_offset_mm<=2?"ok":"warn"}">${v.com_cot_offset_mm.toFixed(2)} mm</b></div>
        <div><span>\u53CC\u5411\u540C\u6B65\u7248\u672C</span><b>rev #${h.revision} \xB7 ${h.updated_by}</b></div>
      `);let ee=ke("#b-signal-json");ee&&(h.last_control_signal?ee.textContent=JSON.stringify(h.last_control_signal,null,2):ee.textContent=JSON.stringify({revision:h.revision,updated_by:h.updated_by,joints:{gimbal_pitch_deg:Number(h.joints.gimbal_pitch_deg.toFixed(1)),battery_slide_mm:Number(h.joints.battery_slide_mm.toFixed(1)),hood_lift_mm:Number(h.joints.hood_lift_mm.toFixed(1)),rotor_rpm:Math.round(h.joints.rotor_rpm)},section:h.section},null,2)),E("sl-sim-rpm",Math.round(h.sim_params.rpm),`${Math.round(h.sim_params.rpm).toLocaleString()} RPM`),E("sl-sim-wind",h.sim_params.wind_ms.toFixed(1),`${h.sim_params.wind_ms.toFixed(1)} m/s`),E("sl-sim-impact",h.sim_params.impact_ms.toFixed(1),`${h.sim_params.impact_ms.toFixed(1)} m/s`),E("sl-sim-hd",h.sim_params.hd_ratio.toFixed(2),`${h.sim_params.hd_ratio.toFixed(2)} (${v.aero.height_mm} mm)`),Mt("[data-fea-rev]").forEach(ze=>{ze.classList.toggle("active",ze.dataset.feaRev===h.sim_params.fea_rev)}),Mt("[data-sim-scen]").forEach(ze=>{ze.classList.toggle("active",ze.dataset.simScen===h.sim_playback.scenario)}),Mt("[data-c-tab]").forEach(ze=>{ze.classList.toggle("active",ze.dataset.cTab===h.sim_playback.chart_tab)});let K=ke("#btn-sim-play");K&&(K.textContent=h.sim_playback.playing?"\u23F8 \u6682\u505C":"\u25B6 \u64AD\u653E");let Me=ke("#c-metrics");Me&&(Me.innerHTML=`
        <div class="m-card"><span>\u603B\u63A8\u529B / \u529F\u7387</span><b>${v.aero.total_thrust_n.toFixed(2)} N \xB7 ${v.aero.total_power_w.toFixed(1)} W</b></div>
        <div class="m-card"><span>\u63A8\u91CD\u6BD4 / \u7B49\u529F\u589E\u76CA</span><b>${v.aero.twr.toFixed(2)} \xB7 +${v.aero.duct_aug_pct}%</b></div>
        <div class="m-card"><span>\u5730\u6548\u589E\u76CA (h/D=${v.aero.hd_ratio})</span><b class="ok">+${v.aero.ge_boost_pct}% (${v.aero.ge_boost}\xD7)</b></div>
        <div class="m-card ${v.wind.overload?"alarm":""}"><span>\u4FA7\u98CE\u503E\u89D2 / \u5360\u7A7A\u6BD4</span><b>${v.wind.roll_deg}\xB0 \xB7 ${v.wind.motor_duty_pct}%</b></div>
        <div class="m-card ${v.fea.blade_strike?"alarm":""}"><span>\u5185\u9677 \u0394R / \u95F4\u9699\u4F59\u91CF</span><b>${v.fea.radial_defl_mm.toFixed(2)} / ${v.fea.remaining_clearance_mm.toFixed(2)} mm</b></div>
        <div class="m-card ${v.fea.alarm?"alarm":""}"><span>\u57FA\u4F53\u5E94\u529B / \u5B89\u5168\u7CFB\u6570</span><b>${v.fea.matrix_vm_mpa} MPa \xB7 SF ${v.fea.sf}</b></div>
      `);let Ne=ke("#c-aero-chart");Ne&&h.active_module==="C"&&(Ne.innerHTML=wd(b,h.sim_params.rpm,h.sim_params.hd_ratio));let Ge=ke("#c-sub-chart");Ge&&h.active_module==="C"&&(Ge.innerHTML=h.sim_playback.chart_tab==="flight"?Ad(b,h.sim_playback.scenario,h.sim_playback.time_s):Td(b,h.sim_params.fea_rev,h.sim_params.impact_ms));let et=ke("#alert-banner");if(et){let ze=[];h.active_module==="C"&&v.wind.overload&&ze.push(`\u98CE\u901F\u8FC7\u8F7D\u544A\u8B66\uFF1A${v.wind.wind_ms} m/s \u8D85\u51FA 7.9 m/s \u6297\u98CE\u7A33\u6001\u5305\u7EBF`),(h.active_module==="C"||h.show_fea_overlay)&&v.fea.alarm&&ze.push(v.fea.status_text),ze.length&&!h.clean_capture?(et.textContent=`\u26A0 ${ze.join(" \uFF5C ")}`,et.style.display="block"):et.style.display="none"}let yt=h.mfg.view==="none"?"assembly":h.mfg.view;Mt("[data-mfg-view]").forEach(ze=>{let Un=ze.dataset.mfgView,R=Un==="cnc_al"&&(yt==="cnc_al"||yt==="cnc_cfrp");ze.classList.toggle("active",Un===yt||R)}),Mt(".mfg-subpane").forEach(ze=>{let Un=ze.dataset.mfgSub,R=Un==="assembly"&&(yt==="assembly"||yt==="none")||Un==="print_slice"&&yt==="print_slice"||Un==="cnc"&&(yt==="cnc_al"||yt==="cnc_cfrp");ze.classList.toggle("active",R)});let Rt=Oe(Math.round(h.mfg.assembly_step),1,8);E("sl-asm-step",Rt,`Step ${Rt} / 8`);let ls=ke("#btn-asm-play");ls&&(ls.textContent=h.mfg.assembly_playing?"\u23F8 \u6682\u505C":"\u25B6 \u81EA\u52A8\u88C5\u914D");let li=(A.assembly_steps||[])[Rt-1],js=ke("#asm-step-card");js&&li&&(js.innerHTML=`
        <div class="step-hd"><b>Step ${li.step} \xB7 ${li.title}</b></div>
        <div class="step-tq">${li.torque}</div>
        <div class="step-nt">${li.note}</div>
      `);let Jt=A.print_preview?.plates?.[h.mfg.print_plate]||A.print_preview?.plates?.pa12cf,ci=Jt?.total_layers||149,Js=ke("#sl-print-layer");Js&&(Js.max=String(ci));let Ii=Oe(Math.round(h.mfg.print_layer),1,ci);E("sl-print-layer",Ii,`Layer ${Ii} / ${ci}`);let Li=ke("#btn-print-play");Li&&(Li.textContent=h.mfg.print_playing?"\u23F8 \u6682\u505C":"\u25B6 \u9010\u5C42\u9884\u89C8"),Mt("[data-print-plate]").forEach(ze=>{ze.classList.toggle("active",ze.dataset.printPlate===h.mfg.print_plate)});let Ks=ke("#print-slice-meta");if(Ks&&Jt){let ze=(.2+(Ii-1)*(Jt.layer_height_mm||.12)).toFixed(2);Ks.innerHTML=`
        <div><span>\u5F53\u524D\u9AD8\u5EA6 Z</span><b>${ze} mm</b></div>
        <div><span>\u5C42\u9AD8 / \u55B7\u5634</span><b>${Jt.layer_height_mm} / \xD8${Jt.nozzle_mm} mm</b></div>
        <div><span>\u8017\u6750 / \u8017\u65F6</span><b>${Jt.filament_g} g \xB7 ${Jt.print_time}</b></div>
        <div><span>\u652F\u6491\u9700\u6C42</span><b class="ok">\u96F6\u652F\u6491 (\u226444.9\xB0)</b></div>
      `}Mt("[data-cnc-part]").forEach(ze=>{ze.classList.toggle("active",ze.dataset.cncPart===h.mfg.view)}),E("sl-cnc-prog",Math.round(h.mfg.cnc_progress*100),`${Math.round(h.mfg.cnc_progress*100)}%`);let Di=ke("#btn-cnc-play");Di&&(Di.textContent=h.mfg.cnc_playing?"\u23F8 \u6682\u505C":"\u25B6 \u5200\u8DEF\u4EFF\u771F");let An=h.mfg.view==="cnc_cfrp"?A.cnc_preview?.cfrp_rings:A.cnc_preview?.al_heatsink,Qs=ke("#cnc-meta");Qs&&An&&(Qs.innerHTML=`
        <div class="kv-grid">
          <div><span>\u5200\u5177</span><b>${An.tool}</b></div>
          <div><span>\u4E3B\u8F74 / \u8FDB\u7ED9</span><b>${An.spindle_rpm} RPM \xB7 F${An.feed_mm_min}</b></div>
          <div><span>\u6BDB\u576F / \u5DE5\u65F6</span><b>${(An.stock_mm||[]).join("\xD7")} mm \xB7 ${An.cycle_min} min</b></div>
          <div><span>\u51B7\u5374\u6392\u5C51</span><b>${An.coolant}</b></div>
        </div>
        <div class="g17-notice">${An.safety_notice}</div>
      `),Mt("[data-bom-cat]").forEach(ze=>{ze.classList.toggle("active",ze.dataset.bomCat===h.mfg.bom_filter)});let cs=ke("#hud-strip");cs&&(h.mfg.view==="print_slice"?cs.innerHTML=`
          <span><i>\u5207\u7247\u6A21\u5F0F</i><b>${h.mfg.print_plate==="pcabs"?"PC-ABS":"PA12-CF"}</b></span>
          <span><i>\u5F53\u524D\u5C42</i><b>${Ii}/${ci}</b></span>
          <span><i>\u5E73\u53F0</i><b>250\xD7210 mm</b></span>
          <span><i>\u652F\u6491</i><b>\u96F6\u652F\u6491</b></span>
        `:h.mfg.view==="cnc_al"||h.mfg.view==="cnc_cfrp"?cs.innerHTML=`
          <span><i>CNC</i><b>${h.mfg.view==="cnc_cfrp"?"T700 \u78B3\u73AF":"Al 6061 \u6563\u70ED\u677F"}</b></span>
          <span><i>\u8FDB\u5EA6</i><b>${Math.round(h.mfg.cnc_progress*100)}%</b></span>
          <span><i>\u8DEF\u5F84</i><b>G0 \u84DD / G1 \u6A59</b></span>
          <span><i>\u95E8\u7981</i><b>G17 \u4EBA\u5DE5\u590D\u6838</b></span>
        `:cs.innerHTML=`
          <span><i>RPM</i><b>${v.aero.rpm.toLocaleString()}</b></span>
          <span><i>\u63A8\u529B</i><b>${v.aero.total_thrust_n.toFixed(2)} N</b></span>
          <span><i>TWR</i><b>${v.aero.twr.toFixed(2)}</b></span>
          <span><i>CoM\u2013CoT</i><b>${v.com_cot_offset_mm.toFixed(2)} mm</b></span>
          <span><i>\u6868\u5C16\u4F59\u91CF</i><b class="${v.fea.blade_strike&&h.show_fea_overlay?"err":""}">${v.fea.remaining_clearance_mm.toFixed(2)}/${v.fea.tip_gap_mm.toFixed(2)} mm</b></span>
        `);let Kr=ke("#fea-legend");if(Kr){Kr.style.display=h.show_fea_overlay&&u.world.visible?"block":"none";let ze=ke("#fea-peak-text");ze&&(ze.textContent=`${v.fea.rev_short} \xB7 ${v.fea.matrix_vm_mpa} MPa \xB7 \u0394R ${v.fea.radial_defl_mm} mm \xB7 SF ${v.fea.sf}`)}let Qr=ke("#aero-legend");Qr&&(Qr.style.display=h.show_aero_field&&u.world.visible?"block":"none");let ea=ke("#sec-legend");if(ea){ea.style.display=h.section.enabled&&u.world.visible?"block":"none";let ze=ke("#sec-legend-text");ze&&(ze.textContent=`${h.section.axis} \u8F74\u5B9E\u65F6\u5256\u5207 \xB7 ${h.section.pos_mm.toFixed(1)} mm (\u53EF\u62D6\u62FD\u622A\u9762\u5706\u73AF)`)}be()}function I(v){let U=String(v||"A").toUpperCase();return["A","B","C","D"].includes(U)&&(h.active_module=U,U!=="D"&&h.mfg.view!=="none"&&(w(),C("hero")),U==="B"&&!h.show_avatar_skeleton&&(h.show_avatar_skeleton=!0),U==="C"&&(h.section.enabled=!1,h.joints.rotor_rpm=h.sim_params.rpm,h.show_aero_field=!0),U==="D"&&(h.section.enabled=!1,h.show_aero_field=!1,h.show_fea_overlay=!1,h.impact_wall_visible=!1,h.joints.rotor_rpm=0,h.mfg.view==="none"&&(h.mfg.view="assembly",h.mfg.assembly_step=8)),N("user_drag",!0)),j()}function le(v={}){X.cancel(),w(),typeof v.enabled=="boolean"&&(h.section.enabled=v.enabled),v.axis&&["X","Y","Z"].includes(String(v.axis).toUpperCase())&&(h.section.axis=String(v.axis).toUpperCase());let U=v.pos_mm??v.position_mm??v.valueMm??v.position;return typeof U=="number"&&Number.isFinite(U)&&(h.section.pos_mm=Oe(U,-80,80)),typeof v.flip=="boolean"&&(h.section.flip=v.flip),N("user_drag",!0),j()}function ue(v={}){X.cancel(),w(),h.sim_playback.playing=!1,typeof v.rpm=="number"&&Number.isFinite(v.rpm)&&(h.sim_params.rpm=Oe(v.rpm,8e3,32e3),h.joints.rotor_rpm=h.sim_params.rpm,h.show_aero_field=!0);let U=v.wind_ms??v.wind_velocity_ms??v.crosswind_ms;if(typeof U=="number"&&Number.isFinite(U)){h.sim_params.wind_ms=Oe(U,0,8.5);let se=jc(b,h.sim_params.wind_ms);h.body_euler_deg[0]=-se.roll_deg,h.sim_params.wind_ms>.3&&(h.body_pos_mm[2]=Math.max(h.body_pos_mm[2],75),h.joints.rotor_rpm=Math.max(h.joints.rotor_rpm,h.sim_params.rpm))}let E=v.impact_ms??v.impact_velocity_ms??v.impact_v_ms??v.velocity_ms;return typeof E=="number"&&Number.isFinite(E)&&(h.sim_params.impact_ms=Oe(E,2,5),h.show_fea_overlay=!0,h.impact_wall_visible=!0),typeof v.hd_ratio=="number"&&Number.isFinite(v.hd_ratio)&&(h.sim_params.hd_ratio=Oe(v.hd_ratio,.15,3),h.body_pos_mm[2]=Oe(h.sim_params.hd_ratio*52.8-8,0,180),h.joints.rotor_rpm=Math.max(h.joints.rotor_rpm,h.sim_params.rpm),h.show_aero_field=!0),v.fea_rev&&b.fea.revisions[v.fea_rev]&&(h.sim_params.fea_rev=v.fea_rev,h.show_fea_overlay=!0,h.impact_wall_visible=!0),N("user_drag",!0),j()}function ge(v,U){return w(),U&&b.trajectories[U]&&(h.sim_playback.scenario=U),v==="play"?(h.sim_playback.playing=!0,h.sim_playback.chart_tab="flight",h.show_aero_field=!0,h.sim_playback.scenario==="wall_bounce_recovery"?(h.show_fea_overlay=!0,h.impact_wall_visible=!0,C("impact")):h.sim_playback.scenario==="palm_takeoff"?(h.impact_wall_visible=!1,C("takeoff")):(h.impact_wall_visible=!1,C("overlay"))):v==="pause"?h.sim_playback.playing=!1:v==="reset"&&(h.sim_playback.playing=!1,h.sim_playback.time_s=0,h.body_pos_mm=[0,0,0],h.body_euler_deg=[0,0,0],h.joints.gimbal_pitch_deg=0,h.impact_wall_visible=!1),N("user_drag",!0),j()}function oe(v,U){if(!["assembly","print_slice","cnc_al","cnc_cfrp","none"].includes(v))return j();if(X.cancel(),h.sim_playback.playing=!1,h.mfg.assembly_playing=!1,h.mfg.print_playing=!1,h.mfg.cnc_playing=!1,h.mfg.view=v,v==="none")os(u,h),C("hero");else if(v==="assembly")h.section.enabled=!1,h.body_pos_mm=[0,0,0],h.body_euler_deg=[0,0,0],h.exploded_ratio=0,h.joints.rotor_rpm=0,os(u,h),typeof U=="number"&&Number.isFinite(U)&&(h.mfg.assembly_step=Oe(U,1,8)),C("hero");else if(v==="print_slice"){let Z=(A.print_preview?.plates?.[h.mfg.print_plate]||A.print_preview?.plates?.pa12cf)?.total_layers||149;typeof U=="number"&&Number.isFinite(U)&&(h.mfg.print_layer=U<=1?Math.max(1,Math.round(U*Z)):Oe(Math.round(U),1,Z)),C("print_bed")}else(v==="cnc_al"||v==="cnc_cfrp")&&(typeof U=="number"&&Number.isFinite(U)&&(h.mfg.cnc_progress=Oe(U>1?U/100:U,0,1)),C("cnc_view"));return N("user_drag",!0),j()}function Ee(v){return h.clean_capture=!!v,document.body.classList.toggle("clean-capture",h.clean_capture),h.clean_capture&&(ke("#g19-modal")?.classList.remove("open"),ke("#inspector")?.classList.remove("open"),O&&(O.innerHTML="")),he(),t.render(n,l),re(),{clean_capture:h.clean_capture}}Mt("[data-module]").forEach(v=>v.addEventListener("click",()=>I(v.dataset.module))),Mt("[data-mode]").forEach(v=>v.addEventListener("click",()=>window.CANTUS_ENG.setMode(v.dataset.mode))),Mt("[data-overlay]").forEach(v=>{v.addEventListener("click",()=>{let U=v.dataset.overlay,E=U==="skeleton"?h.show_avatar_skeleton:U==="aero"?h.show_aero_field:U==="fea"?h.show_fea_overlay:h.show_labels;window.CANTUS_ENG.setOverlay({[U]:!E})})}),Mt("[data-layer]").forEach(v=>{v.addEventListener("click",()=>{let U=v.dataset.layer;h.layers[U]=!h.layers[U],N("user_drag",!0)})}),ke("#btn-section-toggle")?.addEventListener("click",()=>le({enabled:!h.section.enabled})),ke("#btn-section-flip")?.addEventListener("click",()=>le({enabled:!0,flip:!h.section.flip})),Mt("[data-sec-axis]").forEach(v=>{v.addEventListener("click",()=>le({enabled:!0,axis:v.dataset.secAxis}))}),ke("#btn-sec-preset-tip")?.addEventListener("click",()=>{le({enabled:!0,axis:"Y",pos_mm:-55,flip:!1}),C("section_y")}),ke("#btn-sec-preset-center")?.addEventListener("click",()=>{le({enabled:!0,axis:"Y",pos_mm:0,flip:!1}),C("section_y")});let ae=(v,U)=>{let E=ke(`#${v}`);E&&E.addEventListener("input",se=>{X.cancel(),U(parseFloat(se.target.value))})};ae("sl-sec-pos",v=>le({enabled:!0,pos_mm:v})),ae("sl-explode",v=>{h.exploded_ratio=Oe(v/100,0,1),N("user_drag",!0)}),ae("sl-gimbal",v=>{h.joints.gimbal_pitch_deg=Oe(v,-90,60),N("user_drag",!0)}),ae("sl-battery",v=>{h.joints.battery_slide_mm=Oe(v,0,62),N("user_drag",!0)}),ae("sl-uguard",v=>{h.joints.upper_guard_left_lift_mm=Oe(v,0,65),h.joints.upper_guard_right_lift_mm=Oe(v,0,65),N("user_drag",!0)}),ae("sl-lguard",v=>{h.joints.lower_guard_left_drop_mm=Oe(v,0,55),h.joints.lower_guard_right_drop_mm=Oe(v,0,55),N("user_drag",!0)}),ae("sl-hood",v=>{h.joints.hood_lift_mm=Oe(v,0,80),N("user_drag",!0)}),ae("sl-sim-rpm",v=>ue({rpm:v})),ae("sl-sim-wind",v=>ue({wind_ms:v})),ae("sl-sim-impact",v=>ue({impact_ms:v})),ae("sl-sim-hd",v=>ue({hd_ratio:v})),Mt("[data-fea-rev]").forEach(v=>v.addEventListener("click",()=>ue({fea_rev:v.dataset.feaRev}))),Mt("[data-sim-scen]").forEach(v=>v.addEventListener("click",()=>ge("reset",v.dataset.simScen))),Mt("[data-c-tab]").forEach(v=>{v.addEventListener("click",()=>{h.sim_playback.chart_tab=v.dataset.cTab,re()})}),ke("#btn-sim-play")?.addEventListener("click",()=>ge(h.sim_playback.playing?"pause":"play")),ke("#btn-sim-reset")?.addEventListener("click",()=>ge("reset")),ke("#btn-open-g19")?.addEventListener("click",()=>ke("#g19-modal")?.classList.add("open")),ke("#btn-close-g19")?.addEventListener("click",()=>ke("#g19-modal")?.classList.remove("open")),ke("#g19-modal")?.addEventListener("click",v=>{v.target.id==="g19-modal"&&ke("#g19-modal").classList.remove("open")}),Mt("[data-mfg-view]").forEach(v=>v.addEventListener("click",()=>oe(v.dataset.mfgView))),ae("sl-asm-step",v=>{h.mfg.assembly_playing=!1,h.mfg.view="assembly",h.mfg.assembly_step=Oe(v,1,8),N("user_drag",!0)}),ke("#btn-asm-play")?.addEventListener("click",()=>{h.mfg.view!=="assembly"&&oe("assembly",1),h.mfg.assembly_step>=7.95&&(h.mfg.assembly_step=1),h.mfg.assembly_playing=!h.mfg.assembly_playing,re()}),ke("#btn-asm-reset")?.addEventListener("click",()=>oe("assembly",1)),Mt("[data-print-plate]").forEach(v=>{v.addEventListener("click",()=>{h.mfg.print_plate=v.dataset.printPlate;let U=A.print_preview?.plates?.[h.mfg.print_plate]?.total_layers||128;h.mfg.print_layer=Math.round(U*.65),oe("print_slice")})}),ae("sl-print-layer",v=>{h.mfg.print_playing=!1,h.mfg.view="print_slice",h.mfg.print_layer=Math.max(1,Math.round(v)),re()}),ke("#btn-print-play")?.addEventListener("click",()=>{h.mfg.view!=="print_slice"&&oe("print_slice",1);let v=A.print_preview?.plates?.[h.mfg.print_plate]?.total_layers||149;h.mfg.print_layer>=v&&(h.mfg.print_layer=1),h.mfg.print_playing=!h.mfg.print_playing,re()}),Mt("[data-cnc-part]").forEach(v=>{v.addEventListener("click",()=>oe(v.dataset.cncPart,.5))}),ae("sl-cnc-prog",v=>{h.mfg.cnc_playing=!1,h.mfg.cnc_progress=Oe(v/100,0,1),re()}),ke("#btn-cnc-play")?.addEventListener("click",()=>{h.mfg.view!=="cnc_al"&&h.mfg.view!=="cnc_cfrp"&&oe("cnc_al",0),h.mfg.cnc_progress>=.99&&(h.mfg.cnc_progress=0),h.mfg.cnc_playing=!h.mfg.cnc_playing,re()}),Mt("[data-bom-cat]").forEach(v=>{v.addEventListener("click",()=>{h.mfg.bom_filter=v.dataset.bomCat,Re(),re()})}),ke("#btn-reset")?.addEventListener("click",()=>window.CANTUS_ENG.resetAll()),ke("#btn-drawer")?.addEventListener("click",()=>ke("#inspector")?.classList.toggle("open")),ke("#btn-drawer-close")?.addEventListener("click",()=>ke("#inspector")?.classList.remove("open"));let ye=ke("#nl-chips");ye&&(ye.innerHTML=Qc.map((v,U)=>`<button type="button" class="nl-chip" data-nl-idx="${U}" title="${v.text}">${v.label}</button>`).join(""),ye.querySelectorAll(".nl-chip").forEach(v=>{v.addEventListener("click",()=>{let U=Number(v.dataset.nlIdx),E=Qc[U];E&&H(E.text)})}));let P=ke("#nl-input"),T=ke("#nl-status");function H(v){let U=(v??P?.value??"").trim();if(!U)return;P&&(P.value=U);let E=window.CANTUS_ENG.executeNL(U);T&&E.control_signal&&(T.textContent=E.control_signal.summary,T.classList.toggle("err",!E.ok))}ke("#nl-send")?.addEventListener("click",()=>H()),P?.addEventListener("keydown",v=>{v.key==="Enter"&&H()});function j(){let v=new on().setFromEuler(new _n(h.body_euler_deg[0]*Math.PI/180,h.body_euler_deg[1]*Math.PI/180,h.body_euler_deg[2]*Math.PI/180,"ZYX"));return{revision:h.revision,updated_by:h.updated_by,module:h.active_module,interaction_mode:h.interaction_mode,show_avatar_skeleton:h.show_avatar_skeleton,show_aero_field:h.show_aero_field,show_fea_overlay:h.show_fea_overlay,show_labels:h.show_labels,section:{...h.section},section_cut:{...h.section,position_mm:h.section.pos_mm},clip_enabled:h.section.enabled,show_section_cut:h.section.enabled,show_aero:h.show_aero_field,show_stress_overlay:h.show_fea_overlay,sim_params:{...h.sim_params},mfg_view:h.mfg.view,mfg:{...h.mfg},active_pose_joints:{gimbal_pitch_deg:Number(h.joints.gimbal_pitch_deg.toFixed(2)),battery_slide_mm:Number(h.joints.battery_slide_mm.toFixed(2)),upper_guard_left_lift_mm:Number(h.joints.upper_guard_left_lift_mm.toFixed(2)),upper_guard_right_lift_mm:Number(h.joints.upper_guard_right_lift_mm.toFixed(2)),lower_guard_left_drop_mm:Number(h.joints.lower_guard_left_drop_mm.toFixed(2)),lower_guard_right_drop_mm:Number(h.joints.lower_guard_right_drop_mm.toFixed(2)),hood_lift_mm:Number(h.joints.hood_lift_mm.toFixed(2)),rotor_rpm:Math.round(h.joints.rotor_rpm),altitude_mm:Number(h.body_pos_mm[2].toFixed(2))},whole_body_transform:{position_mm:h.body_pos_mm.map(U=>Number(U.toFixed(2))),euler_deg:h.body_euler_deg.map(U=>Number(U.toFixed(2))),quaternion:[Number(v.x.toFixed(5)),Number(v.y.toFixed(5)),Number(v.z.toFixed(5)),Number(v.w.toFixed(5))]},exploded_ratio:Number(h.exploded_ratio.toFixed(3)),selected_part_id:h.selected_part_id}}let me=60;function ne(){let v=F(),U=!!(v.fea.alarm||v.wind.overload);return{...h.sim_params,impact_velocity_ms:h.sim_params.impact_ms,overload:U,overload_alarm:U,impact_overload:!!v.fea.alarm,wind_overload:!!v.wind.overload,sf:v.fea.sf,radial_defl_mm:v.fea.radial_defl_mm,remaining_clearance_mm:v.fea.remaining_clearance_mm,blade_strike:v.fea.blade_strike,status_text:v.fea.status_text}}function Ue(){let v=h.mfg.view==="print_slice"?"slicer":h.mfg.view==="cnc_al"||h.mfg.view==="cnc_cfrp"?"cnc":h.mfg.view==="assembly"?"assembly":"drone";return{view:h.mfg.view,mfg_preview_mode:v,assembly_step:Math.round(h.mfg.assembly_step),slicer_layer:Math.round(h.mfg.print_layer),print_plate:h.mfg.print_plate,cnc_progress:h.mfg.cnc_progress,bom_filter:h.mfg.bom_filter}}window.CANTUS_ENG={isReady:()=>He,setModule:I,setTab(v){let U=String(v||"A").toLowerCase(),E={a:"A",model:"A",control:"A",moda:"A","module-a":"A",interactive:"A",b:"B",avatar:"B",nl:"B",avatar_nl:"B",modb:"B","module-b":"B",c:"C",sim:"C",simulation:"C",physics:"C",modc:"C","module-c":"C",d:"D",mfg:"D",manufacturing:"D",assembly:"D",modd:"D","module-d":"D"};return E[U]?I(E[U]):!1},setMode(v){let U=v==="drag_part_ik"?"drag_part":v;return["orbit","drag_whole","drag_part","explode"].includes(U)&&(w(),h.interaction_mode=U,U==="explode"&&h.exploded_ratio<.05&&(h.exploded_ratio=.72),N("user_drag",!0)),j()},setSection:le,setSectionCut:le,setClipping:le,setClipPlane:le,setExplode(v){return X.cancel(),w(),h.exploded_ratio=Oe(Number(v)||0,0,1),N("agent_chat",!0),j()},setJoint(v,U){X.cancel(),w();let E=Number(U);return Number.isFinite(E)&&(v==="gimbal_pitch_deg"?h.joints.gimbal_pitch_deg=Oe(E,-90,60):v==="battery_slide_mm"?h.joints.battery_slide_mm=Oe(E,0,62):v==="upper_guard_lift_mm"?(h.joints.upper_guard_left_lift_mm=Oe(E,0,65),h.joints.upper_guard_right_lift_mm=Oe(E,0,65)):v==="upper_guard_left_lift_mm"?h.joints.upper_guard_left_lift_mm=Oe(E,0,65):v==="upper_guard_right_lift_mm"?h.joints.upper_guard_right_lift_mm=Oe(E,0,65):v==="lower_guard_drop_mm"?(h.joints.lower_guard_left_drop_mm=Oe(E,0,55),h.joints.lower_guard_right_drop_mm=Oe(E,0,55)):v==="lower_guard_left_drop_mm"?h.joints.lower_guard_left_drop_mm=Oe(E,0,55):v==="lower_guard_right_drop_mm"?h.joints.lower_guard_right_drop_mm=Oe(E,0,55):v==="hood_lift_mm"?h.joints.hood_lift_mm=Oe(E,0,80):v==="rotor_rpm"?h.joints.rotor_rpm=Oe(E,0,32e3):v==="altitude_mm"&&(h.body_pos_mm[2]=Oe(E,0,240)),N("agent_chat",!0)),j()},setOverlay(v={}){return typeof v.skeleton=="boolean"&&(h.show_avatar_skeleton=v.skeleton),typeof v.avatar=="boolean"&&(h.show_avatar_skeleton=v.avatar),typeof v.aero=="boolean"&&(h.show_aero_field=v.aero),typeof v.fea=="boolean"&&(h.show_fea_overlay=v.fea,h.impact_wall_visible=v.fea),typeof v.stress=="boolean"&&(h.show_fea_overlay=v.stress,h.impact_wall_visible=v.stress),typeof v.labels=="boolean"&&(h.show_labels=v.labels),typeof v.section=="boolean"&&(h.section.enabled=v.section),typeof v.section_cut=="boolean"&&(h.section.enabled=v.section_cut),N("user_drag",!0),j()},setOverlays(v={}){return window.CANTUS_ENG.setOverlay(v)},setSimParams:ue,setSimParam(v,U){return ue({[v]:Number(U)})},setImpactVelocity(v){return ue({impact_ms:Number(v)})},setSimPlayback:ge,getSimState:ne,setMfgView:oe,setMfgPreviewMode(v){let U=String(v||"drone").toLowerCase();return oe(U==="slicer"||U==="print"||U==="print_slice"?"print_slice":U==="cnc"||U==="cnc_al"?"cnc_al":U==="cnc_cfrp"||U==="cfrp"?"cnc_cfrp":U==="assembly"?"assembly":"none")},setAssemblyStep(v){return oe("assembly",Number(v))},setSlicerLayer(v){return oe("print_slice",Number(v))},setCncProgram(v){let U=String(v||"al6061").toLowerCase();return oe(U.includes("cf")?"cnc_cfrp":"cnc_al",.55)},setBomFilter(v){return h.mfg.bom_filter=String(v||"\u5168\u90E8"),Re(),re(),Ue()},getMfgState:Ue,setCleanCapture:Ee,execNaturalLanguage(v,U={}){return window.CANTUS_ENG.executeNL(v,U)},executeNL(v,U={}){let E=X.executeNL(v,U);return h.last_control_signal=E.control_signal||null,T&&E.control_signal&&(T.textContent=E.control_signal.summary,T.classList.toggle("err",!E.ok)),re(),{ok:E.ok,control_signal:E.control_signal,live_state:j()}},selectPart(v){return M(v),N("agent_chat",!0),j()},resetAll(){X.cancel();let v=y(),U=h.revision+1;return Object.assign(h,v,{revision:U,updated_by:"user_drag",active_module:"A"}),M(null),C("hero"),D(),re(),j()},setCameraPreset(v,U=!0){return C(v,U),t.render(n,l),j()},getLiveState:j,getSceneDiagnostics(){u.world.updateMatrixWorld(!0),l.updateMatrixWorld(!0);let v=document.documentElement,U={},E=["body","camera_head","snap_battery_pack","upper_guard_left","upper_guard_right","lower_guard_left","lower_guard_right","prop_fl","prop_fr","prop_rl","prop_rr","upper_fuselage_hood","fc_mainboard","thermal_heatsink_al","downward_optical_flow"];for(let ee of E){let K=pe(ee);U[ee]={x:K.clientX,y:K.clientY,localX:K.x,localY:K.y,visible:K.visible}}let se=l.position.distanceTo(d.target),Z=l.position.clone().sub(d.target),ie=Math.acos(Oe(Z.z/(se||1),-1,1));return{viewport:{width:window.innerWidth,height:window.innerHeight},overflowX:v.scrollWidth>v.clientWidth,scrollWidth:v.scrollWidth,clientWidth:v.clientWidth,module:h.active_module,mfg_view:h.mfg.view,section:{...h.section},section_cut_enabled:!!h.section.enabled,clip_enabled:!!h.section.enabled,selection_outline_only:!0,sim_state:ne(),sim_loaded:!!b.loadedFromFile,sim_loaded_from_files:!!b.loadedFromFile,mfg_loaded:!!A.loadedFromFile,downloads_count:(A.downloads||[]).length,camera_pos:l.position.toArray().map(ee=>Number(ee.toFixed(2))),camera_target:d.target.toArray().map(ee=>Number(ee.toFixed(2))),camera_dist:Number(se.toFixed(2)),camera_polar_rad:Number(ie.toFixed(4)),fps:Math.round(me),draw_calls:t.info.render.calls,triangles:t.info.render.triangles,selected_part_id:h.selected_part_id,part_screens:U,telemetry:F(),console_errors:window.__cantusErrors,errors:window.__cantusErrors}}},D(),Re(),at(),Ie(),re(),W();let we=performance.now(),He=!1,De=0;function _e(){if(d.target.x=Oe(d.target.x,-220,220),d.target.y=Oe(d.target.y,-220,220),d.target.z=Oe(d.target.z,6,320),l.position.z<10&&(l.position.z=10),u.world.visible){let v=new L(0,0,22).applyMatrix4(u.craft.matrixWorld),U=l.position.clone().sub(v);U.length()<72&&(U.normalize().multiplyScalar(72),l.position.copy(v).add(U),l.position.z<10&&(l.position.z=10))}}function ve(v){if(!h.sim_playback.playing)return;let U=h.sim_playback.scenario,E=b.trajectories[U];if(!E?.t_s?.length)return;let se=E.t_s[E.t_s.length-1];h.sim_playback.time_s+=v,h.sim_playback.time_s>se&&(h.sim_playback.time_s=0);let Z=h.sim_playback.time_s;if(U==="palm_takeoff"){let ie=Pi(E.t_s,E.z_m,Z),ee=Pi(E.t_s,E.gimbal_deg,Z),K=Pi(E.t_s,E.roll_deg,Z);h.body_pos_mm=[0,0,Oe(ie*240,0,180)],h.body_euler_deg=[K,0,0],h.joints.gimbal_pitch_deg=Oe(ee,-90,60),h.joints.rotor_rpm=19869}else if(U==="crosswind_hover"){let ie=Pi(E.t_s,E.wind_ms,Z),ee=Pi(E.t_s,E.roll_deg,Z),K=Pi(E.t_s,E.pos_err_mm,Z);h.sim_params.wind_ms=Number(Oe(ie,0,8.5).toFixed(1)),h.body_pos_mm=[0,-K*.6,95],h.body_euler_deg=[-ee,0,0],h.joints.rotor_rpm=20800+ie*450}else{let ie=Pi(E.t_s,E.y_mm,Z),ee=Pi(E.t_s,E.tilt_deg,Z);h.impact_wall_visible=!0,h.impact_wall_y_mm=-145,h.show_fea_overlay=Z>=.45,h.body_pos_mm=[0,Oe(ie,-60,20),95],h.body_euler_deg=[Oe(ee,-38,38),0,0],h.impact_compression_ratio=Z>=.48&&Z<=.65?Math.sin((Z-.48)/.17*Math.PI):0,h.joints.rotor_rpm=22400}os(u,h)}function Ze(v){if(h.mfg.view==="assembly"&&h.mfg.assembly_playing&&(h.mfg.assembly_step+=v*.95,h.mfg.assembly_step>=8&&(h.mfg.assembly_step=8,h.mfg.assembly_playing=!1)),h.mfg.view==="print_slice"&&h.mfg.print_playing){let U=A.print_preview?.plates?.[h.mfg.print_plate]?.total_layers||149;h.mfg.print_layer+=v*18,h.mfg.print_layer>=U&&(h.mfg.print_layer=1)}(h.mfg.view==="cnc_al"||h.mfg.view==="cnc_cfrp")&&h.mfg.cnc_playing&&(h.mfg.cnc_progress+=v*.14,h.mfg.cnc_progress>=1&&(h.mfg.cnc_progress=0))}function We(v){requestAnimationFrame(We);let U=Math.min(.2,Math.max(.001,(v-we)/1e3));if(we=v,me=me*.9+1/U*.1,X.tick(U),ve(U),Ze(U),h.mfg.view==="none"&&h.joints.rotor_rpm>0){let Z=Oe(h.joints.rotor_rpm/19869*28,2,44);h.joints.rotor_phase_rad=(h.joints.rotor_phase_rad+Z*U)%(Math.PI*200),os(u,h)}if(S){let Z=1-Math.exp(-5.5*U);l.position.lerp(S.pos,Z),d.target.lerp(S.target,Z),l.position.distanceTo(S.pos)<.8&&d.target.distanceTo(S.target)<.8&&(S=null)}d.update(),_e();let E=v/1e3;_.update(h.mfg,A,E),p.update(h.section);let se=F();m.update(h,se),x.update(h,E),g.update(h,E,b),f.update(),Ae(),(h.sim_playback.playing||h.mfg.assembly_playing||h.mfg.print_playing||h.mfg.cnc_playing)&&(De+=U,De>=.08&&(De=0,re())),t.render(n,l),He||(He=!0,window.ready=!0)}requestAnimationFrame(We)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ed):Ed();})();
