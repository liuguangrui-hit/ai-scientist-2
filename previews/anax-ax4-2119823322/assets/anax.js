(()=>{var Mf=0,Md=1,wf=2;var Kr=1,bf=2,Yo=3,as=0,qn=1,An=2,ti=0,Pr=1,or=2,wd=3,bd=4,oh=5;var cs=100,Sf=101,Ef=102,Tf=103,Af=104,Jr=200,Rf=201,Cf=202,Pf=203,Sd=204,Ed=205,ac=206,If=207,cc=208,Lf=209,Df=210,Nf=211,Uf=212,Ff=213,Bf=214,Rl=0,Cl=1,Pl=2,Lo=3,Il=4,Ll=5,Dl=6,Nl=7,ah=0,Of=1,zf=2,Us=0,lc=1,hc=2,uc=3,dc=4,jr=5,fc=6,pc=7;var Td=300,Qr=301,Zo=302,ch=303,lh=304,Is=1e3,Ps=1001,Ul=1002,kn=1003,kf=1004;var mc=1005;var Qn=1006,hh=1007;var ar=1008;var ei=1009,Ad=1010,Rd=1011,$o=1012,uh=1013,Ms=1014,ls=1015,Bn=1016,dh=1017,fh=1018,cr=1020,Cd=35902,Pd=35899,Id=1021,Ld=1022,$i=1023,nr=1026,ws=1027,ph=1028,mh=1029,Fs=1030,gh=1031;var xh=1033,gc=33776,xc=33777,vc=33778,yc=33779,vh=35840,yh=35841,_h=35842,Mh=35843,wh=36196,bh=37492,Sh=37496,Eh=37488,Th=37489,_c=37490,Ah=37491,Rh=37808,Ch=37809,Ph=37810,Ih=37811,Lh=37812,Dh=37813,Nh=37814,Uh=37815,Fh=37816,Bh=37817,Oh=37818,zh=37819,kh=37820,Hh=37821,Gh=36492,Vh=36494,Wh=36495,Xh=36283,qh=36284,Mc=36285,Yh=36286;var Aa=2300,Fl=2301,Tl=2302,ld=2303,hd=2400,ud=2401,dd=2402;var Hf=3200;var Ko=0,Gf=1,lr="",li="srgb",Yr="srgb-linear",Ra="linear",mn="srgb";var Al=7680;var Vf=519,Wf=512,Xf=513,qf=514,Dd=515,Yf=516,Zf=517,Nd=518,Ud=519,Fd=35044;var Bd="300 es",ss=2e3,Do=2001;function Ig(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $f(){let i=Ca("canvas");return i.style.display="block",i}var O0={},No=null;function Pa(...i){let t="THREE."+i.shift();No?No("log",t,...i):console.log(t,...i)}function Kf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=Kf(i);let t="THREE."+i.shift();if(No)No("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Oe(...i){i=Kf(i);let t="THREE."+i.shift();if(No)No("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qr(...i){let t=i.join(" ");t in O0||(O0[t]=!0,ze(...i))}function Jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jf={[Rl]:Rl,[Pl]:Dl,[Il]:Il,[Lo]:Ll,[Cl]:Cl,[Dl]:Pl,[Nl]:Nl,[Ll]:Lo},Ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bu=Math.PI/180,Bl=180/Math.PI;function Ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[e&63|128]+fi[e>>8&255]+"-"+fi[e>>16&255]+fi[e>>24&255]+fi[n&255]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]).toLowerCase()}function rn(i,t,e){return Math.max(t,Math.min(e,i))}function Dg(i,t){return(i%t+t)%t}function Ou(i,t,e){return(1-e)*i+e*t}function Qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(i,t){if(t.constructor===Float32Array)return i;let e=Zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ep(i,t){if(t.constructor===Float32Array)return i;let e=Zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vd=class Vd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=rn(this.x,t.x,e.x),this.y=rn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=rn(this.x,t,e),this.y=rn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vd.prototype.isVector2=!0;var Bt=Vd,ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],f=r[o+2],x=r[o+3];if(u!==x||c!==d||l!==p||h!==f){let g=c*d+l*p+h*f+u*x;g<0&&(d=-d,p=-p,f=-f,x=-x,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);m=Math.sin(m*y)/_,a=Math.sin(a*y)/_,c=c*m+d*a,l=l*m+p*a,h=h*m+f*a,u=u*m+x*a}else{c=c*m+d*a,l=l*m+p*a,h=h*m+f*a,u=u*m+x*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+h*u+c*p-l*d,t[e+1]=c*f+h*d+l*u-a*p,t[e+2]=l*f+h*p+a*d-c*u,t[e+3]=h*f-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),f=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"YZX":this._x=d*h*u+l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u-d*p*f;break;case"XZY":this._x=d*h*u-l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u+d*p*f;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wd=class Wd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(z0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(z0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=rn(this.x,t.x,e.x),this.y=rn(this.y,t.y,e.y),this.z=rn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=rn(this.x,t,e),this.y=rn(this.y,t,e),this.z=rn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zu.copy(this).projectOnVector(t),this.sub(zu)}reflect(t){return this.sub(zu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wd.prototype.isVector3=!0;var k=Wd,zu=new k,z0=new ke,Xd=class Xd{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],M=s[7],E=s[2],w=s[5],v=s[8];return r[0]=o*x+a*y+c*E,r[3]=o*g+a*_+c*w,r[6]=o*m+a*M+c*v,r[1]=l*x+h*y+u*E,r[4]=l*g+h*_+u*w,r[7]=l*m+h*M+u*v,r[2]=d*x+p*y+f*E,r[5]=d*g+p*_+f*w,r[8]=d*m+p*M+f*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,f=e*u+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return qr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ku.makeScale(t,e)),this}rotate(t){return qr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ku.makeRotation(-t)),this}translate(t,e){return qr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ku.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xd.prototype.isMatrix3=!0;var Ve=Xd,ku=new Ve,k0=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H0=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ng(){let i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mn&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mn&&(s.r=Io(s.r),s.g=Io(s.g),s.b=Io(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===lr?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:t,whitePoint:n,transfer:Ra,toXYZ:k0,fromXYZ:H0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:t,whitePoint:n,transfer:mn,toXYZ:k0,fromXYZ:H0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),i}var an=Ng();function er(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Io(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fo,Ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fo===void 0&&(fo=Ca("canvas")),fo.width=t.width,fo.height=t.height;let s=fo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=er(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(er(e[n]/255)*255):e[n]=er(e[n]);return{data:e,width:t.width,height:t.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ug=0,Uo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hu(s[o].image)):r.push(Hu(s[o]))}else r=Hu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Fg=0,Gu=new k,Ti=class i extends Ls{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ps,s=Ps,r=Qn,o=ar,a=$i,c=ei,l=i.DEFAULT_ANISOTROPY,h=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Ir(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gu).x}get height(){return this.source.getSize(Gu).y}get depth(){return this.source.getSize(Gu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ze(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ze(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null;Ti.DEFAULT_MAPPING=Td;Ti.DEFAULT_ANISOTROPY=1;var qd=class qd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],f=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,M=(p+1)/2,E=(m+1)/2,w=(h+d)/4,v=(u+x)/4,S=(f+g)/4;return _>M&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=v/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-f)*(g-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-f)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=rn(this.x,t.x,e.x),this.y=rn(this.y,t.y,e.y),this.z=rn(this.z,t.z,e.z),this.w=rn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=rn(this.x,t,e),this.y=rn(this.y,t,e),this.z=rn(this.z,t,e),this.w=rn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qd.prototype.isVector4=!0;var gn=qd,zl=class extends Ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new gn(0,0,t,e),this.scissorTest=!1,this.viewport=new gn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ti({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends zl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ia=class extends Ti{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends Ti{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var rh=class rh{constructor(t,e,n,s,r,o,a,c,l,h,u,d,p,f,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,p,f,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,p,f,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rh().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/po.setFromMatrixColumn(t,0).length(),r=1/po.setFromMatrixColumn(t,1).length(),o=1/po.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,f=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+f*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=f+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,f=l*h,x=l*u;e[0]=d+x*a,e[4]=f*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-f,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,f=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,f=a*h,x=a*u;e[0]=c*h,e[4]=f*l-p,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=p*l-f,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,f=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=f*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,p=o*l,f=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bg,t,Og)}lookAt(t,e,n){let s=this.elements;return Vi.subVectors(t,e),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),xr.crossVectors(n,Vi),xr.lengthSq()===0&&(Math.abs(n.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),xr.crossVectors(n,Vi)),xr.normalize(),tl.crossVectors(Vi,xr),s[0]=xr.x,s[4]=tl.x,s[8]=Vi.x,s[1]=xr.y,s[5]=tl.y,s[9]=Vi.y,s[2]=xr.z,s[6]=tl.z,s[10]=Vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],M=n[11],E=n[15],w=s[0],v=s[4],S=s[8],A=s[12],b=s[1],R=s[5],U=s[9],Y=s[13],B=s[2],V=s[6],z=s[10],F=s[14],Q=s[3],X=s[7],Z=s[11],$=s[15];return r[0]=o*w+a*b+c*B+l*Q,r[4]=o*v+a*R+c*V+l*X,r[8]=o*S+a*U+c*z+l*Z,r[12]=o*A+a*Y+c*F+l*$,r[1]=h*w+u*b+d*B+p*Q,r[5]=h*v+u*R+d*V+p*X,r[9]=h*S+u*U+d*z+p*Z,r[13]=h*A+u*Y+d*F+p*$,r[2]=f*w+x*b+g*B+m*Q,r[6]=f*v+x*R+g*V+m*X,r[10]=f*S+x*U+g*z+m*Z,r[14]=f*A+x*Y+g*F+m*$,r[3]=y*w+_*b+M*B+E*Q,r[7]=y*v+_*R+M*V+E*X,r[11]=y*S+_*U+M*z+E*Z,r[15]=y*A+_*Y+M*F+E*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],x=t[7],g=t[11],m=t[15],y=c*p-l*d,_=a*p-l*u,M=a*d-c*u,E=o*p-l*h,w=o*d-c*h,v=o*u-a*h;return e*(x*y-g*_+m*M)-n*(f*y-g*E+m*w)+s*(f*_-x*E+m*v)-r*(f*M-x*w+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],x=t[13],g=t[14],m=t[15],y=e*a-n*o,_=e*c-s*o,M=e*l-r*o,E=n*c-s*a,w=n*l-r*a,v=s*l-r*c,S=h*x-u*f,A=h*g-d*f,b=h*m-p*f,R=u*g-d*x,U=u*m-p*x,Y=d*m-p*g,B=y*Y-_*U+M*R+E*b-w*A+v*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return t[0]=(a*Y-c*U+l*R)*V,t[1]=(s*U-n*Y-r*R)*V,t[2]=(x*v-g*w+m*E)*V,t[3]=(d*w-u*v-p*E)*V,t[4]=(c*b-o*Y-l*A)*V,t[5]=(e*Y-s*b+r*A)*V,t[6]=(g*M-f*v-m*_)*V,t[7]=(h*v-d*M+p*_)*V,t[8]=(o*U-a*b+l*S)*V,t[9]=(n*b-e*U-r*S)*V,t[10]=(f*w-x*M+m*y)*V,t[11]=(u*M-h*w-p*y)*V,t[12]=(a*A-o*R-c*S)*V,t[13]=(e*R-n*A+s*S)*V,t[14]=(x*_-f*E-g*y)*V,t[15]=(h*E-u*_+d*y)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,f=r*u,x=o*h,g=o*u,m=a*u,y=c*l,_=c*h,M=c*u,E=n.x,w=n.y,v=n.z;return s[0]=(1-(x+m))*E,s[1]=(p+M)*E,s[2]=(f-_)*E,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(d+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(f+_)*v,s[9]=(g-y)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=po.set(s[0],s[1],s[2]).length(),a=po.set(s[4],s[5],s[6]).length(),c=po.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ms.copy(this);let l=1/o,h=1/a,u=1/c;return ms.elements[0]*=l,ms.elements[1]*=l,ms.elements[2]*=l,ms.elements[4]*=h,ms.elements[5]*=h,ms.elements[6]*=h,ms.elements[8]*=u,ms.elements[9]*=u,ms.elements[10]*=u,e.setFromRotationMatrix(ms),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=ss,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),f,x;if(c)f=r/(o-r),x=o*r/(o-r);else if(a===ss)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Do)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ss,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),f,x;if(c)f=1/(o-r),x=o/(o-r);else if(a===ss)f=-2/(o-r),x=-(o+r)/(o-r);else if(a===Do)f=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};rh.prototype.isMatrix4=!0;var he=rh,po=new k,ms=new he,Bg=new k(0,0,0),Og=new k(1,1,1),xr=new k,tl=new k,Vi=new k,G0=new he,V0=new ke,Ds=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return G0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(G0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return V0.setFromEuler(this),this.setFromQuaternion(V0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ds.DEFAULT_ORDER="XYZ";var Fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zg=0,W0=new k,mo=new ke,$s=new he,el=new k,ma=new k,kg=new k,Hg=new ke,X0=new k(1,0,0),q0=new k(0,1,0),Y0=new k(0,0,1),Z0={type:"added"},Gg={type:"removed"},go={type:"childadded",child:null},Vu={type:"childremoved",child:null},ln=class i extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Ds,n=new ke,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Ve}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.multiply(mo),this}rotateOnWorldAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.premultiply(mo),this}rotateX(t){return this.rotateOnAxis(X0,t)}rotateY(t){return this.rotateOnAxis(q0,t)}rotateZ(t){return this.rotateOnAxis(Y0,t)}translateOnAxis(t,e){return W0.copy(t).applyQuaternion(this.quaternion),this.position.add(W0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(X0,t)}translateY(t){return this.translateOnAxis(q0,t)}translateZ(t){return this.translateOnAxis(Y0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($s.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?el.copy(t):el.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$s.lookAt(ma,el,this.up):$s.lookAt(el,ma,this.up),this.quaternion.setFromRotationMatrix($s),s&&($s.extractRotation(s.matrixWorld),mo.setFromRotationMatrix($s),this.quaternion.premultiply(mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Z0),go.child=t,this.dispatchEvent(go),go.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gg),Vu.child=t,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$s.multiply(t.parent.matrixWorld)),t.applyMatrix4($s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Z0),go.child=t,this.dispatchEvent(go),go.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,kg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new k(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Se=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},nl={h:0,s:0,l:0};function Wu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var we=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,an.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=an.workingColorSpace){return this.r=t,this.g=e,this.b=n,an.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=an.workingColorSpace){if(t=Dg(t,1),e=rn(e,0,1),n=rn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Wu(o,r,t+1/3),this.g=Wu(o,r,t),this.b=Wu(o,r,t-1/3)}return an.colorSpaceToWorking(this,s),this}setStyle(t,e=li){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ze("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ze("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){let n=np[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ze("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}copyLinearToSRGB(t){return this.r=Io(t.r),this.g=Io(t.g),this.b=Io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return an.workingToColorSpace(pi.copy(this),t),Math.round(rn(pi.r*255,0,255))*65536+Math.round(rn(pi.g*255,0,255))*256+Math.round(rn(pi.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=an.workingColorSpace){an.workingToColorSpace(pi.copy(this),e);let n=pi.r,s=pi.g,r=pi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=an.workingColorSpace){return an.workingToColorSpace(pi.copy(this),e),t.r=pi.r,t.g=pi.g,t.b=pi.b,t}getStyle(t=li){an.workingToColorSpace(pi.copy(this),t);let e=pi.r,n=pi.g,s=pi.b;return t!==li?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vr),this.setHSL(vr.h+t,vr.s+e,vr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vr),t.getHSL(nl);let n=Ou(vr.h,nl.h,e),s=Ou(vr.s,nl.s,e),r=Ou(vr.l,nl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new we;we.NAMES=np;var wr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ds,this.environmentIntensity=1,this.environmentRotation=new Ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gs=new k,Ks=new k,Xu=new k,Js=new k,xo=new k,vo=new k,$0=new k,qu=new k,Yu=new k,Zu=new k,$u=new gn,Ku=new gn,Ju=new gn,tr=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gs.subVectors(t,e),s.cross(gs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gs.subVectors(s,e),Ks.subVectors(n,e),Xu.subVectors(t,e);let o=gs.dot(gs),a=gs.dot(Ks),c=gs.dot(Xu),l=Ks.dot(Ks),h=Ks.dot(Xu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,f=(o*h-a*c)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Js)===null?!1:Js.x>=0&&Js.y>=0&&Js.x+Js.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Js)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Js.x),c.addScaledVector(o,Js.y),c.addScaledVector(a,Js.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return $u.setScalar(0),Ku.setScalar(0),Ju.setScalar(0),$u.fromBufferAttribute(t,e),Ku.fromBufferAttribute(t,n),Ju.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($u,r.x),o.addScaledVector(Ku,r.y),o.addScaledVector(Ju,r.z),o}static isFrontFacing(t,e,n,s){return gs.subVectors(n,e),Ks.subVectors(t,e),gs.cross(Ks).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gs.subVectors(this.c,this.b),Ks.subVectors(this.a,this.b),gs.cross(Ks).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;xo.subVectors(s,n),vo.subVectors(r,n),qu.subVectors(t,n);let c=xo.dot(qu),l=vo.dot(qu);if(c<=0&&l<=0)return e.copy(n);Yu.subVectors(t,s);let h=xo.dot(Yu),u=vo.dot(Yu);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(xo,o);Zu.subVectors(t,r);let p=xo.dot(Zu),f=vo.dot(Zu);if(f>=0&&p<=f)return e.copy(r);let x=p*l-c*f;if(x<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(vo,a);let g=h*f-p*u;if(g<=0&&u-h>=0&&p-f>=0)return $0.subVectors(r,s),a=(u-h)/(u-h+(p-f)),e.copy(s).addScaledVector($0,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(xo,o).addScaledVector(vo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xs):xs.fromBufferAttribute(r,o),xs.applyMatrix4(t.matrixWorld),this.expandByPoint(xs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),il.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(t.matrixWorld),this.union(il)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xs),xs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ga),sl.subVectors(this.max,ga),yo.subVectors(t.a,ga),_o.subVectors(t.b,ga),Mo.subVectors(t.c,ga),yr.subVectors(_o,yo),_r.subVectors(Mo,_o),Gr.subVectors(yo,Mo);let e=[0,-yr.z,yr.y,0,-_r.z,_r.y,0,-Gr.z,Gr.y,yr.z,0,-yr.x,_r.z,0,-_r.x,Gr.z,0,-Gr.x,-yr.y,yr.x,0,-_r.y,_r.x,0,-Gr.y,Gr.x,0];return!ju(e,yo,_o,Mo,sl)||(e=[1,0,0,0,1,0,0,0,1],!ju(e,yo,_o,Mo,sl))?!1:(rl.crossVectors(yr,_r),e=[rl.x,rl.y,rl.z],ju(e,yo,_o,Mo,sl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(js[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),js[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),js[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),js[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),js[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),js[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),js[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),js[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(js),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},js=[new k,new k,new k,new k,new k,new k,new k,new k],xs=new k,il=new hi,yo=new k,_o=new k,Mo=new k,yr=new k,_r=new k,Gr=new k,ga=new k,sl=new k,rl=new k,Vr=new k;function ju(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vr.fromArray(i,r);let a=s.x*Math.abs(Vr.x)+s.y*Math.abs(Vr.y)+s.z*Math.abs(Vr.z),c=t.dot(Vr),l=e.dot(Vr),h=n.dot(Vr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Wn=new k,ol=new Bt,Wg=0,Tn=class extends Ls{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fd,this.updateRanges=[],this.gpuType=ls,this.version=0,this._normalizationScale=t!==void 0?Zh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ol.fromBufferAttribute(this,e),ol.applyMatrix3(t),this.setXY(e,ol.x,ol.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix3(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ep(t,this.array)}};var La=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Da=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xg=new hi,xa=new k,Qu=new k,br=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xa.subVectors(t,this.center);let e=xa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xa.copy(t.center).add(Qu)),this.expandByPoint(xa.copy(t.center).sub(Qu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qg=0,is=new he,td=new ln,wo=new k,Wi=new hi,va=new hi,jn=new k,He=class i extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ig(t)?Da:La)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return is.makeRotationFromQuaternion(t),this.applyMatrix4(is),this}rotateX(t){return is.makeRotationX(t),this.applyMatrix4(is),this}rotateY(t){return is.makeRotationY(t),this.applyMatrix4(is),this}rotateZ(t){return is.makeRotationZ(t),this.applyMatrix4(is),this}translate(t,e,n){return is.makeTranslation(t,e,n),this.applyMatrix4(is),this}scale(t,e,n){return is.makeScale(t,e,n),this.applyMatrix4(is),this}lookAt(t){return td.lookAt(t),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wi.setFromBufferAttribute(r),this.morphTargetsRelative?(jn.addVectors(this.boundingBox.min,Wi.min),this.boundingBox.expandByPoint(jn),jn.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(jn)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Wi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];va.setFromBufferAttribute(a),this.morphTargetsRelative?(jn.addVectors(Wi.min,va.min),Wi.expandByPoint(jn),jn.addVectors(Wi.max,va.max),Wi.expandByPoint(jn)):(Wi.expandByPoint(va.min),Wi.expandByPoint(va.max))}Wi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(jn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)jn.fromBufferAttribute(a,l),c&&(wo.fromBufferAttribute(t,l),jn.add(wo)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new k,c[A]=new k;let h=new k,u=new k,d=new k,p=new Bt,f=new Bt,x=new Bt,g=new k,m=new k;function y(A,b,R){l[A]=l[b]=l[R]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,R),p.fromBufferAttribute(r,A),f.fromBufferAttribute(r,b),x.fromBufferAttribute(r,R),u.sub(h),d.sub(h),f.sub(p),x.sub(p);let U=1/(f.x*x.y-x.x*f.y);isFinite(U)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(U),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(U),a[A].add(g),a[b].add(g),a[R].add(g),c[A].add(m),c[b].add(m),c[R].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,b=_.length;A<b;++A){let R=_[A],U=R.start,Y=R.count;for(let B=U,V=U+Y;B<V;B+=3)y(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new k,E=new k,w=new k,v=new k;function S(A){w.fromBufferAttribute(s,A),v.copy(w);let b=a[A];M.copy(b),M.sub(w.multiplyScalar(w.dot(b))).normalize(),E.crossVectors(v,b);let U=E.dot(c[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,U)}for(let A=0,b=n.count;A<b;++A)l[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,f),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)jn.fromBufferAttribute(t,e),jn.normalize(),t.setXYZ(e,jn.x,jn.y,jn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,f=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let m=0;m<h;m++)d[f++]=l[p++]}return new Tn(d,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fd,this.updateRanges=[],this.version=0,this.uuid=Ir()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=K0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=K0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function K0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ir()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ei=new k,Oo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Zh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.applyMatrix4(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.applyNormalMatrix(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.transformDirection(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ep(t,this.data.array)}},ed=new k,Yg=new k,Zg=new Ve,vs=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ed.subVectors(n,e).cross(Yg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ed),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zg.getNormalMatrix(t),s=this.coplanarPoint(ed).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$g=0,Xi=class extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Pr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sd,this.blendDst=Ed,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Al,this.stencilZFail=Al,this.stencilZPass=Al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ze(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ze(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new we().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},zo=class extends Xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bo,ya=new k,So=new k,Eo=new k,To=new Bt,_a=new Bt,ip=new he,al=new k,Ma=new k,cl=new k,J0=new Bt,nd=new Bt,j0=new Bt,Ua=class extends ln{constructor(t=new zo){if(super(),this.isSprite=!0,this.type="Sprite",bo===void 0){bo=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Na(e,5);bo.setIndex([0,1,2,0,2,3]),bo.setAttribute("position",new Oo(n,3,0,!1)),bo.setAttribute("uv",new Oo(n,2,3,!1))}this.geometry=bo,this.material=t,this.center=new Bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),So.setFromMatrixScale(this.matrixWorld),ip.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Eo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&So.multiplyScalar(-Eo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ll(al.set(-.5,-.5,0),Eo,o,So,s,r),ll(Ma.set(.5,-.5,0),Eo,o,So,s,r),ll(cl.set(.5,.5,0),Eo,o,So,s,r),J0.set(0,0),nd.set(1,0),j0.set(1,1);let a=t.ray.intersectTriangle(al,Ma,cl,!1,ya);if(a===null&&(ll(Ma.set(-.5,.5,0),Eo,o,So,s,r),nd.set(0,1),a=t.ray.intersectTriangle(al,cl,Ma,!1,ya),a===null))return;let c=t.ray.origin.distanceTo(ya);c<t.near||c>t.far||e.push({distance:c,point:ya.clone(),uv:tr.getInterpolation(ya,al,Ma,cl,J0,nd,j0,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ll(i,t,e,n,s,r){To.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_a.x=r*To.x-s*To.y,_a.y=s*To.x+r*To.y):_a.copy(To),i.copy(t),i.x+=_a.x,i.y+=_a.y,i.applyMatrix4(ip)}var Qs=new k,id=new k,hl=new k,ul=new k,Fa=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qs.copy(this.origin).addScaledVector(this.direction,e),Qs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){id.copy(t).add(e).multiplyScalar(.5),hl.copy(e).sub(t).normalize(),ul.copy(this.origin).sub(id);let r=t.distanceTo(e)*.5,o=-this.direction.dot(hl),a=ul.dot(this.direction),c=-ul.dot(hl),l=ul.lengthSq(),h=Math.abs(1-o*o),u,d,p,f;if(h>0)if(u=o*c-a,d=o*a-c,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=f?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(id).addScaledVector(hl,d),p}intersectSphere(t,e){if(t.radius<0)return null;Qs.subVectors(t.center,this.origin);let n=Qs.dot(this.direction),s=Qs.dot(Qs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,p=t.z-o.z,f=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,y=n.y-o.y,_=n.z-o.z,M=Math.abs(c),E=Math.abs(l),w=Math.abs(h),v,S,A,b,R,U,Y,B,V,z,F,Q;if(M>=E&&M>=w?(A=c,U=u,V=f,Q=m,c>=0?(v=l,S=h,b=d,R=p,Y=x,B=g,z=y,F=_):(v=h,S=l,b=p,R=d,Y=g,B=x,z=_,F=y)):E>=w?(A=l,U=d,V=x,Q=y,l>=0?(v=h,S=c,b=p,R=u,Y=g,B=f,z=_,F=m):(v=c,S=h,b=u,R=p,Y=f,B=g,z=m,F=_)):(A=h,U=p,V=g,Q=_,h>=0?(v=c,S=l,b=u,R=d,Y=f,B=x,z=m,F=y):(v=l,S=c,b=d,R=u,Y=x,B=f,z=y,F=m)),A===0)return null;let X=v/A,Z=S/A,$=1/A,at=b-X*U,wt=R-Z*U,J=Y-X*V,bt=B-Z*V,Ot=z-X*Q,Ht=F-Z*Q,It=Ot*bt-Ht*J,vt=at*Ht-wt*Ot,yt=J*wt-bt*at;if(s){if(It<0||vt<0||yt<0)return null}else if((It<0||vt<0||yt<0)&&(It>0||vt>0||yt>0))return null;let lt=It+vt+yt;if(lt===0)return null;let St=$*(It*U+vt*V+yt*Q);return(lt>0?St<0:St>0)?null:this.at(St/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oi=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Q0=new he,Wr=new Fa,dl=new br,tf=new k,fl=new k,pl=new k,ml=new k,sd=new k,gl=new k,ef=new k,xl=new k,hn=class extends ln{constructor(t=new He,e=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){gl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(sd.fromBufferAttribute(u,t),o?gl.addScaledVector(sd,h):gl.addScaledVector(sd.sub(e),h))}e.add(gl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),Wr.copy(t.ray).recast(t.near),!(dl.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(dl,tf)===null||Wr.origin.distanceToSquared(tf)>(t.far-t.near)**2))&&(Q0.copy(r).invert(),Wr.copy(t.ray).applyMatrix4(Q0),!(n.boundingBox!==null&&Wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let g=d[f],m=o[g.materialIndex],y=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,E=_;M<E;M+=3){let w=a.getX(M),v=a.getX(M+1),S=a.getX(M+2);s=vl(this,m,t,n,l,h,u,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),M=a.getX(g+2);s=vl(this,o,t,n,l,h,u,y,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let g=d[f],m=o[g.materialIndex],y=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,E=_;M<E;M+=3){let w=M,v=M+1,S=M+2;s=vl(this,m,t,n,l,h,u,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let y=g,_=g+1,M=g+2;s=vl(this,o,t,n,l,h,u,y,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Kg(i,t,e,n,s,r,o,a){let c;if(t.side===qn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===as,a),c===null)return null;xl.copy(a),xl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(xl);return l<e.near||l>e.far?null:{distance:l,point:xl.clone(),object:i}}function vl(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,fl),i.getVertexPosition(c,pl),i.getVertexPosition(l,ml);let h=Kg(i,t,e,n,fl,pl,ml,ef);if(h){let u=new k;tr.getBarycoord(ef,fl,pl,ml,u),s&&(h.uv=tr.getInterpolatedAttribute(s,a,c,l,u,new Bt)),r&&(h.uv1=tr.getInterpolatedAttribute(r,a,c,l,u,new Bt)),o&&(h.normal=tr.getInterpolatedAttribute(o,a,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new k,materialIndex:0};tr.getNormal(fl,pl,ml,d.normal),h.face=d,h.barycoord=u}return h}var ys=class extends Ti{constructor(t=null,e=1,n=1,s,r,o,a,c,l=kn,h=kn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ko=class extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ao=new he,nf=new he,yl=[],sf=new hi,Jg=new he,wa=new hn,ba=new br,Ba=class extends hn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ao),sf.copy(t.boundingBox).applyMatrix4(Ao),this.boundingBox.union(sf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ao),ba.copy(t.boundingSphere).applyMatrix4(Ao),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),t.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ao),nf.multiplyMatrices(n,Ao),wa.matrixWorld=nf,wa.raycast(t,yl);for(let o=0,a=yl.length;o<a;o++){let c=yl[o];c.instanceId=r,c.object=this,e.push(c)}yl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ys(new Float32Array(s*this.count),s,this.count,ph,ls));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xr=new br,jg=new Bt(.5,.5),_l=new k,Sr=class{constructor(t=new vs,e=new vs,n=new vs,s=new vs,r=new vs,o=new vs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ss,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],x=r[9],g=r[10],m=r[11],y=r[12],_=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-o,p-h,m-f,E-y).normalize(),s[1].setComponents(l+o,p+h,m+f,E+y).normalize(),s[2].setComponents(l+a,p+u,m+x,E+_).normalize(),s[3].setComponents(l-a,p-u,m-x,E-_).normalize(),n)s[4].setComponents(c,d,g,M).normalize(),s[5].setComponents(l-c,p-d,m-g,E-M).normalize();else if(s[4].setComponents(l-c,p-d,m-g,E-M).normalize(),e===ss)s[5].setComponents(l+c,p+d,m+g,E+M).normalize();else if(e===Do)s[5].setComponents(c,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(t){Xr.center.set(0,0,0);let e=jg.distanceTo(t.center);return Xr.radius=.7071067811865476+e,Xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_l.x=s.normal.x>0?t.max.x:t.min.x,_l.y=s.normal.y>0?t.max.y:t.min.y,_l.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rf=new he,Hl=class i{constructor(){this.coordinateSystem=ss,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Sr),n[s].setFromProjectionMatrix(rf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Sr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Oa=class extends Ti{constructor(t=[],e=Qr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},za=class extends Ti{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _s=class extends Ti{constructor(t,e,n=Ms,s,r,o,a=kn,c=kn,l,h=nr,u=1){if(h!==nr&&h!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ka=class extends _s{constructor(t,e=Ms,n=Qr,s,r,o=kn,a=kn,c,l=nr){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ha=class extends Ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qi=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function f(x,g,m,y,_,M,E,w,v,S,A){let b=M/v,R=E/S,U=M/2,Y=E/2,B=w/2,V=v+1,z=S+1,F=0,Q=0,X=new k;for(let Z=0;Z<z;Z++){let $=Z*R-Y;for(let at=0;at<V;at++){let wt=at*b-U;X[x]=wt*y,X[g]=$*_,X[m]=B,l.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(at/v),u.push(1-Z/S),F+=1}}for(let Z=0;Z<S;Z++)for(let $=0;$<v;$++){let at=d+$+V*Z,wt=d+$+V*(Z+1),J=d+($+1)+V*(Z+1),bt=d+($+1)+V*Z;c.push(at,wt,bt),c.push(wt,J,bt),Q+=6}a.addGroup(p,Q,A),p+=Q,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ga=class i extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new k,h=new Bt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ir=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],g=n/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(p,2));function y(){let M=new k,E=new k,w=0,v=(e-t)/n;for(let S=0;S<=r;S++){let A=[],b=S/r,R=b*(e-t)+t;for(let U=0;U<=s;U++){let Y=U/s,B=Y*c+a,V=Math.sin(B),z=Math.cos(B);E.x=R*V,E.y=-b*n+g,E.z=R*z,u.push(E.x,E.y,E.z),M.set(V,v,z).normalize(),d.push(M.x,M.y,M.z),p.push(Y,1-b),A.push(f++)}x.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let b=x[A][S],R=x[A+1][S],U=x[A+1][S+1],Y=x[A][S+1];(t>0||A!==0)&&(h.push(b,R,Y),w+=3),(e>0||A!==r-1)&&(h.push(R,U,Y),w+=3)}l.addGroup(m,w,0),m+=w}function _(M){let E=f,w=new Bt,v=new k,S=0,A=M===!0?t:e,b=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*b,0),d.push(0,b,0),p.push(.5,.5),f++;let R=f;for(let U=0;U<=s;U++){let B=U/s*c+a,V=Math.cos(B),z=Math.sin(B);v.x=A*z,v.y=g*b,v.z=A*V,u.push(v.x,v.y,v.z),d.push(0,b,0),w.x=V*.5+.5,w.y=z*.5*b+.5,p.push(w.x,w.y),f++}for(let U=0;U<s;U++){let Y=E+U,B=R+U;M===!0?h.push(B,B+1,Y):h.push(B+1,B,Y),S+=3}l.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Bt:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new he;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(rn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(rn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ho=class extends Yi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gl=class extends Ho{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Od(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var of=new k,af=new k,rd=new Od,od=new Od,ad=new Od,Pn=class extends Yi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(af.subVectors(s[0],s[1]).add(s[0]),l=af);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(of.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=of),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),g<1e-4&&(g=x),rd.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,f,x,g),od.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,f,x,g),ad.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,f,x,g)}else this.curveType==="catmullrom"&&(rd.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),od.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ad.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(rd.calc(c),od.calc(c),ad.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Qg(i,t){let e=1-i;return e*e*t}function t1(i,t){return 2*(1-i)*i*t}function e1(i,t){return i*i*t}function Ea(i,t,e,n){return Qg(i,t)+t1(i,e)+e1(i,n)}function n1(i,t){let e=1-i;return e*e*e*t}function i1(i,t){let e=1-i;return 3*e*e*i*t}function s1(i,t){return 3*(1-i)*i*i*t}function r1(i,t){return i*i*i*t}function Ta(i,t,e,n,s){return n1(i,t)+i1(i,e)+s1(i,n)+r1(i,s)}var Va=class extends Yi{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ta(t,s.x,r.x,o.x,a.x),Ta(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends Yi{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ta(t,s.x,r.x,o.x,a.x),Ta(t,s.y,r.y,o.y,a.y),Ta(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends Yi{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends Yi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Yi{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ea(t,s.x,r.x,o.x),Ea(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Yi{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ea(t,s.x,r.x,o.x),Ea(t,s.y,r.y,o.y),Ea(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(cf(a,c.x,l.x,h.x,u.x),cf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},Xl=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:Pn,CubicBezierCurve:Va,CubicBezierCurve3:Vl,EllipseCurve:Ho,LineCurve:Wa,LineCurve3:Wl,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:Ya}),ql=class extends Yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rs=class extends ql{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wa(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xa(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Va(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s),new Bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Ho(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ai=class extends rs{constructor(t){super(t),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new rs().fromJSON(s))}return this}};function o1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=u1(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let d=e;d<s;d+=e){let p=i[d],f=i[d+1];p<a&&(a=p),f<c&&(c=f),p>h&&(h=p),f>u&&(u=f)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Za(r,o,e,a,c,l,0),o}function sp(i,t,e,n,s){let r;if(s===w1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=lf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=lf(o/n|0,i[o],i[o+1],r);return r&&Go(r,r.next)&&(Ka(r),r=r.next),r}function Zr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Go(e,e.next)||Un(e.prev,e,e.next)===0)){if(Ka(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Za(i,t,e,n,s,r,o){if(!i)return;!o&&r&&g1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?c1(i,n,s,r):a1(i)){t.push(c.i,i.i,l.i),Ka(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=l1(Zr(i),t),Za(i,t,e,n,s,r,2)):o===2&&h1(i,t,e,n,s,r):Za(Zr(i),t,e,n,s,r,1);break}}}function a1(i){let t=i.prev,e=i,n=i.next;if(Un(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Sa(s,a,r,c,o,l,f.x,f.y)&&Un(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function c1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Un(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,c,l),f=Math.min(h,u,d),x=Math.max(a,c,l),g=Math.max(h,u,d),m=fd(p,f,t,e,n),y=fd(x,g,t,e,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=m&&M&&M.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=g&&_!==s&&_!==o&&Sa(a,h,c,u,l,d,_.x,_.y)&&Un(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=x&&M.y>=f&&M.y<=g&&M!==s&&M!==o&&Sa(a,h,c,u,l,d,M.x,M.y)&&Un(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=g&&_!==s&&_!==o&&Sa(a,h,c,u,l,d,_.x,_.y)&&Un(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=x&&M.y>=f&&M.y<=g&&M!==s&&M!==o&&Sa(a,h,c,u,l,d,M.x,M.y)&&Un(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function l1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Go(n,s)&&op(n,e,e.next,s)&&$a(n,s)&&$a(s,n)&&(t.push(n.i,e.i,s.i),Ka(e),Ka(e.next),e=i=s),e=e.next}while(e!==i);return Zr(e)}function h1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&y1(o,a)){let c=ap(o,a);o=Zr(o,o.next),c=Zr(c,c.next),Za(o,t,e,n,s,r,0),Za(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function u1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=sp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(v1(l))}s.sort(d1);for(let r=0;r<s.length;r++)e=f1(s[r],e);return e}function d1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function f1(i,t){let e=p1(i,t);if(!e)return t;let n=ap(e,i);return Zr(n,n.next),Zr(e,e.next)}function p1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Go(i,e))return e;do{if(Go(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&rp(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);$a(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&m1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function m1(i,t){return Un(i.prev,i,t.prev)<0&&Un(t.next,i,i.next)<0}function g1(i,t,e,n){let s=i;do s.z===0&&(s.z=fd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,x1(s)}function x1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function fd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function v1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Sa(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&rp(i,t,e,n,s,r,o,a)}function y1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_1(i,t)&&($a(i,t)&&$a(t,i)&&M1(i,t)&&(Un(i.prev,i,t.prev)||Un(i,t.prev,t))||Go(i,t)&&Un(i.prev,i,i.next)>0&&Un(t.prev,t,t.next)>0)}function Un(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Go(i,t){return i.x===t.x&&i.y===t.y}function op(i,t,e,n){let s=wl(Un(i,t,e)),r=wl(Un(i,t,n)),o=wl(Un(e,n,i)),a=wl(Un(e,n,t));return!!(s!==r&&o!==a||s===0&&Ml(i,e,t)||r===0&&Ml(i,n,t)||o===0&&Ml(e,i,n)||a===0&&Ml(e,t,n))}function Ml(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wl(i){return i>0?1:i<0?-1:0}function _1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&op(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $a(i,t){return Un(i.prev,i,i.next)<0?Un(i,t,i.next)>=0&&Un(i,i.prev,t)>=0:Un(i,t,i.prev)<0||Un(i,i.next,t)<0}function M1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ap(i,t){let e=pd(i.i,i.x,i.y),n=pd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lf(i,t,e,n){let s=pd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var md=class{static triangulate(t,e,n=2){return o1(t,e,n)}},gi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hf(t),uf(n,t);let o=t.length;e.forEach(hf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,uf(n,e[c]);let a=md.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function hf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Er=class i extends He{constructor(t=new Ai([new Bt(.5,.5),new Bt(-.5,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:b1,_,M=!1,E,w,v,S;if(m){_=m.getSpacedPoints(h),M=!0,d=!1;let gt=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,gt),w=new k,v=new k,S=new k}d||(g=0,p=0,f=0,x=0);let A=a.extractPoints(l),b=A.shape,R=A.holes;if(!gi.isClockWise(b)){b=b.reverse();for(let gt=0,At=R.length;gt<At;gt++){let O=R[gt];gi.isClockWise(O)&&(R[gt]=O.reverse())}}function Y(gt){let O=10000000000000001e-36,D=gt[0];for(let K=1;K<=gt.length;K++){let ft=K%gt.length,xt=gt[ft],Et=xt.x-D.x,Dt=xt.y-D.y,Kt=Et*Et+Dt*Dt,q=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(D.x),Math.abs(D.y)),Me=O*q*q;if(Kt<=Me){gt.splice(ft,1),K--;continue}D=xt}}Y(b),R.forEach(Y);let B=R.length,V=b;for(let gt=0;gt<B;gt++){let At=R[gt];b=b.concat(At)}function z(gt,At,O){return At||Oe("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(At,O)}let F=b.length;function Q(gt,At,O){let D,K,ft,xt=gt.x-At.x,Et=gt.y-At.y,Dt=O.x-gt.x,Kt=O.y-gt.y,q=xt*xt+Et*Et,Me=xt*Kt-Et*Dt;if(Math.abs(Me)>Number.EPSILON){let zt=Math.sqrt(q),me=Math.sqrt(Dt*Dt+Kt*Kt),Ft=At.x-Et/zt,Te=At.y+xt/zt,jt=O.x-Kt/me,ue=O.y+Dt/me,G=((jt-Ft)*Kt-(ue-Te)*Dt)/(xt*Kt-Et*Dt);D=Ft+xt*G-gt.x,K=Te+Et*G-gt.y;let C=D*D+K*K;if(C<=2)return new Bt(D,K);ft=Math.sqrt(C/2)}else{let zt=!1;xt>Number.EPSILON?Dt>Number.EPSILON&&(zt=!0):xt<-Number.EPSILON?Dt<-Number.EPSILON&&(zt=!0):Math.sign(Et)===Math.sign(Kt)&&(zt=!0),zt?(D=-Et,K=xt,ft=Math.sqrt(q)):(D=xt,K=Et,ft=Math.sqrt(q/2))}return new Bt(D/ft,K/ft)}let X=[];for(let gt=0,At=V.length,O=At-1,D=gt+1;gt<At;gt++,O++,D++)O===At&&(O=0),D===At&&(D=0),X[gt]=Q(V[gt],V[O],V[D]);let Z=[],$,at=X.concat();for(let gt=0,At=B;gt<At;gt++){let O=R[gt];$=[];for(let D=0,K=O.length,ft=K-1,xt=D+1;D<K;D++,ft++,xt++)ft===K&&(ft=0),xt===K&&(xt=0),$[D]=Q(O[D],O[ft],O[xt]);Z.push($),at=at.concat($)}let wt;if(g===0)wt=gi.triangulateShape(V,R);else{let gt=[],At=[];for(let O=0;O<g;O++){let D=O/g,K=p*Math.cos(D*Math.PI/2),ft=f*Math.sin(D*Math.PI/2)+x;for(let xt=0,Et=V.length;xt<Et;xt++){let Dt=z(V[xt],X[xt],ft);vt(Dt.x,Dt.y,-K),D===0&&gt.push(Dt)}for(let xt=0,Et=B;xt<Et;xt++){let Dt=R[xt];$=Z[xt];let Kt=[];for(let q=0,Me=Dt.length;q<Me;q++){let zt=z(Dt[q],$[q],ft);vt(zt.x,zt.y,-K),D===0&&Kt.push(zt)}D===0&&At.push(Kt)}}wt=gi.triangulateShape(gt,At)}let J=wt.length,bt=f+x;for(let gt=0;gt<F;gt++){let At=d?z(b[gt],at[gt],bt):b[gt];M?(v.copy(E.normals[0]).multiplyScalar(At.x),w.copy(E.binormals[0]).multiplyScalar(At.y),S.copy(_[0]).add(v).add(w),vt(S.x,S.y,S.z)):vt(At.x,At.y,0)}for(let gt=1;gt<=h;gt++)for(let At=0;At<F;At++){let O=d?z(b[At],at[At],bt):b[At];M?(v.copy(E.normals[gt]).multiplyScalar(O.x),w.copy(E.binormals[gt]).multiplyScalar(O.y),S.copy(_[gt]).add(v).add(w),vt(S.x,S.y,S.z)):vt(O.x,O.y,u/h*gt)}for(let gt=g-1;gt>=0;gt--){let At=gt/g,O=p*Math.cos(At*Math.PI/2),D=f*Math.sin(At*Math.PI/2)+x;for(let K=0,ft=V.length;K<ft;K++){let xt=z(V[K],X[K],D);vt(xt.x,xt.y,u+O)}for(let K=0,ft=R.length;K<ft;K++){let xt=R[K];$=Z[K];for(let Et=0,Dt=xt.length;Et<Dt;Et++){let Kt=z(xt[Et],$[Et],D);M?vt(Kt.x,Kt.y+_[h-1].y,_[h-1].x+O):vt(Kt.x,Kt.y,u+O)}}}Ot(),Ht();function Ot(){let gt=s.length/3;if(d){let At=0,O=F*At;for(let D=0;D<J;D++){let K=wt[D];yt(K[2]+O,K[1]+O,K[0]+O)}At=h+g*2,O=F*At;for(let D=0;D<J;D++){let K=wt[D];yt(K[0]+O,K[1]+O,K[2]+O)}}else{for(let At=0;At<J;At++){let O=wt[At];yt(O[2],O[1],O[0])}for(let At=0;At<J;At++){let O=wt[At];yt(O[0]+F*h,O[1]+F*h,O[2]+F*h)}}n.addGroup(gt,s.length/3-gt,0)}function Ht(){let gt=s.length/3,At=0;It(V,At),At+=V.length;for(let O=0,D=R.length;O<D;O++){let K=R[O];It(K,At),At+=K.length}n.addGroup(gt,s.length/3-gt,1)}function It(gt,At){let O=gt.length;for(;--O>=0;){let D=O,K=O-1;K<0&&(K=gt.length-1);for(let ft=0,xt=h+g*2;ft<xt;ft++){let Et=F*ft,Dt=F*(ft+1),Kt=At+D+Et,q=At+K+Et,Me=At+K+Dt,zt=At+D+Dt;lt(Kt,q,Me,zt)}}}function vt(gt,At,O){c.push(gt),c.push(At),c.push(O)}function yt(gt,At,O){St(gt),St(At),St(O);let D=s.length/3,K=y.generateTopUV(n,s,D-3,D-2,D-1);Zt(K[0]),Zt(K[1]),Zt(K[2])}function lt(gt,At,O,D){St(gt),St(At),St(D),St(At),St(O),St(D);let K=s.length/3,ft=y.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);Zt(ft[0]),Zt(ft[1]),Zt(ft[3]),Zt(ft[1]),Zt(ft[2]),Zt(ft[3])}function St(gt){s.push(c[gt*3+0]),s.push(c[gt*3+1]),s.push(c[gt*3+2])}function Zt(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return S1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xl[s.type]().fromJSON(s)),new i(n,t.options)}},b1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Bt(r,o),new Bt(a,c),new Bt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],f=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Bt(o,1-c),new Bt(l,1-u),new Bt(d,1-f),new Bt(x,1-m)]:[new Bt(a,1-c),new Bt(h,1-u),new Bt(p,1-f),new Bt(g,1-m)]}};function S1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sr=class i extends He{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=rn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new k,d=new Bt,p=new k,f=new k,x=new k,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-g,p.z=m*0,f.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(f)}for(let y=0;y<=e;y++){let _=n+y*h*s,M=Math.sin(_),E=Math.cos(_);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*M,u.y=t[w].y,u.z=t[w].x*E,o.push(u.x,u.y,u.z),d.x=y/e,d.y=w/(t.length-1),a.push(d.x,d.y);let v=c[3*w+0]*M,S=c[3*w+1],A=c[3*w+0]*E;l.push(v,S,A)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,E=M,w=M+t.length,v=M+t.length+1,S=M+1;r.push(E,w,S),r.push(v,S,w)}this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("uv",new _e(a,2)),this.setAttribute("normal",new _e(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Tr=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],f=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*d-o;for(let _=0;_<l;_++){let M=_*u-r;f.push(M,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,M=y+l*(m+1),E=y+1+l*(m+1),w=y+1+l*m;p.push(_,M,w),p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ja=class i extends He{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,p=new k,f=new Bt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,_=y,M=y+n+1,E=y+n+2,w=y+1;a.push(_,M,w),a.push(M,E,w)}}this.setIndex(a),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Xn=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new k,d=new k,p=[],f=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,M=o+_*a,E=t*Math.cos(M),w=Math.sqrt(t*t-E*E),v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let A=S/e,b=s+A*r;u.x=-w*Math.cos(b),u.y=E,u.z=w*Math.sin(b),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+v,1-_),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=h[m][y+1],M=h[m][y],E=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&p.push(_,M,w),(m!==n-1||c<Math.PI)&&p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ns=class i extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new k,p=new k,f=new k;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(t+e*Math.cos(g))*Math.cos(y),p.y=(t+e*Math.cos(g))*Math.sin(y),p.z=e*Math.sin(g),l.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,_=(s+1)*(x-1)+g,M=(s+1)*x+g;c.push(m,y,M),c.push(y,_,M)}this.setIndex(c),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var os=class i extends He{constructor(t=new qa(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new Bt,h=new k,u=[],d=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(p,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){h=t.getPointAt(_/e,h);let M=o.normals[_],E=o.binormals[_];for(let w=0;w<=s;w++){let v=w/s*Math.PI*2,S=Math.sin(v),A=-Math.cos(v);c.x=A*M.x+S*E.x,c.y=A*M.y+S*E.y,c.z=A*M.z+S*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let M=1;M<=s;M++){let E=(s+1)*(_-1)+(M-1),w=(s+1)*_+(M-1),v=(s+1)*_+M,S=(s+1)*(_-1)+M;f.push(E,w,S),f.push(w,v,S)}}function y(){for(let _=0;_<=e;_++)for(let M=0;M<=s;M++)l.x=_/e,l.y=M/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Xl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function to(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(df(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(df(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xi(i){let t={};for(let e=0;e<i.length;e++){let n=to(i[e]);for(let s in n)t[s]=n[s]}return t}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function E1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:an.workingColorSpace}var ui={clone:to,merge:xi},T1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T1,this.fragmentShader=A1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=to(t.uniforms),this.uniformsGroups=E1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vo=class extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hn=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fn=class extends Hn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return qr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){qr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ja=class extends Xi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Qa=class extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=ah,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wo=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ro(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ar=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zl=class extends Ar{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hd,endingEnd:hd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ud:r=t,a=2*e-n;break;case dd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ud:o=t,c=2*n-e;break;case dd:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),x=f*f,g=x*f,m=-d*g+2*d*x-d*f,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*f+1,_=(-1-p)*g+(1.5+p)*x+.5*f,M=p*g-p*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+y*o[l+E]+_*o[c+E]+M*o[u+E];return r}},$l=class extends Ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Kl=class extends Ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jl=class extends Ar{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-e)/(s-e),x=1-f;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*f;return r}let d=a*2,p=t-1;for(let f=0;f!==a;++f){let x=o[l+f],g=o[c+f],m=p*d+f*2,y=u[m],_=u[m+1],M=t*d+f*2,E=h[M],w=h[M+1],v=C1(n,e,y,E,s);r[f]=cp(v,x,_,w,g)}return r}};function cp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function R1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function C1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=cp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=R1(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Zi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ro(e,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ro(t.times,Array),values:Ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),bl(t.settings)&&(n.settings={inTangents:Ro(t.settings.inTangents,Array),outTangents:Ro(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Aa:e=this.InterpolantFactoryMethodDiscrete;break;case Fl:e=this.InterpolantFactoryMethodLinear;break;case Tl:e=this.InterpolantFactoryMethodSmooth;break;case ld:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return Tl;case this.InterpolantFactoryMethodBezier:return ld}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;bl(this.settings)&&(ff(this.settings.inTangents,t),ff(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;bl(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Oe("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Oe("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Lg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Oe("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[p+f]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ff(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zi.prototype.ValueTypeName="";Zi.prototype.TimeBufferType=Float32Array;Zi.prototype.ValueBufferType=Float32Array;Zi.prototype.DefaultInterpolation=Fl;var Rr=class extends Zi{constructor(t,e,n){super(t,e,n)}};Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=Aa;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="color";var Ql=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}};Ql.prototype.ValueTypeName="number";var th=class extends Ar{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ke.slerpFlat(r,0,o,l-a,o,l,c);return r}},tc=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new th(this.times,this.values,this.getValueSize(),t)}};tc.prototype.ValueTypeName="quaternion";tc.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends Zi{constructor(t,e,n){super(t,e,n)}};Cr.prototype.ValueTypeName="string";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=Aa;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}};eh.prototype.ValueTypeName="vector";var nh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lp=new nh,ih=class{constructor(t){this.manager=t!==void 0?t:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ih.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xo=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new we(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ec=class extends Xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cd=new he,mf=new k,gf=new k,nc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(mf),gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){cd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(cd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Do||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(cd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sl=new k,El=new ke,Cs=new k,ic=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=ss,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sl,El,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,El,Cs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Sl,El,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,El,Cs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mr=new k,xf=new Bt,vf=new Bt,mi=class extends ic{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bl*2*Math.atan(Math.tan(Bu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mr.x,Mr.y).multiplyScalar(-t/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-t/Mr.z)}getViewSize(t,e){return this.getViewBounds(t,xf,vf),e.subVectors(vf,xf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gd=class extends nc{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0}},sc=class extends Xo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},rr=class extends ic{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xd=class extends nc{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new xd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Co=-90,Po=1,qo=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mi(Co,Po,t,e);s.layers=this.layers,this.add(s);let r=new mi(Co,Po,t,e);r.layers=this.layers,this.add(r);let o=new mi(Co,Po,t,e);o.layers=this.layers,this.add(o);let a=new mi(Co,Po,t,e);a.layers=this.layers,this.add(a);let c=new mi(Co,Po,t,e);c.layers=this.layers,this.add(c);let l=new mi(Co,Po,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ss)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},sh=class extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},rc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=P1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function P1(){this._document.hidden===!1&&this.reset()}var kd="\\[\\]\\.:\\/",I1=new RegExp("["+kd+"]","g"),Hd="[^"+kd+"]",L1="[^"+kd.replace("\\.","")+"]",D1=/((?:WC+[\/:])*)/.source.replace("WC",Hd),N1=/(WCOD+)?/.source.replace("WCOD",L1),U1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hd),F1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hd),B1=new RegExp("^"+D1+N1+U1+F1+"$"),O1=["material","materials","bones","map"],vd=class{constructor(t,e,n){let s=n||Dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Dn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I1,"")}static parseTrackName(t){let e=B1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);O1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Oe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dn.Composite=vd;Dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dn.prototype.GetterByBindingType=[Dn.prototype._getValue_direct,Dn.prototype._getValue_array,Dn.prototype._getValue_arrayElement,Dn.prototype._getValue_toArray];Dn.prototype.SetterByBindingTypeAndVersioning=[[Dn.prototype._setValue_direct,Dn.prototype._setValue_direct_setNeedsUpdate,Dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dn.prototype._setValue_array,Dn.prototype._setValue_array_setNeedsUpdate,Dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dn.prototype._setValue_arrayElement,Dn.prototype._setValue_arrayElement_setNeedsUpdate,Dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dn.prototype._setValue_fromArray,Dn.prototype._setValue_fromArray_setNeedsUpdate,Dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hb=new Float32Array(1);var yf=new he,oc=class{constructor(t,e,n=0,s=1/0){this.ray=new Fa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yf),this}intersectObject(t,e=!0,n=[]){return yd(t,this,n,e),n.sort(_f),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yd(t[s],this,n,e);return n.sort(_f),n}};function _f(i,t){return i.distance-t.distance}function yd(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)yd(r[o],t,e,!0)}}var Yd=class Yd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Yd.prototype.isMatrix2=!0;var _d=Yd;function Gd(i,t,e,n){let s=z1(n);switch(e){case Id:return i*t;case ph:return i*t/s.components*s.byteLength;case mh:return i*t/s.components*s.byteLength;case Fs:return i*t*2/s.components*s.byteLength;case gh:return i*t*2/s.components*s.byteLength;case Ld:return i*t*3/s.components*s.byteLength;case $i:return i*t*4/s.components*s.byteLength;case xh:return i*t*4/s.components*s.byteLength;case gc:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yh:case Mh:return Math.max(i,16)*Math.max(t,8)/4;case vh:case _h:return Math.max(i,8)*Math.max(t,8)/2;case wh:case bh:case Eh:case Th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sh:case _c:case Ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gh:case Vh:case Wh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xh:case qh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mc:case Yh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z1(i){switch(i){case ei:case Ad:return{byteLength:1,components:1};case $o:case Rd:case Bn:return{byteLength:2,components:1};case dh:case fh:return{byteLength:2,components:4};case Ms:case uh:case ls:return{byteLength:4,components:1};case Cd:case Pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ip(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function q1(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<u.length;p++){let f=u[d],x=u[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Y1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z1=`#ifdef USE_ALPHAHASH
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
#endif`,$1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q1=`#ifdef USE_AOMAP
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
#endif`,tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ex=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ox=`#ifdef USE_IRIDESCENCE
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
#endif`,ax=`#ifdef USE_BUMPMAP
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ox=`#ifdef USE_ENVMAP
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
#endif`,zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Wx=`uniform sampler2D dfgLUT;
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
}`,Xx=`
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ov=`#if defined( USE_MORPHCOLORS )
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
#endif`,av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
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
#endif`,lv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_v=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iv=`float getShadowMask() {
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
}`,Lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yv=`uniform sampler2D t2D;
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform float backgroundBlurriness;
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`#include <common>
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
}`,Qv=`#if DEPTH_PACKING == 3200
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
}`,ty=`#define DISTANCE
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
}`,ey=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ay=`uniform vec3 diffuse;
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
}`,cy=`#define LAMBERT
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
}`,ly=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,fy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,xy=`#define STANDARD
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
}`,vy=`#define TOON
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
}`,yy=`#define TOON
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
}`,_y=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,by=`uniform vec3 color;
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
}`,Sy=`uniform float rotation;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Y1,alphahash_pars_fragment:Z1,alphamap_fragment:$1,alphamap_pars_fragment:K1,alphatest_fragment:J1,alphatest_pars_fragment:j1,aomap_fragment:Q1,aomap_pars_fragment:tx,batching_pars_vertex:ex,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ox,bumpmap_pars_fragment:ax,clipping_planes_fragment:cx,clipping_planes_pars_fragment:lx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:dx,color_pars_fragment:fx,color_pars_vertex:px,color_vertex:mx,common:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:vx,displacementmap_vertex:yx,emissivemap_fragment:_x,emissivemap_pars_fragment:Mx,colorspace_fragment:wx,colorspace_pars_fragment:bx,envmap_fragment:Sx,envmap_common_pars_fragment:Ex,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Ox,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Px,fog_fragment:Ix,fog_pars_fragment:Lx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:Fx,lights_pars_begin:Bx,lights_toon_fragment:zx,lights_toon_pars_fragment:kx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Wx,lights_fragment_begin:Xx,lights_fragment_maps:qx,lights_fragment_end:Yx,lightprobes_pars_fragment:Zx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:Jx,logdepthbuf_vertex:jx,map_fragment:Qx,map_pars_fragment:tv,map_particle_fragment:ev,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:ov,morphnormal_vertex:av,morphtarget_pars_vertex:cv,morphtarget_vertex:lv,normal_fragment_begin:hv,normal_fragment_maps:uv,normal_pars_fragment:dv,normal_pars_vertex:fv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:yv,opaque_fragment:_v,packing:Mv,premultiplied_alpha_fragment:wv,project_vertex:bv,dithering_fragment:Sv,dithering_pars_fragment:Ev,roughnessmap_fragment:Tv,roughnessmap_pars_fragment:Av,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Cv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Iv,skinbase_vertex:Lv,skinning_pars_vertex:Dv,skinning_vertex:Nv,skinnormal_vertex:Uv,specularmap_fragment:Fv,specularmap_pars_fragment:Bv,tonemapping_fragment:Ov,tonemapping_pars_fragment:zv,transmission_fragment:kv,transmission_pars_fragment:Hv,uv_pars_fragment:Gv,uv_pars_vertex:Vv,uv_vertex:Wv,worldpos_vertex:Xv,background_vert:qv,background_frag:Yv,backgroundCube_vert:Zv,backgroundCube_frag:$v,cube_vert:Kv,cube_frag:Jv,depth_vert:jv,depth_frag:Qv,distance_vert:ty,distance_frag:ey,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:oy,meshbasic_frag:ay,meshlambert_vert:cy,meshlambert_frag:ly,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:dy,meshnormal_frag:fy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:xy,meshtoon_vert:vy,meshtoon_frag:yy,points_vert:_y,points_frag:My,shadow_vert:wy,shadow_frag:by,sprite_vert:Sy,sprite_frag:Ey},ye={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Os={basic:{uniforms:xi([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:xi([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:xi([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:xi([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:xi([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new we(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:xi([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:xi([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:xi([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:xi([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:xi([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:xi([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:xi([ye.common,ye.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:xi([ye.lights,ye.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Os.physical={uniforms:xi([Os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var $h={r:0,b:0,g:0},Ty=new he,Lp=new Ve;Lp.set(-1,0,0,0,1,0,0,0,1);function Ay(i,t,e,n,s,r){let o=new we(0),a=s===!0?0:1,c,l,h=null,u=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let M=y.backgroundBlurriness>0;_=t.get(_,M)}return _}function f(y){let _=!1,M=p(y);M===null?g(o,a):M&&M.isColor&&(g(M,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,_){let M=p(_);M&&M.isCubeTexture?(l===void 0&&(l=new hn(new qi(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:to(Os.backgroundCube.uniforms),vertexShader:Os.backgroundCube.vertexShader,fragmentShader:Os.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(_.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lp),l.material.toneMapped=an.getTransfer(M.colorSpace)!==mn,(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new hn(new Tr(2,2),new fn({name:"BackgroundMaterial",uniforms:to(Os.background.uniforms),vertexShader:Os.background.vertexShader,fragmentShader:Os.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=an.getTransfer(M.colorSpace)!==mn,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,_){y.getRGB($h,zd(i)),e.buffers.color.setClear($h.r,$h.g,$h.b,_,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:f,addToRenderList:x,dispose:m}}function Ry(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(R,U,Y,B,V){let z=!1,F=u(R,B,Y,U);r!==F&&(r=F,l(r.object)),z=p(R,B,Y,V),z&&f(R,B,Y,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(R,U,Y,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,U,Y,B){let V=B.wireframe===!0,z=n[U.id];z===void 0&&(z={},n[U.id]=z);let F=R.isInstancedMesh===!0?R.id:0,Q=z[F];Q===void 0&&(Q={},z[F]=Q);let X=Q[Y.id];X===void 0&&(X={},Q[Y.id]=X);let Z=X[V];return Z===void 0&&(Z=d(c()),X[V]=Z),Z}function d(R){let U=[],Y=[],B=[];for(let V=0;V<e;V++)U[V]=0,Y[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Y,attributeDivisors:B,object:R,attributes:{},index:null}}function p(R,U,Y,B){let V=r.attributes,z=U.attributes,F=0,Q=Y.getAttributes();for(let X in Q)if(Q[X].location>=0){let $=V[X],at=z[X];if(at===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(at=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(at=R.instanceColor)),$===void 0||$.attribute!==at||at&&$.data!==at.data)return!0;F++}return r.attributesNum!==F||r.index!==B}function f(R,U,Y,B){let V={},z=U.attributes,F=0,Q=Y.getAttributes();for(let X in Q)if(Q[X].location>=0){let $=z[X];$===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&($=R.instanceColor));let at={};at.attribute=$,$&&$.data&&(at.data=$.data),V[X]=at,F++}r.attributes=V,r.attributesNum=F,r.index=B}function x(){let R=r.newAttributes;for(let U=0,Y=R.length;U<Y;U++)R[U]=0}function g(R){m(R,0)}function m(R,U){let Y=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;Y[R]=1,B[R]===0&&(i.enableVertexAttribArray(R),B[R]=1),V[R]!==U&&(i.vertexAttribDivisor(R,U),V[R]=U)}function y(){let R=r.newAttributes,U=r.enabledAttributes;for(let Y=0,B=U.length;Y<B;Y++)U[Y]!==R[Y]&&(i.disableVertexAttribArray(Y),U[Y]=0)}function _(R,U,Y,B,V,z,F){F===!0?i.vertexAttribIPointer(R,U,Y,V,z):i.vertexAttribPointer(R,U,Y,B,V,z)}function M(R,U,Y,B){x();let V=B.attributes,z=Y.getAttributes(),F=U.defaultAttributeValues;for(let Q in z){let X=z[Q];if(X.location>=0){let Z=V[Q];if(Z===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor)),Z!==void 0){let $=Z.normalized,at=Z.itemSize,wt=t.get(Z);if(wt===void 0)continue;let J=wt.buffer,bt=wt.type,Ot=wt.bytesPerElement,Ht=bt===i.INT||bt===i.UNSIGNED_INT||Z.gpuType===uh;if(Z.isInterleavedBufferAttribute){let It=Z.data,vt=It.isInterleavedBuffer===!0?It.stride:It.itemSize,yt=Z.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)m(X.location+lt,It.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let lt=0;lt<X.locationSize;lt++)g(X.location+lt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let lt=0;lt<X.locationSize;lt++)_(X.location+lt,at/X.locationSize,bt,$,vt*Ot,(yt+at/X.locationSize*lt)*Ot,Ht)}else{if(Z.isInstancedBufferAttribute){for(let It=0;It<X.locationSize;It++)m(X.location+It,Z.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let It=0;It<X.locationSize;It++)g(X.location+It);i.bindBuffer(i.ARRAY_BUFFER,J);for(let It=0;It<X.locationSize;It++)_(X.location+It,at/X.locationSize,bt,$,at*Ot,at/X.locationSize*It*Ot,Ht)}}else if(F!==void 0){let $=F[Q];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(X.location,$);break;case 3:i.vertexAttrib3fv(X.location,$);break;case 4:i.vertexAttrib4fv(X.location,$);break;default:i.vertexAttrib1fv(X.location,$)}}}}y()}function E(){A();for(let R in n){let U=n[R];for(let Y in U){let B=U[Y];for(let V in B){let z=B[V];for(let F in z)h(z[F].object),delete z[F];delete B[V]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let U=n[R.id];for(let Y in U){let B=U[Y];for(let V in B){let z=B[V];for(let F in z)h(z[F].object),delete z[F];delete B[V]}}delete n[R.id]}function v(R){for(let U in n){let Y=n[U];for(let B in Y){let V=Y[B];if(V[R.id]===void 0)continue;let z=V[R.id];for(let F in z)h(z[F].object),delete z[F];delete V[R.id]}}}function S(R){for(let U in n){let Y=n[U],B=R.isInstancedMesh===!0?R.id:0,V=Y[B];if(V!==void 0){for(let z in V){let F=V[z];for(let Q in F)h(F[Q].object),delete F[Q];delete V[z]}delete Y[B],Object.keys(Y).length===0&&delete n[U]}}}function A(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Cy(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Py(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==$i&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ei&&v!==ls&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ze("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,maxSamples:E,samples:w}}function Iy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vs,a=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||f===null||f.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,_=y*4,M=m.clippingState||null;c.value=M,M=h(f,d,_,p);for(let E=0;E!==_;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,f){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,f!==!0||g===null){let m=p+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,M=p;_!==x;++_,M+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Sc=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qi(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:to(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:ti});r.uniforms.tEquirect.value=e;let o=new hn(s,r),a=e.minFilter;return e.minFilter===ar&&(e.minFilter=Qn),new qo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},hp=256,Ly=3,Dy=20,Dp=256,Np=16,Ny=3,Uy=new k,Fy=new we,jo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qo(1,10,null),this._boxMesh=new hn(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Uy}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,f=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Fy));let g=new qo(n,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hp,Qf(t))}_fromTexture(t,e){t.mapping===Qr||t.mapping===Zo?this._setSize(t.image.length===0?hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=up(t,!1,!1),n=Math.log2(t)-Ly;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=up(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Qr||t.mapping===Zo?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=By(),this._integrationMaterial=Oy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Np);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ny)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function up(i,t,e){return new Sc(i,{minFilter:ar,generateMipmaps:t,type:Bn,colorSpace:Yr,depthBuffer:e})}function Ec(i,t,e){return new fn({name:i,uniforms:t,vertexShader:Je.cube_vert,fragmentShader:e,side:qn,blending:ti,depthTest:!1,depthWrite:!1})}function By(){return Ec("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function Oy(){return Ec("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Np}},`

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
	`)}function zy(){return Ec("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dy}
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
	`)}function dp(){return Ec("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fp(){return Ec("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ky(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===ch||p===lh)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new Sc(f.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===ch||p===lh,x=p===Qr||p===Zo;if(f||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new jo(i)),g=f?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return f&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new jo(i)),g=f?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,p){return p===ch?d.mapping=Qr:p===lh&&(d.mapping=Zo),d}function c(d){let p=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function l(d){let p=d.target;p.removeEventListener("dispose",l);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Hy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qr("WebGLRenderer: "+n+" extension not supported."),s}}}function Gy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){c(f.target)}function c(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(f){let x=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?Da:La,M=new _(Math.ceil(y/3)*6,1),E=M.array;if(x!==null){let v=x.array;m=x.version;for(let S=0,A=0;S<y;S+=3){let b=v[S+0],R=v[S+1],U=v[S+2];E[A++]=b,E[A++]=R,E[A++]=R,E[A++]=U,E[A++]=U,E[A++]=b}}else{m=g.version;for(let v=0,S=0;v<y;v+=3){let A=v+0,b=v+1,R=v+2;E[S++]=A,E[S++]=b,E[S++]=b,E[S++]=R,E[S++]=R,E[S++]=A}}M.version=m;let w=r.get(f);w&&t.remove(w),r.set(f,M)}function d(f){let x=r.get(f);if(x){let g=f.index;g!==null&&x.version<g.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in s){let x=s[f].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function Vy(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let x=0;for(let g=0;g<p;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Wy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xy(i,t,e){let n=new WeakMap,s=new gn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let A=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;p===!0&&(_=1),f===!0&&(_=2),x===!0&&(_=3);let M=a.attributes.position.count*_,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*E*4*u),v=new Ia(w,M,E,u);v.type=ls,v.needsUpdate=!0;let S=_*4;for(let b=0;b<u;b++){let R=g[b],U=m[b],Y=y[b],B=M*E*4*b;for(let V=0;V<R.count;V++){let z=V*S;p===!0&&(s.fromBufferAttribute(R,V),w[B+z+0]=s.x,w[B+z+1]=s.y,w[B+z+2]=s.z,w[B+z+3]=0),f===!0&&(s.fromBufferAttribute(U,V),w[B+z+4]=s.x,w[B+z+5]=s.y,w[B+z+6]=s.z,w[B+z+7]=0),x===!0&&(s.fromBufferAttribute(Y,V),w[B+z+8]=s.x,w[B+z+9]=s.y,w[B+z+10]=s.z,w[B+z+11]=Y.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new Bt(M,E)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let f=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",f),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function qy(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Yy={[lc]:"LINEAR_TONE_MAPPING",[hc]:"REINHARD_TONE_MAPPING",[uc]:"CINEON_TONE_MAPPING",[dc]:"ACES_FILMIC_TONE_MAPPING",[fc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[jr]:"CUSTOM_TONE_MAPPING"};function Zy(i,t,e,n,s,r){let o=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new He;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let u=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new hn(h,u),p=new rr(-1,1,1,-1,0,1),f=null,x=null,g=!1,m,y=null,_=[],M=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),c!==null&&c.setSize(E,w);for(let v=0;v<_.length;v++){let S=_[v];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){_=E,M=_.length>0&&_[0].isRenderPass===!0;let w=o.width,v=o.height;_.length>0&&a===null&&(a=new Cn(w,v,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),c=new Cn(w,v,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&_.some(A=>A.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new _s(w,v),r===!0&&(l.format=ws,l.type=cr)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let A=0;A<_.length;A++){let b=_[A];b.setSize&&b.setSize(w,v),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(E,w){if(g||E.toneMapping===Us&&_.length===0)return!1;if(y=w,w!==null){let v=w.width,S=w.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return M===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Us,!0},this.hasRenderPass=function(){return M},this.end=function(E,w){E.toneMapping=m,g=!0;let v=o,S=a;for(let A=0;A<_.length;A++){let b=_[A];b.enabled!==!1&&(b.render(E,S,v,w),b.needsSwap!==!1&&(v=S,S=S===a?c:a))}if(f!==E.outputColorSpace||x!==E.toneMapping){f=E.outputColorSpace,x=E.toneMapping,u.defines={},an.getTransfer(f)===mn&&(u.defines.SRGB_TRANSFER="");let A=Yy[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(y),E.render(d,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Up=new Ti,Fp=new _s(1,1),Bp=new ka(1),Op=new Ia,zp=new kl,kp=new Oa,pp=[],mp=[],gp=new Float32Array(16),xp=new Float32Array(9),vp=new Float32Array(4);function Qo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Zn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jh(i,t){let e=mp[t];e===void 0&&(e=new Int32Array(t),mp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $y(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;i.uniform2fv(this.addr,t),Zn(e,t)}}function Jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Yn(e,t))return;i.uniform3fv(this.addr,t),Zn(e,t)}}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;i.uniform4fv(this.addr,t),Zn(e,t)}}function Qy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Zn(e,t)}else{if(Yn(e,n))return;vp.set(n),i.uniformMatrix2fv(this.addr,!1,vp),Zn(e,n)}}function t_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Zn(e,t)}else{if(Yn(e,n))return;xp.set(n),i.uniformMatrix3fv(this.addr,!1,xp),Zn(e,n)}}function e_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Zn(e,t)}else{if(Yn(e,n))return;gp.set(n),i.uniformMatrix4fv(this.addr,!1,gp),Zn(e,n)}}function n_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;i.uniform2iv(this.addr,t),Zn(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Yn(e,t))return;i.uniform3iv(this.addr,t),Zn(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;i.uniform4iv(this.addr,t),Zn(e,t)}}function o_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;i.uniform2uiv(this.addr,t),Zn(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Yn(e,t))return;i.uniform3uiv(this.addr,t),Zn(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;i.uniform4uiv(this.addr,t),Zn(e,t)}}function Qh(i){return i.version===0&&(i.compareFunction=Ud,i.needsUpdate=!0),i}function h_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qh(Fp):r=Up,e.setTexture2D(t||r,s)}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zp,s)}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qh(Bp):r=kp,e.setTextureCube(t||r,s)}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Op,s)}function p_(i){switch(i){case 5126:return $y;case 35664:return Ky;case 35665:return Jy;case 35666:return jy;case 35674:return Qy;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return c_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}function m_(i,t){i.uniform1fv(this.addr,t)}function g_(i,t){let e=Qo(t,this.size,2);i.uniform2fv(this.addr,e)}function x_(i,t){let e=Qo(t,this.size,3);i.uniform3fv(this.addr,e)}function v_(i,t){let e=Qo(t,this.size,4);i.uniform4fv(this.addr,e)}function y_(i,t){let e=Qo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function __(i,t){let e=Qo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function M_(i,t){let e=Qo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w_(i,t){i.uniform1iv(this.addr,t)}function b_(i,t){i.uniform2iv(this.addr,t)}function S_(i,t){i.uniform3iv(this.addr,t)}function E_(i,t){i.uniform4iv(this.addr,t)}function T_(i,t){i.uniform1uiv(this.addr,t)}function A_(i,t){i.uniform2uiv(this.addr,t)}function R_(i,t){i.uniform3uiv(this.addr,t)}function C_(i,t){i.uniform4uiv(this.addr,t)}function P_(i,t,e){let n=this.cache,s=t.length,r=jh(e,s);Yn(n,r)||(i.uniform1iv(this.addr,r),Zn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Qh(Fp):o=Up;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function I_(i,t,e){let n=this.cache,s=t.length,r=jh(e,s);Yn(n,r)||(i.uniform1iv(this.addr,r),Zn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zp,r[o])}function L_(i,t,e){let n=this.cache,s=t.length,r=jh(e,s);Yn(n,r)||(i.uniform1iv(this.addr,r),Zn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Qh(Bp):o=kp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function D_(i,t,e){let n=this.cache,s=t.length,r=jh(e,s);Yn(n,r)||(i.uniform1iv(this.addr,r),Zn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Op,r[o])}function N_(i){switch(i){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return v_;case 35674:return y_;case 35675:return __;case 35676:return M_;case 5124:case 35670:return w_;case 35667:case 35671:return b_;case 35668:case 35672:return S_;case 35669:case 35673:return E_;case 5125:return T_;case 36294:return A_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}var Kd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p_(e.type)}},Jd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N_(e.type)}},jd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Zd=/(\w+)(\])?(\[|\.)?/g;function yp(i,t){i.seq.push(t),i.map[t.id]=t}function U_(i,t,e){let n=i.name,s=n.length;for(Zd.lastIndex=0;;){let r=Zd.exec(n),o=Zd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yp(e,l===void 0?new Kd(a,i,t):new Jd(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new jd(a),yp(e,u)),e=u}}}var Jo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);U_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function _p(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var F_=37297,B_=0;function O_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Mp=new Ve;function z_(i){an._getMatrix(Mp,an.workingColorSpace,i);let t=`mat3( ${Mp.elements.map(e=>e.toFixed(4))} )`;switch(an.getTransfer(i)){case Ra:return[t,"LinearTransferOETF"];case mn:return[t,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+O_(i.getShaderSource(t),a)}else return r}function k_(i,t){let e=z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H_={[lc]:"Linear",[hc]:"Reinhard",[uc]:"Cineon",[dc]:"ACESFilmic",[fc]:"AgX",[pc]:"Neutral",[jr]:"Custom"};function G_(i,t){let e=H_[t];return e===void 0?(ze("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kh=new k;function V_(){an.getLuminanceCoefficients(Kh);let i=Kh.x.toFixed(4),t=Kh.y.toFixed(4),e=Kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bc).join(`
`)}function X_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function bc(i){return i!==""}function bp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qd(i){return i.replace(Y_,Z_)}function Z_(i,t){let e=Je[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qd(e)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(i){return i.replace($_,K_)}function K_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var J_={[Kr]:"SHADOWMAP_TYPE_PCF",[Yo]:"SHADOWMAP_TYPE_VSM"};function j_(i){return J_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q_={[Zo]:"ENVMAP_MODE_REFRACTION"};function tM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eM={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Of]:"ENVMAP_BLENDING_MIX",[zf]:"ENVMAP_BLENDING_ADD"};function nM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":eM[i.combine]||"ENVMAP_BLENDING_NONE"}function iM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=j_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tM(e),u=nM(e),d=W_(e),p=X_(r),f=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(bc).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(bc).join(`
`),g.length>0&&(g+=`
`)):(x=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bc).join(`
`),g=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Us?"#define TONE_MAPPING":"",e.toneMapping!==Us?Je.tonemapping_pars_fragment:"",e.toneMapping!==Us?G_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,k_("linearToOutputTexel",e.outputColorSpace),V_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bc).join(`
`)),o=Qd(o),o=bp(o,e),o=Sp(o,e),a=Qd(a),a=bp(a,e),a=Sp(a,e),o=Ep(o),a=Ep(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+o,_=m+g+a,M=_p(s,s.VERTEX_SHADER,y),E=_p(s,s.FRAGMENT_SHADER,_);s.attachShader(f,M),s.attachShader(f,E),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function w(b){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(f)||"",U=s.getShaderInfoLog(M)||"",Y=s.getShaderInfoLog(E)||"",B=R.trim(),V=U.trim(),z=Y.trim(),F=!0,Q=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,M,E);else{let X=wp(s,M,"vertex"),Z=wp(s,E,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+X+`
`+Z)}else B!==""?ze("WebGLProgram: Program Info Log:",B):(V===""||z==="")&&(Q=!1);Q&&(b.diagnostics={runnable:F,programLog:B,vertexShader:{log:V,prefix:x},fragmentShader:{log:z,prefix:g}})}s.deleteShader(M),s.deleteShader(E),v=new Jo(s,f),S=q_(s,f)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(f,F_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B_++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=E,this}var sM=0,t0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new e0(t),e.set(t,n)),n}},e0=class{constructor(t){this.id=sM++,this.code=t,this.usedTimes=0}};function rM(i){return i===Fs||i===_c||i===Mc}function oM(i,t,e,n,s,r){let o=new Fo,a=new t0,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function f(v,S,A,b,R,U){let Y=b.fog,B=R.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?b.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=t.get(v.envMap||V,z),Q=d[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&ze("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,$=Z!==void 0?Z.length:0,at=0;B.morphAttributes.position!==void 0&&(at=1),B.morphAttributes.normal!==void 0&&(at=2),B.morphAttributes.color!==void 0&&(at=3);let wt,J,bt,Ot;if(Q){let oe=Os[Q];wt=oe.vertexShader,J=oe.fragmentShader}else{wt=v.vertexShader,J=v.fragmentShader;let oe=a.getVertexShaderStage(v),Ye=a.getFragmentShaderStage(v);a.update(v,oe,Ye),bt=oe.id,Ot=Ye.id}let Ht=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),vt=R.isInstancedMesh===!0,yt=R.isBatchedMesh===!0,lt=!!v.map,St=!!v.matcap,Zt=!!F,gt=Zt&&F.isPMREMTexture===!0,At=!!v.aoMap,O=!!v.lightMap,D=!!v.bumpMap&&v.wireframe===!1,K=!!v.normalMap,ft=!!v.displacementMap,xt=!!v.emissiveMap,Et=!!v.metalnessMap,Dt=!!v.roughnessMap,Kt=v.anisotropy>0,q=v.clearcoat>0,Me=v.diffuseRoughness>0,zt=v.dispersion>0,me=v.retroreflectivity>0,Ft=v.iridescence>0,Te=v.sheen>0,jt=v.transmission>0,ue=Kt&&!!v.anisotropyMap,G=q&&!!v.clearcoatMap,C=q&&!!v.clearcoatNormalMap,ct=q&&!!v.clearcoatRoughnessMap,Gt=Me&&!!v.diffuseRoughnessMap,Rt=Ft&&!!v.iridescenceMap,ie=Ft&&!!v.iridescenceThicknessMap,re=Te&&!!v.sheenColorMap,Ct=Te&&!!v.sheenRoughnessMap,Ut=!!v.specularMap,ce=!!v.specularColorMap,tt=!!v.specularIntensityMap,kt=jt&&!!v.transmissionMap,Lt=jt&&!!v.thicknessMap,le=!!v.gradientMap,qt=!!v.alphaMap,Qt=v.alphaTest>0,Re=!!v.alphaHash,Ue=!!v.extensions,_t=Us;v.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(_t=i.toneMapping);let fe=gt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,De={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:wt,fragmentShader:J,defines:v.defines,customVertexShaderID:bt,customFragmentShaderID:Ot,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:yt,batchingColor:yt&&R._colorsTexture!==null,instancing:vt,instancingColor:vt&&R.instanceColor!==null,instancingMorph:vt&&R.morphTexture!==null,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:an.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:lt,matcap:St,envMap:Zt,envMapMode:Zt&&F.mapping,envMapPMREM:gt,envMapMaxLod:gt?fe.length-1:null,envMapSize:gt?fe[0].width:null,aoMap:At,lightMap:O,bumpMap:D,normalMap:K,displacementMap:ft,emissiveMap:xt,normalMapObjectSpace:K&&v.normalMapType===Gf,normalMapTangentSpace:K&&v.normalMapType===Ko,packedNormalMap:K&&v.normalMapType===Ko&&rM(v.normalMap.format),metalnessMap:Et,roughnessMap:Dt,anisotropy:Kt,anisotropyMap:ue,clearcoat:q,clearcoatMap:G,clearcoatNormalMap:C,clearcoatRoughnessMap:ct,diffuseRoughness:Me,diffuseRoughnessMap:Gt,dispersion:zt,retroreflection:me,iridescence:Ft,iridescenceMap:Rt,iridescenceThicknessMap:ie,sheen:Te,sheenColorMap:re,sheenRoughnessMap:Ct,specularMap:Ut,specularColorMap:ce,specularIntensityMap:tt,transmission:jt,transmissionMap:kt,thicknessMap:Lt,gradientMap:le,opaque:v.transparent===!1&&v.blending===Pr&&v.alphaToCoverage===!1,alphaMap:qt,alphaTest:Qt,alphaHash:Re,combine:v.combine,mapUv:lt&&p(v.map.channel),aoMapUv:At&&p(v.aoMap.channel),lightMapUv:O&&p(v.lightMap.channel),bumpMapUv:D&&p(v.bumpMap.channel),normalMapUv:K&&p(v.normalMap.channel),displacementMapUv:ft&&p(v.displacementMap.channel),emissiveMapUv:xt&&p(v.emissiveMap.channel),metalnessMapUv:Et&&p(v.metalnessMap.channel),roughnessMapUv:Dt&&p(v.roughnessMap.channel),anisotropyMapUv:ue&&p(v.anisotropyMap.channel),clearcoatMapUv:G&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Gt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:Rt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:re&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&p(v.sheenRoughnessMap.channel),specularMapUv:Ut&&p(v.specularMap.channel),specularColorMapUv:ce&&p(v.specularColorMap.channel),specularIntensityMapUv:tt&&p(v.specularIntensityMap.channel),transmissionMapUv:kt&&p(v.transmissionMap.channel),thicknessMapUv:Lt&&p(v.thicknessMap.channel),alphaMapUv:qt&&p(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(K||Kt),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(lt||qt),fog:!!Y,useFog:v.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&K===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:It,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:at,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(oe=>oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:lt&&v.map.isVideoTexture===!0&&an.getTransfer(v.map.colorSpace)===mn,decodeVideoTextureEmissive:xt&&v.emissiveMap.isVideoTexture===!0&&an.getTransfer(v.emissiveMap.colorSpace)===mn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===An,flipSided:v.side===qn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ue&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&v.extensions.multiDraw===!0||yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)S.push(A),S.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let S=d[v.type],A;if(S){let b=Os[S];A=ui.clone(b.uniforms)}else A=v.uniforms;return A}function _(v,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new iM(i,S,v,s),l.push(A),h.set(S,A)),A}function M(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function w(){a.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:M,releaseShaderCache:E,programs:l,dispose:w}}function aM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ap(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,x,g,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=f,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}function c(d,p,f,x,g,m,y){y.reversedDepth===!0&&(g=-g);let _=a(d,p,f,x,g,m);f.transmission>0?n.push(_):f.transparent===!0?s.push(_):e.push(_)}function l(d,p,f,x,g,m){let y=a(d,p,f,x,g,m);f.transmission>0?n.unshift(y):f.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,p){e.length>1&&e.sort(d||cM),n.length>1&&n.sort(p||Ap),s.length>1&&s.sort(p||Ap)}function u(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function lM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Rp,i.set(n,[o])):s>=r.length?(o=new Rp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function hM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new we};break;case"SpotLight":e={position:new k,direction:new k,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new we,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new we,groundColor:new we};break;case"RectAreaLight":e={color:new we,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function uM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dM=0;function fM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pM(i){let t=new hM,e=uM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new he,o=new he;function a(l){let h=0,u=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,f=0,x=0,g=0,m=0,y=0,_=0,M=0,E=0,w=0,v=0,S=0,A=0,b=0;l.sort(fM);for(let U=0,Y=l.length;U<Y;U++){let B=l[U],V=B.color,z=B.intensity,F=B.distance,Q=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Fs?Q=B.shadow.map.texture:Q=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=V.r*z,u+=V.g*z,d+=V.b*z;else if(B.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(B.sh.coefficients[X],z);b++}else if(B.isSunLight){let X=t.get(B);if(X.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Z=B.shadow,$=e.get(B);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[f]=$,n.sunShadowMap[f]=Q;let at=Z.getViewportCount();for(let wt=0;wt<at;wt++)n.sunShadowMatrix[x+wt]=Z.getMatrix(wt),n.sunShadowCascade[x+wt]=Z._cascadeData[wt];x+=at,f++}n.sun[p]=X,p++}else if(B.isDirectionalLight){let X=t.get(B);if(X.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Z=B.shadow,$=e.get(B);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=Q,n.directionalShadowMatrix[g]=B.shadow.matrix,E++}n.directional[g]=X,g++}else if(B.isSpotLight){let X=t.get(B);X.position.setFromMatrixPosition(B.matrixWorld),X.color.copy(V).multiplyScalar(z),X.distance=F,X.coneCos=Math.cos(B.angle),X.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),X.decay=B.decay,n.spot[y]=X;let Z=B.shadow;if(B.map&&(n.spotLightMap[S]=B.map,S++,Z.updateMatrices(B),B.castShadow&&A++),n.spotLightMatrix[y]=Z.matrix,B.castShadow){let $=e.get(B);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=Q,v++}y++}else if(B.isRectAreaLight){let X=t.get(B);X.color.copy(V).multiplyScalar(z),X.halfWidth.set(B.width*.5,0,0),X.halfHeight.set(0,B.height*.5,0),n.rectArea[_]=X,_++}else if(B.isPointLight){let X=t.get(B);if(X.color.copy(B.color).multiplyScalar(B.intensity),X.distance=B.distance,X.decay=B.decay,B.castShadow){let Z=B.shadow,$=e.get(B);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=Q,n.pointShadowMatrix[m]=B.shadow.matrix,w++}n.point[m]=X,m++}else if(B.isHemisphereLight){let X=t.get(B);X.skyColor.copy(B.color).multiplyScalar(z),X.groundColor.copy(B.groundColor).multiplyScalar(z),n.hemi[M]=X,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==_||R.hemiLength!==M||R.numSunShadows!==f||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==b)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=_,n.point.length=m,n.hemi.length=M,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,R.sunLength=p,R.directionalLength=g,R.pointLength=m,R.spotLength=y,R.rectAreaLength=_,R.hemiLength=M,R.numSunShadows=f,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=b,n.version=dM++)}function c(l,h){let u=0,d=0,p=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,_=l.length;y<_;y++){let M=l[y];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(M.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Cp(i){let t=new pM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function mM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cp(i),t.set(s,[a])):r>=o.length?(a=new Cp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var gM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xM=`uniform sampler2D shadow_pass;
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
}`,vM=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],yM=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Pp=new he,wc=new k,$d=new k;function _M(i,t,e){let n=new Sr,s=new Bt,r=new Bt,o=new gn,a=new Wo,c=new Yl,l={},h=e.maxTextureSize,u={[as]:qn,[qn]:as,[An]:An},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:gM,fragmentShader:xM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new He;f.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new hn(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let m=this.type;this.render=function(w,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===bf&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let A=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ti),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let Y=m!==this.type;Y&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=w.length;B<V;B++){let z=w[B],F=z.shadow;if(F===void 0){ze("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Q=F.getFrameExtents();s.multiply(Q),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,F.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||Y===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Yo){if(z.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Cn(s.x,s.y,{format:Fs,type:Bn,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new _s(s.x,s.y,ls),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=nr,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=kn,F.map.depthTexture.magFilter=kn}else z.isPointLight?(F.map=new Sc(s.x),F.map.depthTexture=new ka(s.x,Ms)):(F.map=new Cn(s.x,s.y),F.map.depthTexture=new _s(s.x,s.y,Ms)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=nr,this.type===Kr?(F.map.depthTexture.compareFunction=X?Nd:Dd,F.map.depthTexture.minFilter=Qn,F.map.depthTexture.magFilter=Qn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=kn,F.map.depthTexture.magFilter=kn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Z=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,S);let $=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let at=0;at<Z;at++){let wt=F.getCamera(at);if(z.isPointLight){let J=F.camera,bt=F.matrix,Ot=z.distance||J.far;Ot!==J.far&&(J.far=Ot,J.updateProjectionMatrix()),wc.setFromMatrixPosition(z.matrixWorld),J.position.copy(wc),$d.copy(J.position),$d.add(vM[at]),J.up.copy(yM[at]),J.lookAt($d),J.updateMatrixWorld(),bt.makeTranslation(-wc.x,-wc.y,-wc.z),Pp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Pp,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,at),i.clear();else{at===0&&(i.setRenderTarget(F.map),i.clear());let J=F.getViewport(at);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(o)}n=F.getFrustum(at),M(v,S,wt,z,$,this.type)}F.isPointLightShadow!==!0&&this.type===Yo&&y(F,S),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,b,R)};function y(w,v){let S=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Cn(s.x,s.y,{format:Fs,type:Bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,S,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,S,p,x,null)}function _(w,v,S,A){let b=null,R=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)b=R;else if(b=S.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=b.uuid,Y=v.uuid,B=l[U];B===void 0&&(B={},l[U]=B);let V=B[Y];V===void 0&&(V=b.clone(),B[Y]=V,v.addEventListener("dispose",E)),b=V}if(b.visible=v.visible,b.wireframe=v.wireframe,A===Yo?b.side=v.shadowSide!==null?v.shadowSide:v.side:b.side=v.shadowSide!==null?v.shadowSide:u[v.side],b.alphaMap=v.alphaMap,b.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,b.map=v.map,b.clipShadows=v.clipShadows,b.clippingPlanes=v.clippingPlanes,b.clipIntersection=v.clipIntersection,b.displacementMap=v.displacementMap,b.displacementScale=v.displacementScale,b.displacementBias=v.displacementBias,b.wireframeLinewidth=v.wireframeLinewidth,b.linewidth=v.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=S}return b}function M(w,v,S,A,b,R){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Yo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let B=t.update(w),V=w.material;if(Array.isArray(V)){let z=B.groups;for(let F=0,Q=z.length;F<Q;F++){let X=z[F],Z=V[X.materialIndex];if(Z&&Z.visible){let $=_(w,Z,A,R);w.onBeforeShadow(i,w,v,S,B,$,X),i.renderBufferDirect(S,null,B,$,w,X),w.onAfterShadow(i,w,v,S,B,$,X)}}}else if(V.visible){let z=_(w,V,A,R);w.onBeforeShadow(i,w,v,S,B,z,null),i.renderBufferDirect(S,null,B,z,w,null),w.onAfterShadow(i,w,v,S,B,z,null)}}let Y=w.children;for(let B=0,V=Y.length;B<V;B++)M(Y[B],v,S,A,b,R)}function E(w){w.target.removeEventListener("dispose",E);for(let S in l){let A=l[S],b=w.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}function MM(i,t){function e(){let tt=!1,kt=new gn,Lt=null,le=new gn(0,0,0,0);return{setMask:function(qt){Lt!==qt&&!tt&&(i.colorMask(qt,qt,qt,qt),Lt=qt)},setLocked:function(qt){tt=qt},setClear:function(qt,Qt,Re,Ue,_t){_t===!0&&(qt*=Ue,Qt*=Ue,Re*=Ue),kt.set(qt,Qt,Re,Ue),le.equals(kt)===!1&&(i.clearColor(qt,Qt,Re,Ue),le.copy(kt))},reset:function(){tt=!1,Lt=null,le.set(-1,0,0,0)}}}function n(){let tt=!1,kt=!1,Lt=null,le=null,qt=null;return{setReversed:function(Qt){if(kt!==Qt){let Re=t.get("EXT_clip_control");Qt?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),kt=Qt;let Ue=qt;qt=null,this.setClear(Ue)}},getReversed:function(){return kt},setTest:function(Qt){Qt?It(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Qt){Lt!==Qt&&!tt&&(i.depthMask(Qt),Lt=Qt)},setFunc:function(Qt){if(kt&&(Qt=jf[Qt]),le!==Qt){switch(Qt){case Rl:i.depthFunc(i.NEVER);break;case Cl:i.depthFunc(i.ALWAYS);break;case Pl:i.depthFunc(i.LESS);break;case Lo:i.depthFunc(i.LEQUAL);break;case Il:i.depthFunc(i.EQUAL);break;case Ll:i.depthFunc(i.GEQUAL);break;case Dl:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Qt}},setLocked:function(Qt){tt=Qt},setClear:function(Qt){qt!==Qt&&(qt=Qt,kt&&(Qt=1-Qt),i.clearDepth(Qt))},reset:function(){tt=!1,Lt=null,le=null,qt=null,kt=!1}}}function s(){let tt=!1,kt=null,Lt=null,le=null,qt=null,Qt=null,Re=null,Ue=null,_t=null;return{setTest:function(fe){tt||(fe?It(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(fe){kt!==fe&&!tt&&(i.stencilMask(fe),kt=fe)},setFunc:function(fe,De,oe){(Lt!==fe||le!==De||qt!==oe)&&(i.stencilFunc(fe,De,oe),Lt=fe,le=De,qt=oe)},setOp:function(fe,De,oe){(Qt!==fe||Re!==De||Ue!==oe)&&(i.stencilOp(fe,De,oe),Qt=fe,Re=De,Ue=oe)},setLocked:function(fe){tt=fe},setClear:function(fe){_t!==fe&&(i.clearStencil(fe),_t=fe)},reset:function(){tt=!1,kt=null,Lt=null,le=null,qt=null,Qt=null,Re=null,Ue=null,_t=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],x=null,g=!1,m=null,y=null,_=null,M=null,E=null,w=null,v=null,S=new we(0,0,0),A=0,b=!1,R=null,U=null,Y=null,B=null,V=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=Q>=2);let Z=null,$={},at=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),J=new gn().fromArray(at),bt=new gn().fromArray(wt);function Ot(tt,kt,Lt,le){let qt=new Uint8Array(4),Qt=i.createTexture();i.bindTexture(tt,Qt),i.texParameteri(tt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(tt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<Lt;Re++)tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?i.texImage3D(kt,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,qt):i.texImage2D(kt+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,qt);return Qt}let Ht={};Ht[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Ht[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ht[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),It(i.DEPTH_TEST),o.setFunc(Lo),D(!1),K(Md),It(i.CULL_FACE),At(ti);function It(tt){h[tt]!==!0&&(i.enable(tt),h[tt]=!0)}function vt(tt){h[tt]!==!1&&(i.disable(tt),h[tt]=!1)}function yt(tt,kt){return d[tt]!==kt?(i.bindFramebuffer(tt,kt),d[tt]=kt,tt===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=kt),tt===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=kt),!0):!1}function lt(tt,kt){let Lt=f,le=!1;if(tt){Lt=p.get(kt),Lt===void 0&&(Lt=[],p.set(kt,Lt));let qt=tt.textures;if(Lt.length!==qt.length||Lt[0]!==i.COLOR_ATTACHMENT0){for(let Qt=0,Re=qt.length;Qt<Re;Qt++)Lt[Qt]=i.COLOR_ATTACHMENT0+Qt;Lt.length=qt.length,le=!0}}else Lt[0]!==i.BACK&&(Lt[0]=i.BACK,le=!0);le&&i.drawBuffers(Lt)}function St(tt){return x!==tt?(i.useProgram(tt),x=tt,!0):!1}let Zt={[cs]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[Ef]:i.FUNC_REVERSE_SUBTRACT};Zt[Tf]=i.MIN,Zt[Af]=i.MAX;let gt={[Jr]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[Sd]:i.SRC_ALPHA,[Df]:i.SRC_ALPHA_SATURATE,[cc]:i.DST_COLOR,[ac]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[Ed]:i.ONE_MINUS_SRC_ALPHA,[Lf]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Nf]:i.CONSTANT_COLOR,[Uf]:i.ONE_MINUS_CONSTANT_COLOR,[Ff]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function At(tt,kt,Lt,le,qt,Qt,Re,Ue,_t,fe){if(tt===ti){g===!0&&(vt(i.BLEND),g=!1);return}if(g===!1&&(It(i.BLEND),g=!0),tt!==oh){if(tt!==m||fe!==b){if((y!==cs||E!==cs)&&(i.blendEquation(i.FUNC_ADD),y=cs,E=cs),fe)switch(tt){case Pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFunc(i.ONE,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Oe("WebGLState: Invalid blending: ",tt);break}else switch(tt){case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wd:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bd:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",tt);break}_=null,M=null,w=null,v=null,S.set(0,0,0),A=0,m=tt,b=fe}return}qt=qt||kt,Qt=Qt||Lt,Re=Re||le,(kt!==y||qt!==E)&&(i.blendEquationSeparate(Zt[kt],Zt[qt]),y=kt,E=qt),(Lt!==_||le!==M||Qt!==w||Re!==v)&&(i.blendFuncSeparate(gt[Lt],gt[le],gt[Qt],gt[Re]),_=Lt,M=le,w=Qt,v=Re),(Ue.equals(S)===!1||_t!==A)&&(i.blendColor(Ue.r,Ue.g,Ue.b,_t),S.copy(Ue),A=_t),m=tt,b=!1}function O(tt,kt){tt.side===An?vt(i.CULL_FACE):It(i.CULL_FACE);let Lt=tt.side===qn;kt&&(Lt=!Lt),D(Lt),tt.blending===Pr&&tt.transparent===!1?At(ti):At(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),o.setFunc(tt.depthFunc),o.setTest(tt.depthTest),o.setMask(tt.depthWrite),r.setMask(tt.colorWrite);let le=tt.stencilWrite;a.setTest(le),le&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),xt(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function D(tt){R!==tt&&(tt?i.frontFace(i.CW):i.frontFace(i.CCW),R=tt)}function K(tt){tt!==Mf?(It(i.CULL_FACE),tt!==U&&(tt===Md?i.cullFace(i.BACK):tt===wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),U=tt}function ft(tt){tt!==Y&&(F&&i.lineWidth(tt),Y=tt)}function xt(tt,kt,Lt){tt?(It(i.POLYGON_OFFSET_FILL),(B!==kt||V!==Lt)&&(B=kt,V=Lt,o.getReversed()&&(kt=-kt,Lt=-Lt),i.polygonOffset(kt,Lt))):vt(i.POLYGON_OFFSET_FILL)}function Et(tt){tt?It(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Dt(tt){tt===void 0&&(tt=i.TEXTURE0+z-1),Z!==tt&&(i.activeTexture(tt),Z=tt)}function Kt(tt,kt,Lt){Lt===void 0&&(Z===null?Lt=i.TEXTURE0+z-1:Lt=Z);let le=$[Lt];le===void 0&&(le={type:void 0,texture:void 0},$[Lt]=le),(le.type!==tt||le.texture!==kt)&&(Z!==Lt&&(i.activeTexture(Lt),Z=Lt),i.bindTexture(tt,kt||Ht[tt]),le.type=tt,le.texture=kt)}function q(){let tt=$[Z];tt!==void 0&&tt.type!==void 0&&(i.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(tt){Oe("WebGLState:",tt)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(tt){Oe("WebGLState:",tt)}}function me(){try{i.texSubImage2D(...arguments)}catch(tt){Oe("WebGLState:",tt)}}function Ft(){try{i.texSubImage3D(...arguments)}catch(tt){Oe("WebGLState:",tt)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(tt){Oe("WebGLState:",tt)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(tt){Oe("WebGLState:",tt)}}function ue(){try{i.texStorage2D(...arguments)}catch(tt){Oe("WebGLState:",tt)}}function G(){try{i.texStorage3D(...arguments)}catch(tt){Oe("WebGLState:",tt)}}function C(){try{i.texImage2D(...arguments)}catch(tt){Oe("WebGLState:",tt)}}function ct(){try{i.texImage3D(...arguments)}catch(tt){Oe("WebGLState:",tt)}}function Gt(tt){return u[tt]!==void 0?u[tt]:i.getParameter(tt)}function Rt(tt,kt){u[tt]!==kt&&(i.pixelStorei(tt,kt),u[tt]=kt)}function ie(tt){J.equals(tt)===!1&&(i.scissor(tt.x,tt.y,tt.z,tt.w),J.copy(tt))}function re(tt){bt.equals(tt)===!1&&(i.viewport(tt.x,tt.y,tt.z,tt.w),bt.copy(tt))}function Ct(tt,kt){let Lt=l.get(kt);Lt===void 0&&(Lt=new WeakMap,l.set(kt,Lt));let le=Lt.get(tt);le===void 0&&(le=i.getUniformBlockIndex(kt,tt.name),i.uniformBlockBinding(kt,le,le),Lt.set(tt,le))}function Ut(tt,kt,Lt){let qt=l.get(kt).get(tt);c[qt]!==Lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,qt,Lt),c[qt]=Lt)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,$={},d={},c={},p=new WeakMap,f=[],x=null,g=!1,m=null,y=null,_=null,M=null,E=null,w=null,v=null,S=new we(0,0,0),A=0,b=!1,R=null,U=null,Y=null,B=null,V=null,J.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:It,disable:vt,bindFramebuffer:yt,drawBuffers:lt,useProgram:St,setBlending:At,setMaterial:O,setFlipSided:D,setCullFace:K,setLineWidth:ft,setPolygonOffset:xt,setScissorTest:Et,activeTexture:Dt,bindTexture:Kt,unbindTexture:q,compressedTexImage2D:Me,compressedTexImage3D:zt,texImage2D:C,texImage3D:ct,pixelStorei:Rt,getParameter:Gt,updateUBOMapping:Ct,uniformBlockBinding:Ut,texStorage2D:ue,texStorage3D:G,texSubImage2D:me,texSubImage3D:Ft,compressedTexSubImage2D:Te,compressedTexSubImage3D:jt,scissor:ie,viewport:re,reset:ce}}function wM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Bt,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,x=new FinalizationRegistry(G=>f.delete(G)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,C){return g?new OffscreenCanvas(G,C):Ca("canvas")}function y(G,C,ct){let Gt=1,Rt=ue(G);if((Rt.width>ct||Rt.height>ct)&&(Gt=ct/Math.max(Rt.width,Rt.height)),Gt<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let ie=Math.floor(Gt*Rt.width),re=Math.floor(Gt*Rt.height);d===void 0&&(d=m(ie,re));let Ct=C?m(ie,re):d;return Ct.width=ie,Ct.height=re,Ct.getContext("2d").drawImage(G,0,0,ie,re),ze("WebGLRenderer: Texture has been resized from ("+Rt.width+"x"+Rt.height+") to ("+ie+"x"+re+")."),Ct}else return"data"in G&&ze("WebGLRenderer: Image in DataTexture is too big ("+Rt.width+"x"+Rt.height+")."),G;return G}function _(G){return G.generateMipmaps}function M(G){i.generateMipmap(G)}function E(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(G,C,ct,Gt,Rt,ie=!1){if(G!==null){if(i[G]!==void 0)return i[G];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let re;Gt&&(re=t.get("EXT_texture_norm16"),re||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ct=C;if(C===i.RED&&(ct===i.FLOAT&&(Ct=i.R32F),ct===i.HALF_FLOAT&&(Ct=i.R16F),ct===i.UNSIGNED_BYTE&&(Ct=i.R8),ct===i.UNSIGNED_SHORT&&re&&(Ct=re.R16_EXT),ct===i.SHORT&&re&&(Ct=re.R16_SNORM_EXT)),C===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(Ct=i.R8UI),ct===i.UNSIGNED_SHORT&&(Ct=i.R16UI),ct===i.UNSIGNED_INT&&(Ct=i.R32UI),ct===i.BYTE&&(Ct=i.R8I),ct===i.SHORT&&(Ct=i.R16I),ct===i.INT&&(Ct=i.R32I)),C===i.RG&&(ct===i.FLOAT&&(Ct=i.RG32F),ct===i.HALF_FLOAT&&(Ct=i.RG16F),ct===i.UNSIGNED_BYTE&&(Ct=i.RG8),ct===i.UNSIGNED_SHORT&&re&&(Ct=re.RG16_EXT),ct===i.SHORT&&re&&(Ct=re.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(Ct=i.RG8UI),ct===i.UNSIGNED_SHORT&&(Ct=i.RG16UI),ct===i.UNSIGNED_INT&&(Ct=i.RG32UI),ct===i.BYTE&&(Ct=i.RG8I),ct===i.SHORT&&(Ct=i.RG16I),ct===i.INT&&(Ct=i.RG32I)),C===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(Ct=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(Ct=i.RGB16UI),ct===i.UNSIGNED_INT&&(Ct=i.RGB32UI),ct===i.BYTE&&(Ct=i.RGB8I),ct===i.SHORT&&(Ct=i.RGB16I),ct===i.INT&&(Ct=i.RGB32I)),C===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(Ct=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(Ct=i.RGBA16UI),ct===i.UNSIGNED_INT&&(Ct=i.RGBA32UI),ct===i.BYTE&&(Ct=i.RGBA8I),ct===i.SHORT&&(Ct=i.RGBA16I),ct===i.INT&&(Ct=i.RGBA32I)),C===i.RGB&&(ct===i.UNSIGNED_SHORT&&re&&(Ct=re.RGB16_EXT),ct===i.SHORT&&re&&(Ct=re.RGB16_SNORM_EXT),ct===i.UNSIGNED_INT_5_9_9_9_REV&&(Ct=i.RGB9_E5),ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(Ct=i.R11F_G11F_B10F)),C===i.RGBA){let Ut=ie?Ra:an.getTransfer(Rt);ct===i.FLOAT&&(Ct=i.RGBA32F),ct===i.HALF_FLOAT&&(Ct=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(Ct=Ut===mn?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT&&re&&(Ct=re.RGBA16_EXT),ct===i.SHORT&&re&&(Ct=re.RGBA16_SNORM_EXT),ct===i.UNSIGNED_SHORT_4_4_4_4&&(Ct=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(Ct=i.RGB5_A1)}return(Ct===i.R16F||Ct===i.R32F||Ct===i.RG16F||Ct===i.RG32F||Ct===i.RGBA16F||Ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Ct}function v(G,C){let ct;return G?C===null||C===Ms||C===cr?ct=i.DEPTH24_STENCIL8:C===ls?ct=i.DEPTH32F_STENCIL8:C===$o&&(ct=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ms||C===cr?ct=i.DEPTH_COMPONENT24:C===ls?ct=i.DEPTH_COMPONENT32F:C===$o&&(ct=i.DEPTH_COMPONENT16),ct}function S(G,C){return _(G)===!0||G.isFramebufferTexture&&G.minFilter!==kn&&G.minFilter!==Qn?Math.log2(Math.max(C.width,C.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?C.mipmaps.length:1}function A(G){let C=new WeakRef(G);n.get(G).__ref=C,f.add(C),x.register(G,C,C)}function b(G){let C=n.get(G).__ref;C!==void 0&&(f.delete(C),x.unregister(C))}function R(G){Y(G.target)}function U(G){B(G.target)}function Y(G){G.removeEventListener("dispose",R),b(G),z(G),G.isVideoTexture&&h.delete(G),G.isHTMLTexture&&u.delete(G)}function B(G){G.removeEventListener("dispose",U),b(G),Q(G)}function V(){for(let G of f){let C=G.deref();C!==void 0&&(C.isRenderTarget===!0?B(C):Y(C))}f.clear(),u.clear()}function z(G){let C=n.get(G);if(C.__webglInit===void 0)return;let ct=G.source,Gt=p.get(ct);if(Gt){let Rt=Gt[C.__cacheKey];Rt.usedTimes--,Rt.usedTimes===0&&F(G),Object.keys(Gt).length===0&&p.delete(ct)}n.remove(G)}function F(G){let C=n.get(G);i.deleteTexture(C.__webglTexture);let ct=G.source,Gt=p.get(ct);delete Gt[C.__cacheKey],o.memory.textures--}function Q(G){let C=n.get(G);C.__depthDisposeCallback&&C.__depthDisposeCallback();let ct=G.depthTexture;if(ct&&ct.renderTarget===G&&Y(ct),G.isWebGLCubeRenderTarget)for(let Rt=0;Rt<6;Rt++){if(Array.isArray(C.__webglFramebuffer[Rt]))for(let ie=0;ie<C.__webglFramebuffer[Rt].length;ie++)i.deleteFramebuffer(C.__webglFramebuffer[Rt][ie]);else i.deleteFramebuffer(C.__webglFramebuffer[Rt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Rt])}else{if(Array.isArray(C.__webglFramebuffer))for(let Rt=0;Rt<C.__webglFramebuffer.length;Rt++)i.deleteFramebuffer(C.__webglFramebuffer[Rt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Rt=0;Rt<C.__webglColorRenderbuffer.length;Rt++)C.__webglColorRenderbuffer[Rt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Rt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Gt=G.textures;for(let Rt=0,ie=Gt.length;Rt<ie;Rt++){let re=n.get(Gt[Rt]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(Gt[Rt])}n.remove(G)}let X=0;function Z(){X=0}function $(){return X}function at(G){X=G}function wt(){let G=X;return G>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,G}function J(G){let C=[];return C.push(G.wrapS),C.push(G.wrapT),C.push(G.wrapR||0),C.push(G.magFilter),C.push(G.minFilter),C.push(G.anisotropy),C.push(G.internalFormat),C.push(G.format),C.push(G.type),C.push(G.generateMipmaps),C.push(G.mipmapsAutoUpdate),C.push(G.premultiplyAlpha),C.push(G.flipY),C.push(G.unpackAlignment),C.push(G.colorSpace),C.join()}function bt(G,C){let ct=n.get(G);if(G.isVideoTexture&&Te(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ct.__version!==G.version){let Gt=G.image;if(Gt===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Gt.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{O(ct,G,C);return}}else G.isExternalTexture&&(ct.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+C)}function Ot(G,C){let ct=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ct.__version!==G.version){O(ct,G,C);return}else G.isExternalTexture&&(ct.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+C)}function Ht(G,C){let ct=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ct.__version!==G.version){O(ct,G,C);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+C)}function It(G,C){let ct=n.get(G);if(G.version>0&&ct.__version!==G.version){D(ct,G,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+C)}let vt={[Is]:i.REPEAT,[Ps]:i.CLAMP_TO_EDGE,[Ul]:i.MIRRORED_REPEAT},yt={[kn]:i.NEAREST,[kf]:i.NEAREST_MIPMAP_NEAREST,[mc]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[hh]:i.LINEAR_MIPMAP_NEAREST,[ar]:i.LINEAR_MIPMAP_LINEAR},lt={[Wf]:i.NEVER,[Ud]:i.ALWAYS,[Xf]:i.LESS,[Dd]:i.LEQUAL,[qf]:i.EQUAL,[Nd]:i.GEQUAL,[Yf]:i.GREATER,[Zf]:i.NOTEQUAL};function St(G,C){if(C.type===ls&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Qn||C.magFilter===hh||C.magFilter===mc||C.magFilter===ar||C.minFilter===Qn||C.minFilter===hh||C.minFilter===mc||C.minFilter===ar)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,vt[C.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,vt[C.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,vt[C.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,yt[C.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,yt[C.minFilter]),C.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,lt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===kn||C.minFilter!==mc&&C.minFilter!==ar||C.type===ls&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(G,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Zt(G,C){let ct=!1;G.__webglInit===void 0&&(G.__webglInit=!0,C.addEventListener("dispose",R),A(C));let Gt=C.source,Rt=p.get(Gt);Rt===void 0&&(Rt={},p.set(Gt,Rt));let ie=J(C);if(ie!==G.__cacheKey){Rt[ie]===void 0&&(Rt[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),Rt[ie].usedTimes++;let re=Rt[G.__cacheKey];re!==void 0&&(Rt[G.__cacheKey].usedTimes--,re.usedTimes===0&&F(C)),G.__cacheKey=ie,G.__webglTexture=Rt[ie].texture}return ct}function gt(G,C,ct){return Math.floor(Math.floor(G/ct)/C)}function At(G,C,ct,Gt){let ie=G.updateRanges;if(ie.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,ct,Gt,C.data);else{ie.sort((tt,kt)=>tt.start-kt.start);let re=0;for(let tt=1;tt<ie.length;tt++){let kt=ie[re],Lt=ie[tt],le=kt.start+kt.count,qt=gt(Lt.start,C.width,4),Qt=gt(kt.start,C.width,4);Lt.start<=le+1&&qt===Qt&&gt(Lt.start+Lt.count-1,C.width,4)===qt?kt.count=Math.max(kt.count,Lt.start+Lt.count-kt.start):(++re,ie[re]=Lt)}ie.length=re+1;let Ct=e.getParameter(i.UNPACK_ROW_LENGTH),Ut=e.getParameter(i.UNPACK_SKIP_PIXELS),ce=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let tt=0,kt=ie.length;tt<kt;tt++){let Lt=ie[tt],le=Math.floor(Lt.start/4),qt=Math.ceil(Lt.count/4),Qt=le%C.width,Re=Math.floor(le/C.width),Ue=qt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Qt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Re),e.texSubImage2D(i.TEXTURE_2D,0,Qt,Re,Ue,_t,ct,Gt,C.data)}G.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function O(G,C,ct){let Gt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Gt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Gt=i.TEXTURE_3D);let Rt=Zt(G,C),ie=C.source;e.bindTexture(Gt,G.__webglTexture,i.TEXTURE0+ct);let re=n.get(ie);if(ie.version!==re.__version||Rt===!0){if(e.activeTexture(i.TEXTURE0+ct),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let _t=an.getPrimaries(an.workingColorSpace),fe=C.colorSpace===lr?null:an.getPrimaries(C.colorSpace),De=C.colorSpace===lr||_t===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let Ut=y(C.image,!1,s.maxTextureSize);Ut=jt(C,Ut);let ce=r.convert(C.format,C.colorSpace),tt=r.convert(C.type),kt=w(C.internalFormat,ce,tt,C.normalized,C.colorSpace,C.isVideoTexture);St(Gt,C);let Lt,le=C.mipmaps,qt=C.isVideoTexture!==!0,Qt=re.__version===void 0||Rt===!0,Re=ie.dataReady,Ue=S(C,Ut);if(C.isDepthTexture)kt=v(C.format===ws,C.type),Qt&&(qt?e.texStorage2D(i.TEXTURE_2D,1,kt,Ut.width,Ut.height):e.texImage2D(i.TEXTURE_2D,0,kt,Ut.width,Ut.height,0,ce,tt,null));else if(C.isDataTexture)if(le.length>0){qt&&Qt&&e.texStorage2D(i.TEXTURE_2D,Ue,kt,le[0].width,le[0].height);for(let _t=0,fe=le.length;_t<fe;_t++)Lt=le[_t],qt?Re&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Lt.width,Lt.height,ce,tt,Lt.data):e.texImage2D(i.TEXTURE_2D,_t,kt,Lt.width,Lt.height,0,ce,tt,Lt.data);C.generateMipmaps=!1}else qt?(Qt&&e.texStorage2D(i.TEXTURE_2D,Ue,kt,Ut.width,Ut.height),Re&&At(C,Ut,ce,tt)):e.texImage2D(i.TEXTURE_2D,0,kt,Ut.width,Ut.height,0,ce,tt,Ut.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){qt&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,kt,le[0].width,le[0].height,Ut.depth);for(let _t=0,fe=le.length;_t<fe;_t++)if(Lt=le[_t],C.format!==$i)if(ce!==null)if(qt){if(Re)if(C.layerUpdates.size>0){let De=Gd(Lt.width,Lt.height,C.format,C.type);for(let oe of C.layerUpdates){let Ye=Lt.data.subarray(oe*De/Lt.data.BYTES_PER_ELEMENT,(oe+1)*De/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,oe,Lt.width,Lt.height,1,ce,Ye)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Lt.width,Lt.height,Ut.depth,ce,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,kt,Lt.width,Lt.height,Ut.depth,0,Lt.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?Re&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Lt.width,Lt.height,Ut.depth,ce,tt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,kt,Lt.width,Lt.height,Ut.depth,0,ce,tt,Lt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{qt&&Qt&&e.texStorage2D(i.TEXTURE_2D,Ue,kt,le[0].width,le[0].height);for(let _t=0,fe=le.length;_t<fe;_t++)Lt=le[_t],C.format!==$i?ce!==null?qt?Re&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,Lt.width,Lt.height,ce,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,kt,Lt.width,Lt.height,0,Lt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?Re&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Lt.width,Lt.height,ce,tt,Lt.data):e.texImage2D(i.TEXTURE_2D,_t,kt,Lt.width,Lt.height,0,ce,tt,Lt.data)}else if(C.isDataArrayTexture)if(qt){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,kt,Ut.width,Ut.height,Ut.depth),Re)if(C.layerUpdates.size>0){let _t=Gd(Ut.width,Ut.height,C.format,C.type);for(let fe of C.layerUpdates){let De=Ut.data.subarray(fe*_t/Ut.data.BYTES_PER_ELEMENT,(fe+1)*_t/Ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,Ut.width,Ut.height,1,ce,tt,De)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ut.width,Ut.height,Ut.depth,ce,tt,Ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,Ut.width,Ut.height,Ut.depth,0,ce,tt,Ut.data);else if(C.isData3DTexture)qt?(Qt&&e.texStorage3D(i.TEXTURE_3D,Ue,kt,Ut.width,Ut.height,Ut.depth),Re&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ut.width,Ut.height,Ut.depth,ce,tt,Ut.data)):e.texImage3D(i.TEXTURE_3D,0,kt,Ut.width,Ut.height,Ut.depth,0,ce,tt,Ut.data);else if(C.isFramebufferTexture){if(Qt)if(qt)e.texStorage2D(i.TEXTURE_2D,Ue,kt,Ut.width,Ut.height);else{let _t=Ut.width,fe=Ut.height;for(let De=0;De<Ue;De++)e.texImage2D(i.TEXTURE_2D,De,kt,_t,fe,0,ce,tt,null),_t>>=1,fe>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),Ut.parentNode!==_t){_t.appendChild(Ut),u.add(C),_t.onpaint=fe=>{let De=fe.changedElements;for(let oe of u)De.includes(oe.image)&&(oe.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Ut);else{let De=i.RGBA,oe=i.RGBA,Ye=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,De,oe,Ye,Ut)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(qt&&Qt){let _t=ue(le[0]);e.texStorage2D(i.TEXTURE_2D,Ue,kt,_t.width,_t.height)}for(let _t=0,fe=le.length;_t<fe;_t++)Lt=le[_t],qt?Re&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ce,tt,Lt):e.texImage2D(i.TEXTURE_2D,_t,kt,ce,tt,Lt);C.generateMipmaps=!1}else if(qt){if(Qt){let _t=ue(Ut);e.texStorage2D(i.TEXTURE_2D,Ue,kt,_t.width,_t.height)}Re&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,tt,Ut)}else e.texImage2D(i.TEXTURE_2D,0,kt,ce,tt,Ut);_(C)&&C.mipmapsAutoUpdate===!0&&M(Gt),re.__version=ie.version,C.onUpdate&&C.onUpdate(C)}G.__version=C.version}function D(G,C,ct){if(C.image.length!==6)return;let Gt=Zt(G,C),Rt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+ct);let ie=n.get(Rt);if(Rt.version!==ie.__version||Gt===!0){e.activeTexture(i.TEXTURE0+ct);let re=an.getPrimaries(an.workingColorSpace),Ct=C.colorSpace===lr?null:an.getPrimaries(C.colorSpace),Ut=C.colorSpace===lr||re===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let ce=C.isCompressedTexture||C.image[0].isCompressedTexture,tt=C.image[0]&&C.image[0].isDataTexture,kt=[];for(let oe=0;oe<6;oe++)!ce&&!tt?kt[oe]=y(C.image[oe],!0,s.maxCubemapSize):kt[oe]=tt?C.image[oe].image:C.image[oe],kt[oe]=jt(C,kt[oe]);let Lt=kt[0],le=r.convert(C.format,C.colorSpace),qt=r.convert(C.type),Qt=w(C.internalFormat,le,qt,C.normalized,C.colorSpace),Re=C.isVideoTexture!==!0,Ue=ie.__version===void 0||Gt===!0,_t=Rt.dataReady,fe=S(C,Lt);St(i.TEXTURE_CUBE_MAP,C);let De;if(C.isDepthTexture){if(Qt=v(C.format===ws,C.type),Ue)if(Re)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Qt,Lt.width,Lt.height);else for(let oe=0;oe<6;oe++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Qt,Lt.width,Lt.height,0,le,qt,null)}else if(ce){Re&&Ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Qt,Lt.width,Lt.height);for(let oe=0;oe<6;oe++){De=kt[oe].mipmaps;for(let Ye=0;Ye<De.length;Ye++){let Sn=De[Ye];C.format!==$i?le!==null?Re?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ye,0,0,Sn.width,Sn.height,le,Sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ye,Qt,Sn.width,Sn.height,0,Sn.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ye,0,0,Sn.width,Sn.height,le,qt,Sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ye,Qt,Sn.width,Sn.height,0,le,qt,Sn.data)}}}else{if(De=C.mipmaps,Re&&Ue){De.length>0&&fe++;let oe=ue(kt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Qt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(tt){Re?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,kt[oe].width,kt[oe].height,le,qt,kt[oe].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Qt,kt[oe].width,kt[oe].height,0,le,qt,kt[oe].data);for(let Ye=0;Ye<De.length;Ye++){let Vn=De[Ye].image[oe].image;Re?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ye+1,0,0,Vn.width,Vn.height,le,qt,Vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ye+1,Qt,Vn.width,Vn.height,0,le,qt,Vn.data)}}else{Re?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,le,qt,kt[oe]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Qt,le,qt,kt[oe]);for(let Ye=0;Ye<De.length;Ye++){let Sn=De[Ye];Re?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ye+1,0,0,le,qt,Sn.image[oe]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ye+1,Qt,le,qt,Sn.image[oe])}}}_(C)&&C.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ie.__version=Rt.version,C.onUpdate&&C.onUpdate(C)}G.__version=C.version}function K(G,C,ct,Gt,Rt,ie){let re=r.convert(ct.format,ct.colorSpace),Ct=r.convert(ct.type),Ut=w(ct.internalFormat,re,Ct,ct.normalized,ct.colorSpace),ce=n.get(C),tt=n.get(ct);if(tt.__renderTarget=C,!ce.__hasExternalTextures){let kt=Math.max(1,C.width>>ie),Lt=Math.max(1,C.height>>ie);Rt===i.TEXTURE_3D||Rt===i.TEXTURE_2D_ARRAY?e.texImage3D(Rt,ie,Ut,kt,Lt,C.depth,0,re,Ct,null):e.texImage2D(Rt,ie,Ut,kt,Lt,0,re,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,G),Ft(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Gt,Rt,tt.__webglTexture,0,me(C)):(Rt===i.TEXTURE_2D||Rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Gt,Rt,tt.__webglTexture,ie),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(G,C,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,G),C.depthBuffer){let Gt=C.depthTexture,Rt=Gt&&Gt.isDepthTexture?Gt.type:null,ie=v(C.stencilBuffer,Rt),re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ft(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(C),ie,C.width,C.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(C),ie,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,G)}else{let Gt=C.textures;for(let Rt=0;Rt<Gt.length;Rt++){let ie=Gt[Rt],re=r.convert(ie.format,ie.colorSpace),Ct=r.convert(ie.type),Ut=w(ie.internalFormat,re,Ct,ie.normalized,ie.colorSpace);Ft(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(C),Ut,C.width,C.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(C),Ut,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(G,C,ct){let Gt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,G),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Rt=n.get(C.depthTexture);Rt.__renderTarget=C;let ie=Gt?C.depthTexture.image[0]:C.depthTexture.image;(!Rt.__webglTexture||ie.width!==C.width||ie.height!==C.height)&&(ie.width=C.width,ie.height=C.height,C.depthTexture.needsUpdate=!0),Gt?It(C.depthTexture,0):bt(C.depthTexture,0);let re=Rt.__webglTexture,Ct=me(C),Ut=Gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ct:i.TEXTURE_2D,ce=C.depthTexture.format===ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===nr)Ft(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Ut,re,0,Ct):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Ut,re,0);else if(C.depthTexture.format===ws)Ft(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Ut,re,0,Ct):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Ut,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(G){let C=n.get(G),ct=G.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==G.depthTexture){let Gt=G.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Gt){let Rt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Gt.removeEventListener("dispose",Rt)};Gt.addEventListener("dispose",Rt),C.__depthDisposeCallback=Rt}C.__boundDepthTexture=Gt}if(G.depthTexture&&!C.__autoAllocateDepthBuffer)if(ct)for(let Gt=0;Gt<6;Gt++)xt(C.__webglFramebuffer[Gt],G,Gt);else G.texture.mipmaps.length>0?xt(C.__webglFramebuffer[0],G,0):xt(C.__webglFramebuffer,G,0);else if(ct){C.__webglDepthbuffer=[];for(let Gt=0;Gt<6;Gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Gt]),C.__webglDepthbuffer[Gt]===void 0)C.__webglDepthbuffer[Gt]=i.createRenderbuffer(),ft(C.__webglDepthbuffer[Gt],G,!1);else{let Rt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=C.__webglDepthbuffer[Gt];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,ie)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ft(C.__webglDepthbuffer,G,!1);else{let Rt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,ie)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(G,C,ct){let Gt=n.get(G);C!==void 0&&K(Gt.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&Et(G)}function Kt(G){let C=G.texture,ct=n.get(G),Gt=n.get(C);G.addEventListener("dispose",U),A(G);let Rt=G.textures,ie=G.isWebGLCubeRenderTarget===!0,re=Rt.length>1;if(re||(Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture()),Gt.__version=C.version,o.memory.textures++),ie){ct.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(C.mipmaps.length>0){ct.__webglFramebuffer[Ct]=[];for(let Ut=0;Ut<C.mipmaps.length;Ut++)ct.__webglFramebuffer[Ct][Ut]=i.createFramebuffer()}else ct.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(C.mipmaps.length>0){ct.__webglFramebuffer=[];for(let Ct=0;Ct<C.mipmaps.length;Ct++)ct.__webglFramebuffer[Ct]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(re)for(let Ct=0,Ut=Rt.length;Ct<Ut;Ct++){let ce=n.get(Rt[Ct]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(G.samples>0&&Ft(G)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let Ct=0;Ct<Rt.length;Ct++){let Ut=Rt[Ct];ct.__webglColorRenderbuffer[Ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[Ct]);let ce=r.convert(Ut.format,Ut.colorSpace),tt=r.convert(Ut.type),kt=w(Ut.internalFormat,ce,tt,Ut.normalized,Ut.colorSpace,G.isXRRenderTarget===!0),Lt=me(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,kt,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,ct.__webglColorRenderbuffer[Ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(ct.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){e.bindTexture(i.TEXTURE_CUBE_MAP,Gt.__webglTexture),St(i.TEXTURE_CUBE_MAP,C);for(let Ct=0;Ct<6;Ct++)if(C.mipmaps.length>0)for(let Ut=0;Ut<C.mipmaps.length;Ut++)K(ct.__webglFramebuffer[Ct][Ut],G,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut);else K(ct.__webglFramebuffer[Ct],G,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);_(C)?M(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(re){for(let Ct=0,Ut=Rt.length;Ct<Ut;Ct++){let ce=Rt[Ct],tt=n.get(ce),kt=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(kt=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(kt,tt.__webglTexture),St(kt,ce),K(ct.__webglFramebuffer,G,ce,i.COLOR_ATTACHMENT0+Ct,kt,0),_(ce)&&M(kt)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Ct=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,Gt.__webglTexture),St(Ct,C),C.mipmaps.length>0)for(let Ut=0;Ut<C.mipmaps.length;Ut++)K(ct.__webglFramebuffer[Ut],G,C,i.COLOR_ATTACHMENT0,Ct,Ut);else K(ct.__webglFramebuffer,G,C,i.COLOR_ATTACHMENT0,Ct,0);_(C)?M(Ct):C.mipmaps.length>0&&i.texParameteri(Ct,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&Et(G)}function q(G){let C=G.textures;for(let ct=0,Gt=C.length;ct<Gt;ct++){let Rt=C[ct];if(_(Rt)&&Rt.mipmapsAutoUpdate===!0){let ie=E(G),re=n.get(Rt).__webglTexture;e.bindTexture(ie,re),M(ie),e.unbindTexture()}}}let Me=[];function zt(G){if(G.samples>0){if(Ft(G)===!1){let C=G.textures,ct=G.width,Gt=G.height,Rt=i.COLOR_BUFFER_BIT,ie=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(G),Ct=C.length>1;if(Ct)for(let ce=0;ce<C.length;ce++)e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ce=0;ce<C.length;ce++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(Rt|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(Rt|=i.STENCIL_BUFFER_BIT)),Ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[ce]);let tt=n.get(C[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,ct,Gt,0,0,ct,Gt,Rt,i.NEAREST),c===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+ce),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&Me.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ct)for(let ce=0;ce<C.length;ce++){e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,re.__webglColorRenderbuffer[ce]);let tt=n.get(C[ce]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&c){let C=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function me(G){return Math.min(s.maxSamples,G.samples)}function Ft(G){let C=n.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Te(G){let C=o.render.frame;h.get(G)!==C&&(h.set(G,C),G.update())}function jt(G,C){let ct=G.colorSpace,Gt=G.format,Rt=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ct!==Yr&&ct!==lr&&(an.getTransfer(ct)===mn?(Gt!==$i||Rt!==ei)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",ct)),C}function ue(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(l.width=G.naturalWidth||G.width,l.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(l.width=G.displayWidth,l.height=G.displayHeight):(l.width=G.width,l.height=G.height),l}this.allocateTextureUnit=wt,this.resetTextureUnits=Z,this.getTextureUnits=$,this.setTextureUnits=at,this.setTexture2D=bt,this.setTexture2DArray=Ot,this.setTexture3D=Ht,this.setTextureCube=It,this.rebindTextures=Dt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Ft,this.dispose=V}function bM(i,t){function e(n,s=lr){let r,o=an.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ad)return i.BYTE;if(n===Rd)return i.SHORT;if(n===$o)return i.UNSIGNED_SHORT;if(n===uh)return i.INT;if(n===Ms)return i.UNSIGNED_INT;if(n===ls)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Id)return i.ALPHA;if(n===Ld)return i.RGB;if(n===$i)return i.RGBA;if(n===nr)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===ph)return i.RED;if(n===mh)return i.RED_INTEGER;if(n===Fs)return i.RG;if(n===gh)return i.RG_INTEGER;if(n===xh)return i.RGBA_INTEGER;if(n===gc||n===xc||n===vc||n===yc)if(o===mn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vh||n===yh||n===_h||n===Mh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wh||n===bh||n===Sh||n===Eh||n===Th||n===_c||n===Ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wh||n===bh)return o===mn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sh)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eh)return r.COMPRESSED_R11_EAC;if(n===Th)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_c)return r.COMPRESSED_RG11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Uh||n===Fh||n===Bh||n===Oh||n===zh||n===kh||n===Hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rh)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ch)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ph)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ih)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lh)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dh)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nh)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uh)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fh)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bh)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oh)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zh)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kh)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return o===mn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gh||n===Vh||n===Wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gh)return o===mn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xh||n===qh||n===Mc||n===Yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var SM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EM=`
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

}`,n0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fn({vertexShader:SM,fragmentShader:EM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new hn(new Tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i0=class extends Ls{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,f=null,x=typeof XRWebGLBinding<"u",g=new n0,m={},y=e.getContextAttributes(),_=null,M=null,E=[],w=[],v=new Bt,S=null,A=null,b=new mi;b.viewport=new gn;let R=new mi;R.viewport=new gn;let U=[b,R],Y=new sh,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let bt=E[J];return bt===void 0&&(bt=new Bo,E[J]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(J){let bt=E[J];return bt===void 0&&(bt=new Bo,E[J]=bt),bt.getGripSpace()},this.getHand=function(J){let bt=E[J];return bt===void 0&&(bt=new Bo,E[J]=bt),bt.getHandSpace()};function z(J){let bt=w.indexOf(J.inputSource);if(bt===-1)return;let Ot=E[bt];Ot!==void 0&&(Ot.update(J.inputSource,J.frame,l||o),Ot.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<E.length;J++){let bt=w[J];bt!==null&&(w[J]=null,E[J].disconnect(bt))}B=null,V=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(_),p=null,d=null,u=null,s=null,M=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),A!==null){let J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ot=null,Ht=null,It=null;y.depth&&(It=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ot=y.stencil?ws:nr,Ht=y.stencil?cr:Ms);let vt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Cn(d.textureWidth,d.textureHeight,{format:$i,type:ei,depthTexture:new _s(d.textureWidth,d.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Cn(p.framebufferWidth,p.framebufferHeight,{format:$i,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(J){for(let bt=0;bt<J.removed.length;bt++){let Ot=J.removed[bt],Ht=w.indexOf(Ot);Ht>=0&&(w[Ht]=null,E[Ht].disconnect(Ot))}for(let bt=0;bt<J.added.length;bt++){let Ot=J.added[bt],Ht=w.indexOf(Ot);if(Ht===-1){for(let vt=0;vt<E.length;vt++)if(vt>=w.length){w.push(Ot),Ht=vt;break}else if(w[vt]===null){w[vt]=Ot,Ht=vt;break}if(Ht===-1)break}let It=E[Ht];It&&It.connect(Ot)}}function X(J,bt){bt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(bt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let bt=J.near,Ot=J.far;g.texture!==null&&(g.depthNear>0&&(bt=g.depthNear),g.depthFar>0&&(Ot=g.depthFar)),Y.near=R.near=b.near=bt,Y.far=R.far=b.far=Ot,(B!==Y.near||V!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),B=Y.near,V=Y.far),Y.layers.mask=J.layers.mask|6,b.layers.mask=Y.layers.mask&-5,R.layers.mask=Y.layers.mask&-3;let Ht=J.parent,It=Y.cameras;X(Y,Ht);for(let vt=0;vt<It.length;vt++)X(It[vt],Ht);Y.projectionMatrix.copy(b.projectionMatrix),Y.projectionMatrixInverse.copy(b.projectionMatrixInverse),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),Z(J,Y,Ht)};function Z(J,bt,Ot){Ot===null?J.matrix.copy(bt.matrixWorld):(J.matrix.copy(Ot.matrixWorld),J.matrix.invert(),J.matrix.multiply(bt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(bt.projectionMatrix),J.projectionMatrixInverse.copy(bt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Bl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Y)},this.getCameraTexture=function(J){return m[J]};let $=null;function at(J,bt){if(h=bt.getViewerPose(l||o),f=bt,h!==null){let Ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Ht=!1;Ot.length!==Y.cameras.length&&(Y.cameras.length=0,Ht=!0);for(let lt=0;lt<Ot.length;lt++){let St=Ot[lt],Zt=null;if(p!==null)Zt=p.getViewport(St);else{let At=u.getViewSubImage(d,St);Zt=At.viewport,lt===0&&(t.setRenderTargetTextures(M,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(M))}let gt=U[lt];gt===void 0&&(gt=new mi,gt.layers.enable(lt),gt.viewport=new gn,U[lt]=gt),gt.matrix.fromArray(St.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(St.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),lt===0&&(Y.matrix.copy(gt.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Ht===!0&&Y.cameras.push(gt)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let lt=u.getDepthInformation(Ot[0]);lt&&lt.isValid&&lt.texture&&g.init(lt,s.renderState)}if(It&&It.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let lt=0;lt<Ot.length;lt++){let St=Ot[lt].camera;if(St){let Zt=m[St];Zt||(Zt=new Ha,m[St]=Zt);let gt=u.getCameraImage(St);Zt.sourceTexture=gt}}}}for(let Ot=0;Ot<E.length;Ot++){let Ht=w[Ot],It=E[Ot];Ht!==null&&It!==void 0&&It.update(Ht,bt,l||o)}$&&$(J,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),f=null}let wt=new Ip;wt.setAnimationLoop(at),this.setAnimationLoop=function(J){$=J},this.dispose=function(){}}},TM=new he,Hp=new Ve;Hp.set(-1,0,0,0,1,0,0,0,1);function AM(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,zd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,M=y.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(TM.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function RM(i,t,e,n){let s={},r={};function o(y,_){let M=_.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,_){let M=s[y.id];M===void 0&&(f(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",g));let E=_.program;n.updateUBOMapping(y,E);let w=t.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let _=i.createBuffer(),M=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(y){let _=s[y.id],M=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,v=M.length;w<v;w++){let S=M[w];if(Array.isArray(S))for(let A=0,b=S.length;A<b;A++)h(S[A],w,A,E);else h(S,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,M,E){if(d(y,_,M,E)===!0){let w=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let A=0;A<v.length;A++){let b=v[A],R=x(b,!0);u(b,y.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,_,M){typeof y=="number"||typeof y=="boolean"?_[M]=y:y.isMatrix3?(_[M]=y.elements[0],_[M+1]=y.elements[1],_[M+2]=y.elements[2],_[M+3]=0,_[M+4]=y.elements[3],_[M+5]=y.elements[4],_[M+6]=y.elements[5],_[M+7]=0,_[M+8]=y.elements[6],_[M+9]=y.elements[7],_[M+10]=y.elements[8],_[M+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-M),M):y.toArray(_,M)}function d(y,_,M,E){let w=y.value,v=_+"_"+M;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);let S=E[v],A=!1;for(let b=0;b<w.length;b++)p(w[b],S,b)===!0&&(A=!0);return A}return p(w,E,v)}function p(y,_,M){if(_[M]===void 0)return typeof y=="number"||typeof y=="boolean"?_[M]=y:ArrayBuffer.isView(y)?_[M]=y.slice():_[M]=y.clone(),!0;{let E=_[M];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return _[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function f(y){let _=y.uniforms,M=0,E=16;for(let v=0,S=_.length;v<S;v++){let A=Array.isArray(_[v])?_[v]:[_[v]];for(let b=0,R=A.length;b<R;b++){let U=A[b],Y=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(_[v])||Array.isArray(U.value),V=M;for(let F=0,Q=Y.length;F<Q;F++){let X=Y[F],Z=x(X,B),$=M%E,at=$%Z.boundary,wt=$+at;M+=at,wt!==0&&E-wt<Z.storage&&(M+=E-wt),F===0&&(V=M),M+=Z.storage}let z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new z((M-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let w=M%E;return w>0&&(M+=E-w),y.__size=M,y.__cache={},this}function x(y,_){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let _=y.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var CM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bs=null;function PM(){return Bs===null&&(Bs=new ys(CM,16,16,Fs,Bn),Bs.name="DFG_LUT",Bs.minFilter=Qn,Bs.magFilter=Qn,Bs.wrapS=Ps,Bs.wrapT=Ps,Bs.generateMipmaps=!1,Bs.needsUpdate=!0),Bs}var Jh=class{constructor(t={}){let{canvas:e=$f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ei}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=p,g=new Set([xh,gh,mh]),m=new Set([ei,Ms,$o,cr,dh,fh]),y=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,w=null,v=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,U=null,Y=null,B=null,V=null;this._outputColorSpace=li;let z=0,F=0,Q=null,X=-1,Z=null,$=new gn,at=new gn,wt=null,J=new we(0),bt=0,Ot=e.width,Ht=e.height,It=1,vt=null,yt=null,lt=new gn(0,0,Ot,Ht),St=new gn(0,0,Ot,Ht),Zt=!1,gt=new Sr,At=new Hl,O=!1,D=!1,K=new he,ft=new k,xt=new gn,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Kt(){return Q===null?It:1}let q=n;function Me(N,T){return e.getContext(N,T)}let zt,me,Ft,Te,jt,ue,G,C,ct,Gt,Rt,ie,re,Ct,Ut,ce,tt,kt,Lt,le,qt,Qt,Re;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",De,!1),e.addEventListener("webglcontextcreationerror",oe,!1),q===null){let T="webgl2";if(q=Me(T,N),q===null)throw Me(T)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(N){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",De,!1),e.removeEventListener("webglcontextcreationerror",oe,!1),Oe("WebGLRenderer: "+N.message),N}function Ue(){zt=new Hy(q),zt.init(),qt=new bM(q,zt),me=new Py(q,zt,t,qt),Ft=new MM(q,zt),me.reversedDepthBuffer&&d&&Ft.buffers.depth.setReversed(!0),Y=q.createFramebuffer(),B=q.createFramebuffer(),V=q.createFramebuffer(),Te=new Wy(q),jt=new aM,ue=new wM(q,zt,Ft,jt,me,qt,Te),G=new ky(b),C=new q1(q),Qt=new Ry(q,C),ct=new Gy(q,C,Te,Qt),Gt=new qy(q,ct,C,Qt,Te),kt=new Xy(q,me,ue),Ut=new Iy(jt),Rt=new oM(b,G,zt,me,Qt,Ut),ie=new AM(b,jt),re=new lM,Ct=new mM(zt),tt=new Ay(b,G,Ft,Gt,f,c),ce=new _M(b,Gt,me),Re=new RM(q,Te,me,Ft),Lt=new Cy(q,zt,Te),le=new Vy(q,zt,Te),Te.programs=Rt.programs,b.capabilities=me,b.extensions=zt,b.properties=jt,b.renderLists=re,b.shadowMap=ce,b.state=Ft,b.info=Te}x!==ei&&(A=new Zy(x,e.width,e.height,a,s,r));let _t=new i0(b,q);this.xr=_t,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let N=zt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=zt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(N){N!==void 0&&(It=N,this.setSize(Ot,Ht,!1))},this.getSize=function(N){return N.set(Ot,Ht)},this.setSize=function(N,T,I=!0){if(_t.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ot=N,Ht=T,e.width=Math.floor(N*It),e.height=Math.floor(T*It),I===!0&&(e.style.width=N+"px",e.style.height=T+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,N,T)},this.getDrawingBufferSize=function(N){return N.set(Ot*It,Ht*It).floor()},this.setDrawingBufferSize=function(N,T,I){Ot=N,Ht=T,It=I,e.width=Math.floor(N*I),e.height=Math.floor(T*I),this.setViewport(0,0,N,T)},this.setEffects=function(N){if(x===ei){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let T=0;T<N.length;T++)if(N[T].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy($)},this.getViewport=function(N){return N.copy(lt)},this.setViewport=function(N,T,I,P){N.isVector4?lt.set(N.x,N.y,N.z,N.w):lt.set(N,T,I,P),Ft.viewport($.copy(lt).multiplyScalar(Kt()).round())},this.getScissor=function(N){return N.copy(St)},this.setScissor=function(N,T,I,P){N.isVector4?St.set(N.x,N.y,N.z,N.w):St.set(N,T,I,P),Ft.scissor(at.copy(St).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(N){Ft.setScissorTest(Zt=N)},this.setOpaqueSort=function(N){vt=N},this.setTransparentSort=function(N){yt=N},this.getClearColor=function(N){return N.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(N=!0,T=!0,I=!0){let P=0;if(N){let L=!1;if(Q!==null){let nt=Q.texture.format;L=g.has(nt)}if(L){let nt=Q.texture.type,j=m.has(nt),H=tt.getClearColor(),et=tt.getClearAlpha(),dt=H.r,st=H.g,ut=H.b;j?(y[0]=dt,y[1]=st,y[2]=ut,y[3]=et,q.clearBufferuiv(q.COLOR,0,y)):(_[0]=dt,_[1]=st,_[2]=ut,_[3]=et,q.clearBufferiv(q.COLOR,0,_))}else P|=q.COLOR_BUFFER_BIT}T&&(P|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),I&&(P|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P!==0&&q.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),U=N},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",De,!1),e.removeEventListener("webglcontextcreationerror",oe,!1),tt.dispose(),re.dispose(),Ct.dispose(),ue.dispose(),jt.dispose(),G.dispose(),Gt.dispose(),ct.dispose(),Qt.dispose(),Re.dispose(),Rt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",mr),_t.removeEventListener("sessionend",As),oi.stop()};function fe(N){N.preventDefault(),Pa("WebGLRenderer: Context Lost."),R=!0}function De(){Pa("WebGLRenderer: Context Restored."),R=!1;let N=Te.autoReset,T=ce.enabled,I=ce.autoUpdate,P=ce.needsUpdate,L=ce.type;Ue(),Te.autoReset=N,ce.enabled=T,ce.autoUpdate=I,ce.needsUpdate=P,ce.type=L}function oe(N){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Ye(N){let T=N.target;T.removeEventListener("dispose",Ye),Sn(T)}function Sn(N){Vn(N),jt.remove(N)}function Vn(N){let T=jt.get(N).programs;T!==void 0&&(T.forEach(function(I){Rt.releaseProgram(I)}),N.isShaderMaterial&&Rt.releaseShaderCache(N))}this.renderBufferDirect=function(N,T,I,P,L,nt){T===null&&(T=Et);let j=L.isMesh&&L.matrixWorld.determinantAffine()<0,H=ps(N,T,I,P,L);Ft.setMaterial(P,j);let et=I.index,dt=1;if(P.wireframe===!0){if(et=ct.getWireframeAttribute(I),et===void 0)return;dt=2}let st=I.drawRange,ut=I.attributes.position,ht=st.start*dt,Nt=(st.start+st.count)*dt;nt!==null&&(ht=Math.max(ht,nt.start*dt),Nt=Math.min(Nt,(nt.start+nt.count)*dt)),et!==null?(ht=Math.max(ht,0),Nt=Math.min(Nt,et.count)):ut!=null&&(ht=Math.max(ht,0),Nt=Math.min(Nt,ut.count));let ee=Nt-ht;if(ee<0||ee===1/0)return;Qt.setup(L,P,H,I,et);let pe,ae=Lt;if(et!==null&&(pe=C.get(et),ae=le,ae.setIndex(pe)),L.isMesh)P.wireframe===!0?(Ft.setLineWidth(P.wireframeLinewidth*Kt()),ae.setMode(q.LINES)):ae.setMode(q.TRIANGLES);else if(L.isLine){let ne=P.linewidth;ne===void 0&&(ne=1),Ft.setLineWidth(ne*Kt()),L.isLineSegments?ae.setMode(q.LINES):L.isLineLoop?ae.setMode(q.LINE_LOOP):ae.setMode(q.LINE_STRIP)}else L.isPoints?ae.setMode(q.POINTS):L.isSprite&&ae.setMode(q.TRIANGLES);if(L.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))ae.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let ne=L._multiDrawStarts,pt=L._multiDrawCounts,Wt=L._multiDrawCount,rt=et?C.get(et).bytesPerElement:1,Vt=jt.get(P).currentProgram.getUniforms();for(let W=0;W<Wt;W++)Vt.setValue(q,"_gl_DrawID",W),ae.render(ne[W]/rt,pt[W])}else if(L.isInstancedMesh)ae.renderInstances(ht,ee,L.count);else if(I.isInstancedBufferGeometry){let ne=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,pt=Math.min(I.instanceCount,ne);ae.renderInstances(ht,ee,pt)}else ae.render(ht,ee)};function ri(N,T,I,P){U!==null&&N.isNodeMaterial&&U.setObject(P,N),O===!0&&Ut.setState(N,I,!1),N.transparent===!0&&N.side===An&&N.forceSinglePass===!1?(N.side=qn,N.needsUpdate=!0,Fi(N,T,P),N.side=as,N.needsUpdate=!0,Fi(N,T,P),N.side=An):Fi(N,T,P)}this.compile=function(N,T,I=null){I===null&&(I=N),U!==null&&U.renderStart(N,T,I),w=Ct.get(I),w.init(T),S.push(w),I.traverseVisible(function(L){L.isLight&&L.layers.test(T.layers)&&(w.pushLight(L),L.castShadow&&w.pushShadow(L))}),N!==I&&N.traverseVisible(function(L){L.isLight&&L.layers.test(T.layers)&&(w.pushLight(L),L.castShadow&&w.pushShadow(L))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),D=this.localClippingEnabled,O=Ut.init(this.clippingPlanes,D),O===!0&&Ut.setGlobalState(this.clippingPlanes,T),U!==null&&ce.render(w.state.shadowsArray,I,T);let P=new Set;return N.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let nt=L.material;if(nt)if(Array.isArray(nt))for(let j=0;j<nt.length;j++){let H=nt[j];ri(H,I,T,L),P.add(H)}else ri(nt,I,T,L),P.add(nt)}),w=S.pop(),U!==null&&U.renderEnd(),P},this.compileAsync=function(N,T,I=null){let P=this.compile(N,T,I);return new Promise(L=>{function nt(){if(P.forEach(function(j){let et=jt.get(j).currentProgram;(et===void 0||et.isReady())&&P.delete(j)}),P.size===0){L(N);return}setTimeout(nt,10)}zt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Ts=null;function Ni(N){Ts&&Ts(N)}function mr(){oi.stop()}function As(){oi.start()}let oi=new Ip;oi.setAnimationLoop(Ni),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(N){Ts=N,_t.setAnimationLoop(N),N===null?oi.stop():oi.start()},_t.addEventListener("sessionstart",mr),_t.addEventListener("sessionend",As),this.render=function(N,T){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(N,T,this);if(T!==void 0&&T.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(N,T);let I=_t.enabled===!0&&_t.isPresenting===!0,P=A!==null&&(Q===null||I)&&A.begin(b,Q);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(T),T=_t.getCamera()),N.isScene===!0&&N.onBeforeRender(b,N,T,Q),w=Ct.get(N,S.length),w.init(T),w.state.textureUnits=ue.getTextureUnits(),S.push(w),K.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera?At.setFromArrayCamera(T):gt.setFromProjectionMatrix(K,ss,T.reversedDepth),D=this.localClippingEnabled,O=Ut.init(this.clippingPlanes,D),E=re.get(N,v.length),E.init(),v.push(E),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let j=b.xr.getDepthSensingMesh();j!==null&&Rs(j,T,-1/0,b.sortObjects)}Rs(N,T,0,b.sortObjects),E.finish(),U!==null&&U.updateLights(w.state.lightsArray),b.sortObjects===!0&&E.sort(vt,yt),Dt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Dt&&tt.addToRenderList(E,N),this.info.autoReset===!0&&this.info.reset(),O===!0&&Ut.beginShadows();let L=w.state.shadowsArray;if(ce.render(L,N,T),O===!0&&Ut.endShadows(),(P&&A.hasRenderPass())===!1){let j=E.opaque,H=E.transmissive;if(w.setupLights(),T.isArrayCamera){let et=T.cameras;if(H.length>0)for(let dt=0,st=et.length;dt<st;dt++){let ut=et[dt];uo(j,H,N,ut)}Dt&&tt.render(N);for(let dt=0,st=et.length;dt<st;dt++){let ut=et[dt];ts(E,N,ut,ut.viewport)}}else H.length>0&&uo(j,H,N,T),Dt&&tt.render(N),ts(E,N,T)}Q!==null&&F===0&&(ue.updateMultisampleRenderTarget(Q),ue.updateRenderTargetMipmap(Q)),P&&A.end(b),N.isScene===!0&&N.onAfterRender(b,N,T),Qt.resetDefaultState(),X=-1,Z=null,S.pop(),S.length>0?(w=S[S.length-1],ue.setTextureUnits(w.state.textureUnits),O===!0&&Ut.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,U!==null&&U.renderEnd()};function Rs(N,T,I,P){if(N.visible===!1)return;if(N.layers.test(T.layers)){if(N.isGroup)I=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(T);else if(N.isLight)w.pushLight(N),N.castShadow&&w.pushShadow(N);else if(N.isSprite){let j=T.isArrayCamera?At:gt;if(!N.frustumCulled||N.intersectsFrustum(j)){P&&xt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(K);let H=Gt.update(N),et=N.material;et.visible&&E.push(N,H,et,I,xt.z,null,T)}}else if(N.isMesh||N.isLine||N.isPoints){let j=T.isArrayCamera?At:gt;if(!N.frustumCulled||N.intersectsFrustum(j)){let H=Gt.update(N),et=N.material;if(P&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),xt.copy(N.boundingSphere.center)):(H.boundingSphere===null&&H.computeBoundingSphere(),xt.copy(H.boundingSphere.center)),xt.applyMatrix4(N.matrixWorld).applyMatrix4(K)),Array.isArray(et)){let dt=H.groups;for(let st=0,ut=dt.length;st<ut;st++){let ht=dt[st],Nt=et[ht.materialIndex];Nt&&Nt.visible&&E.push(N,H,Nt,I,xt.z,ht,T)}}else et.visible&&E.push(N,H,et,I,xt.z,null,T)}}}let nt=N.children;for(let j=0,H=nt.length;j<H;j++)Rs(nt[j],T,I,P)}function ts(N,T,I,P){let{opaque:L,transmissive:nt,transparent:j}=N;w.setupLightsView(I),O===!0&&Ut.setGlobalState(b.clippingPlanes,I),P&&Ft.viewport($.copy(P)),L.length>0&&Ys(L,T,I),nt.length>0&&Ys(nt,T,I),j.length>0&&Ys(j,T,I),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function uo(N,T,I,P){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[P.id]===void 0){let ht=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[P.id]=new Cn(1,1,{generateMipmaps:!0,type:ht?Bn:ei,minFilter:ar,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:an.workingColorSpace})}let nt=w.state.transmissionRenderTarget[P.id],j=P.viewport||$;nt.setSize(j.z*b.transmissionResolutionScale,j.w*b.transmissionResolutionScale);let H=b.getRenderTarget(),et=b.getActiveCubeFace(),dt=b.getActiveMipmapLevel();b.setRenderTarget(nt),b.getClearColor(J),bt=b.getClearAlpha(),bt<1&&b.setClearColor(16777215,.5),b.clear(),Dt&&tt.render(I);let st=b.toneMapping;b.toneMapping=Us;let ut=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),w.setupLightsView(P),O===!0&&Ut.setGlobalState(b.clippingPlanes,P),Ys(N,I,P),ue.updateMultisampleRenderTarget(nt),ue.updateRenderTargetMipmap(nt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Nt=0,ee=T.length;Nt<ee;Nt++){let pe=T[Nt],{object:ae,geometry:ne,material:pt,group:Wt}=pe;if(pt.side===An&&ae.layers.test(P.layers)){let rt=pt.side;pt.side=qn,pt.needsUpdate=!0,Hr(ae,I,P,ne,pt,Wt),pt.side=rt,pt.needsUpdate=!0,ht=!0}}ht===!0&&(ue.updateMultisampleRenderTarget(nt),ue.updateRenderTargetMipmap(nt))}b.setRenderTarget(H,et,dt),b.setClearColor(J,bt),ut!==void 0&&(P.viewport=ut),b.toneMapping=st}function Ys(N,T,I){let P=T.isScene===!0?T.overrideMaterial:null;for(let L=0,nt=N.length;L<nt;L++){let j=N[L],{object:H,geometry:et,group:dt}=j,st=j.material;st.allowOverride===!0&&P!==null&&(st=P),H.layers.test(I.layers)&&Hr(H,T,I,et,st,dt)}}function Hr(N,T,I,P,L,nt){U!==null&&L.isNodeMaterial&&U.setObject(N,L),N.onBeforeRender(b,T,I,P,L,nt),N.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),L.onBeforeRender(b,T,I,P,N,nt),L.transparent===!0&&L.side===An&&L.forceSinglePass===!1?(L.side=qn,L.needsUpdate=!0,b.renderBufferDirect(I,T,P,L,N,nt),L.side=as,L.needsUpdate=!0,b.renderBufferDirect(I,T,P,L,N,nt),L.side=An):b.renderBufferDirect(I,T,P,L,N,nt),N.onAfterRender(b,T,I,P,L,nt)}function Ui(N){let T=0;for(let I of N)I.texture!==null&&T++;return T}function Fi(N,T,I){T.isScene!==!0&&(T=Et);let P=jt.get(N),L=w.state.lights,nt=w.state.shadowsArray,j=L.state.version,H=Rt.getParameters(N,L.state,nt,T,I,w.state.lightProbeGridArray),et=Rt.getProgramCacheKey(H),dt=P.programs;P.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?T.environment:null,P.fog=T.fog;let st=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;P.envMap=G.get(N.envMap||P.environment,st),P.envMapRotation=P.environment!==null&&N.envMap===null?T.environmentRotation:N.envMapRotation,dt===void 0&&(N.addEventListener("dispose",Ye),dt=new Map,P.programs=dt,P.programVariants=new Map);let ut=dt.get(et);if(ut!==void 0){if(P.currentProgram===ut&&P.lightsStateVersion===j)return On(N,H),ut}else H.uniforms=Rt.getUniforms(N),U!==null&&N.isNodeMaterial&&U.build(N,I,H),N.onBeforeCompile(H,b),ut=Rt.acquireProgram(H,et),dt.set(et,ut),P.uniforms=H.uniforms;let ht=P.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(ht.clippingPlanes=Ut.uniform),On(N,H),P.needsLights=ns(N),P.lightsStateVersion=j,P.needsLights&&(ht.ambientLightColor.value=L.state.ambient,ht.lightProbe.value=L.state.probe,ht.sunLights.value=L.state.sun,ht.sunLightShadows.value=L.state.sunShadow,ht.directionalLights.value=L.state.directional,ht.directionalLightShadows.value=L.state.directionalShadow,ht.spotLights.value=L.state.spot,ht.spotLightShadows.value=L.state.spotShadow,ht.rectAreaLights.value=L.state.rectArea,ht.ltc_1.value=L.state.rectAreaLTC1,ht.ltc_2.value=L.state.rectAreaLTC2,ht.pointLights.value=L.state.point,ht.pointLightShadows.value=L.state.pointShadow,ht.hemisphereLights.value=L.state.hemi,ht.sunShadowMatrix.value=L.state.sunShadowMatrix,ht.sunShadowCascade.value=L.state.sunShadowCascade,ht.directionalShadowMatrix.value=L.state.directionalShadowMatrix,ht.spotLightMatrix.value=L.state.spotLightMatrix,ht.spotLightMap.value=L.state.spotLightMap,ht.pointShadowMatrix.value=L.state.pointShadowMatrix),P.numLightProbeGrids=Ui(w.state.lightProbeGridArray),P.currentProgram=ut,P.uniformsList=null,ut}function es(N,T,I,P,L){let nt=jt.get(N),j=nt.currentProgram.id+","+P+","+L,H=nt.programVariants.get(j);return H===void 0?(H=Fi(N,T,I),nt.programVariants.set(j,H)):(nt.currentProgram=H,nt.uniformsList=null,nt.outputColorSpace=P,nt.toneMapping=L),H}function Zs(N){if(N.uniformsList===null){let T=N.currentProgram.getUniforms();N.uniformsList=Jo.seqWithValue(T.seq,N.uniforms)}return N.uniformsList}function On(N,T){let I=jt.get(N);I.outputColorSpace=T.outputColorSpace,I.batching=T.batching,I.batchingColor=T.batchingColor,I.instancing=T.instancing,I.instancingColor=T.instancingColor,I.instancingMorph=T.instancingMorph,I.skinning=T.skinning,I.morphTargets=T.morphTargets,I.morphNormals=T.morphNormals,I.morphColors=T.morphColors,I.morphTargetsCount=T.morphTargetsCount,I.numClippingPlanes=T.numClippingPlanes,I.numIntersection=T.numClipIntersection,I.vertexAlphas=T.vertexAlphas,I.vertexTangents=T.vertexTangents,I.toneMapping=T.toneMapping}function ps(N,T,I,P,L){T.isScene!==!0&&(T=Et),ue.resetTextureUnits();let nt=T.fog,j=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?T.environment:null,H=Q===null?b.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:an.workingColorSpace,et=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,dt=G.get(P.envMap||j,et),st=P.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,ut=!!I.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),ht=!!I.morphAttributes.position,Nt=!!I.morphAttributes.normal,ee=!!I.morphAttributes.color,pe=Us;P.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(pe=b.toneMapping);let ae=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ne=ae!==void 0?ae.length:0,pt=jt.get(P),Wt=w.state.lights;if(O===!0&&(D===!0||N!==Z)){let te=N===Z&&P.id===X;Ut.setState(P,N,te)}let rt=!1,Vt=!1;P.version===pt.__version?pt.needsLights&&pt.lightsStateVersion!==Wt.state.version||L.isBatchedMesh&&pt.batching===!1||!L.isBatchedMesh&&pt.batching===!0||L.isBatchedMesh&&pt.batchingColor===!0&&L._colorsTexture===null||L.isBatchedMesh&&pt.batchingColor===!1&&L._colorsTexture!==null||L.isInstancedMesh&&pt.instancing===!1||!L.isInstancedMesh&&pt.instancing===!0||L.isSkinnedMesh&&pt.skinning===!1||!L.isSkinnedMesh&&pt.skinning===!0||L.isInstancedMesh&&pt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&pt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&pt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&pt.instancingMorph===!1&&L.morphTexture!==null||pt.envMap!==dt||P.fog===!0&&pt.fog!==nt||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Ut.numPlanes||pt.numIntersection!==Ut.numIntersection)||pt.vertexAlphas!==st||pt.vertexTangents!==ut||pt.morphTargets!==ht||pt.morphNormals!==Nt||pt.morphColors!==ee||pt.morphTargetsCount!==ne||pt.numLightProbeGrids!==Ui(w.state.lightProbeGridArray)?rt=!0:(pt.outputColorSpace!==H||pt.toneMapping!==pe)&&(Vt=!0):(rt=!0,pt.__version=P.version);let W=pt.currentProgram;(rt===!0||Vt===!0)&&(W=Vt===!0?es(P,T,L,H,pe):Fi(P,T,L),U&&P.isNodeMaterial&&U.onUpdateProgram(P,W,pt));let it=!1,ot=!1,Mt=!1,mt=W.getUniforms(),Tt=pt.uniforms;if(Ft.useProgram(W.program)&&(it=!0,ot=!0,Mt=!0),P.id!==X&&(X=P.id,ot=!0),it||Z!==N){Ft.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),mt.setValue(q,"projectionMatrix",N.projectionMatrix),mt.setValue(q,"viewMatrix",N.matrixWorldInverse);let $t=mt.map.cameraPosition;$t!==void 0&&$t.setValue(q,ft.setFromMatrixPosition(N.matrixWorld)),me.logarithmicDepthBuffer&&mt.setValue(q,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&mt.setValue(q,"isOrthographic",N.isOrthographicCamera===!0),Z!==N&&(Z=N,ot=!0,Mt=!0)}if(pt.needsLights&&(Wt.state.sunShadowMap.length>0&&mt.setValue(q,"sunShadowMap",Wt.state.sunShadowMap,ue),Wt.state.directionalShadowMap.length>0&&mt.setValue(q,"directionalShadowMap",Wt.state.directionalShadowMap,ue),Wt.state.spotShadowMap.length>0&&mt.setValue(q,"spotShadowMap",Wt.state.spotShadowMap,ue),Wt.state.pointShadowMap.length>0&&mt.setValue(q,"pointShadowMap",Wt.state.pointShadowMap,ue)),L.isSkinnedMesh){mt.setOptional(q,L,"bindMatrix"),mt.setOptional(q,L,"bindMatrixInverse");let te=L.skeleton;te&&(te.boneTexture===null&&te.computeBoneTexture(),mt.setValue(q,"boneTexture",te.boneTexture,ue))}L.isBatchedMesh&&(mt.setOptional(q,L,"batchingTexture"),mt.setValue(q,"batchingTexture",L._matricesTexture,ue),mt.setOptional(q,L,"batchingIdTexture"),mt.setValue(q,"batchingIdTexture",L._indirectTexture,ue),mt.setOptional(q,L,"batchingColorTexture"),L._colorsTexture!==null&&mt.setValue(q,"batchingColorTexture",L._colorsTexture,ue));let Pt=I.morphAttributes;if((Pt.position!==void 0||Pt.normal!==void 0||Pt.color!==void 0)&&kt.update(L,I,W),(ot||pt.receiveShadow!==L.receiveShadow)&&(pt.receiveShadow=L.receiveShadow,mt.setValue(q,"receiveShadow",L.receiveShadow)),(P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&T.environment!==null&&(Tt.envMapIntensity.value=T.environmentIntensity),Tt.dfgLUT!==void 0&&(Tt.dfgLUT.value=PM()),ot){if(mt.setValue(q,"toneMappingExposure",b.toneMappingExposure),pt.needsLights&&wi(Tt,Mt),nt&&P.fog===!0&&ie.refreshFogUniforms(Tt,nt),ie.refreshMaterialUniforms(Tt,P,It,Ht,w.state.transmissionRenderTarget[N.id]),pt.needsLights&&pt.numLightProbeGrids>0){let te=M,$t=0;for(let Jt of w.state.lightProbeGridArray)Jt.texture!==null&&(te.textures[$t]=Jt.texture,te.min[$t]=Jt.boundingBox.min,te.max[$t]=Jt.boundingBox.max,te.resolution[$t]=Jt.resolution,$t++);for(let Jt in te)te[Jt].length=$t;Tt.probesSH.value=te.textures,Tt.probesMin.value=te.min,Tt.probesMax.value=te.max,Tt.probesResolution.value=te.resolution}Jo.upload(q,Zs(pt),Tt,ue)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(Jo.upload(q,Zs(pt),Tt,ue),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&mt.setValue(q,"center",L.center),mt.setValue(q,"modelViewMatrix",L.modelViewMatrix),mt.setValue(q,"normalMatrix",L.normalMatrix),mt.setValue(q,"modelMatrix",L.matrixWorld),P.uniformsGroups!==void 0){let te=P.uniformsGroups;for(let $t=0,Jt=te.length;$t<Jt;$t++){let ge=te[$t];Re.update(ge,W),Re.bind(ge,W)}}return W}function wi(N,T){N.ambientLightColor.needsUpdate=T,N.lightProbe.needsUpdate=T,N.sunLights.needsUpdate=T,N.sunLightShadows.needsUpdate=T,N.directionalLights.needsUpdate=T,N.directionalLightShadows.needsUpdate=T,N.pointLights.needsUpdate=T,N.pointLightShadows.needsUpdate=T,N.spotLights.needsUpdate=T,N.spotLightShadows.needsUpdate=T,N.rectAreaLights.needsUpdate=T,N.hemisphereLights.needsUpdate=T}function ns(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(N,T,I){let P=jt.get(N);P.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),jt.get(N.texture).__webglTexture=T,jt.get(N.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:I,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,T){let I=jt.get(N);I.__webglFramebuffer=T,I.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(N,T=0,I=0){Q=N,z=T,F=I;let P=null,L=!1,nt=!1;if(N){let H=jt.get(N);if(H.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer(q.FRAMEBUFFER,H.__webglFramebuffer),$.copy(N.viewport),at.copy(N.scissor),wt=N.scissorTest,Ft.viewport($),Ft.scissor(at),Ft.setScissorTest(wt),X=-1;return}else if(H.__webglFramebuffer===void 0)ue.setupRenderTarget(N);else if(H.__hasExternalTextures)ue.rebindTextures(N,jt.get(N.texture).__webglTexture,jt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let st=N.depthTexture;if(H.__boundDepthTexture!==st){if(st!==null&&jt.has(st)&&(N.width!==st.image.width||N.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(N)}}let et=N.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(nt=!0);let dt=jt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(dt[T])?P=dt[T][I]:P=dt[T],L=!0):N.samples>0&&ue.useMultisampledRTT(N)===!1?P=jt.get(N).__webglMultisampledFramebuffer:Array.isArray(dt)?P=dt[I]:P=dt,$.copy(N.viewport),at.copy(N.scissor),wt=N.scissorTest}else $.copy(lt).multiplyScalar(It).floor(),at.copy(St).multiplyScalar(It).floor(),wt=Zt;if(I!==0&&(P=Y),Ft.bindFramebuffer(q.FRAMEBUFFER,P)&&Ft.drawBuffers(N,P),Ft.viewport($),Ft.scissor(at),Ft.setScissorTest(wt),L){let H=jt.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+T,H.__webglTexture,I)}else if(nt){let H=T;for(let et=0;et<N.textures.length;et++){let dt=jt.get(N.textures[et]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+et,dt.__webglTexture,I,H)}}else if(N!==null&&I!==0){let H=jt.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,H.__webglTexture,I)}X=-1};function gr(N){let T=jt.get(N);return(T.__readFormat!==N.format||T.__readType!==N.type)&&(T.__readFormat=N.format,T.__readType=N.type,T.__formatReadable=me.textureFormatReadable(N.format),T.__typeReadable=me.textureTypeReadable(N.type)),T}this.readRenderTargetPixels=function(N,T,I,P,L,nt,j,H=0){if(!(N&&N.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=jt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&j!==void 0&&(et=et[j],Array.isArray(et)&&(et=et[0])),et){Ft.bindFramebuffer(q.FRAMEBUFFER,et);try{let dt=N.textures[H],st=dt.format,ut=dt.type;N.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+H);let ht=gr(dt);if(ht.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=N.width-P&&I>=0&&I<=N.height-L&&q.readPixels(T,I,P,L,qt.convert(st),qt.convert(ut),nt)}finally{let dt=Q!==null?jt.get(Q).__webglFramebuffer:null;Ft.bindFramebuffer(q.FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(N,T,I,P,L,nt,j,H=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=jt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&j!==void 0&&(et=et[j],Array.isArray(et)&&(et=et[0])),et)if(T>=0&&T<=N.width-P&&I>=0&&I<=N.height-L){Ft.bindFramebuffer(q.FRAMEBUFFER,et);let dt=N.textures[H],st=dt.format,ut=dt.type;N.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+H);let ht=gr(dt);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Nt),q.bufferData(q.PIXEL_PACK_BUFFER,nt.byteLength,q.STREAM_READ),q.readPixels(T,I,P,L,qt.convert(st),qt.convert(ut),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let ee=Q!==null?jt.get(Q).__webglFramebuffer:null;Ft.bindFramebuffer(q.FRAMEBUFFER,ee);let pe=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Jf(q,pe,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Nt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,nt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Nt),q.deleteSync(pe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,T=null,I=0){let P=Math.pow(2,-I),L=Math.floor(N.image.width*P),nt=Math.floor(N.image.height*P),j=T!==null?T.x:0,H=T!==null?T.y:0;ue.setTexture2D(N,0),q.copyTexSubImage2D(q.TEXTURE_2D,I,0,0,j,H,L,nt),Ft.unbindTexture()},this.copyTextureToTexture=function(N,T,I=null,P=null,L=0,nt=0){let j,H,et,dt,st,ut,ht,Nt,ee,pe=N.isCompressedTexture?N.mipmaps[nt]:N.image;if(I!==null)j=I.max.x-I.min.x,H=I.max.y-I.min.y,et=I.isBox3?I.max.z-I.min.z:1,dt=I.min.x,st=I.min.y,ut=I.isBox3?I.min.z:0;else{let mt=Math.pow(2,-L);j=Math.floor(pe.width*mt),H=Math.floor(pe.height*mt),N.isDataArrayTexture?et=pe.depth:N.isData3DTexture?et=Math.floor(pe.depth*mt):et=1,dt=0,st=0,ut=0}P!==null?(ht=P.x,Nt=P.y,ee=P.z):(ht=0,Nt=0,ee=0);let ae=qt.convert(T.format),ne=qt.convert(T.type),pt;T.isData3DTexture?(ue.setTexture3D(T,0),pt=q.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(ue.setTexture2DArray(T,0),pt=q.TEXTURE_2D_ARRAY):(ue.setTexture2D(T,0),pt=q.TEXTURE_2D),Ft.activeTexture(q.TEXTURE0),Ft.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,T.flipY),Ft.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),Ft.pixelStorei(q.UNPACK_ALIGNMENT,T.unpackAlignment);let Wt=Ft.getParameter(q.UNPACK_ROW_LENGTH),rt=Ft.getParameter(q.UNPACK_IMAGE_HEIGHT),Vt=Ft.getParameter(q.UNPACK_SKIP_PIXELS),W=Ft.getParameter(q.UNPACK_SKIP_ROWS),it=Ft.getParameter(q.UNPACK_SKIP_IMAGES);Ft.pixelStorei(q.UNPACK_ROW_LENGTH,pe.width),Ft.pixelStorei(q.UNPACK_IMAGE_HEIGHT,pe.height),Ft.pixelStorei(q.UNPACK_SKIP_PIXELS,dt),Ft.pixelStorei(q.UNPACK_SKIP_ROWS,st),Ft.pixelStorei(q.UNPACK_SKIP_IMAGES,ut);let ot=N.isDataArrayTexture||N.isData3DTexture,Mt=T.isDataArrayTexture||T.isData3DTexture;if(N.isDepthTexture){let mt=jt.get(N),Tt=jt.get(T),Pt=jt.get(mt.__renderTarget),te=jt.get(Tt.__renderTarget);Ft.bindFramebuffer(q.READ_FRAMEBUFFER,Pt.__webglFramebuffer),Ft.bindFramebuffer(q.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let $t=0;$t<et;$t++)ot&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.get(N).__webglTexture,L,ut+$t),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.get(T).__webglTexture,nt,ee+$t)),q.blitFramebuffer(dt,st,dt+j,st+H,ht,Nt,ht+j,Nt+H,q.DEPTH_BUFFER_BIT,q.NEAREST);Ft.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(L!==0||N.isRenderTargetTexture||jt.has(N)){let mt=jt.get(N),Tt=jt.get(T);Ft.bindFramebuffer(q.READ_FRAMEBUFFER,B),Ft.bindFramebuffer(q.DRAW_FRAMEBUFFER,V);for(let Pt=0;Pt<et;Pt++)ot?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,mt.__webglTexture,L,ut+Pt):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,mt.__webglTexture,L),Mt?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Tt.__webglTexture,nt,ee+Pt):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Tt.__webglTexture,nt),L!==0?q.blitFramebuffer(dt,st,dt+j,st+H,ht,Nt,ht+j,Nt+H,q.COLOR_BUFFER_BIT,q.NEAREST):Mt?q.copyTexSubImage3D(pt,nt,ht,Nt,ee+Pt,dt,st,j,H):q.copyTexSubImage2D(pt,nt,ht,Nt,dt,st,j,H);Ft.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Mt?N.isDataTexture||N.isData3DTexture?q.texSubImage3D(pt,nt,ht,Nt,ee,j,H,et,ae,ne,pe.data):T.isCompressedArrayTexture?q.compressedTexSubImage3D(pt,nt,ht,Nt,ee,j,H,et,ae,pe.data):q.texSubImage3D(pt,nt,ht,Nt,ee,j,H,et,ae,ne,pe):N.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,nt,ht,Nt,j,H,ae,ne,pe.data):N.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,nt,ht,Nt,pe.width,pe.height,ae,pe.data):q.texSubImage2D(q.TEXTURE_2D,nt,ht,Nt,j,H,ae,ne,pe);Ft.pixelStorei(q.UNPACK_ROW_LENGTH,Wt),Ft.pixelStorei(q.UNPACK_IMAGE_HEIGHT,rt),Ft.pixelStorei(q.UNPACK_SKIP_PIXELS,Vt),Ft.pixelStorei(q.UNPACK_SKIP_ROWS,W),Ft.pixelStorei(q.UNPACK_SKIP_IMAGES,it),nt===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0&&q.generateMipmap(pt),Ft.unbindTexture()},this.initRenderTarget=function(N){jt.get(N).__webglFramebuffer===void 0&&ue.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?ue.setTextureCube(N,0):N.isData3DTexture?ue.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?ue.setTexture2DArray(N,0):ue.setTexture2D(N,0),Ft.unbindTexture()},this.resetState=function(){z=0,F=0,Q=null,Ft.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=an._getDrawingBufferColorSpace(t),e.unpackColorSpace=an._getUnpackColorSpace()}};var se=Math.PI*2,Ae=Math.PI/180,Ie=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Yt=(i,t,e)=>i+(t-i)*e,Ri=i=>(i=Ie(i),i*i*i*(i*(i*6-15)+10));var Gp=i=>1-Math.pow(1-Ie(i),3);var s0=i=>(i=Ie(i),i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2);function Ci(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var nn=(i,t,e)=>Ri((i-t)/(e-t)),r0=new ke,tu=class{constructor({reach:t=.62,seed:e=9}={}){this.reach=t,this.parts=[],this.debris=[],this.rand=Ci(e)}add(t,{dir:e=[0,1,0],dist:n=.5,s=0,f:r=1,spin:o=null,rate:a=0,raxis:c=[0,1,0],layer:l="body",name:h="",count:u=1}={}){return this.parts.push({obj:t,layer:l,name:h||t.name||l,count:u,dir:new k(...e).normalize(),dist:n,s,f:r,rate:a,raxis:new k(...c).normalize(),spin:o?{axis:new k(...o.axis).normalize(),ang:o.ang}:null,home:t.position.clone(),q0:t.quaternion.clone()}),t}addDebris(t,e,n){let s=this.rand;return t.rotation.set(s()*6.28,s()*6.28,s()*6.28),this.debris.push({obj:t,home:t.position.clone(),q0:t.quaternion.clone(),dir:new k(s()*2-1,s()*1.6-.5,s()*2-1).normalize(),dist:e+(n-e)*s(),spin:new k(s()-.5,s()-.5,s()-.5).normalize(),ang:1+s()*2.5,s:s()*.15}),t}freeze(){for(let t of this.parts)t.home.copy(t.obj.position),t.q0.copy(t.obj.quaternion);for(let t of this.debris)t.home.copy(t.obj.position),t.q0.copy(t.obj.quaternion);return this.total=this.parts.reduce((t,e)=>t+e.count,0),this}pose(t,e=0){var o;t=Ie(t);let n=this.reach,s=0,r={};for(let a of this.parts){let c=nn(t,a.s,a.f);a.obj.position.copy(a.home).addScaledVector(a.dir,a.dist*c*n),(a.spin||a.rate)&&(a.obj.quaternion.copy(a.q0),a.spin&&a.obj.quaternion.multiply(r0.setFromAxisAngle(a.spin.axis,a.spin.ang*c)),a.rate&&a.obj.quaternion.multiply(r0.setFromAxisAngle(a.raxis,a.rate*e))),r[o=a.layer]??(r[o]={placed:0,total:0}),r[a.layer].total+=a.count,c<.02&&(s+=a.count,r[a.layer].placed+=a.count)}for(let a of this.debris){let c=Math.pow(nn(t,a.s,.95),.75);a.obj.position.copy(a.home).addScaledVector(a.dir,a.dist*c*n),a.obj.quaternion.copy(a.q0).multiply(r0.setFromAxisAngle(a.spin,a.ang*c+.9*e*c));let l=nn(t,a.s*.5,a.s*.5+.1);a.obj.scale.setScalar(Math.max(1e-4,l)),a.obj.visible=l>.001}return{placed:s,total:this.total,perLayer:r}}};function Vp(i,t,e=330){let n=i+.2,s=t+1.5;return r=>{if(r<=n)return 0;let o=.6,a=s-n,c=e/(a-o),l=Math.min(r,s)-n;if(l<o)return c*l*l/(2*o);if(l<a-o)return c*(l-o/2);let h=l-(a-o);return c*(a-1.5*o)+c*h-c*h*h/(2*o)}}function Wp(i,t){let e=.004166666666666667,n=[0];for(let s=1;s*e<=t+1;s++)n.push(n[s-1]+(1+5*i((s-.5)*e))*e);return s=>{if(s<0)return s;let r=Math.max(0,Math.min(n.length-2,s/e)),o=Math.floor(r);return n[o]+(n[o+1]-n[o])*(r-o)}}var o0=new k(0,1,0),Tc=new he,eu=new he,VE=new he,WE=new k,XE=new ke,IM=new k,LM=new ke,DM=new k;function NM(i,t=4e3){i.updateWorldMatrix(!0,!0),eu.copy(i.matrixWorld).invert();let e=[],n=new k,s=0;i.traverse(o=>{o.isMesh&&(s+=o.geometry.attributes.position.count)});let r=Math.max(1,Math.floor(s/t));return i.traverse(o=>{if(!o.isMesh)return;Tc.multiplyMatrices(eu,o.matrixWorld);let a=o.geometry.attributes.position;for(let c=0;c<a.count;c+=r)e.push(n.fromBufferAttribute(a,c).applyMatrix4(Tc).clone())}),e}function UM(i){let t=new k;for(let s of i)t.add(s);t.divideScalar(i.length);let e=[[0,0,0],[0,0,0],[0,0,0]];for(let s of i){let r=[s.x-t.x,s.y-t.y,s.z-t.z];for(let o=0;o<3;o++)for(let a=0;a<3;a++)e[o][a]+=r[o]*r[a]}let n=[[1,0,0],[0,1,0],[0,0,1]];for(let s=0;s<24;s++)for(let[r,o]of[[0,1],[0,2],[1,2]]){if(Math.abs(e[r][o])<1e-12)continue;let a=.5*Math.atan2(2*e[r][o],e[o][o]-e[r][r]),c=Math.cos(a),l=Math.sin(a);for(let h=0;h<3;h++){let u=e[h][r],d=e[h][o];e[h][r]=c*u-l*d,e[h][o]=l*u+c*d}for(let h=0;h<3;h++){let u=e[r][h],d=e[o][h];e[r][h]=c*u-l*d,e[o][h]=l*u+c*d}for(let h=0;h<3;h++){let u=n[h][r],d=n[h][o];n[h][r]=c*u-l*d,n[h][o]=l*u+c*d}}return[0,1,2].map(s=>({val:e[s][s],dir:new k(n[0][s],n[1][s],n[2][s]).normalize()})).sort((s,r)=>s.val-r.val)}function FM(i,t){let e=NM(i).map(x=>x.multiply(t)),[n,s,r]=UM(e),o=e.reduce((x,g)=>x+g.dot(n.dir),0)/e.length,a=e.reduce((x,g)=>x+(g.dot(n.dir)-o)**3,0),c=n.dir.clone().multiplyScalar(a<0?-1:1),l=r.dir.clone().sub(c.clone().multiplyScalar(r.dir.dot(c))).normalize(),h=new k().crossVectors(l,c).normalize(),u=new he().set(l.x,l.y,l.z,0,c.x,c.y,c.z,0,h.x,h.y,h.z,0,0,0,0,1),d=new ke().setFromRotationMatrix(u),p=new hi;for(let x of e)p.expandByPoint(x.clone().applyQuaternion(d));let f=p.getSize(new k);return{quat:d,box:p,w:f.x,h:f.y,d:f.z}}var BM=(i,t,e,n,s,r)=>{let o=1-r;return i.set(0,0,0).addScaledVector(t,o*o*o).addScaledVector(e,3*o*o*r).addScaledVector(n,3*o*r*r).addScaledVector(s,r*r*r)},nu=class{constructor({floorY:t=-1.5,gap:e=.05,shelfGap:n=.12}={}){this.floorY=t,this.gap=e,this.shelfGap=n,this.parts=[]}add(t,{layer:e,from:n=[0,1,0],dist:s=.35,spin:r=0,group:o=null,cols:a=null,seq:c=null,name:l="",count:h=1}={}){return this.parts.push({obj:t,layer:e,from:new k(...n).normalize(),dist:s,spin:r,count:h,group:o??`${e}#${this.parts.length}`,cols:a,seq:c,name:l||t.name||e}),t}byLayer(t){return this.parts.filter(e=>e.layer===t)}freeze({root:t,layers:e,center:n=[0,0],width:s=7,plan:r={}}){this.root=t,this.layers=e,t.updateWorldMatrix(!0,!0);let o=new Map(e.map((m,y)=>[m,y])),a=new Map;for(let m of[...this.parts].sort((y,_)=>(o.get(y.layer)??99)-(o.get(_.layer)??99)))a.has(m.group)||a.set(m.group,[]),a.get(m.group).push(m);for(let m of this.parts){let y=m.obj;m.homeLocal={pos:y.position.clone(),quat:y.quaternion.clone(),scale:y.scale.clone()},m.homeScale=new k,y.matrixWorld.decompose(new k,new ke,m.homeScale),m.lay=FM(y,m.homeScale);let _=(r[m.group]?.rot??0)+(r[m.group]?.flip?180:0);if(_){let M=new ke().setFromAxisAngle(o0,_*Math.PI/180);m.lay.quat.premultiply(M),m.lay.box.applyMatrix4(new he().makeRotationFromQuaternion(M));let E=m.lay.box.getSize(new k);m.lay.w=E.x,m.lay.d=E.z}}let c=(m,y,_)=>{let M=m.lay.box.getCenter(new k);m.flat={pos:new k(y-M.x,this.floorY-m.lay.box.min.y+.002,_-M.z),quat:m.lay.quat.clone()}},l=new hi,h=(m,y={})=>{if(y.chain){let S=y.gap??.004,A=y.flip?[...m].reverse():m;return{items:A,chain:!0,g:S,w:A.reduce((b,R)=>b+R.lay.w,0)+S*(A.length-1),d:Math.max(...A.map(b=>b.lay.d))}}let _=Math.max(1,Math.min(y.cols??m[0].cols??m.length,m.length)),M=Math.max(...m.map(S=>S.lay.w)),E=Math.max(...m.map(S=>S.lay.d)),w=y.gap??Math.max(.012,Math.min(this.gap,.35*Math.max(M,E)));y.w&&_>1&&(w=Math.max(.004,(y.w-_*M)/(_-1)));let v=Math.ceil(m.length/_);return{items:m,cols:_,cw:M,cd:E,g:w,w:_*M+(_-1)*w,d:v*E+(v-1)*w}},u=(m,y,_)=>{if(m.chain){let M=y;for(let E of m.items)c(E,M+E.lay.w/2,_+m.d/2),M+=E.lay.w+m.g}else m.items.forEach((M,E)=>c(M,y+E%m.cols*(m.cw+m.g)+m.cw/2,_+Math.floor(E/m.cols)*(m.cd+m.g)+m.cd/2));l.expandByPoint(new k(y,this.floorY,_)),l.expandByPoint(new k(y+m.w,this.floorY,_+m.d))},d=[];for(let[m,y]of a){let _=r[m];_?u(h(y,_),_.x,_.z):d.push(h(y))}let p=[],f=null;for(let m of d){let y=Math.max(this.gap*1.6,m.g*3);!f||f.w+y+m.w>s?(f={blocks:[],w:0,d:0},p.push(f)):f.w+=y,m.x=f.w,f.w+=m.w,f.d=Math.max(f.d,m.d),f.blocks.push(m)}let x=p.reduce((m,y)=>m+y.d,0)+this.shelfGap*Math.max(0,p.length-1),g=l.isEmpty()?n[1]-x/2:l.max.z+this.shelfGap*2;for(let m of p){let y=n[0]-m.w/2;for(let _ of m.blocks)u(_,y+_.x,g+(m.d-_.d)/2);g+=m.d+this.shelfGap}return this.floorBox=l,this.total=this.parts.reduce((m,y)=>m+y.count,0),this}schedule({collapse:t=null,windows:e,dur:n=.8,durs:s={}}){let r=Ci(7);for(let o of this.parts)if(o.c0=o.c1=-1,t){let[a,c]=t,l=Math.min(.9,(c-a)*.7);o.c0=a+r()*(c-a-l),o.c1=o.c0+l}for(let o of this.layers){let a=e[o],c=this.byLayer(o);if(!a){for(let d of c)d.a0=d.a1=-1;continue}let l=s[o]??n,h=[...new Set(c.map((d,p)=>d.seq??p))].sort((d,p)=>d-p),u=Math.max(0,a[1]-a[0]-l);c.forEach((d,p)=>{let f=h.indexOf(d.seq??p);d.a0=a[0]+(h.length>1?u*(f/(h.length-1)):0),d.a1=d.a0+l})}return this.events=this.parts.filter(o=>o.a1>0).map(o=>({t:o.a1,layer:o.layer,part:o})).sort((o,a)=>o.t-a.t),this.landings=this.parts.filter(o=>o.c1>0).map(o=>o.c1).sort((o,a)=>o-a),this}phase(t,e){return t.c0>=0&&e<t.c0?["home",1]:t.c0>=0&&e<t.c1?["collapse",(e-t.c0)/(t.c1-t.c0)]:t.a0<0||e<t.a0?t.c0>=0||t.a0>=0?["floor",0]:["home",1]:e<t.a1?["build",(e-t.a0)/(t.a1-t.a0)]:["home",1]}restore(){for(let t of this.parts)t.obj.position.copy(t.homeLocal.pos),t.obj.quaternion.copy(t.homeLocal.quat),t.obj.scale.copy(t.homeLocal.scale)}at(t,e,n,s,r,o){let a=n.pos.clone().addScaledVector(s,t.dist),c=.78;if(e<c){let l=s0(e/c),h=.5+.12*t.flat.pos.distanceTo(a),u=t.flat.pos.clone().addScaledVector(o0,h),d=a.clone().addScaledVector(s,t.dist*.9).addScaledVector(o0,.15);BM(r,t.flat.pos,u,d,a,l),o.slerpQuaternions(t.flat.quat,n.quat,Ri((e/c-.05)/.85))}else{let l=Gp((e-c)/(1-c));r.copy(a).lerp(n.pos,l),o.copy(n.quat),t.spin&&o.premultiply(LM.setFromAxisAngle(s,t.spin*Math.PI*2*(1-l)))}}apply(t){var l;this.root.updateWorldMatrix(!0,!0);let e=this.root.getWorldQuaternion(new ke),n=new k,s=new ke,r={pos:new k,quat:new ke},o=new k,a=0,c={};for(let h of this.parts){let[u,d]=this.phase(h,t);if(c[l=h.layer]??(c[l]={placed:0,total:0}),c[h.layer].total+=h.count,u==="home"){a+=h.count,c[h.layer].placed+=h.count;continue}let p=h.obj;u==="floor"?(n.copy(h.flat.pos),s.copy(h.flat.quat)):(p.updateWorldMatrix(!0,!1),p.matrixWorld.decompose(r.pos,r.quat,IM),o.copy(h.from).applyQuaternion(e),this.at(h,u==="collapse"?1-s0(d):d,r,o,n,s)),Tc.compose(n,s,h.homeScale),eu.copy(p.parent.matrixWorld).invert(),Tc.premultiply(eu),Tc.decompose(p.position,p.quaternion,DM),p.updateMatrixWorld(!0)}return{placed:a,total:this.total,perLayer:c}}};function ni(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new He;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Xp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);let f=Xp(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(f)}}}return c}function Xp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Tn(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<e;f++){let x=h.getComponent(d,f);a.setComponent(d+u,f,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var qp={cyan:{accent:"#22c6e3",glow:"#4ceffe",deep:"#1999b6"},magenta:{accent:"#ff1f8e",glow:"#c040ff",deep:"#c4126a"},violet:{accent:"#7b2cff",glow:"#a46bff",deep:"#5418c9"},cobalt:{accent:"#1f4dff",glow:"#5a85ff",deep:"#1636b8"},lime:{accent:"#bff21a",glow:"#d8ff3c",deep:"#7fae00"}};function Yp(i,{darkEnv:t=null}={}){let e=r=>new Fn(r),n=r=>new Hn(r),s={color:"#eef1f6",roughness:.42,metalness:0,transparent:!0,opacity:.55,depthWrite:!1,side:An,clearcoat:1,clearcoatRoughness:.06,iridescence:.3,iridescenceIOR:1.3};return{pal:i,shell:e({color:"#eceef1",roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.06}),shellIn:e({color:"#dfe2e7",roughness:.55,metalness:0,clearcoat:.3,clearcoatRoughness:.3}),accent:e({color:i.accent,roughness:.26,metalness:0,clearcoat:1,clearcoatRoughness:.06}),anodized:e({color:i.accent,roughness:.3,metalness:.6,clearcoat:.6,clearcoatRoughness:.12}),glow:n({color:"#000000",emissive:i.glow,emissiveIntensity:2.2}),graphite:n({color:"#2b2f36",roughness:.38,metalness:.7}),gunmetal:n({color:"#4d545e",roughness:.28,metalness:.9}),black:e({color:"#0b0c0f",roughness:.3,metalness:.1,clearcoat:.8,clearcoatRoughness:.12,envMap:t}),steel:n({color:"#c3c9d1",roughness:.2,metalness:1}),rubber:n({color:"#17181b",roughness:.78,metalness:0}),pcb:n({color:"#121a26",roughness:.55,metalness:.15}),lens:e({color:"#020203",roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMap:t,envMapIntensity:1.4}),glass:e({color:"#ffffff",roughness:.02,metalness:0,transmission:1,thickness:.04,ior:1.45,specularIntensity:.7,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1}),frost:e(s),frostTint:e({...s,color:"#ffffff",vertexColors:!0}),jelly:e({color:i.accent,roughness:.22,metalness:0,transparent:!0,opacity:.42,depthWrite:!1,side:An,clearcoat:1,clearcoatRoughness:.08,emissive:i.accent,emissiveIntensity:.05}),jellyEdge:n({color:i.deep,emissive:i.accent,emissiveIntensity:.5,roughness:.3}),clearPlastic:e({color:"#f4fbff",roughness:.12,metalness:0,transparent:!0,opacity:.45,depthWrite:!1,side:An,clearcoat:1,clearcoatRoughness:.04}),chrome:n({color:"#e9edf2",roughness:.12,metalness:1}),deep:e({color:i.deep,roughness:.3,metalness:.4,clearcoat:.6,clearcoatRoughness:.12})}}function Ac(i,t=.03,{ribs:e=40,depth:n=.18,seg:s=null,radial:r=10}={}){let o=new Pn(i.map(p=>p.isVector3?p:new k(...p))),a=o.getLength(),c=s??Math.max(24,Math.round(a*e*4)),l=new os(o,c,t,r,!1),h=l.attributes.position,u=new k,d=new k;for(let p=0;p<=c;p++){o.getPointAt(p/c,u);let f=1+n*Math.sin(p/c*a*e*Math.PI*2);for(let x=0;x<=r;x++){let g=p*(r+1)+x;d.fromBufferAttribute(h,g).sub(u).multiplyScalar(f).add(u),h.setXYZ(g,d.x,d.y,d.z)}}return l.computeVertexNormals(),l}function iu(i,t,e,n=32,s=10){let r=new Pn(i.map(h=>h.isVector3?h:new k(...h))),o=new os(r,n,1,s,!1),a=o.attributes.position,c=new k,l=new k;for(let h=0;h<=n;h++){r.getPointAt(h/n,c);let u=t+(e-t)*Math.pow(h/n,.8);for(let d=0;d<=s;d++){let p=h*(s+1)+d;l.fromBufferAttribute(a,p).sub(c).multiplyScalar(u).add(c),a.setXYZ(p,l.x,l.y,l.z)}}return o.computeVertexNormals(),o}function eo(i,t,{cast:e=!0,receive:n=!0}={}){let s=new hn(i,t);return s.castShadow=e,s.receiveShadow=n,s}function Zp(i,{u:t=[0,1,16],v:e=[0,1,16],thick:n=.02}={}){let[s,r,o]=t,[a,c,l]=e,h=(w,v)=>i(s+(r-s)*(w/o),a+(c-a)*(v/l)),u=Math.abs(r-s)*.001,d=Math.abs(c-a)*.001,p=(w,v,S)=>Math.max(Math.min(v,S),w),f=(w,v,S)=>Math.min(Math.max(v,S),w),x=(w,v)=>{let S=s+(r-s)*(w/o),A=a+(c-a)*(v/l),b=Math.sign(r-s)||1,R=Math.sign(c-a)||1,U=i(f(S+b*u,s,r),A).sub(i(p(S-b*u,s,r),A)).multiplyScalar(b),Y=i(S,f(A+R*d,a,c)).sub(i(S,p(A-R*d,a,c))).multiplyScalar(R);return U.cross(Y).normalize()},g=[],m=[],y=w=>{let v=g.length/3;for(let S=0;S<=l;S++)for(let A=0;A<=o;A++){let b=h(A,S).addScaledVector(x(A,S),w*n/2);g.push(b.x,b.y,b.z)}for(let S=0;S<l;S++)for(let A=0;A<o;A++){let b=v+S*(o+1)+A,R=b+1,U=b+(o+1),Y=U+1;w>0?m.push(b,R,Y,b,Y,U):m.push(b,Y,R,b,U,Y)}};y(1),y(-1);let _=w=>{let v=g.length/3;for(let[S,A]of w){let b=h(S,A),R=x(S,A),U=b.clone().addScaledVector(R,n/2),Y=b.clone().addScaledVector(R,-n/2);g.push(U.x,U.y,U.z,Y.x,Y.y,Y.z)}for(let S=0;S<w.length-1;S++){let A=v+S*2;m.push(A,A+1,A+3,A,A+3,A+2)}},M=w=>Array.from({length:w+1},(v,S)=>S);_(M(o).map(w=>[w,0])),_(M(o).map(w=>[w,l]).reverse()),_(M(l).map(w=>[0,w]).reverse()),_(M(l).map(w=>[o,w]));let E=new He;return E.setAttribute("position",new _e(g,3)),E.setIndex(m),E.computeVertexNormals(),E}var a0=1,ru=(i,t=6)=>Math.max(t,Math.round(i*a0));var hs=(i,t,e)=>new he().makeTranslation(i,t,e),Jp=i=>new he().makeRotationX(i);var OM=i=>new he().makeRotationZ(i),no=(...i)=>i.reduce((t,e)=>t.multiply(e),new he),Lr=()=>Jp(Math.PI/2),c0=()=>Jp(-Math.PI/2),zM=()=>OM(-Math.PI/2);function kM(i,t=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,r=s/3,o=new Float64Array(r*3),a=new Float64Array(r*3);for(let f=0;f<r;f++){let x=f*9,g=n[x+3],m=n[x+4],y=n[x+5],_=n[x+6]-g,M=n[x+7]-m,E=n[x+8]-y,w=n[x]-g,v=n[x+1]-m,S=n[x+2]-y,A=M*S-E*v,b=E*w-_*S,R=_*v-M*w,U=Math.hypot(A,b,R);o[f*3]=A,o[f*3+1]=b,o[f*3+2]=R,U>0&&(a[f*3]=A/U,a[f*3+1]=b/U,a[f*3+2]=R/U)}let c=1e5,l=new Map,h=new Array(s);for(let f=0;f<s;f++){let x=`${Math.round(n[f*3]*c)},${Math.round(n[f*3+1]*c)},${Math.round(n[f*3+2]*c)}`;h[f]=x;let g=l.get(x);g?g.push(f/3|0):l.set(x,[f/3|0])}let u=Math.cos(t*Ae),d=new Float32Array(s*3);for(let f=0;f<s;f++){let x=f/3|0,g=a[x*3],m=a[x*3+1],y=a[x*3+2],_=0,M=0,E=0;for(let v of l.get(h[f]))g*a[v*3]+m*a[v*3+1]+y*a[v*3+2]>=u&&(_+=o[v*3],M+=o[v*3+1],E+=o[v*3+2]);let w=Math.hypot(_,M,E)||1;d[f*3]=_/w,d[f*3+1]=M/w,d[f*3+2]=E/w}let p=new He;return p.setAttribute("position",new Tn(new Float32Array(n),3)),p.setAttribute("normal",new Tn(d,3)),p}function HM(i){let t=i.index?i.toNonIndexed():i,e=new He;return e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),e}function ou(i,t,e,n){let s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=n[0]-t[0],c=n[1]-t[1],l=n[2]-t[2],h=r*l-o*c,u=o*a-s*l,d=s*c-r*a;h*h+u*u+d*d<1e-18||i.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2])}var Pi=(i,t,e,n,s)=>{ou(i,t,e,n),ou(i,t,n,s)};function $p(i,t,e,n,s,r){let o=n[0]-e[0],a=n[1]-e[1],c=n[2]-e[2],l=s[0]-e[0],h=s[1]-e[1],u=s[2]-e[2];(a*u-c*h)*t[0]+(c*l-o*u)*t[1]+(o*h-a*l)*t[2]>=0?Pi(i,e,n,s,r):Pi(i,e,r,s,n)}function Cc(i,t){let e=new He;return e.setAttribute("position",new _e(i,3)),kM(e,t)}function ea(i){let t=[];for(let[e,n,s,r,o,a]of i){let c=r-e/2,l=r+e/2,h=o-n/2,u=o+n/2,d=a-s/2,p=a+s/2;Pi(t,[c,u,p],[l,u,p],[l,u,d],[c,u,d]),Pi(t,[l,h,p],[l,h,d],[l,u,d],[l,u,p]),Pi(t,[c,h,d],[c,h,p],[c,u,p],[c,u,d]),Pi(t,[c,h,p],[l,h,p],[l,u,p],[c,u,p]),Pi(t,[l,h,d],[c,h,d],[c,u,d],[l,u,d]),Pi(t,[c,h,d],[l,h,d],[l,h,p],[c,h,p])}return Cc(t,30)}var ta=(i,t,e)=>ea([[i,t,e,0,0,0]]);function GM(i,t=!0,e=30){let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let o=i[r],a=i[(r+1)%s];for(let c=0;c<o.length-1;c++)Pi(n,o[c],a[c],a[c+1],o[c+1])}return Cc(n,e)}var VM=(i,t=0)=>Array.from({length:i},(e,n)=>t+n/i*se);function In(i,t=16,e=30,n=0,s=6){let r=ru(t,s),o=VM(r,n);return GM(o.map(a=>i.map(([c,l])=>[c*Math.cos(a),l,-c*Math.sin(a)])),!0,Math.max(e,360/r+5))}function WM(i,t,e,n,s,r,o=3){let a=[],c=(h,u,d)=>[h*Math.cos(u),d,-h*Math.sin(u)],l=ru(o,2);for(let h=0;h<l;h++){let u=Yt(s,r,h/l),d=Yt(s,r,(h+1)/l);Pi(a,c(t,u,e),c(t,d,e),c(t,d,n),c(t,u,n)),Pi(a,c(t,u,n),c(t,d,n),c(i,d,n),c(i,u,n)),Pi(a,c(i,u,n),c(i,d,n),c(i,d,e),c(i,u,e))}return $p(a,[Math.sin(s),0,Math.cos(s)],c(i,s,e),c(t,s,e),c(t,s,n),c(i,s,n)),$p(a,[-Math.sin(r),0,-Math.cos(r)],c(i,r,e),c(t,r,e),c(t,r,n),c(i,r,n)),Cc(a,40)}function Rc(i,t,e=16,n=6){let s=new Pn(i.map(r=>r.isVector3?r:new k(...r)),!1,"catmullrom",.5);return HM(new os(s,ru(e,4),t,ru(n,4),!1))}function XM(i,t,e,n,s=8,r=0){let o=Math.round(n*s),a=[];for(let c=0;c<=o;c++){let l=r+c/s*se;a.push([i*Math.cos(l),Yt(t,e,c/o),-i*Math.sin(l)])}return a}function su(i,t,e=!1){let n=i/Math.sqrt(3),s=[],r=[];for(let c=0;c<6;c++){let l=c/6*se+Math.PI/6;r.push([n*Math.cos(l),-n*Math.sin(l)])}let o=e?t*.68:t,a=e?.74:1;for(let c=0;c<6;c++){let[l,h]=r[c],[u,d]=r[(c+1)%6];Pi(s,[l,0,h],[u,0,d],[u,o,d],[l,o,h]),e&&Pi(s,[l,o,h],[u,o,d],[u*a,t,d*a],[l*a,t,h*a]),ou(s,[l*a,t,h*a],[u*a,t,d*a],[0,t*.6,0])}return Cc(s,40)}function qM(i,t,e,n){let s=[],r=[],o=se/i;for(let c=0;c<i;c++){let l=c*o;r.push([t,l-.29*o],[e,l-.15*o],[e,l+.15*o],[t,l+.29*o])}let a=([c,l],h)=>[c*Math.cos(l),h,-c*Math.sin(l)];for(let c=0;c<r.length;c++){let l=r[c],h=r[(c+1)%r.length];Pi(s,a(l,0),a(h,0),a(h,n),a(l,n)),ou(s,a(l,n),a(h,n),[0,n,0])}return Cc(s,30)}var au=class{constructor(){this.m=new Map}add(t,e,n=null){return n&&e.applyMatrix4(n),this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e),this}},na=class{constructor(t){this.mats=t,this.root=new Se,this.bags=new Map([[this.root,new au]]),this.spinners=[],this.slides=[]}get B(){return this.bags.get(this.root)}node(t,e=this.root){let n=new Se;return n.name=t,e.add(n),this.bags.set(n,new au),n}bag(t){return this.bags.get(t)}spin(t,e,n){this.spinners.push({name:t.name,axis:e,rate:n})}slide(t,e,n){this.slides.push({name:t.name,axis:e,travel:n})}done(){let{glow:t,glass:e}=this.mats;for(let[n,s]of this.bags)for(let[r,o]of s.m){let a=o.length===1?o[0]:ni(o,!1),c=r===t||r===e,l=eo(a,r,{cast:!c,receive:!c});r===e&&(l.userData.clear=!0),n.add(l)}return this}};function l0(i,t,{y0:e,y1:n,r:s,rc:r=.8*s,n:o=3,lit:a=-1,segs:c=12,ends:l=!0}){let{M:h,glow:u}=t,d=(n-e)/(o-.32),p=.68*d;l&&(i.add(h.black,In([[.5*r,e],[r,e]],c)),i.add(h.black,In([[r,n],[.5*r,n]],c)));for(let f=0;f<o;f++){let x=e+f*d,g=x+p;if(i.add(h.black,In([[r,x],[s,x+.24*p],[s,g-.3*p]],c)),i.add(h.chrome,In([[s,g-.3*p],[r,g]],c)),f<o-1){let m=f===a;i.add(m?u:h.black,In([[r*(m?1.015:1),g],[r*(m?1.015:1),x+d]],c))}}}var Pc={};Pc.jointCap=(i,t,e)=>{let{M:n,glow:s,glass:r}=i,o=new na(i),a=e.r,c=e.w??.5*a,l=e.faces===1?[1]:[1,-1],h=e.screws??5,u=t()*se,d=16;o.B.add(n.graphite,In([[.78*a,-c],[.95*a,-c],[a,-c+.05*a],[a,c-.05*a],[.95*a,c],[.78*a,c]],d,30,0,10),Lr()),l.length===1&&(o.B.add(n.graphite,In([[0,-c],[.78*a,-c]],d),Lr()),o.B.add(n.chrome,In([[0,-c-.06*a],[.2*a,-c-.06*a],[.26*a,-c]],10),Lr())),o.B.add(n.chrome,In([[a,-.035*a],[1.025*a,0],[a,.035*a]],d,30,0,10),Lr());let p=o.node("lens"),f=o.bag(p),x=[[.8*a,c-.01*a],...[0,1,2,3].map(g=>{let m=g/3*Math.PI;return[.6825*a+.1175*a*Math.cos(m),c+.07*a*Math.sin(m)]}),[.565*a,c-.09*a]];for(let g of l){let m=y=>y?no(g>0?Lr():c0(),y):g>0?Lr():c0();o.B.add(n.chrome,In(x,d,65,0,10),m());for(let y=0;y<h;y++){let _=u+(y+.5)/h*se;o.B.add(n.chrome,su(.085*a,.045*a,!1),m(hs(.875*a*Math.cos(_),c,-.875*a*Math.sin(_))))}o.B.add(n.accent,In([[.6*a,c-.08*a],[0,c-.08*a]],d),m()),o.B.add(s,In([[.355*a,c-.072*a],[.305*a,c-.072*a]],d),m()),o.B.add(s,In([[.09*a,c-.072*a],[0,c-.05*a]],10),m()),o.B.add(r,In([[.6*a,c-.05*a],[.3*a,c-.022*a],[0,c-.015*a]],d),m()),f.add(n.black,In([[.25*a,c-.006*a],[.165*a,c-.006*a]],d),m());for(let y=0;y<3;y++){let _=u+y/3*se+.22,M=u+(y+1)/3*se-.22;f.add(n.black,WM(.42*a,.54*a,c-.045*a,c-.012*a,_,M,2),m())}}return o.spin(p,[0,0,1],1),o};Pc.segmentMech=(i,t,e)=>{let{M:n,glow:s}=i,r=new na(i),o=r.B,a=e.len,c=e.r,l=e.r1??.82*c,h=V=>Yt(c,l,Ie(V/a)),u=a*(e.t0??.05),d=a*(e.t1??.95),p=V=>Yt(u,d,V),f=h((u+d)/2),x=e.core?[e.core[0]*a,e.core[1]*a]:null,g=e.coreR??.72*c,m=t()<.5?1:-1,y=()=>(t()-.5)*.06,_=.075*c,M=V=>V>0?Lr():c0(),E=(V,z,F)=>o.add(n.black,In([[0,V],[F*h(V),V],[F*h(z),z],[0,z]],10)),w=(V,z,F,Q,X=!0)=>{o.add(n.graphite,ta((F-z)*f,_,2*Q*f),hs((z+F)/2*f,V,0)),X&&o.add(n.chrome,ta(.035*f,_*.7,1.8*Q*f),hs((F+.0175)*f,V,0))},v=(V,z,F,Q)=>{let X=F/f+.03,Z=X+.13;w(V,-.1,.45,.58,!1);let $=.45*f,at=Q+.08*f;o.add(n.chrome,ea([[.15*f,_*.9,.3*f,Q,V,.57*f],[.15*f,_*.9,.3*f,Q,V,-.57*f]]));let wt=(X+Z)/2*f,J=(Z-X)*f;o.add(n.graphite,ea([[at-$,_,J,($+at)/2,V,wt],[at-$,_,J,($+at)/2,V,-wt]])),o.add(n.chrome,ea([[.03*f,_*.7,J*.85,at+.015*f,V,wt],[.03*f,_*.7,J*.85,at+.015*f,V,-wt]])),o.add(n.chrome,In([[0,-(Z+.03)*f],[.05*c,-(Z+.03)*f],[.05*c,(Z+.03)*f],[0,(Z+.03)*f]],8),no(hs(z,V,0),Lr()))},S=(V,z,F,Q,X,Z=!1)=>{let $=Math.sign(Q);o.add(n.graphite,ta(1.5*X,_,Math.abs(Q-F)),hs(z,V,(F+Q)/2)),o.add(n.chrome,su(.075*c,.04*c),no(hs(z,V,Q),M($))),Z&&o.add(s,ta(.3*X,.45*_,.02*c),hs(z-.5*X,V,Q+$*.01*c))},A=(V,z,F,Q,X=[.18,.76],Z=10,$=n.graphite)=>{let at=new k(...V),wt=new k(...z).sub(at),J=wt.length();wt.normalize();let bt=new ke().setFromUnitVectors(new k(0,1,0),wt),Ot=()=>new he().compose(at,bt,new k(1,1,1)),Ht=.58*J,It=.16*F;o.add($,In([[.5*F,0],[F-It,0],[F,It],[F,Ht-It],[F-It,Ht],[.56*F,Ht],[.56*F,Ht+.55*F],[.36*F,Ht+.65*F]],Z),Ot());for(let St of X)o.add(n.chrome,In([[F,St*Ht-.09*F],[1.09*F,St*Ht],[F,St*Ht+.09*F]],Z),Ot());o.add(n.graphite,ta(.95*F,.36*F,.95*F),no(Ot(),hs(0,-.18*F,0)));let vt=.085*J,yt=J-vt,lt=r.node(Q);r.bag(lt).add(n.chrome,In([[.3*F,Ht-1.4*vt],[.3*F,yt-.45*F],[.5*F,yt-.36*F],[.5*F,yt],[0,yt]],8),Ot()),r.slide(lt,wt.toArray(),vt)},b=(V,z)=>o.add(n.black,Rc(V,z,12,5)),R=(V,z,F,Q,X)=>{let Z=.045*f;o.add(n.graphite,ea([[Z,.08*c,2*F,X,V,z],[X-Q,.08*c,Z,(Q+X)/2,V,z+F-Z/2],[X-Q,.08*c,Z,(Q+X)/2,V,z-F+Z/2]])),o.add(n.chrome,su(.06*c,.03*c),no(hs(X+Z/2,V,z+.45*F*m),zM()))},U=(V,z,F,Q)=>{for(let X=0;X<z;X++){let Z=(X-(z-1)/2)*Q;o.add(X===1?n.gunmetal:n.black,Rc(V.map(([$,at,wt])=>[$+Z,at,wt]),F,8,4))}},Y=(V,z,F,Q,X,Z=!1)=>{let $=Math.sign(F),at=F+$*.07*c;o.add(n.graphite,ea([[X,.07*c,.035*c,V,z,at],[.04*c,.07*c,Math.abs(at-Q),V-X/2,z,(at+Q)/2]])),o.add(n.chrome,su(.055*c,.03*c),no(hs(V+.22*X,z,at+$*.0175*c),M($))),Z&&o.add(s,ta(.05*c,.035*c,.02*c),hs(V-.18*X,z,at+$*.0275*c))},B=(V,z,F,Q,X,Z,$,at,wt,J=0)=>{let bt=$*(Z+1.6)/2,Ot=$*(Z-2)/2,Ht=.06*c,It=r.node(V);It.position.set(z,F,Q),It.rotation.z=J;let vt=r.bag(It);vt.add(at,qM(Z,Ot,bt,Ht),M(X)),vt.add(at,In([[.34*bt,Ht-.005],[.12*bt,Ht+.04*c],[0,Ht+.045*c]],7),M(X)),o.add(n.black,In([[.2*bt,-.18*c],[.2*bt,.005]],8),no(hs(z,F,Q),M(X))),r.spin(It,[0,0,1],wt*X)};if(x){let V=[u+_/2,d-_/2];x[0]-u>.03&&E(u,x[0]-.01,.36),d-x[1]>.03&&E(x[1]+.01,d,.36),w(V[0],-.1,.92,.2),w(V[1],-.1,.92,.2);let z=.12*c,F=.78*f,Q=m*.6*f;A([F,V[0]+_/2,Q],[F,V[1]-_/2,Q],z,"rod"),S(V[0],F,m*.18*f,m*.8*f,z),S(V[1],F,m*.18*f,m*.8*f,z);let X=.07*c,Z=g+.05*c+X,$=-m*.14*f;b([V[0],x[0]-.02*a,(x[0]+x[1])/2,x[1]+.02*a,V[1]].map((wt,J)=>[J===0||J===4?.6*f:Z+(J===2?.01*c:0),wt,$*[.6,.95,1,.95,.6][J]]),X),o.add(s,Rc([[Z-.01*c,p(.1),m*.1*f],[Z-.01*c,p(.9),m*.1*f]],.032*c,1,6));for(let wt of[x[0]+.035*a,x[1]-.035*a])R(wt,-m*.02*f,.28*f,g,Z+X+.03*c);let at=m*.9*f;U([0,.33,.66,1].map((wt,J)=>[[.46,.5,.5,.46][J]*f,p(wt),at]),2,.042*c,.09*c);for(let wt of[.33,.66])Y(.5*f,p(wt),at,m*.8*f,.3*c);B("gear",.55*f,p(.84),-m*.62*f,-m,10,.035*c,n.gunmetal,1.2)}else{E(u,d,.36);let V=.3*c,z=J=>Yt(1.1,.7,J)*f,F=[p(0)+_/2,p(.35+y()),p(.66+y()),p(1)-_/2],Q=J=>z(J)+.26*f;v(F[0],z(0),V,Q(0)),v(F[3],z(1),V,Q(1)),w(F[1],-.1,.38,.58,!1),w(F[2],-.1,.38,.58,!1),o.add(s,Rc([[.6*f,p(.04),0],[.41*f,p(.8),0]],.03*c,1,6)),A([z(0),F[0]+_/2,0],[z(1),F[3]-_/2,0],V,"rod",[.12,.5,.86],12);let X=.07*c;for(let J of[1,-1])b([0,.33,.66,1].map((bt,Ot)=>[Q(bt)+[0,.02,.025,0][Ot]*f,Yt(F[0],F[3],bt),J*(.6+[0,.02,.02,0][Ot]*J*m)*f]),X);R(p(.5),0,.72*f,z(.5)-.05*f,z(.5)+.39*f);let Z=.45*f,$=-m*.82*f,at=.12*c;A([Z,F[3]-_/2,$],[Z,F[1]+_/2,$],at,"rod2",[.18,.76],10,n.gunmetal),S(F[3],Z,-m*.5*f,-m*.97*f,at,!0),S(F[1],Z,-m*.5*f,-m*.97*f,at,!0);let wt=m*.8*f;U([0,.3,.6,.74].map((J,bt)=>[[.48,.54,.54,.48][bt]*f,p(J),wt]),3,.042*c,.088*c);for(let J of[F[1],F[2]])Y(.52*f,J,wt,m*.55*f,.34*c,!0);{let J=p(.84),bt=m*.74*f,Ot=.042*c,Ht=11,It=8;B("gearA",.74*f,J,bt,m,Ht,Ot,n.gunmetal,1);let vt=Ot*(Ht+It)/2,yt=-.3,lt=Math.atan2(Math.cos(yt),Math.sin(yt));B("gearB",.74*f+vt*Math.sin(yt),J+vt*Math.cos(yt),bt,m,It,Ot,n.chrome,-Ht/It,lt+Math.PI+Ht/It*lt-Math.PI/It)}B("gearC",.76*f,p(.18),-m*.74*f,-m,10,.04*c,n.gunmetal,1.3)}return r};Pc.glassRam=(i,t,e)=>{let{M:n,glow:s,glass:r}=i,o=new na(i),a=e.len,c=e.r,l=Math.min(.13*a,.75*c),h=1.2*c;l0(o.B,i,{y0:0,y1:l,r:h,rc:.9*h,n:2,segs:12}),l0(o.B,i,{y0:a-l,y1:a,r:h,rc:.9*h,n:2,segs:12}),o.B.add(r,In([[c,l-.01*a],[c,a-l+.01*a]],18)),o.B.add(n.black,In([[.36*c,.5*l],[.36*c,a-.5*l]],10));let u=l+.015*a,d=a-l-.015*a,p=Ie(Math.round((d-u)/(.4*c)),5,14);o.B.add(n.black,Rc(XM(.66*c,u,d,p,5,t()*se),.085*c,p*5,4));let f=d-u,x=u+.06*f,g=x+.3*f,m=(x+g)/2,y=o.node("sleeve");return o.bag(y).add(n.graphite,In([[.36*c,x],[.43*c,x],[.5*c,x+.06*c],[.5*c,g-.06*c],[.43*c,g],[.36*c,g]],12)),o.bag(y).add(s,In([[.51*c,m-.05*c],[.51*c,m+.05*c]],12)),o.slide(y,[0,1,0],.58*f),o};Pc.ribbedNeck=(i,t,e)=>{let n=new na(i),s=e.n??3;return l0(n.B,i,{y0:0,y1:e.len,r:e.r,rc:.8*e.r,n:s,lit:e.lit??Math.min(1,s-2),segs:12}),n};var Kp=new WeakMap,YM=i=>JSON.stringify(i,(t,e)=>typeof e=="number"?Math.round(e*1e4)/1e4:e);function ZM(i,t,e){let n=Kp.get(t.M);n||Kp.set(t.M,n=new Map);let s=`${i}|${t.glow.uuid}|${t.glass.uuid}|${YM(e)}`,r=n.get(s);if(r)return r;a0=Ie(e.detail??1,.3,1.5);let o;try{o=Pc[i](t,Ci((e.seed??1)*2654435761>>>0),e).done()}finally{a0=1}let a=0,c=0;o.root.traverse(h=>{h.isMesh&&(a+=h.geometry.attributes.position.count/3,c++)}),o.root.updateMatrixWorld(!0);let l=new hi().setFromObject(o.root,!0).getCenter(new k).toArray();return r={root:o.root,spinners:o.spinners,slides:o.slides,tris:Math.round(a),meshes:c,center:l},n.set(s,r),r}function $M(i,t,e,n=1){let s=t.root.clone(!0);s.name=i;let r=[];s.traverse(c=>{c.isMesh&&c.userData.clear&&r.push(c)});let o=t.spinners.map(c=>{let l=s.getObjectByName(c.name);return{obj:l,axis:[...c.axis],rate:c.rate*n,rest:l.quaternion.clone(),ax:new k(...c.axis)}}),a=t.slides.map(c=>{let l=s.getObjectByName(c.name);return{obj:l,axis:[...c.axis],travel:c.travel,rest:l.position.clone(),ax:new k(...c.axis)}});return s.userData={kind:i,r:e.r,len:e.len??0,tris:t.tris,meshes:t.meshes,center:[...t.center],spinners:o,slides:a,clear:r},s}function jp(i,t,e,n){return $M(i,ZM(i,t,e),e,n)}function ia(i,{r:t=.32,w:e=null,seed:n=1,detail:s=1,faces:r=2,screws:o=5,rate:a=1}={}){return jp("jointCap",i,{r:t,w:e??.5*t,seed:n,detail:s,faces:r,screws:o},a)}function Ic(i,{len:t=.15,r:e=.19,n=3,seed:s=1,detail:r=1,lit:o=null}={}){return jp("ribbedNeck",i,{len:t,r:e,n,seed:s,detail:r,lit:o??Math.min(1,n-2)})}var QE=new ke;var Uc=1,Ur=(i,t=6)=>Math.max(t,Math.round(i*Uc)),$e=(i,t,e)=>new he().makeTranslation(i,t,e),cm=i=>new he().makeRotationX(i),lu=i=>new he().makeRotationY(i),lm=i=>new he().makeRotationZ(i),yi=(...i)=>i.reduce((t,e)=>t.multiply(e),new he),Dr=()=>lm(-Math.PI/2),hm=()=>lm(Math.PI/2),Qp=()=>cm(Math.PI/2),KM=()=>new he().set(0,1,0,0,0,0,-1,0,-1,0,0,0,0,0,0,1),h0=()=>cm(Math.PI/2);function um(i,t=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,r=s/3,o=new Float64Array(r*3),a=new Float64Array(r*3);for(let f=0;f<r;f++){let x=f*9,g=n[x+3],m=n[x+4],y=n[x+5],_=n[x+6]-g,M=n[x+7]-m,E=n[x+8]-y,w=n[x]-g,v=n[x+1]-m,S=n[x+2]-y,A=M*S-E*v,b=E*w-_*S,R=_*v-M*w,U=Math.hypot(A,b,R);o[f*3]=A,o[f*3+1]=b,o[f*3+2]=R,U>0&&(a[f*3]=A/U,a[f*3+1]=b/U,a[f*3+2]=R/U)}let c=1e5,l=new Map,h=new Array(s);for(let f=0;f<s;f++){let x=`${Math.round(n[f*3]*c)},${Math.round(n[f*3+1]*c)},${Math.round(n[f*3+2]*c)}`;h[f]=x;let g=l.get(x);g?g.push(f/3|0):l.set(x,[f/3|0])}let u=Math.cos(t*Ae),d=new Float32Array(s*3);for(let f=0;f<s;f++){let x=f/3|0,g=a[x*3],m=a[x*3+1],y=a[x*3+2],_=0,M=0,E=0;for(let v of l.get(h[f]))g*a[v*3]+m*a[v*3+1]+y*a[v*3+2]>=u&&(_+=o[v*3],M+=o[v*3+1],E+=o[v*3+2]);let w=Math.hypot(_,M,E)||1;d[f*3]=_/w,d[f*3+1]=M/w,d[f*3+2]=E/w}let p=new He;return p.setAttribute("position",new Tn(new Float32Array(n),3)),p.setAttribute("normal",new Tn(d,3)),p}function hu(i){let t=i.index?i.toNonIndexed():i,e=new He;return e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),e}function u0(i,t,e,n){let s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=n[0]-t[0],c=n[1]-t[1],l=n[2]-t[2],h=r*l-o*c,u=o*a-s*l,d=s*c-r*a;h*h+u*u+d*d<1e-18||i.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2])}var zs=(i,t,e,n,s)=>{u0(i,t,e,n),u0(i,t,n,s)};function p0(i,t){let e=new He;return e.setAttribute("position",new _e(i,3)),um(e,t)}function vi(i,{bottom:t=!1,topOnly:e=!1}={}){let n=[];for(let[s,r,o,a,c,l]of i){let h=a-s/2,u=a+s/2,d=c-r/2,p=c+r/2,f=l-o/2,x=l+o/2;zs(n,[h,p,x],[u,p,x],[u,p,f],[h,p,f]),!e&&(zs(n,[u,d,x],[u,d,f],[u,p,f],[u,p,x]),zs(n,[h,d,f],[h,d,x],[h,p,x],[h,p,f]),zs(n,[h,d,x],[u,d,x],[u,p,x],[h,p,x]),zs(n,[u,d,f],[h,d,f],[h,p,f],[u,p,f]),t&&zs(n,[h,d,f],[u,d,f],[u,d,x],[h,d,x]))}return p0(n,30)}function m0(i,t=!0,e=30){let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let o=i[r],a=i[(r+1)%s];for(let c=0;c<o.length-1;c++)zs(n,o[c],a[c],a[c+1],o[c+1])}return p0(n,e)}var dm=(i,t=0)=>Array.from({length:i},(e,n)=>t+n/i*se);function g0(i,t,e=30){return m0(i.map((n,s)=>t(n,s).map(([r,o])=>[r*Math.cos(n),o,-r*Math.sin(n)])),!0,e)}var Ke=(i,t=16,e=30)=>g0(dm(Ur(t,6)),()=>i,e),tm=(i,t,e,n)=>[[e,n-t],[i+.045,n-t],[i+.045,n-t+.02],[i,n-.02],[i,n+.02],[i+.045,n+t-.02],[i+.045,n+t],[e,n+t]];function uu(i,t,e=16,n=6,s=!1){let r=new Pn(i.map(o=>o.isVector3?o:new k(...o)),s,"catmullrom",.5);return hu(new os(r,Ur(e,6),t,Ur(n,4),s))}function fm(i,t,e,n,s=10,{endPitch:r=0,phase:o=0}={}){let a=Math.round(n*s),c=[];for(let f=0;f<a;f++){let x=(f+.5)/s;c.push(r>0?Ri(Math.min(x,n-x)/.9):1)}let l=e-t,h=c.reduce((f,x)=>f+x,0),u=r>0?r+(l*s-a*r)/h:l/n,d=[[t,i*Math.cos(o),i*Math.sin(o)]],p=t;for(let f=0;f<a;f++){p+=(r>0?r+(u-r)*c[f]:u)/s;let x=o+(f+1)/s*se;d.push([p,i*Math.cos(x),i*Math.sin(x)])}return d}var Ii=(i,t,e=0,n=0)=>[e+i*Math.cos(t),n+i*Math.sin(t)],io=(i,t,e=0)=>[i*Math.cos(t),e,-i*Math.sin(t)],Li=(i,t=16,e=0,n=0,s=0)=>{let r=Ur(t,6);return Array.from({length:r},(o,a)=>Ii(i,s+a/r*se,e,n))};function Dc(i,t,e,n=2,s=0,r=0){let o=[],a=[[i/2-e,t/2-e,0],[-i/2+e,t/2-e,.5],[-i/2+e,-t/2+e,1],[i/2-e,-t/2+e,1.5]];for(let[c,l,h]of a)for(let u=0;u<=n;u++)o.push(Ii(e,(h+.5*u/n)*Math.PI,s+c,r+l));return o}function em(i){let t=0;for(let e=0;e<i.length;e++){let[n,s]=i[e],[r,o]=i[(e+1)%i.length];t+=n*o-r*s}return t}function nm(i){let t=[];for(let e of i){let n=t[t.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>1e-7)&&t.push(e)}for(;t.length>2&&Math.hypot(t[0][0]-t[t.length-1][0],t[0][1]-t[t.length-1][1])<1e-7;)t.pop();return t}function pm(i){let t=[...i].sort((r,o)=>r[0]-o[0]||r[1]-o[1]),e=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[];for(let r of t){for(;n.length>=2&&e(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}let s=[];for(let r=t.length-1;r>=0;r--){let o=t[r];for(;s.length>=2&&e(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return n.slice(0,-1).concat(s.slice(0,-1))}function mm(i,t,e,n,s=3){let r=[],o=Ur(s,2);for(let c=0;c<=o;c++)r.push(Ii(t,Yt(e,n,c/o)));let a=Math.max(1,Math.round(o*i/t));for(let c=0;c<=a;c++)r.push(Ii(i,Yt(n,e,c/a)));return r}function JM(i,t,e,n,s=6){let r=Math.asin(Ie((n-t)/e,-1,1)),o=Ur(s,4),a=Array.from({length:o+1},(c,l)=>Ii(e,-r-l/o*(Math.PI-2*r),0,n));return[[-i,0],[i,0],[i,t],...a,[-i,t]]}function im(i,t){let e=i.length;return i.map((n,s)=>{let r=i[(s-1+e)%e],o=i[(s+1)%e],a=n[0]-r[0],c=n[1]-r[1],l=o[0]-n[0],h=o[1]-n[1],u=Math.hypot(a,c)||1,d=Math.hypot(l,h)||1,p=-c/u,f=a/u,x=-h/d,g=l/d,m=p+x,y=f+g,_=Math.hypot(m,y);_<1e-9?(m=p,y=f):(m/=_,y/=_);let M=t/Math.max(.35,m*p+y*f);return[n[0]+m*M,n[1]+y*M]})}function sm(i,t,e,n){let s=a=>a.map(([c,l])=>new Bt(c,l)),r=t.flat(),o=gi.triangulateShape(s(t[0]),t.slice(1).map(s));for(let[a,c,l]of o){let h=r[a],u=r[c],d=r[l],p=(u[0]-h[0])*(d[1]-h[1])-(u[1]-h[1])*(d[0]-h[0])>0,[f,x,g]=p===n?[h,u,d]:[h,d,u];u0(i,[f[0],e,-f[1]],[x[0],e,-x[1]],[g[0],e,-g[1]])}}function _i(i,t=[],e=.1,{bevel:n=0,back:s=0,holeBevel:r=!0,bottom:o=!0,deg:a=30}={}){i=nm(i),em(i)<0&&i.reverse(),t=t.map(nm).map(x=>em(x)>0?x.reverse():x);let c=[i,...t],l=x=>x===0||r?n:0,h=x=>x===0||r?s:0,u=c.map((x,g)=>l(g)>0?im(x,l(g)):x),d=c.map((x,g)=>h(g)>0?im(x,h(g)):x),p=(x,g)=>[x[0],g,-x[1]],f=[];return c.forEach((x,g)=>{let m=h(g),y=e-l(g);for(let _=0;_<x.length;_++){let M=(_+1)%x.length;zs(f,p(x[_],m),p(x[M],m),p(x[M],y),p(x[_],y)),l(g)>0&&zs(f,p(x[_],y),p(x[M],y),p(u[g][M],e),p(u[g][_],e)),h(g)>0&&zs(f,p(d[g][_],0),p(d[g][M],0),p(x[M],m),p(x[_],m))}}),sm(f,u,e,!0),o&&sm(f,d,0,!1),p0(f,a)}var Nr=.8,Fc=1;function Nc(i,t,{internal:e=!1,phase:n=0}={}){let s=t*i/2,r=s*Math.cos(20*Ae),o=e?s-Nr*t:s+Nr*t,a=e?s+Fc*t:s-Fc*t,c=Math.tan(20*Ae)-20*Ae,l=p=>{let f=Math.acos(r/Math.max(p,r));return Math.PI/(2*i)+c-(Math.tan(f)-f)},h=(e?.14:.04)*t,u=p=>(e?Math.PI/i-l(p):l(p))-h/p,d=[];for(let p=0;p<i;p++){let f=n+p/i*se;d.push(Ii(a,f-u(a)),Ii(o,f-u(o)),Ii(o,f+u(o)),Ii(a,f+u(a)))}return d}var d0=(i,t,e,n)=>n+Math.PI+i/e*(n-t)-Math.PI/e,jM=(i,t,e,n)=>n+i/e*(t-n)-Math.PI/e;function f0(i,t,e,n,{style:s="holes",n:r=4,bore:o=.1,hub:a=.22,shaft:c=.06,lift:l=0,mat:h,hubMat:u,phase:d=0,bottom:p=!0}={}){let f=e*(t/2-Fc),x=Math.min(.028,.28*e,n*.22),g=[Li(o,8)],m=a+.02,y=f-Math.max(.9*e,.05);if(s!=="solid"&&r>0&&y-m>.1){let M=(m+y)/2;if(s==="spokes"){let E=Math.min(.6,.11/M);for(let w=0;w<r;w++)g.push(mm(m+.01,y,d+w/r*se+E/2,d+(w+1)/r*se-E/2,2))}else{let E=Math.min((y-m)*.36,Math.PI*M/r*.55);for(let w=0;w<r;w++)g.push(Li(E,8,...Ii(M,d+(w+.5)/r*se)))}}i.add(h,_i(Nc(t,e,{phase:d}),g,n,{bevel:x,holeBevel:!1,bottom:p}));let _=n+.045;i.add(u,Ke([[a,n-.005],[a-.03,_],[c,_],[c,_+.05],[c-.016,_+.066],[0,_+.066]],8)),l>0&&i.add(u,Ke([[c,-l],[c,0]],6))}function Bc(i,t,{top:e=30,bot:n=0,hole:s=0,k:r=1,bottom:o=!0}={}){let a=i/Math.sqrt(3),c=i/2*.97,l=Math.tan(e*Ae),h=Math.tan(n*Ae),u=[];for(let d=0;d<6;d++){let p=Ii(a,d/6*se),f=Ii(a,(d+1)/6*se);for(let x=0;x<r;x++){let g=Yt(p[0],f[0],x/r),m=Yt(p[1],f[1],x/r),y=Math.hypot(g,m),_=g/y,M=-m/y,E=n?Math.max(0,y-c)*h:0,w=t-(e?Math.max(0,y-c)*l:0),v=n?Math.min(c,y):y,S=e?Math.min(c,y):y,A=[[g,E,-m],[g,w,-m],[S*_,t,S*M],[s*_,t,s*M]],b=o?[[s*_,0,s*M],[v*_,0,v*M],...A]:A;s&&o&&b.push([s*_,0,s*M]),u.push(b)}}return m0(u,!0,24)}function QM(i=1,t=1.1,{sock:e=.5,depth:n=.5}={}){let s=e*i*Math.cos(Math.PI/6),r=.1*i,o=Math.PI/3;return g0(dm(12),a=>{let c=s/Math.cos((a%o+o)%o-o/2);return[[i,0],[i,t-r],[i-r,t],[c,t],[0,t-n*t]]},40)}function tw(i=1,t=.7,{arm:e=.12,len:n=.54,depth:s=.55}={}){let r=Math.atan2(e,n),o=Math.PI/4,a=[0,1,2,3].flatMap(l=>[0,r,o,Math.PI/2-r].map(h=>h+l*Math.PI/2)),c=l=>{let h=l%(Math.PI/2);return h>o&&(h=Math.PI/2-h),h<=r+1e-6?n/Math.cos(h):e/Math.sin(h)};return g0(a,l=>{let h=c(l)*i;return[[i,0],[.9*i,.72*t],[h,t-.05*t],[0,t-s*t]]},50)}var bs=(i,t)=>Bc(i,t,{top:30,bottom:!1}),cu=class{constructor(){this.m=new Map}add(t,e,n=null){return n&&e.applyMatrix4(n),this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e),this}},$n=class{constructor(t){this.mats=t,this.root=new Se,this.bags=new Map([[this.root,new cu]]),this.spinners=[],this.slides=[],this.feet=[]}get B(){return this.bags.get(this.root)}node(t,e=this.root){let n=new Se;return n.name=t,e.add(n),this.bags.set(n,new cu),n}bag(t){return this.bags.get(t)}spin(t,e,n){this.spinners.push({name:t.name,axis:e,rate:n})}slide(t,e,n){this.slides.push({name:t.name,axis:e,travel:n})}done(){let{glow:t,glass:e}=this.mats;for(let[n,s]of this.bags)for(let[r,o]of s.m){let a=o.length===1?o[0]:ni(o,!1),c=r===t||r===e,l=eo(a,r,{cast:!c,receive:!c});r===e&&(l.userData.clear=!0),n.add(l)}return this}};function x0(i,t,e,n){i.add(t,Ke([[e*.78,-n],[e,-n+.14],[e,.02]],6))}var ii={};ii.hexBolt=(i,t)=>{let{M:e}=i,n=new $n(i),s=t()<.35?e.graphite:e.chrome;return n.B.add(e.chrome,Ke([[1,0],[1,.1],[.55,.16]],12,40)),n.B.add(s,Bc(1.3,.52,{top:30,bottom:!1}),$e(0,.14,0)),x0(n.B,s,.4,1.1),n};ii.capScrew=(i,t)=>{let{M:e}=i,n=new $n(i),s=t()<.55?e.graphite:e.chrome;return n.B.add(s,QM(1,.95)),x0(n.B,s,.6,1.2),n};ii.panScrew=(i,t)=>{let{M:e}=i,n=new $n(i),s=t()<.75?e.chrome:e.graphite;return n.B.add(s,tw(1,.7)),x0(n.B,s,.5,1.1),n};ii.spurGear=(i,t,{lift:e=.22}={})=>{let{M:n}=i,s=new $n(i),r=10+Math.floor(t()*5),o=2/(r+2*Nr),a=t()<.45,c=s.node("spin0");return c.position.y=e,f0(s.bag(c),r,o,.2,{style:["solid","spokes","holes"][Math.floor(t()*3)],n:4,bore:.09,hub:.22,shaft:.07,lift:e,mat:a?n.chrome:n.gunmetal,hubMat:n.chrome}),s.B.add(n.black,Ke([[.24,0],[.24,.05],[.2,.07],[.09,.07]],10)),s.spin(c,[0,1,0],1),s};ii.gearPair=(i,t)=>{let{M:e}=i,n=new $n(i),s=[[18,10],[16,10],[16,11],[16,12],[15,10],[17,11]],[r,o]=s[Math.floor(t()*s.length)],a=.08,c=2*(1-a)/(r+o+2*Nr),l=c*(r+2*Nr)/2,h=c*(o+2*Nr)/2,u=-(1-a)+l,d=u+c*(r+o)/2,p=.15,f=.11;n.B.add(e.black,_i(pm([...Li(l+a*.75,14,u,0),...Li(h+a*.75,10,d,0)]),[],.07,{bevel:.02,bottom:!1}));let x=(u+l+d-h)/2;for(let _ of[1,-1])n.B.add(e.chrome,bs(.07,.03),$e(x,.07,_*Math.min(l,h)*1.02));let g=t()<.5,m=n.node("spin0");m.position.set(u,f,0),f0(n.bag(m),r,c,p,{style:t()<.5?"spokes":"holes",n:4,bore:.07,hub:.17,shaft:.06,lift:f-.07,mat:g?e.chrome:e.gunmetal,hubMat:e.chrome});let y=n.node("spin1");return y.position.set(d,f,0),y.rotation.y=d0(r,0,o,0),f0(n.bag(y),o,c,p,{style:"solid",bore:.055,hub:.12,shaft:.048,lift:f-.07,mat:g?e.gunmetal:e.chrome,hubMat:g?e.gunmetal:e.chrome}),n.spin(m,[0,1,0],1),n.spin(y,[0,1,0],-r/o),n.feet=[[u,0],[d,0]],n};ii.planetary=(i,t)=>{let{M:e,glow:n}=i,s=new $n(i),[r,o]=t()<.6?[12,9]:[15,9],a=r+2*o,c=1/(a/2+Fc+2.6),l=c*(r+o)/2,h=.18,u=c*(a/2+Fc),d=Math.min(.026,.26*c),p=d0(r,0,o,0),f=jM(o,p,a,0);s.B.add(e.graphite,_i(Li(1,16),[Nc(a,c,{internal:!0,phase:f})],h+.06,{bevel:.03,holeBevel:!1,bottom:!1}));let x=(u+1)/2,g=Math.min(.09,(1-u)*.62);for(let w=0;w<6;w++)s.B.add(e.graphite,bs(g,g*.45),$e(...io(x,(w+.5)/6*se+f,h+.06)));let m=s.node("sun");m.position.y=.07,s.bag(m).add(e.chrome,_i(Nc(r,c),[],h,{bevel:d,bottom:!1})),s.bag(m).add(e.chrome,Ke([[.06,h],[.06,h+.09],[.045,h+.105],[0,h+.105]],8)),s.bag(m).add(e.chrome,Bc(.15,.04,{hole:.06,bottom:!1}),$e(0,h+.02,0));let y=r/(r+a),_=s.node("carrier");_.position.y=.03;let M=s.bag(_),E=Math.min(c*(a/2-Nr)-.02,l+c*o*.4);M.add(e.gunmetal,Ke([[E,0],[E,.03],[E-.012,.04],[.07,.04]],16)),s.B.add(n,Ke([[l+.014,.072],[l-.014,.072]],16));for(let w=0;w<3;w++){let v=w/3*se,S=s.node(`planet${w}`,_);S.position.set(...io(l,v,.04)),S.rotation.y=d0(r,0,o,v),s.bag(S).add(e.gunmetal,_i(Nc(o,c),[],h,{bevel:d,bottom:!1})),M.add(e.gunmetal,Ke([[.046,.04],[.046,h+.1],[.032,h+.115],[0,h+.115]],6),$e(...io(l,v,0))),s.spin(S,[0,1,0],-(1-y)*(r/o))}return s.spin(m,[0,1,0],1),s.spin(_,[0,1,0],y),s.feet=[0,1,2].map(w=>io(.82,(w+.25)/3*se)).map(([w,,v])=>[w,v]),s};function gm(i,t,e,{w:n=.5,sweep:s=.3,pitch:r=[38,24],y:o=0,camber:a=.02,thick:c=.02,phase:l=0}={}){let h=[];for(let u=0;u<i;u++){let d=l+u/i*se;h.push(um(Zp((p,f)=>{let x=Yt(t,e,f),g=Yt(n,n*.78,f),m=d+s*f+(p-.5)*g,y=Yt(r[0],r[1],f)*Ae,_=o+(p-.5)*g*x*Math.tan(y)+a*Math.sin(Math.PI*p);return new k(x*Math.cos(m),_,-x*Math.sin(m))},{u:[0,1,2],v:[0,1,Uc<1?2:3],thick:c}),35))}return ni(h,!1)}ii.rotor=(i,t)=>{let{M:e,glow:n}=i,s=new $n(i);s.B.add(e.black,Ke([[1,0],[1,.27],[.975,.3],[.915,.3],[.9,.285],[.9,.06],[0,.06]],20)),s.B.add(n,Ke([[.8,.066],[.36,.066]],20)),s.B.add(n,Ke([[.892,.235],[.892,.255],[.88,.255]],20));let r=[];for(let u=0;u<5;u++)r.push(vi([[.48,.045,.035,.6,.085,0]]).applyMatrix4(lu(u/5*se+.2)));s.B.add(e.black,ni(r,!1)),s.B.add(e.black,Ke([[.16,.06],[.16,.1],[.14,.12],[0,.12]],10));let o=s.node("spin0"),a=s.bag(o),c=7+Math.floor(t()*3);a.add(e.graphite,gm(c,.2,.76,{w:.48,sweep:.22,pitch:[40,26],y:.185,camber:.012,thick:.022}));let l=24,h=2*.875/(l+2*Nr);return a.add(e.graphite,_i(Nc(l,h),[Li(.74,16)],.11,{bevel:.02,holeBevel:!1,bottom:!1}),$e(0,.13,0)),a.add(e.chrome,Ke([[.22,.13],[.22,.21],[.19,.24],[.12,.26],[.1,.275],[0,.275]],12)),a.add(e.chrome,bs(.13,.03),$e(0,.272,0)),s.spin(o,[0,1,0],1),s.feet=[0,1,2].map(u=>io(.72,(u+.5)/3*se)).map(([u,,d])=>[u,d]),s};ii.glowCoil=(i,t)=>{let{M:e,glow:n,glass:s}=i,r=new $n(i),o=.37;for(let l of[1,-1])r.B.add(e.black,_i(JM(.43,o-.06,.335,o),[],.15,{bevel:.018,bottom:!1}),yi($e(l*.62-.075,0,0),KM())),r.B.add(e.chrome,bs(.08,.04),$e(l*.62,o-.06,l*.38));let a=[[0,0],[.31,0],[.33,.02],[.33,.2],[.31,.22],[.15,.22],[.13,.25],[0,.25]];for(let l of[1,-1]){let h=u=>yi($e(l*.58,o,0),l>0?Dr():hm(),u||new he);r.B.add(e.chrome,Ke(a,12),h());for(let u=0;u<2;u++)r.B.add(e.chrome,bs(.07,.035),h($e(...io(.225,u*Math.PI+Math.PI/2,.22))))}r.B.add(s,Ke([[.245,-.58],[.245,.58]],14),yi($e(0,o,0),Dr())),r.B.add(s,Ke([[.215,.58],[.215,-.58]],14),yi($e(0,o,0),Dr())),r.B.add(e.chrome,Ke([[.032,-.6],[.032,.6]],6),yi($e(0,o,0),Dr()));let c=r.node("spin0");return c.position.y=o,r.bag(c).add(n,uu(fm(.15,-.54,.54,4.5,12),.038,54,5)),r.spin(c,[1,0,0],1),r.feet=[[-.62,0],[.62,0]],r};ii.spring=(i,t)=>{let{M:e,glow:n}=i,s=new $n(i),r=.33,o=.042,a=6;s.B.add(e.chrome,uu(fm(.21,-.58,.58,a,8,{endPitch:o*2.15}),o,a*8,4),$e(0,r,0)),s.B.add(n,Ke([[.065,-.66],[.065,.66]],8),yi($e(0,r,0),Dr()));let c=[[.07,0],[.275,0],[.275,.07],[.17,.09],[.17,.21],[.07,.23]];for(let l of[1,-1])s.B.add(e.chrome,Ke(c,8),yi($e(l*.6,r,0),l>0?Dr():hm())),s.B.add(e.black,vi([[.12,r-.12,.34,l*.72,(r-.12)/2,0]]));return s.feet=[[-.72,0],[.72,0]],s};ii.piston=(i,t)=>{let{M:e}=i,n=new $n(i),s=.27,r=c=>yi($e(0,s,0),Dr(),c||new he);n.B.add(e.graphite,Ke([[.19,-.61],[.19,.19]],12),r()),n.B.add(e.graphite,Ke([[0,-.76],[.21,-.76],[.235,-.735],[.235,-.625],[.215,-.6],[.19,-.6]],12),r()),n.B.add(e.graphite,Ke([[.19,.18],[.235,.2],[.235,.29],[.215,.31],[.09,.31],[.072,.325]],12),r());for(let c of[-.42,-.12])n.B.add(e.chrome,Ke([[.19,c-.03],[.205,c-.02],[.205,c+.02],[.19,c+.03]],12),r());let o=n.node("rod"),a=n.bag(o);a.add(e.chrome,Ke([[.068,.3],[.068,.79],[.095,.79],[.095,.85],[.085,.86],[0,.86]],10),r()),a.add(e.chrome,_i([...Array.from({length:6},(c,l)=>Ii(.1,-Math.PI/2+l/5*Math.PI,.93,0)),[.83,.1],[.83,-.1]],[Li(.035,6,.93,0)],.08,{bevel:.014,back:.014,holeBevel:!1}),yi($e(0,s,-.04),h0())),a.add(e.chrome,Ke([[0,-.085],[.03,-.075],[.03,.075],[0,.085]],8),yi($e(.93,s,0),Qp())),n.slide(o,[1,0,0],.16),n.B.add(e.graphite,_i([...Array.from({length:6},(c,l)=>Ii(.1,Math.PI/2+l/5*Math.PI,-.86,0)),[-.76,-.1],[-.76,.1]],[Li(.035,6,-.86,0)],.08,{bevel:.014,back:.014,holeBevel:!1}),yi($e(0,s,-.04),h0()));for(let c of[-.075,.075]){let l=[[-.98,0],[-.74,0],[-.74,.06],...Array.from({length:6},(h,u)=>Ii(.11,u/5*Math.PI,-.86,s))];n.B.add(e.black,_i(l,[Li(.035,6,-.86,s)],.035,{bevel:.01,holeBevel:!1,bottom:!1}),yi($e(0,0,c+(c>0?0:-.035)),h0()))}n.B.add(e.chrome,Ke([[0,-.14],[.03,-.13],[.03,.13],[0,.14]],8),yi($e(-.86,s,0),Qp()));for(let[c,l]of[[-.68,1],[.245,-1]])n.B.add(e.chrome,bs(.09,.05),$e(c,s+.235,0)),n.B.add(e.black,uu([[c,s+.28,0],[c,s+.36,0],[c+l*.06,s+.41,.03],[c+l*.2,s+.43,.08]],.034,8,5)),n.B.add(e.chrome,Ke([[0,0],[.046,.01],[.046,.06],[.036,.075],[0,.075]],6),yi($e(c+l*.2,s+.43,.08),lu(l>0?-.36:Math.PI+.36),Dr()));return n.feet=[[-.86,0],[.245,0]],n};ii.hose=(i,t)=>{let{M:e}=i,n=new $n(i),s=(t()-.5)*.7,r=.5+t()*.22;for(let l of[-.72,.72])n.B.add(e.chrome,Bc(.2,.09,{top:30,bottom:!1}),$e(l,0,0)),n.B.add(e.chrome,Ke([[.085,.09],[.098,.1],[.098,.2],[.085,.225],[.07,.225]],8),$e(l,0,0));let o=[[-.72,.19,0],[-.72,.3,0],[-.68,.42*r/.6,s*.3],[-.45,r,s*.85],[0,r+.02,s],[.45,r,s*.85],[.68,.42*r/.6,s*.3],[.72,.3,0],[.72,.19,0]],a=new Pn(o.map(l=>new k(...l))),c=Math.round(10*Math.sqrt(Uc));return n.B.add(e.rubber,hu(Ac(o,.07,{ribs:c/a.getLength(),depth:.18,seg:c*4,radial:Ur(5,4)}))),n};ii.cables=(i,t)=>{let{M:e,glow:n}=i,s=new $n(i),r=3+Math.floor(t()*2),o=Math.floor(t()*r),a=(t()-.5)*.6,c=new Pn([[-.7,.07,0],[-.4,.1,a*.4],[0,.14,a],[.4,.1,a*.5],[.7,.07,0]].map(u=>new k(...u))),l=.088;for(let u=0;u<r;u++){let d=(u-(r-1)/2)*l,p=[];for(let f=0;f<=6;f++){let x=f/6,g=c.getPointAt(x),m=c.getTangentAt(x);p.push(g.addScaledVector(new k(-m.z,0,m.x).normalize(),d))}s.B.add(u===o?n:e.black,uu(p,.038,10,4))}let h=r*l+.06;for(let u of[1,-1])s.B.add(e.black,vi([[.2,.15,h,u*.82,.075,0]])),s.B.add(n,vi([[.04,.02,.04,u*.86,.16,h*.3]],{topOnly:!1}));for(let u of[.3,.7]){let d=c.getPointAt(u),p=c.getTangentAt(u),f=Math.atan2(-p.z,p.x),x=d.y+.06,g=yi($e(d.x,0,d.z),lu(f+Math.PI/2));s.B.add(e.graphite,vi([[h+.04,.03,.05,0,x-.015,0],[.025,x-.03,.05,-(h/2+.008),(x-.03)/2,0],[.025,x-.03,.05,h/2+.008,(x-.03)/2,0],[.11,.02,.09,h/2+.07,.01,0]]).applyMatrix4(g)),s.B.add(e.chrome,bs(.05,.02).applyMatrix4(yi(g,$e(h/2+.08,.02,0))))}return s};ii.board=(i,t,{lift:e=.14}={})=>{let{M:n,glow:s}=i,r=new $n(i),o=1.48,a=1,c=.05,l=[[o/2-.09,a/2-.09],[-o/2+.09,a/2-.09],[-o/2+.09,-a/2+.09],[o/2-.09,-a/2+.09]];r.B.add(n.pcb,_i(Dc(o,a,.07,2),l.map(([_,M])=>Li(.035,4,_,M,Math.PI/4)),c,{bevel:.01,holeBevel:!1}),$e(0,e,0));let h=e+c;r.B.add(n.chrome,vi(l.map(([_,M])=>[.06,e,.06,_,e/2,-M])));for(let[_,M]of l)r.B.add(n.chrome,bs(.09,.03),$e(_,h,-M));let u=-.2+t()*.1,d=-.05;r.B.add(n.black,_i(Dc(.4,.4,.03,1),[],.06,{bevel:.016,bottom:!1}),$e(u,h,d));let p=[];for(let _=0;_<4;_++)for(let M=0;M<4;M++){let E=(M-1.5)*.08,[w,,v]=new k(.225,0,E).applyAxisAngle(new k(0,1,0),_*Math.PI/2).toArray();p.push(_%2?[.026,.016,.06,u+w,h+.012,d+v]:[.06,.016,.026,u+w,h+.012,d+v])}let f=.36,x=.22;for(let _ of[1,-1])for(let M=0;M<3;M++)p.push([.03,.014,.04,f-.07+M*.07,h+.01,x+_*.085]);r.B.add(n.chrome,vi(p)),t()<.5&&r.B.add(n.black,vi([[.34,.03,.34,u,h+.075,d],...Array.from({length:5},(_,M)=>[.026,.09,.32,u-.13+M*.065,h+.135,d])])),r.B.add(n.black,_i(Dc(.26,.14,.012,1),[],.045,{bevel:.012,bottom:!1}),$e(f,h,x));for(let[_,M]of[[.42,-.25],[.6,-.08]])r.B.add(n.black,Ke([[.075,0],[.075,.19],[.066,.2],[0,.2]],8),$e(_,h,M)),r.B.add(n.chrome,vi([[.1,.004,.014,_,h+.2,M],[.014,.004,.1,_,h+.2,M]],{topOnly:!0}));let g=[],m=[];for(let _=0;_<4;_++){let M=.12+_%2*.14,E=-.36+Math.floor(_/2)*.09;g.push([.05,.03,.035,M,h+.015,E]);for(let w of[1,-1])m.push([.016,.032,.037,M+w*.032,h+.016,E])}r.B.add(n.black,vi(g)),r.B.add(n.chrome,vi(m)),r.B.add(s,vi(Array.from({length:4},(_,M)=>[.045,.025,.03,-.62+M*.07,h+.0125,.4]))),r.B.add(n.black,vi([[.07,.06,.4,-.6,h+.03,.02]])),r.B.add(n.chrome,vi(Array.from({length:5},(_,M)=>[.02,.1,.02,-.6,h+.08,-.14+M*.07])));let y=[];for(let _=0;_<4;_++)y.push([u-.26+.54,.004,.012,(u-.26-.54)/2,h+.002,d-.09+_*.06]);for(let _=0;_<3;_++)y.push([.012,.004,.18,u-.06+_*.06,h+.002,d+.32]);return r.B.add(n.accent,vi(y,{topOnly:!0})),r.feet=l.map(([_,M])=>[_,-M]),r};ii.motor=(i,t)=>{let{M:e}=i,n=new $n(i),s=-.47,r=.5,o=.12,a=.25,c=.06;n.B.add(e.black,_i(Dc(1.86,.84,.1,2),[],c,{bevel:.016,bottom:!1}));for(let[y,_]of[[-.85,.34],[.85,-.34]])n.B.add(e.chrome,bs(.07,.03),$e(y,c,_));let l=[[.33,c],[.345,c+.03],[.345,.14],[.41,.15],[.41,.19],[.345,.2],[.345,.23],[.41,.24],[.41,.28],[.345,.29],[.345,.43],[.36,.45],[.36,.64],[.345,.66],[.345,.7],[.32,.72]];n.B.add(e.graphite,Ke(l,14),$e(s,0,0)),n.B.add(e.accent,Ke([[.362,.535],[.362,.55]],14),$e(s,0,0));let h=Array.from({length:4},(y,_)=>mm(.14,.25,_/4*se+.2,(_+1)/4*se-.2,3));n.B.add(e.graphite,_i(Li(.32,16),h,.05,{bevel:.014,holeBevel:!1,bottom:!1}),$e(s,.72,0)),n.B.add(e.black,Ke([[.32,.72],[0,.72]],8),$e(s,0,0)),n.B.add(e.chrome,Ke([[.1,.77],[.1,.8],[.085,.815],[0,.815]],10),$e(s,0,0));for(let y of[Math.PI/4,5*Math.PI/4])n.B.add(e.chrome,bs(.06,.025),$e(s+.285*Math.cos(y),.77,-.285*Math.sin(y)));let u=.92,d=n.node("spin0");d.position.x=s,n.bag(d).add(e.chrome,Ke([...tm(o,.07,.045,u).slice(0,-1),[.075,u+.07],[.075,u+.11],[.06,u+.12],[.045,u+.12],[.045,u+.14],[0,u+.14]],10)),n.bag(d).add(e.chrome,Ke([[.045,.8],[.045,u-.07]],6));let p=n.node("spin1");p.position.x=r,n.bag(p).add(e.chrome,Ke([...tm(a,.07,a-.05,u),[a-.05,u+.025],[.085,u+.025],[.085,u+.06],[.07,u+.075],[.04,u+.075],[.04,u+.09],[0,u+.09]],14)),n.B.add(e.graphite,Ke([[.2,c],[.2,c+.05],[.11,c+.08],[.1,u-.12],[.12,u-.1],[.12,u-.07]],12),$e(r,0,0));let f=pm([...Li(o,10,s,0),...Li(a,14,r,0)]),x=.05,g=.035,m=f.map((y,_)=>{let M=f[(_-1+f.length)%f.length],E=f[(_+1)%f.length],w=E[0]-M[0],v=E[1]-M[1],S=Math.hypot(w,v),A=v/S,b=-w/S,R=(U,Y)=>[y[0]+A*U,Y,-(y[1]+b*U)];return[R(.005,u-x/2),R(g,u-x/2),R(g,u+x/2),R(.005,u+x/2)]});return n.B.add(e.black,m0(m,!0,40)),n.spin(d,[0,1,0],1),n.spin(p,[0,1,0],o/a),n.feet=[[s,0],[r,0]],n};ii.bearing=(i,t)=>{let{M:e}=i,n=new $n(i),s=.34,r=s/2,o=.1,a=.633;n.B.add(e.chrome,Ke([[1,0],[1,s-.03],[.97,s],[.735,s],[.72,s-.02],[.72,.04]],14));let c=n.node("spin0");n.bag(c).add(e.chrome,Ke([[.545,.04],[.545,s-.02],[.53,s],[.32,s],[.3,s-.02],[.3,0]],16));let l=n.node("spin1"),h=8,u=[];for(let d=0;d<h;d++)u.push(hu(new Xn(o,Ur(6,5),3).translate(...io(a,d/h*se,r))));return n.bag(l).add(e.chrome,ni(u,!1)),n.bag(l).add(e.chrome,Ke([[.695,r+.035],[.575,r+.035]],14)),n.spin(c,[0,1,0],1),n.spin(l,[0,1,0],.53/(.53+.737)),n};ii.fan=(i,t)=>{let{M:e,glow:n}=i,s=new $n(i),r=.7,o=.24,a=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,d])=>[u*(r-.09),d*(r-.09)]);s.B.add(e.black,_i(Dc(2*r,2*r,.1,2),[Li(.625,24),...a.map(([u,d])=>Li(.04,4,u,d,Math.PI/4))],o,{bevel:.025,holeBevel:!1,bottom:!1}));for(let[u,d]of a)s.B.add(e.chrome,bs(.1,.035),$e(u,o,-d));let c=[];for(let u=0;u<4;u++)c.push(vi([[.42,.035,.05,.42,.03,0]]).applyMatrix4(lu(u/4*se+Math.PI/4)));s.B.add(e.black,ni(c,!1)),s.B.add(e.black,Ke([[.215,.01],[.215,.06],[.2,.07],[0,.07]],12)),s.B.add(n,Ke([[.215,.205],[.215,.214],[.17,.214]],16));let l=s.node("spin0"),h=s.bag(l);return h.add(e.graphite,gm(7,.2,.6,{w:.62,sweep:.42,pitch:[42,28],y:.14,camber:.016,thick:.016})),h.add(e.graphite,Ke([[.2,.07],[.2,.19],[.185,.21],[.05,.21],[.04,.222],[0,.222]],14)),s.spin(l,[0,1,0],1),s.feet=a.map(([u,d])=>[u,-d]),s};var xm={spurGear:1.2,gearPair:1.2,planetary:1.6,rotor:3,glowCoil:2.5,motor:4,bearing:2,fan:7},rm=new WeakMap;function Lc(i,t,e){let n=rm.get(t.M);n||rm.set(t.M,n=new Map);let s=`${i}|${t.glow.uuid}|${t.glass.uuid}|${JSON.stringify(e)}`,r=n.get(s);if(r)return r;Uc=Ie(e.detail??1,.3,1.5);let o;try{o=ii[i](t,Ci((e.seed??1)*2654435761>>>0),e).done()}finally{Uc=1}o.root.updateMatrixWorld(!0);let a=new hi().setFromObject(o.root,!0),c=0;return o.root.traverse(l=>{l.isMesh&&(c+=l.geometry.attributes.position.count/3)}),r={root:o.root,spinners:o.spinners,slides:o.slides,feet:o.feet,box:a,h:a.max.y,tris:Math.round(c)},n.set(s,r),r}function vm(i,t,e,n){let s=t.root.clone(!0);s.traverse(o=>{o!==s&&(o.position.multiplyScalar(e),o.isMesh&&o.scale.setScalar(e))}),s.name=i;let r=[];return s.traverse(o=>{o.isMesh&&o.userData.clear&&r.push(o)}),s.userData={kind:i,size:e,h:t.h*e,tris:t.tris,feet:t.feet.map(([o,a])=>[o*e,a*e]),spinners:t.spinners.map(o=>({obj:s.getObjectByName(o.name),axis:[...o.axis],rate:o.rate*n})),slides:t.slides.map(o=>({obj:s.getObjectByName(o.name),axis:[...o.axis],travel:o.travel*e})),clear:r},s}function ym(i,t,{size:e=.1,seed:n=1,rate:s=null,detail:r=1,...o}={}){if(!ii[i])throw new Error(`mechkit: unknown kind ${i}`);let a=Lc(i,t,{seed:n,detail:r,...o});return vm(i,a,e,s??xm[i]??1)}function ew(i,{points:t,h:e,r:n=.012}){let s=new $n(i);for(let[a,c]of t)s.B.add(i.M.graphite,Bc(n*2,e,{top:30,bottom:!1}),$e(a,0,c));s.done();let r=s.root;r.name="standoffs";let o=0;return r.traverse(a=>{a.isMesh&&(o+=a.geometry.attributes.position.count/3)}),r.userData={kind:"standoffs",size:0,h:e,tris:Math.round(o),feet:[],spinners:[],slides:[],clear:[]},r}function nw(i){let t=i.box,e=Math.max(-t.min.x,t.max.x),n=Math.max(-t.min.z,t.max.z);if(e>1.3*n||n>1.3*e){let s=e>n,r=s?e:n,o=s?n:e,a=1+2*Math.ceil((r-o)/(1.3*o));return Array.from({length:a},(c,l)=>{let h=a>1?Yt(-(r-o),r-o,l/(a-1)):0;return s?[h,0,o]:[0,h,o]})}return[[0,0,Math.max(e,n)]]}var om=["gearPair","planetary","rotor","glowCoil"],iw=[["spurGear",1.2,[.3,.4]],["bearing",.7,[.24,.32]],["spring",1,[.4,.52]],["piston",1,[.4,.52]],["motor",.7,[.36,.46]],["fan",.7,[.3,.38]],["rotor",.4,[.3,.38]],["glowCoil",.6,[.38,.48]]],sw=[["hexBolt",3,[.07,.1]],["capScrew",2.4,[.06,.085]],["panScrew",2.4,[.06,.085]],["hose",1.1,[.3,.42]],["cables",1.1,[.32,.46]],["board",.8,[.24,.32]],["bearing",.3,[.13,.19]],["spurGear",.3,[.14,.21]]],am=(i,t)=>{let e=i.reduce((s,r)=>s+r[1],0),n=t()*e;for(let s of i)if((n-=s[1])<=0)return s;return i[i.length-1]};function _m({M:i,glow:t,glass:e,radius:n=.25,seed:s=1,depth:r=.25,density:o=1,detail:a=1}={}){let c={M:i,glow:t,glass:e},l=n,h=Ci(s*7919+17>>>0),u=new Se;u.name="mech-window";let d=[],p=[],f=[],x=-r,g=-.025*l,m=()=>1+Math.floor(h()*5),y=(F,Q,X,Z,$)=>nw(F).map(([at,wt,J])=>{let bt=Math.cos($),Ot=Math.sin($);return[X+(at*bt+wt*Ot)*Q,Z+(-at*Ot+wt*bt)*Q,J*Q]}),_=(F,Q,X)=>F.every(([Z,$,at])=>Math.hypot(Z,$)+at<=l*Q)&&F.every(([Z,$,at])=>f.every(([wt,J,bt])=>Math.hypot(Z-wt,$-J)>=(at+bt)*X)),M=(F,Q,{lim:X=1,slack:Z=.92,tries:$=40,maxD:at=l}={})=>{let wt=null;for(let J=0;J<$;J++){let bt=h()*se,Ot=Math.sqrt(h())*at,Ht=Ot*Math.cos(bt),It=Ot*Math.sin(bt),vt=h()*se,yt=y(F,Q,Ht,It,vt);if(!_(yt,X,Z))continue;let lt=1/0;for(let[St,Zt,gt]of yt)for(let[At,O,D]of f)lt=Math.min(lt,Math.hypot(St-At,Zt-O)-gt-D);(!wt||lt>wt.gap)&&(wt={x:Ht,z:It,yaw:vt,cs:yt,gap:lt})}return wt},E=(F,Q,X,Z,$,at)=>{let wt=Lc(Q,c,X),J=vm(Q,wt,Z,(xm[Q]??1)*(.7+.6*h())*(h()<.5?-1:1));return J.position.set($.x,at,$.z),J.rotation.y=$.yaw,u.add(J),F.push(J),f.push(...$.cs),J},w=(F,Q,X,Z)=>{if(Z-x<.06*l||!F.feet.length)return;let $=Math.cos(X.yaw),at=Math.sin(X.yaw),wt=F.feet.map(([bt,Ot])=>[X.x+(bt*$+Ot*at)*Q,X.z+(-bt*at+Ot*$)*Q]),J=ew(c,{points:wt,h:Z-x,r:Math.max(.005,.075*Q)});J.position.y=x,u.add(J),p.push(J)},v=()=>({seed:m(),detail:a});{let F=om[Math.floor(h()*om.length)],Q=v(),X=Lc(F,c,Q),Z=l*Yt(.66,.82,h());Z=Math.min(Z,r*.92/X.h);let $=null;for(let at=0;at<6&&!$;at++)$=M(X,Z,{lim:1.03,maxD:l*.3,tries:30}),$||(Z*=.92);if($){let at=g-X.h*Z;E(d,F,Q,Z,$,at),w(X,Z,$,at)}}if(h()<.55+.4*Math.min(1,o)){let[F,,[Q,X]]=am(iw,h),Z=v(),$=Lc(F,c,Z),at=l*Yt(Q,X,h());at=Math.min(at,r*.8/$.h);let wt=null;for(let J=0;J<5&&!wt;J++)wt=M($,at,{lim:1.03}),wt||(at*=.85);if(wt){let J=g-r*Yt(.06,.3,h()),bt=$.h*at>.45*r?x:Math.max(x,J-$.h*at);E(d,F,Z,at,wt,bt),w($,at,wt,bt)}}let S=Math.max(2,Math.round(Yt(7,14,h())*o));for(let F=0;F<S;F++){let[Q,,[X,Z]]=am(sw,h),$=v(),at=Lc(Q,c,$),wt=l*Yt(X,Z,h());wt=Math.min(wt,r*.85/at.h);let J=null;for(let bt=0;bt<3&&!J;bt++)J=M(at,wt,{lim:1.06,slack:.9,tries:24}),J||(wt*=.82);J&&E(p,Q,$,wt,J,x)}u.updateMatrixWorld(!0);let A=new Map,b=0,R=F=>{let Q=F.material===i.rubber?i.black:F.material===i.accent?t:F.material;A.has(Q)||A.set(Q,[]),A.get(Q).push(hu(F.geometry.clone().applyMatrix4(F.matrixWorld)))},U=[];for(let F of p)if(b++,!F.userData.spinners.length&&!F.userData.slides.length)F.traverse(Q=>{Q.isMesh&&R(Q)}),u.remove(F);else{for(let Q of[...F.children])Q.isMesh&&(R(Q),F.remove(Q));U.push(F)}let Y=[...d,...U];if(A.size){let F=new Se;F.name="cluster";let Q=0,X=x;for(let[Z,$]of A){let at=ni($,!1);at.computeBoundingBox(),X=Math.max(X,at.boundingBox.max.y),Q+=at.attributes.position.count/3;let wt=Z===t||Z===e;F.add(eo(at,Z,{cast:!wt,receive:!wt}))}F.userData={kind:"cluster",size:l,h:X-x,tris:Math.round(Q),count:b,feet:[],spinners:[],slides:[],clear:[]},u.add(F),Y.push(F)}let B=Y.flatMap(F=>F.userData.spinners),V=Y.flatMap(F=>F.userData.slides),z=Y.flatMap(F=>F.userData.clear);return{group:u,parts:Y,spinners:B,slides:V,clear:z}}var rw={armor:"#ECEDED",armorLight:"#F7FAFA",armorShadow:"#B1B5B5",graphite:"#171F1F",deepBlack:"#060808",metal:"#394A4B",cyan:"#26CFE0",cyanDark:"#1395AB",cyanGlass:"#7FE2EB",cyanGlow:"#8CF7FF"};var ow={seed:1,detail:1,colors:null,thorax:{top:[[-.43,1.2],[-.25,1.205],[0,1.195],[.25,1.19],[.5,1.16],[.68,1.135],[.78,1.115]],bottom:[[-.43,.97],[-.3,.74],[-.13,.63],[.04,.6],[.25,.645],[.45,.72],[.62,.8],[.78,.92]],half:[[-.43,.13],[-.3,.19],[-.1,.24],[.15,.252],[.35,.248],[.55,.218],[.7,.172],[.78,.14]],p:2.4,bands:null,reactor:{c:[0,1,.545],r:.08,half:.16,frame:.145},disc:{c:[.245,.875,.27],R:.125,core:.04,turn:14,tilt:12},gears:{m:.0068,at:[.22,.785,.02]}},neck:[0,1.08,.78],wing:{fore:[.216,1.179,.113],hind:[.179,1.221,-.024],hz:13,lead:.25,amp:38,flightDihedral:5,dihedral:{fore:0,hind:0},pivotDrop:.012,crank:.058,crankAng:-58,crankZ:-.075},abdomen:{root:[0,1.099,-.432],rise:-1.1,bend:5.7,len:3.45,r:[[0,.15],[1.035,.13],[1.55,.12],[2.07,.1],[2.59,.095],[3.1,.09],[3.45,.03]],collars:[[0,.05],[.675,.865],[1.035,1.225],[1.42,1.535],[1.835,2.045],[2.17,2.38]],cone:[2.58,2.95],clasp:3.15},gloss:{band:{roughness:.18,clearcoatRoughness:.02,envMapIntensity:.42},collar:{roughness:.18,clearcoat:1,clearcoatRoughness:.4,envMapIntensity:.2},glass:{roughness:.32,specularIntensity:1,envMapIntensity:1.4,opacity:.12},leg:{roughness:.18,clearcoatRoughness:.04,envMapIntensity:.38},legMetal:{roughness:.3,envMapIntensity:.15}},hips:{F:[.15,.8,.55],M:[.15,.55,.04],H:[.15,.59,-.13]},feet:{LF:[.179,1.111],RF:[-.362,1.068],LM:[.958,.184],RM:[-.846,.538],LH:[.974,-.714],RH:[-.97,-.71]},leg:{r:.045,femur:.34,tibia:.36,tarsus:[.3,.22],claw:.15,koff:.088,pose:{LF:[-1,52.5,30],RF:[-1,-60,22.5],LM:[1,7.5,60],RM:[1,-22.5,30],LH:[1,-22.5,60],RH:[1,-22.5,60]}},tuck:{yaw:[20,30,70],thf:[-80,-80,-80],knee:[130,130,130],d1:[-45,-45,-45],d2:[-45,-45,-45]},dip:.03},Mm=i=>i&&typeof i=="object"&&!Array.isArray(i)&&!i.isVector3;function Rm(i,t){let e={...i};for(let[n,s]of Object.entries(t||{}))e[n]=Mm(s)&&Mm(i[n])?Rm(i[n],s):s;return e}var de=(i=0,t=0,e=0)=>new k(i,t,e),v0=(i,t,e)=>Ri(Ie((e-i)/(t-i))),zi=1,di=(i,t=6)=>Math.max(t,Math.round(i*zi)),Ge=(i,t,e)=>new he().makeTranslation(i,t,e),aa=i=>new he().makeRotationX(i),aw=i=>new he().makeRotationY(i),w0=i=>new he().makeRotationZ(i),pn=(...i)=>i.reduce((t,e)=>t.multiply(e),new he),Ji=()=>aa(Math.PI/2),Oc=()=>aa(-Math.PI/2),wm=()=>w0(-Math.PI/2),bm=()=>w0(Math.PI/2),Mi=i=>new he().makeRotationFromQuaternion(new ke().setFromUnitVectors(de(0,1,0),de(...i).normalize()));function Cm(i,t=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,r=s/3,o=new Float64Array(r*3),a=new Float64Array(r*3);for(let f=0;f<r;f++){let x=f*9,g=n[x+3],m=n[x+4],y=n[x+5],_=n[x+6]-g,M=n[x+7]-m,E=n[x+8]-y,w=n[x]-g,v=n[x+1]-m,S=n[x+2]-y,A=M*S-E*v,b=E*w-_*S,R=_*v-M*w,U=Math.hypot(A,b,R);o[f*3]=A,o[f*3+1]=b,o[f*3+2]=R,U>0&&(a[f*3]=A/U,a[f*3+1]=b/U,a[f*3+2]=R/U)}let c=1e5,l=new Map,h=new Array(s);for(let f=0;f<s;f++){let x=`${Math.round(n[f*3]*c)},${Math.round(n[f*3+1]*c)},${Math.round(n[f*3+2]*c)}`;h[f]=x;let g=l.get(x);g?g.push(f/3|0):l.set(x,[f/3|0])}let u=Math.cos(t*Ae),d=new Float32Array(s*3);for(let f=0;f<s;f++){let x=f/3|0,g=a[x*3],m=a[x*3+1],y=a[x*3+2],_=0,M=0,E=0;for(let v of l.get(h[f]))g*a[v*3]+m*a[v*3+1]+y*a[v*3+2]>=u&&(_+=o[v*3],M+=o[v*3+1],E+=o[v*3+2]);let w=Math.hypot(_,M,E)||1;d[f*3]=_/w,d[f*3+1]=M/w,d[f*3+2]=E/w}let p=new He;return p.setAttribute("position",new Tn(new Float32Array(n),3)),p.setAttribute("normal",new Tn(d,3)),p}function oa(i){let t=i.index?i.toNonIndexed():i,e=new He;return e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),e}function zc(i,t,e,n){let s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=n[0]-t[0],c=n[1]-t[1],l=n[2]-t[2],h=r*l-o*c,u=o*a-s*l,d=s*c-r*a;h*h+u*u+d*d<1e-20||i.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2])}var Ss=(i,t,e,n,s)=>{zc(i,t,e,n),zc(i,t,n,s)};function cw(i,t,e,n,s){let r=n[0]-e[0],o=n[1]-e[1],a=n[2]-e[2],c=s[0]-e[0],l=s[1]-e[1],h=s[2]-e[2];(o*h-a*l)*t[0]+(a*c-r*h)*t[1]+(r*l-o*c)*t[2]>=0?zc(i,e,n,s):zc(i,e,s,n)}function lw(i,t,e,n,s,r){let o=s[0]-e[0],a=s[1]-e[1],c=s[2]-e[2],l=r[0]-n[0],h=r[1]-n[1],u=r[2]-n[2];(a*u-c*h)*t[0]+(c*l-o*u)*t[1]+(o*h-a*l)*t[2]>=0?Ss(i,e,n,s,r):Ss(i,e,r,s,n)}function mu(i,t){let e=new He;return e.setAttribute("position",new _e(i,3)),Cm(e,t)}function Di(i){let t=[];for(let[e,n,s,r,o,a]of i){let c=r-e/2,l=r+e/2,h=o-n/2,u=o+n/2,d=a-s/2,p=a+s/2;Ss(t,[c,u,p],[l,u,p],[l,u,d],[c,u,d]),Ss(t,[l,h,p],[l,h,d],[l,u,d],[l,u,p]),Ss(t,[c,h,d],[c,h,p],[c,u,p],[c,u,d]),Ss(t,[c,h,p],[l,h,p],[l,u,p],[c,u,p]),Ss(t,[l,h,d],[c,h,d],[c,u,d],[l,u,d]),Ss(t,[c,h,d],[l,h,d],[l,h,p],[c,h,p])}return mu(t,30)}var Sm=(i,t,e)=>Di([[i,t,e,0,0,0]]);function hw(i,t=!0,e=30){let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let o=i[r],a=i[(r+1)%s];for(let c=0;c<o.length-1;c++)Ss(n,o[c],a[c],a[c+1],o[c+1])}return mu(n,e)}var uw=(i,t=0)=>Array.from({length:i},(e,n)=>t+n/i*se);function un(i,t=16,e=30,n=0,s=6){let r=di(t,s),o=uw(r,n);return hw(o.map(a=>i.map(([c,l])=>[c*Math.cos(a),l,-c*Math.sin(a)])),!0,Math.max(e,360/r+5))}var sn=(i,t,e,n,s=24)=>un([[i,e],[t,e],[t,n],[i,n],[i,e]],s),sa=(i,t,e=24)=>un([[i,t],[0,t]],e),cn=(i,t,e,n=16,s=0)=>un([[0,t],[i-s,t],[i,t+s],[i,e-s],[i-s,e],[0,e]],n);function so(i,t,e=16,n=6,s=!1){let r=new Pn(i.map(o=>o.isVector3?o:de(...o)),s,"catmullrom",.5);return oa(new os(r,di(e,4),t,di(n,4),s))}function du(i,t,e,n,s=10,r=0){let o=Math.round(n*s),a=[];for(let c=0;c<=o;c++){let l=r+c/s*se;a.push([i*Math.cos(l),Yt(t,e,c/o),-i*Math.sin(l)])}return a}function y0(i,t){let e=i/Math.sqrt(3),n=[],s=[];for(let r=0;r<6;r++){let o=r/6*se+Math.PI/6;s.push([e*Math.cos(o),-e*Math.sin(o)])}for(let r=0;r<6;r++){let[o,a]=s[r],[c,l]=s[(r+1)%6];Ss(n,[o,0,a],[c,0,l],[c,t*.7,l],[o,t*.7,a]),Ss(n,[o,t*.7,a],[c,t*.7,l],[c*.78,t,l*.78],[o*.78,t,a*.78]),zc(n,[o*.78,t,a*.78],[c*.78,t,l*.78],[0,t*.7,0])}return mu(n,40)}var ks=(i,t)=>un([[i,0],[i,.18*t],[.86*i,.55*t],[.55*i,.88*t],[0,t]],10,40);function pu(i,t=32,e=!0){let n=[],s=i.length,r=i[0].prof.length,o=(c,l)=>{let{o:h,e1:u,e2:d,prof:p}=i[c],[f,x]=p[l];return[h.x+f*u.x+x*d.x,h.y+f*u.y+x*d.y,h.z+f*u.z+x*d.z]},a=(c,l)=>{let{e1:h,e2:u,prof:d}=i[c],[p,f]=d[l],[x,g]=d[(l+1)%r],m=x-p,y=g-f;return[y*h.x-m*u.x,y*h.y-m*u.y,y*h.z-m*u.z]};for(let c=0;c<s-1;c++)for(let l=0;l<r;l++){let h=(l+1)%r,u=a(c,l),d=a(c+1,l);lw(n,[u[0]+d[0],u[1]+d[1],u[2]+d[2]],o(c,l),o(c,h),o(c+1,h),o(c+1,l))}if(e)for(let[c,l]of[[0,1],[s-1,s-2]]){let h=i[c].o.clone().sub(i[l].o).normalize(),u=gi.triangulateShape(i[c].prof.map(([d,p])=>new Bt(d,p)),[]);for(let[d,p,f]of u)cw(n,[h.x,h.y,h.z],o(c,d),o(c,p),o(c,f))}return mu(n,t)}function dw(i,t,e,n,s,r=0,o=3,a=4){let c=[],l=e/2;n=Math.min(n,l*.95,(t-i)*.6),s=Math.min(s,l*.95,(t-i)*.4);let h=d=>r*Math.max(0,1-(2*d/e)**2),u=(d,p,f,x,g,m)=>{for(let y=0;y<=o;y++){let _=Yt(x,g,y/o),M=p+f*Math.sin(_);c.push([d+f*Math.cos(_)+(m?h(M):0),M])}};u(t-n,-l+n,n,-Math.PI/2,0,!0);for(let d=1;d<a;d++){let p=Yt(-l+n,l-n,d/a);c.push([t+h(p),p])}return u(t-n,l-n,n,0,Math.PI/2,!0),u(i+s,l-s,s,Math.PI/2,Math.PI,!1),u(i+s,-l+s,s,Math.PI,1.5*Math.PI,!1),c}function fw(i,t,e,n,s=12,r=.35,o=0){let a=[],c=t-i,l=Math.min(n*.3,r*c/t),h=(u,d)=>[u*Math.cos(d),u*Math.sin(d)];for(let u=0;u<=s;u++){let d=Yt(e-n+l,e+n-l,u/s),p=(d-e)/n;a.push(h(t+o*Math.max(0,1-p*p),d))}a.push(h(t-.3*c,e+n-.15*l),h(t-.7*c,e+n));for(let u=0;u<=s;u++)a.push(h(i,Yt(e+n-.4*l,e-n+.4*l,u/s)));return a.push(h(t-.7*c,e-n),h(t-.3*c,e-n+.15*l)),a}function ra(i,t,e,n,{c:s=Math.PI,ha:r=1.75,th:o=.008,n:a=18,bulge:c=.04,crown:l=.002,endLen:h=.018}={}){let u=[],d=di(a,8);for(let p=0;p<=d;p++){let f=p/d,x=Yt(i,t,f),g=Math.min(x-i,t-x),m=g<h?Math.sqrt(Math.max(0,1-(1-g/h)**2)):1,y=Yt(e,n,f)*(1+c*Math.sin(Math.PI*f)),_=.35+.65*m;u.push({o:de(0,x,0),e1:de(1,0,0),e2:de(0,0,-1),prof:fw(y-o*(.4+.6*m),y,s,r*(.86+.14*m),12,.35,l*_)})}return pu(u,34)}var Em=.8,M0=1,ro=(i,t,e=0,n=0)=>[e+i*Math.cos(t),n+i*Math.sin(t)];function Pm(i,t,{internal:e=!1,phase:n=0}={}){let s=t*i/2,r=s*Math.cos(20*Ae),o=e?s-Em*t:s+Em*t,a=e?s+M0*t:s-M0*t,c=Math.tan(20*Ae)-20*Ae,l=p=>{let f=Math.acos(r/Math.max(p,r));return Math.PI/(2*i)+c-(Math.tan(f)-f)},h=(e?.14:.04)*t,u=p=>(e?Math.PI/i-l(p):l(p))-h/p,d=[];for(let p=0;p<i;p++){let f=n+p/i*se;d.push(ro(a,f-u(a)),ro(o,f-u(o)),ro(o,f+u(o)),ro(a,f+u(a)))}return d}var pw=(i,t,e,n)=>n+Math.PI+i/e*(n-t)-Math.PI/e,mw=(i,t=16,e=0,n=0)=>{let s=new rs;for(let r=0;r<=t;r++){let[o,a]=ro(i,-(r/t)*se,e,n);r===0?s.moveTo(o,a):s.lineTo(o,a)}return s};function Im(i,t,e=.15){let n=Math.min(t*e,.004),s=new Er(i,{depth:t-2*n,bevelEnabled:n>0,bevelThickness:n,bevelSize:n*.8,bevelSegments:1,curveSegments:di(6,3),steps:1});return s.translate(0,0,n),s.rotateX(-Math.PI/2),Cm(s,32)}function gw(i,t,e,{spokes:n=5,hubK:s=.34,bore:r=.12}={}){let o=t*i/2,a=o-M0*t,c=new Ai(Pm(i,t).map(([u,d])=>new Bt(u,d)));c.holes.push(mw(r*o,10));let l=s*o,h=a-Math.max(.9*t,.14*o);if(n&&h-l>.01){let u=Math.min(.5,.32*o/((l+h)/2)/n*2.2);for(let d=0;d<n;d++){let p=d/n*se+u/2,f=(d+1)/n*se-u/2,x=new rs,g=6;for(let m=0;m<=g;m++){let[y,_]=ro(h,Yt(f,p,m/g));m===0?x.moveTo(y,_):x.lineTo(y,_)}for(let m=0;m<=3;m++){let[y,_]=ro(l,Yt(p+.08,f-.08,m/3));x.lineTo(y,_)}c.holes.push(x)}}return Im(c,e,.18)}var dn=class{constructor(t,e){this.root=new Se,this.root.name=t,this.role=e,this.bags=new Map([[this.root,new Map]])}node(t,e=this.root){let n=new Se;return n.name=t,e.add(n),this.bags.set(n,new Map),n}add(t,e,n=null,s=this.root,r=null){n&&e.applyMatrix4(n);let o=this.bags.get(s),a=r?`${t.uuid}|${r}`:t.uuid;return o.has(a)||o.set(a,{mat:t,tag:r,gs:[]}),o.get(a).gs.push(e),this}done(t){for(let[e,n]of this.bags)for(let{mat:s,tag:r,gs:o}of n.values()){let a=o.length===1?o[0]:ni(o,!1),c=t.lit.has(s),l=eo(a,s,{cast:!c,receive:!c});l.userData.role=this.role,r&&(l.userData.part=r),t.glass.has(s)&&t.clear.push(l),e.add(l),t.tris+=a.attributes.position.count/3}return this.root.userData.role=this.role,this.root}},xw=new ke,Tm=new k,_0=new k,Am=new k(0,1,0),hT=new he;function fu(i){let t=i.length,e=i.map(o=>o[0]),n=i.map(o=>o[1]),s=[];for(let o=0;o<t-1;o++)s.push((n[o+1]-n[o])/(e[o+1]-e[o]));let r=new Array(t);r[0]=s[0],r[t-1]=s[t-2];for(let o=1;o<t-1;o++)r[o]=s[o-1]*s[o]<=0?0:(s[o-1]+s[o])/2;for(let o=0;o<t-1;o++){if(s[o]===0){r[o]=0,r[o+1]=0;continue}let a=r[o]/s[o],c=r[o+1]/s[o],l=Math.hypot(a,c);l>3&&(r[o]=3*a*s[o]/l,r[o+1]=3*c*s[o]/l)}return o=>{if(o<=e[0])return n[0];if(o>=e[t-1])return n[t-1];let a=0;for(;a<t-2&&o>e[a+1];)a++;let c=e[a+1]-e[a],l=(o-e[a])/c,h=l*l,u=h*l;return(2*u-3*h+1)*n[a]+(u-2*h+l)*c*r[a]+(-2*u+3*h)*n[a+1]+(u-h)*c*r[a+1]}}function Lm(i={},t={}){let e=Rm(ow,t),n={...rw,...e.colors||{}};zi=Ie(e.detail,.4,1.5);try{return vw(i,e,n)}finally{zi=1}}function vw(i,t,e){let n=i.M||{},s=i.darkEnv||n.lens?.envMap||n.black?.envMap||null,r=T=>new Fn(T),o=T=>new Hn(T),a={armor:i.armor||r({color:e.armor,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:.6}),graphite:r({color:e.graphite,roughness:.3,metalness:.85,envMapIntensity:.55}),armorBand:r({color:e.armor,metalness:0,clearcoat:1,...t.gloss.band}),armorCollar:r({color:e.armor,metalness:0,...t.gloss.collar}),armorLeg:r({color:e.armor,metalness:0,clearcoat:1,...t.gloss.leg}),legMetal:r({color:e.metal,metalness:.85,clearcoat:.6,clearcoatRoughness:.2,...t.gloss.legMetal}),hull:o({color:e.deepBlack,roughness:.3,metalness:.85,envMapIntensity:.5}),metal:r({color:e.metal,roughness:.3,metalness:.85,envMapIntensity:.6}),black:r({color:e.deepBlack,roughness:.3,metalness:.85,clearcoat:.6,clearcoatRoughness:.16}),chrome:o({color:e.armorShadow,roughness:.3,metalness:.85,envMapIntensity:.8}),steel:o({color:e.armorShadow,roughness:.3,metalness:.85}),rivet:i.rivetMat||o({color:e.metal,roughness:.3,metalness:.85}),hose:r({color:e.cyanDark,roughness:.38,metalness:.15,clearcoat:.6,clearcoatRoughness:.16,emissive:e.cyanDark,emissiveIntensity:.12}),hoseDark:o({color:e.metal,roughness:.3,metalness:.85}),cyanMetal:r({color:e.cyanDark,roughness:.3,metalness:.55,clearcoat:.5,clearcoatRoughness:.14}),glow:o({color:e.deepBlack,emissive:e.cyan,emissiveIntensity:2}),glowHi:o({color:e.deepBlack,emissive:e.cyanGlow,emissiveIntensity:1.4}),coil:o({color:e.deepBlack,emissive:e.cyan,emissiveIntensity:1}),heart:o({color:e.deepBlack,emissive:e.cyan,emissiveIntensity:1}),glaze:r({color:e.cyanGlass,roughness:.08,metalness:0,transparent:!0,opacity:.3,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04,emissive:e.cyan,emissiveIntensity:.06,side:An}),glazeLit:r({color:e.cyanGlass,roughness:.08,metalness:0,transparent:!0,opacity:.55,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04,emissive:e.cyan,emissiveIntensity:.9,side:An}),glazeDark:r({color:e.cyanDark,metalness:0,transparent:!0,depthWrite:!1,emissive:e.cyanDark,emissiveIntensity:.04,side:An,...t.gloss.glass}),claw:r({color:e.armorShadow,roughness:.25,metalness:.85,clearcoat:1,clearcoatRoughness:.05})},c=t.abdomen,l=c.collars.length,h=Array.from({length:l},()=>o({color:e.deepBlack,emissive:e.cyan,emissiveIntensity:1})),u={tris:0,clear:[],lit:new Set([a.glow,a.glowHi,a.coil,a.heart,...h]),glass:new Set([a.glaze,a.glazeDark,a.glazeLit])},d={...n,graphite:a.graphite,gunmetal:a.metal,black:a.black,chrome:a.chrome,steel:a.steel,rubber:a.black,accent:a.cyanMetal,pcb:a.black},p={M:d,glow:a.glow,glass:a.glaze},f={M:{...d,graphite:a.legMetal,gunmetal:a.legMetal,black:a.legMetal,rubber:a.legMetal},glow:a.glow,glass:a.glaze},x={M:{...d,accent:a.black},glow:a.glow,glass:a.glaze},g=(T,I,P=null)=>(T.traverse(L=>{L.userData.role=I,P&&(L.userData.part=P),L.isMesh&&(u.tris+=(L.geometry.index?L.geometry.index.count:L.geometry.attributes.position.count)/3,u.glass.has(L.material)&&u.clear.push(L))}),T),m=new Se;m.name="dragonfly body";let y=new Se;y.name="body",m.add(y);let _=[],M=[],E=[],w=(T,I,{name:P,layer:L,role:nt,part:j=null,count:H=1,dir:et=[0,1,0],dist:dt=.3,group:st=null})=>(I.add(T),T.name=T.name||P,T.userData.role=nt,j&&(T.userData.part=j),T.traverse(ut=>{ut.userData.role||(ut.userData.role=nt),j&&!ut.userData.part&&(ut.userData.part=j)}),_.push({obj:T,name:P,layer:L,role:nt,part:j,count:H,dir:de(...et).normalize(),dist:dt,group:st||P}),T),v=(T,I,P)=>(M.push({obj:T,ax:de(...I).normalize(),rate:P,rest:T.quaternion.clone()}),T),S=(T,I=1)=>{for(let P of T.userData.spinners||[])M.push({obj:P.obj,ax:de(...P.axis).normalize(),rate:P.rate*I,rest:P.obj.quaternion.clone()})},A=(T,I=[0,0,0])=>{let P=new Se;return P.name=T,P.position.set(...I),P},b=(T,I)=>[I*T[0],T[1],T[2]],R=t.thorax,U=fu(R.top),Y=fu(R.bottom),B=fu(R.half),V=R.p,z=R.top[R.top.length-1][0],F=R.top[0][0],Q=T=>{let I=U(T),P=Y(T);return{a:B(T),b:(I-P)/2,yc:(I+P)/2}},X=(T,I,P)=>{let L=Math.sin(T),nt=Math.cos(T),j=2/V,H=I*Math.sign(L)*Math.pow(Math.abs(L),j),et=P*Math.sign(nt)*Math.pow(Math.abs(nt),j),dt=Math.sign(H)*Math.pow(Math.abs(H/I),V-1)/I,st=Math.sign(et)*Math.pow(Math.abs(et/P),V-1)/P,ut=Math.hypot(dt,st)||1;return[H,et,dt/ut,st/ut]},Z=(T,I,P=0)=>{let L=Q(I),[nt,j,H,et]=X(T,L.a,L.b);return{p:de(nt+H*P,L.yc+j+et*P,I),n:de(H,et,0)}},$=(T,I)=>{let P=Q(T),L=0,nt=Math.PI;for(let j=0;j<40;j++){let H=(L+nt)/2;P.yc+X(H,P.a,P.b)[1]>I?L=H:nt=H}return(L+nt)/2},at=[],wt=(T,I,P,L,nt=4)=>{for(let j=0;j<=nt;j++)at.push({c:T.clone().lerp(I,j/nt),r:P,kind:L})},J=R.reactor,bt=T=>T>J.c[2]-J.half-.06?J.c[1]-J.r-.014:Q(T).yc+.07;{let T=[],I=di(30,14),P=di(40,16),L=F+.03,nt=z-.035;for(let H=0;H<=I;H++){let et=Yt(L,nt,H/I),dt=Q(et),st=Math.min(et-L,nt-et)/.06,ut=.74*(st<1?.55+.45*Math.sqrt(Math.max(0,st*(2-st))):1),ht=bt(et)-dt.yc,Nt=[];for(let ee=0;ee<P;ee++){let pe=ee/P*se,[ae,ne]=X(Math.PI/2-pe,dt.a*ut,dt.b*ut);Nt.push([ae,Math.min(ne,ht)])}T.push({o:de(0,dt.yc,et),e1:de(1,0,0),e2:de(0,1,0),prof:Nt})}let j=new dn("HULL","mech");j.add(a.hull,pu(T,38));for(let H of[1,-1]){let et=[];for(let dt=0;dt<=24;dt++){let st=Yt(L+.05,nt-.05,dt/24),ut=Q(st),[ht,Nt]=X(H*1.85,ut.a*.74,ut.b*.74);et.push(de(ht*1.02,ut.yc+Nt,st))}j.add(a.glow,so(et,.0035,60,5)),j.add(a.chrome,so(et.map(dt=>dt.clone().add(de(0,.012,0))),.006,60,6))}w(j.done(u),y,{name:"HULL",layer:"mech",role:"mech",count:3,dir:[0,-1,0],dist:.18,group:"frame"})}let Ot=de(...t.neck),Ht=de(...c.root);for(let[T,I,P,L,nt]of[[z-.04,"FRONT BULKHEAD",1,Ot.y,.12],[F+.035,"REAR BULKHEAD",-1,Ht.y-.01,.12]]){let j=new dn(I,"mech");j.add(a.graphite,cn(nt,-.01,.01,32,.003),pn(Ge(0,L,T),Ji())),j.add(a.chrome,sn(nt-.006,nt+.004,-.014,-.002,40),pn(Ge(0,L,T),P>0?Ji():Oc())),j.add(a.glow,sn(nt*.6,nt*.65,.01,.0125,32),pn(Ge(0,L,T),P>0?Ji():Oc()));for(let H=0;H<8;H++){let et=H/8*se+.2;j.add(a.chrome,y0(.013,.005),pn(Ge(.8*nt*Math.cos(et),L+.8*nt*Math.sin(et),T+P*.01),P>0?Ji():Oc()))}w(j.done(u),y,{name:I,layer:"mech",role:"mech",count:10,dir:[0,.2,P],dist:.2,group:"frame"})}{let T=g(Ic(p,{len:.03,r:.128,n:2,seed:3,detail:zi,lit:0}),"mech");T.applyMatrix4(Ji());let I=A("NECK COUPLING",[0,Ot.y,Ot.z-.03]);I.add(T),w(I,y,{name:"NECK COUPLING",layer:"mech",role:"mech",count:3,dir:[0,.3,1],dist:.25,group:"couplings"});let P=g(Ic(p,{len:Math.max(.02,F+.025-Ht.z),r:.125,n:2,seed:4,detail:zi,lit:0}),"mech");P.applyMatrix4(Oc());let L=A("ABDOMEN COUPLING",[0,Ht.y-.01,F+.025]);L.add(P),w(L,y,{name:"ABDOMEN COUPLING",layer:"mech",role:"mech",count:3,dir:[0,.3,-1],dist:.25,group:"couplings"})}let It=R.bands||[{name:"FRONT BAND",z:.662,w:.052,t:.019,reach:124,tilt:8},{name:"C-BAND",z:.45,w:.066,t:.021,reach:132,tilt:20},{name:"MID BAND",z:-.168,w:.064,t:.02,reach:126,tilt:6},{name:"REAR BAND",z:-.318,w:.058,t:.019,reach:122,tilt:4}],vt=T=>{let I=Q(T.z);return{E:I,m:pn(Ge(0,I.yc,T.z),aa(-T.tilt*Ae),Ge(0,-I.yc,-T.z))}},yt=(T,I,P,L,nt,j=44)=>{let H=[],et=di(j,14),dt=[];for(let ee=0;ee<=et;ee++)dt.push(Yt(P,L,ee/et));let st=0,ut=dt.map(ee=>X(ee,I.a,I.b)),ht=[0];for(let ee=1;ee<=et;ee++)st+=Math.hypot(ut[ee][0]-ut[ee-1][0],ut[ee][1]-ut[ee-1][1]),ht.push(st);let Nt=.5*T.w;for(let ee=0;ee<=et;ee++){let[pe,ae,ne,pt]=ut[ee],Wt=ht[ee],rt=1;nt[0]&&Wt<Nt&&(rt=.3+.7*Math.sqrt(Math.max(0,1-(1-Wt/Nt)**2))),nt[1]&&st-Wt<Nt&&(rt=.3+.7*Math.sqrt(Math.max(0,1-(1-(st-Wt)/Nt)**2))),H.push({o:de(pe,I.yc+ae,T.z),e1:de(ne,pt,0),e2:de(0,0,1),prof:dw(0,T.t,T.w*rt,.3*T.t,.16*T.t,.004*rt)})}return pu(H,34)},lt=(T,I,P,L,nt=0)=>{let[j,H,et,dt]=X(P,I.a,I.b),st=T.t+.004*Math.max(0,1-(2*L/T.w)**2)+nt;return{p:de(j+et*st,I.yc+H+dt*st,T.z+L),n:de(et,dt,0)}},St=[];for(let T of It){let{E:I,m:P}=vt(T),L=new dn(T.name,"thorax"),nt=T.reach*Ae,j=.0045/I.b;for(let dt of[1,-1])L.add(a.armorBand,yt(T,I,dt*j,dt*nt,[!1,!0]),P.clone(),L.root,"band");L.add(a.black,Di([[.012,.024,T.w*.8,0,I.yc+I.b+.01,T.z]]),P.clone());let H=new dn(T.name+" RIVETS","thorax"),et=0;for(let dt of[1,-1]){let st=Math.max(3,Math.round(nt/.34));for(let ut=0;ut<st;ut++){let ht=j+.1+ut/(st-1)*(nt-j-.24);for(let Nt of[.33,-.33]){let{p:ee,n:pe}=lt(T,I,dt*ht,Nt*T.w);H.add(a.rivet,ks(.0075,.006),pn(P.clone(),Ge(ee.x,ee.y,ee.z),Mi(pe.toArray()))),et++}}}w(L.done(u),y,{name:T.name,layer:"thorax",role:"thorax",count:2,dir:[0,1,.3*Math.sign(T.z-.18)],dist:.45,group:"bands"}),w(H.done(u),y,{name:"BAND RIVETS",layer:"thorax",role:"thorax",count:et,dir:[0,1,.3*Math.sign(T.z-.18)],dist:.5,group:"rivets"}),St.push({...T,E:I,reachR:nt})}let Zt=(T,I,P=.004)=>St.every(L=>{let nt=L.z-(T.y-L.E.yc)*Math.tan(L.tilt*Ae);return Math.abs(T.z-nt)>L.w/2+I+P?!0:Math.atan2(Math.abs(T.x),T.y-L.E.yc)>L.reachR+.12});{let T=t.wing,I=(T.fore[2]+T.hind[2])/2+.045,P=Q(I),L={z:I,w:.06,t:.018},nt=Math.min(.5,Math.asin(Math.min(.95,.06/P.a))+.12),j=new dn("SADDLE","thorax");for(let st of[1,-1])j.add(a.armorBand,yt(L,P,st*1e-4,st*nt,[!1,!0],14),null,j.root,"band");let H=P.yc+P.b+L.t+.004,et=T.fore[2]+T.hind[2]>0?(T.fore[2]+T.hind[2])/2:0,dt=new he().makeScale(1.25,1,.85);j.add(a.armor,un([[0,0],[.04,0],[.045,.005],[.043,.012],[.034,.017],[0,.017]],32).applyMatrix4(dt),Ge(0,H-.006,et+.02)),j.add(a.black,sn(.019,.027,.01,.016,28).applyMatrix4(dt),Ge(0,H-.004,et+.02)),j.add(a.cyanMetal,sa(.02,.0115,24).applyMatrix4(dt),Ge(0,H-.004,et+.02)),j.add(a.glow,sn(.009,.015,.012,.0135,24).applyMatrix4(dt),Ge(0,H-.004,et+.02)),j.add(a.glowHi,sa(.004,.0138,12),Ge(0,H-.004,et+.02)),j.add(a.glaze,un([[.02,.0115],[.012,.0165],[0,.0175]],24).applyMatrix4(dt),Ge(0,H-.004,et+.02));for(let st of[.045,-.045])j.add(a.rivet,ks(.0055,.0045),Ge(st,H-.007,I));w(j.done(u),y,{name:"SADDLE",layer:"thorax",role:"thorax",count:4,dir:[0,1,0],dist:.5,group:"bands"}),St.push({...L,tilt:0,E:P,reachR:nt})}for(let[T,I,P]of[[.31,.11,34],[-.27,.095,40],[.69,.08,46]]){let L=Q(T),nt={z:T,w:I,t:.016},j=new dn("UNDERSIDE SHELL","thorax");j.add(a.armor,yt(nt,L,Math.PI-P*Ae,Math.PI+P*Ae,[!0,!0],16),null,j.root,"shell");for(let H of[1,-1])for(let et of[.3,-.3]){let{p:dt,n:st}=lt(nt,L,Math.PI+H*P*Ae*.55,et*I);j.add(a.rivet,ks(.0065,.005),pn(Ge(dt.x,dt.y,dt.z),Mi(st.toArray())))}w(j.done(u),y,{name:"UNDERSIDE SHELL",layer:"thorax",role:"thorax",count:5,dir:[0,-1,0],dist:.35,group:"bands"}),St.push({...nt,tilt:0,E:L,reachR:Math.PI,under:P*Ae})}let gt=de(...J.c),At=J.half,O=J.r,D=new ln;D.name="reactor",D.position.copy(gt),y.add(D);{let T=A("REACTOR",gt.toArray());T.rotation.x=Math.PI/2;let I=new dn("REACTOR","mech");I.add(a.glazeLit,un([[O,-At],[O,At]],44)),I.add(a.glazeLit,un([[O-.006,At],[O-.006,-At]],44)),I.add(a.graphite,cn(.02,-At-.03,At+.03,16));let P=Math.max(3,Math.round(At/.04));for(let et=0;et<P;et++){let dt=Yt(-At+.04,At-.04,et/(P-1));I.add(a.glowHi,sn(.0202,.025,dt-.003,dt+.003,16))}for(let et of[-At*.34,At*.34])I.add(a.black,sn(.03,O-.009,et-.006,et+.006,36));let L=I.node("coil"),nt=Math.round(At/.02);I.add(a.coil,so(du(O*.7,-At+.014,At-.014,nt,18),.0095,nt*18,8),null,L),v(L,[0,1,0],.6);let j=et=>{let dt=ht=>et>0?ht:pn(aa(Math.PI),ht),st=At-.002,ut=O+.014;I.add(a.graphite,un([[.03,st],[ut-.004,st],[ut,st+.005],[ut,st+.045],[ut-.006,st+.052],[0,st+.052]],44),dt(new he)),I.add(a.armor,un([[ut-.002,st+.008],[ut+.006,st+.01],[ut+.009,st+.016],[ut+.009,st+.036],[ut+.006,st+.042],[ut-.002,st+.044],[ut-.002,st+.008]],48),dt(new he));for(let ht=0;ht<8;ht++){let Nt=ht/8*se+.2;I.add(a.chrome,y0(.012,.006),dt(Ge((ut-.012)*Math.cos(Nt),st+.052,-(ut-.012)*Math.sin(Nt))))}for(let[ht,Nt]of[[.022,.03],[.042,.05],[.062,.068]])I.add(a.glow,sn(ht,Nt,st+.052,st+.054,32),dt(new he));I.add(a.black,sn(.03,.042,st+.052,st+.0535,32),dt(new he)),I.add(a.chrome,un([[0,st+.052],[.016,st+.052],[.016,st+.062],[.011,st+.067],[0,st+.067]],16),dt(new he)),I.add(a.glowHi,sa(.005,st+.0675,10),dt(new he))};j(1),j(-1);let H=J.frame;for(let et of[1,-1]){I.add(a.graphite,Di([[.022,2*At+.12,.034,et*(H-.011),0,0]])),I.add(a.chrome,Di([[.004,2*At+.08,.02,et*(H+.001),0,0]]));for(let dt of[1,-1])I.add(a.black,Di([[H-O-.01,.026,.03,et*(O+.014+(H-O-.014)/2),dt*(At+.026),0]])),I.add(a.chrome,y0(.014,.006),pn(Ge(et*(H-.011),dt*(At+.026),-.017),aa(-Math.PI/2)));I.add(a.glow,sn(.008,.013,0,.002,18),pn(Ge(et*H,0,0),et>0?wm():bm())),I.add(a.black,cn(.016,-.004,0,18),pn(Ge(et*H,0,0),et>0?wm():bm()))}I.add(a.black,Di([[.08,.05,gt.y-bt(gt.z)-O+.02,0,-At*.6,(gt.y-bt(gt.z)+O)/2],[.08,.05,gt.y-bt(gt.z)-O+.02,0,At*.6,(gt.y-bt(gt.z)+O)/2]])),T.add(I.done(u)),w(T,y,{name:"REACTOR",layer:"mech",role:"mech",part:"reactor",count:29,dir:[0,1,.2],dist:.32,group:"reactor"}),wt(de(0,gt.y,gt.z-At-.06),de(0,gt.y,gt.z+At+.06),H+.02,"reactor",6)}let K=R.disc,ft=de(...K.c),xt=(()=>{let T=$(ft.z,ft.y);return Z(T,ft.z).n.applyAxisAngle(de(0,1,0),-K.turn*Ae).applyAxisAngle(de(0,0,1),-K.tilt*Ae*0).normalize()})(),Et=K.R,Dt=new ln;Dt.name="heart",Dt.position.copy(ft),Dt.quaternion.setFromUnitVectors(Am,xt),y.add(Dt),at.push({c:ft.clone().addScaledVector(xt,-.04),r:Et+.012,kind:"heart"}),at.push({c:ft.clone().addScaledVector(xt,.004),r:Et+.008,kind:"heart"});let Kt=T=>{let I=Et,P=de(T*ft.x,ft.y,ft.z),L=de(T*xt.x,xt.y,xt.z).normalize(),nt=A(T>0?"DISC":"DISC TWIN",P.toArray());nt.quaternion.setFromUnitVectors(de(0,1,0),L);let j=new dn(nt.name,"mech"),H=I/.105;j.add(a.graphite,un([[0,-.07*H],[.07*H,-.07*H],[.086*H,-.06*H],[.092*H,-.04*H],[.092*H,.002]],44)),j.add(a.armor,un([[.075*H,0],[.1*H,0],[.105*H,.005*H],[.106*H,.014*H],[.101*H,.022*H],[.092*H,.026*H],[.082*H,.026*H],[.077*H,.021*H],[.075*H,.012*H],[.075*H,0]],64));for(let ut=0;ut<10;ut++){let ht=ut/10*se+.31;j.add(a.rivet,ks(.0062*H,.005*H),Ge(.088*H*Math.cos(ht),.0258*H,-.088*H*Math.sin(ht)))}j.add(a.heart,sa(.07*H,-.03*H,48)),j.add(a.black,sn(.066*H,.075*H,-.03*H,-.019*H,48));let et=j.node("rotor");{let ut=new Ai;ut.absarc(0,0,.0742*H,0,se,!1);let ht=32,Nt=.126*H/ht;ut.holes.push(new rs(Pm(ht,Nt,{internal:!0}).map(([ee,pe])=>new Bt(ee,pe)))),j.add(a.graphite,Im(ut,.012*H,.15),Ge(0,-.0135*H,0),et);for(let ee=0;ee<8;ee++){let pe=ee/8*se;j.add(a.glow,cn(.0028*H,-.0015*H,3e-4,6),Ge(.069*H*Math.cos(pe),0,-.069*H*Math.sin(pe)),et)}}v(et,[0,1,0],-.35);let dt=j.node("fins"),st=K.core/I*.105*H;for(let ut=0;ut<14;ut++){let ht=ut/14*se,Nt=Sm(.03*H,.009*H,.0026*H);Nt.applyMatrix4(pn(aw(ht),Ge(st+.017*H,-.022*H,0),aa(.62))),j.add(a.black,Nt,null,dt)}v(dt,[0,1,0],3.2),j.add(a.chrome,sn(st,st+.004*H,-.026*H,-.006*H,32)),j.add(a.glow,sa(st,-.0085*H,32)),j.add(a.glowHi,sn(st*.42,st*.55,-.008*H,-.0065*H,24)),j.add(a.glowHi,un([[st*.24,-.0082*H],[st*.14,-.004*H],[0,-.0025*H]],16)),j.add(a.glazeLit,un([[.075*H,.004*H],[.06*H,.01*H],[.035*H,.015*H],[0,.017*H]],48)),j.add(a.black,sn(.052*H,.056*H,.0108*H,.012*H,44)),nt.add(j.done(u)),w(nt,y,{name:T>0?"DISC":"DISC TWIN",layer:"mech",role:"mech",part:"disc",count:28,dir:L.clone().add(de(0,.3,0)).toArray(),dist:.4,group:"disc"})};Kt(1),Kt(-1);let q=t.wing,Me=[],zt=[],me=[];for(let[T,I]of[["fore",q.fore],["hind",q.hind]])for(let P of[1,-1]){let L=new ln;L.name=`wingRoot ${T} ${P>0?"L":"R"}`,L.position.set(P*I[0],I[1],I[2]),P<0&&(L.rotation.y=Math.PI),y.add(L);let nt=new Se;nt.name="hinge",nt.position.set(0,-q.pivotDrop,0),L.add(nt);let j=(T==="fore"?1:-1)*Math.abs(q.crankZ)*P,H=new Se;H.name="crank",H.position.set(0,-q.pivotDrop,j),L.add(H);let et=q.crankAng*Ae,dt=q.crank,st=[dt*Math.cos(et),dt*Math.sin(et)];{let ht=A("CRANK"),Nt=new dn("CRANK","mech");Nt.add(a.graphite,cn(.024,-.012,.012,24,.003),Ji()),Nt.add(a.glow,sn(.011,.016,.012,.0135,20),Ji()),Nt.add(a.chrome,cn(.007,-.03,.03,10),Ji());let ee=Sm(.018,dt,.016);ee.applyMatrix4(pn(w0(et+Math.PI/2),Ge(0,-dt/2,0))),Nt.add(a.graphite,ee),Nt.add(a.graphite,cn(.012,-.011,.011,16,.002),pn(Ge(st[0],st[1],0),Ji())),Nt.add(a.chrome,cn(.0045,-.016,.016,8),pn(Ge(st[0],st[1],0),Ji())),ht.add(Nt.done(u)),w(ht,H,{name:"CRANK",layer:"mech",role:"mech",count:3,dir:[.4,1,0],dist:.3,group:"actuators"}),zt.push({frame:L,node:H})}{let ht=[-.085,-q.pivotDrop-.15],Nt=mt=>[st[0]*Math.cos(mt)-st[1]*Math.sin(mt),st[0]*Math.sin(mt)+st[1]*Math.cos(mt)-q.pivotDrop],ee=[-1,0,1].map(mt=>{let[Tt,Pt]=Nt(mt*(q.amp+q.flightDihedral)*Ae);return Math.hypot(Tt-ht[0],Pt-ht[1])}),pe=Math.min(...ee),ae=Math.max(...ee),ne=Math.min(.62*pe,.1),pt=ae-ne+.02,Wt=A("PISTON",[ht[0],ht[1],j]),rt=new dn("PISTON","mech"),Vt=rt.node("aim"),W=.025,it=.28*ne,ot=.7*ne;rt.add(a.graphite,un([[0,.01],[W-.004,.01],[W,.014],[W,it]],24),null,Vt),rt.add(a.graphite,un([[W,ot],[W,ne-.005],[W-.005,ne],[.01,ne],[.01,ne+.008],[0,ne+.008]],24),null,Vt),rt.add(a.glaze,un([[W-.001,it],[W-.001,ot]],24),null,Vt),rt.add(a.glow,cn(.013,it,ot,14),null,Vt);for(let mt of[it,ot])rt.add(a.glow,sn(W-.001,W+.0035,mt-.004,mt+.004,24),null,Vt);rt.add(a.chrome,sn(W-.001,W+.003,ne*.86-.003,ne*.86+.003,24),null,Vt),rt.add(a.graphite,cn(.013,-.016,.016,16,.003),Ji(),Vt),rt.add(a.graphite,Di([[.02,.02,.026,0,.005,0]]),null,Vt),rt.add(a.black,Di([[.05,.016,.05,0,-.024,0]]));let Mt=rt.node("rod",Vt);if(rt.add(a.chrome,un([[0,0],[.0085,0],[.0085,pt-.01],[0,pt-.01]],14),null,Mt),rt.add(a.chrome,cn(.012,-.011,.011,16,.002),pn(Ge(0,pt,0),Ji()),Mt),rt.add(a.chrome,Di([[.012,.018,.014,0,pt-.013,0]]),null,Mt),Wt.add(rt.done(u)),w(Wt,L,{name:"PISTON",layer:"mech",role:"mech",part:"piston",count:5,dir:[-.3,1,0],dist:.3,group:"pistons"}),me.push({frame:L,aim:Vt,rod:Mt,base:ht,Lr:pt,la:et,L:dt,eyeY:Nt}),P>0){let mt=de(I[0]+ht[0],I[1]+ht[1],I[2]+j),Tt=de(I[0]+st[0],I[1]-q.pivotDrop+st[1],I[2]+j);wt(mt,Tt,.04,"act"),at.push({c:de(I[0],I[1]-q.pivotDrop,I[2]+j),r:.035,kind:"act"})}}if(P>0){let ht=de(I[0],I[1]-q.pivotDrop,I[2]);at.push({c:ht.clone(),r:.075,kind:"gimbal"}),at.push({c:ht.clone().add(de(-.075,-.03,0)),r:.06,kind:"gimbal"})}let ut={flap:0,phase:0,angle:0,amp:q.amp*Ae,hz:q.hz,lead:q.lead,side:P,wing:T};L.userData={hinge:nt,crank:H,pivot:de(0,-q.pivotDrop,0),drive:ut,side:P,wing:T},Me.push(L)}for(let T of["F","M","H"])at.push({c:de(...t.hips[T]),r:.075,kind:"hip"});{let T=R.gears,I=T.m,P=[{z:22,at:[T.at[1],T.at[2]],rate:.9},{z:16,on:0,dir:[.7,-.71]},{z:14,on:0,dir:[-.58,-.81]}];for(let L of[1,-1]){let nt=[];P.forEach((j,H)=>{let et,dt,st=0,ut,ht=(Wt,rt)=>[L>0?-Wt:Wt,rt];if(j.at)[et,dt]=j.at,ut=j.rate;else{let Wt=nt[j.on],rt=I*(Wt.z+j.z)/2,Vt=Math.hypot(...j.dir);et=Wt.y+j.dir[0]/Vt*rt,dt=Wt.zz+j.dir[1]/Vt*rt;let[W,it]=ht(Wt.y,Wt.zz),[ot,Mt]=ht(et,dt);st=pw(Wt.z,Wt.rot,j.z,Math.atan2(-(Mt-it),ot-W)),ut=-Wt.rate*(Wt.z/j.z)}nt.push({y:et,zz:dt,z:j.z,rot:st,rate:ut});let Nt=.013,ee=T.at[0]-(H?.004:0),pe=A("GEAR",[L*ee,et,dt]);pe.quaternion.setFromUnitVectors(de(0,1,0),de(L,0,0));let ae=new dn("GEAR","mech"),ne=ae.node("gear");ne.rotation.y=st;let pt=I*j.z/2;ae.add(H===0?a.metal:a.graphite,gw(j.z,I,Nt,{spokes:5}),Ge(0,-Nt/2,0),ne),ae.add(a.chrome,un([[.3*pt,Nt/2-.001],[.28*pt,Nt/2+.005],[.19*pt,Nt/2+.007],[.19*pt,Nt/2+.005]],20),null,ne),ae.add(a.cyanMetal,sa(.19*pt,Nt/2+.0055,18),null,ne),ae.add(a.glow,cn(.08*pt,Nt/2+.005,Nt/2+.009,12),null,ne);for(let Wt=0;Wt<5;Wt++){let rt=(Wt+.5)/5*se;ae.add(a.glow,cn(.0034,Nt/2,Nt/2+.002,6),Ge(.66*pt*Math.cos(rt),0,-.66*pt*Math.sin(rt)),ne)}ae.add(a.chrome,cn(.007,-.06,-Nt/2,10)),ae.add(a.black,cn(.016,-.065,-.05,12)),v(ne,[0,1,0],ut*L),pe.add(ae.done(u)),w(pe,y,{name:H===0?"BIG GEAR":"GEAR",layer:"mech",role:"mech",part:"gear",count:2,dir:[L,.25,0],dist:.3+.04*H,group:"gears"}),L>0&&at.push({c:de(ee-.02,et,dt),r:pt+.8*I+.012,kind:"gear"})})}}for(let T of[1,-1]){{let I=Z($(.565,.95),.565,-.022),P=g(ym("bearing",p,{size:.06,seed:3,detail:zi}),"mech","bearing"),L=A("BEARING",[T*I.p.x,I.p.y,I.p.z]);L.quaternion.setFromUnitVectors(de(0,1,0),de(T*I.n.x,I.n.y,0)),L.add(P),S(P,T);let nt=new dn("BEARING SEAT","mech");nt.add(a.black,cn(.064,-.016,0,32,.003)),L.add(nt.done(u)),w(L,y,{name:"BEARING",layer:"mech",role:"mech",part:"bearing",count:12,dir:[T,.3,0],dist:.3,group:"bearings"}),T>0&&at.push({c:I.p.clone().addScaledVector(I.n,-.01),r:.07,kind:"bearing"})}{let P=Z($(-.243,.78),-.243,-.004),L=Z($(-.243,.97),-.243,-.004),nt=de(T*P.p.x,P.p.y,-.243),H=de(T*L.p.x,L.p.y,-.243).clone().sub(nt),et=H.length(),dt=A("SMALL PISTON",nt.toArray());dt.quaternion.setFromUnitVectors(de(0,1,0),H.normalize());let st=new dn("SMALL PISTON","mech"),ut=.014,ht=.55*et,Nt=.6*et;st.add(a.graphite,un([[0,0],[ut-.003,0],[ut,.004],[ut,ht-.004],[ut-.004,ht],[0,ht]],18)),st.add(a.glow,sn(ut-.001,ut+.0028,ht*.35-.003,ht*.35+.003,18)),st.add(a.glow,sn(ut-.001,ut+.0028,ht*.7-.003,ht*.7+.003,18)),st.add(a.black,cn(.022,-.012,0,16,.002));let ee=st.node("rod");st.add(a.chrome,cn(.0055,0,Nt,10),null,ee),st.add(a.black,cn(.016,Nt-.01,Nt+.004,14,.002),null,ee),dt.add(st.done(u)),w(dt,y,{name:"SMALL PISTON",layer:"mech",role:"mech",part:"piston",count:3,dir:[T,.2,0],dist:.28,group:"pistons"}),E.push({obj:ee,ax:de(0,1,0),travel:.03,rest:de(0,et-Nt,0),ph:T>0?0:2}),ee.position.y=et-Nt,T>0&&wt(de(P.p.x,P.p.y,-.243),de(L.p.x,L.p.y,-.243),.028,"act",3)}}let Ft=(T,I,P=!1)=>{let L=new dn("HOSE","mech"),nt=new Pn(T,!1,"catmullrom",.5),j=nt.getLength(),H=Math.round(j/.013);L.add(P?a.hoseDark:a.hose,oa(Ac(T,I,{ribs:H/j,depth:.12,seg:di(H*3,24),radial:di(12,6)})));for(let et of[0,1]){let dt=nt.getPointAt(et),st=nt.getTangentAt(et).multiplyScalar(et===0?-1:1),ut=Mi(st.toArray());if(L.add(a.black,cn(I*1.2,-.02,.002,16,.002),pn(Ge(dt.x,dt.y,dt.z),ut)),L.add(a.chrome,cn(I*1.34,.002,.012,6),pn(Ge(dt.x,dt.y,dt.z),ut)),P){let ht=nt.getPointAt(et===0?.08:.92),Nt=nt.getTangentAt(et===0?.08:.92);L.add(a.glow,sn(I*1.08,I*1.2,-.004,.004,16),pn(Ge(ht.x,ht.y,ht.z),Mi(Nt.toArray())))}}return L.done(u)},Te=R.hoses||(()=>{let T=[],I=(nt,j,H)=>Z(nt,j,H).p,P=de(q.fore[0]-.085,q.fore[1]-q.pivotDrop-.15,q.fore[2]+Math.abs(q.crankZ));T.push({r:.023,pts:[I($(.4,1.075),.4,.012),I($(.36,1.07),.34,.05),I($(.27,1.045),.27,.06),I($(.19,1.02),.205,.045),P.clone().add(de(.04,.02,.03))]});let L=ft.clone().add(de(0,-.02,-Et*.82));return T.push({r:.019,dark:!0,pts:[L.clone().add(de(.02,0,0)),I($(.1,.73),.1,.035),I($(.02,.69),-.02,.03),I($(-.08,.72),-.09,.016)]}),T.push({r:.02,dark:!0,pts:[de(J.frame+.012,gt.y+.01,gt.z+.05),I($(.62,1.05),.6,.03),I($(.6,.99),.6,.035),I($(.585,.95),.585,.02)]}),T})();for(let T of[1,-1])for(let I of Te){let P=I.pts.map(L=>de(T*L.x,L.y,L.z));w(Ft(P,I.r,I.dark),y,{name:"HOSE",layer:"mech",role:"mech",part:"hose",count:I.dark?5:3,dir:[T,.5,0],dist:.35,group:"hoses"})}for(let T of Te){let I=new Pn(T.pts);for(let P=0;P<=8;P++)at.push({c:I.getPointAt(P/8),r:T.r+.012,kind:"hose"})}let jt=["gearPair","planetary","rotor","glowCoil"],ue=(T,I)=>{for(let P=I;P<I+500;P++){let L=Ci(P*7919+17>>>0);if(jt[Math.floor(L()*jt.length)]===T)return P}return I},G=[],C=[],ct=T=>{let I=Q(T.z),P=.76;return T.y<bt(T.z)+.01&&Math.pow(Math.abs(T.x)/(I.a*P),V)+Math.pow(Math.abs(T.y-I.yc)/(I.b*P),V)<1||Math.abs(T.x)<J.frame+.03&&Math.abs(T.y-gt.y)<O+.04&&Math.abs(T.z-gt.z)<At+.08},Gt=(T,I)=>at.some(P=>P.c.distanceTo(T)<P.r+I);for(let T of R.fillR||[.085,.066,.052,.042]){let I=.5*T/.26;for(let P=F+.05+T;P<=z-.06-T+1e-6;P+=.5*T)for(let L=26*Ae;L<=128*Ae;L+=I){let{p:nt,n:j}=Z(L,P);if(nt.y<Y(P)+.05)continue;let H=T,et=Math.min(.1,H*1.15),dt=nt.clone().addScaledVector(j,-.25*et);if(!(Gt(dt,H*.92)||!Zt(dt,H*.92))&&!C.some(st=>st.c.distanceTo(dt)<st.r+H*.92+.004)){for(;et>.035&&ct(nt.clone().addScaledVector(j,-et));)et-=.01;et<.035||(C.push({c:dt,r:H*.92}),G.push({th:L,zc:P,rw:H,depth:et,p:nt.clone(),n:j}))}}}let Rt=[];G.forEach((T,I)=>{for(let P of[1,-1]){let L=new Se;L.name="fill module",L.position.set(P*T.p.x,T.p.y,T.p.z),L.quaternion.setFromUnitVectors(de(0,1,0),de(P*T.n.x,T.n.y,T.n.z)),y.add(L);let nt=de(P*T.n.x,T.n.y+.3,T.n.z).normalize().toArray(),j=jt[(I+(P>0?0:2))%jt.length],H=ue(j,100+I*37+(P>0?0:500)),et=_m({M:d,glow:a.glow,glass:a.glaze,radius:T.rw,seed:H,depth:T.depth,density:1.15,detail:.85*zi});L.add(et.group);for(let dt of et.parts){dt.traverse(ht=>{ht.userData.role="mech",ht.isMesh&&(u.tris+=(ht.geometry.index?ht.geometry.index.count:ht.geometry.attributes.position.count)/3,u.glass.has(ht.material)&&u.clear.push(ht))});let st=dt.userData.kind,ut=st==="gearPair"||st==="planetary"||st==="spurGear"?"gear":st==="piston"?"piston":st==="hose"?"fillHose":st==="bearing"?"bearing":null;ut&&dt.traverse(ht=>{ht.userData.part=ut}),_.push({obj:dt,name:st==="cluster"?"SMALL PARTS":(st||"PART").toUpperCase(),layer:"mech",role:"mech",part:ut,count:dt.userData.count||1,dir:de(...nt),dist:.3,group:"fill",modelDir:!0});for(let ht of dt.userData.spinners||[])M.push({obj:ht.obj,ax:de(...ht.axis).normalize(),rate:ht.rate,rest:ht.obj.quaternion.clone()});for(let ht of dt.userData.slides||[])Rt.push({obj:ht.obj,ax:de(...ht.axis).normalize(),travel:ht.travel,rest:ht.obj.position.clone(),ph:Rt.length*1.7})}et.group.traverse(dt=>{dt.userData.role||(dt.userData.role="mech")})}}),E.push(...Rt);let ie=0;{let T=[],I=(P,L)=>Gt(P,L)||!Zt(P,L)||C.some(nt=>nt.c.distanceTo(P)<nt.r+L+.004)||T.some(nt=>nt.c.distanceTo(P)<nt.r+L+.004);for(let P of[.036,.028,.022])for(let L=F+.05+P;L<=z-.06-P+1e-6;L+=P)for(let nt=24*Ae;nt<=130*Ae;nt+=.9*P/.26){let{p:j,n:H}=Z(nt,L,-.004);if(j.y<Y(L)+.04)continue;let et=j.clone().addScaledVector(H,-.02);I(et,P*1.05)||ct(j.clone().addScaledVector(H,-.05))||T.push({c:et,r:P*1.05,p:j,n:H,rl:P})}T.forEach((P,L)=>{for(let nt of[1,-1]){let j=g(ia(x,{r:P.rl,w:.6*P.rl,seed:70+L%2,detail:.8*zi,faces:1,screws:4}),"mech");S(j,.5*(L%2?1:-1));let H=A("LENS UNIT",[nt*P.p.x,P.p.y,P.p.z]);H.quaternion.setFromUnitVectors(de(0,0,1),de(nt*P.n.x,P.n.y,P.n.z)),H.position.addScaledVector(de(nt*P.n.x,P.n.y,P.n.z),-.6*P.rl),H.add(j),w(H,y,{name:"LENS UNIT",layer:"mech",role:"mech",count:5,dir:[nt*P.n.x,P.n.y+.3,P.n.z],dist:.25,group:"lens-units"})}}),ie=T.length}for(let T of[1,-1]){let I=new dn("LEDS","mech"),P=0;for(let L of St.slice(0,It.length)){let{m:nt}=vt(L);for(let j of[56,88])for(let H of[1,-1]){let[et,dt,st,ut]=X(j*Ae,L.E.a,L.E.b),ht=de(T*(et+st*.004),L.E.yc+dt+ut*.004,L.z+H*(L.w/2+.008)).applyMatrix4(nt),Nt=de(T*st,ut,0);I.add(a.graphite,cn(.0075,-.006,.002,10),pn(Ge(ht.x,ht.y,ht.z),Mi(Nt.toArray()))),I.add(a.glow,un([[.005,.001],[.0036,.0045],[0,.0055]],10),pn(Ge(ht.x,ht.y,ht.z),Mi(Nt.toArray()))),P++}}w(I.done(u),y,{name:"LED DOTS",layer:"mech",role:"mech",count:P,dir:[T,.3,0],dist:.25,group:"leds"})}let re=fu(c.r),Ct=c.collars.map(T=>T[0]),Ut=[...Ct.slice(1),c.cone[0]],ce=T=>(c.rise+c.bend*T)*Ae,tt=[],kt=[];{let T=y,I=0;for(let P=0;P<=l;P++){let L=P<l?Ct[P]:c.cone[0],nt=P<l?Ut[P]:c.len,j=new Se;j.name=P<l?`abdomen ${P}`:"abdomen tail",P===0?j.position.copy(Ht):j.position.set(0,0,-(Ut[P-1]-Ct[P-1]));let H=ce((L+nt)/2);j.rotation.x=H-I,kt.push(H-I),I=H,T.add(j),T=j,tt.push(j)}}let Lt=[],le=[],qt=Oc;for(let T=0;T<l;T++){let I=tt[T],P=Ct[T],L=Ut[T],nt=L-P,j=c.collars[T][1]-c.collars[T][0],H=re(P+j/2),et=re((P+j+L)/2),dt=re(L+.02);{let st=new dn("ABDOMEN COLLAR","abdomen"),ut=j>.08,ht=Math.min(.014,j*(ut?.12:.25)),Nt=ut?j*.6:j,ee=ut?Math.min(j-.03,Nt+Math.max(.013,j*.075)):j,pe=.955*H;if(ut){st.add(a.armorCollar,un([[.8*H,0],[.95*H,0],[1.02*H,ht*.45],[1.04*H,ht*1.1],[1.02*H,ht*1.9],[1*H,ht*2.6],[1.006*H,(ht*2.6+Nt)/2],[.995*H,Nt-ht*.7],[.955*H,Nt],[.8*H,Nt],[.8*H,0]],48),qt(),st.root,"collar"),st.add(a.armorCollar,un([[.8*H,ee],[.92*H,ee],[pe,ee+ht*.5],[1.004*pe,(ee+j)/2],[pe,j-ht*.5],[.92*H,j],[.8*H,j],[.8*H,ee]],48),qt(),st.root,"collar"),st.add(a.black,sn(.82*H,.935*H,Nt-.001,ee+.001,48),qt()),st.add(a.chrome,sn(.9*H,.94*H,(Nt+ee)/2-.0025,(Nt+ee)/2+.0025,48),qt());let ne=(ht*2.6+Nt)/2;for(let pt=0;pt<8;pt++){let Wt=pt/8*se+Math.PI/8,rt=de(Math.sin(Wt),Math.cos(Wt),0);st.add(a.rivet,ks(.0085,.0068),pn(Ge(rt.x*1.006*H,rt.y*1.006*H,-ne),Mi(rt.toArray())))}}else st.add(a.armorCollar,un([[.8*H,0],[.93*H,0],[.98*H,ht*.5],[H,ht*1.6],[1.01*H,j/2],[H,j-ht*1.6],[.98*H,j-ht*.5],[.93*H,j],[.8*H,j],[.8*H,0]],48),qt(),st.root,"collar");st.add(a.chrome,sn(.78*H,.83*H,-.004,.001,36),qt());for(let ne=0;ne<3;ne++){let pt=ne/3*se+Math.PI/3;st.add(a.graphite,Di([[.018,.018,.012,.965*et*Math.sin(pt),.965*et*Math.cos(pt),-j-.004]]))}let ae=A("ABDOMEN COLLAR");ae.add(st.done(u)),w(ae,I,{name:T===0?"ROOT COLLAR":"ABDOMEN COLLAR",layer:"abdomen",role:"abdomen",count:13,dir:[0,1,0],dist:.3,group:"abdomen-collars"})}{let st=j+.006,ut=nt-.01,ht=new dn("ABDOMEN FLANGES","abdomenGlass");ht.add(a.graphite,un([[.5*et,st-.006],[.9*et,st-.006],[.92*et,st-.002],[.92*et,st+.01],[.88*et,st+.014],[.5*et,st+.014]],40),qt()),ht.add(a.graphite,un([[.5*et,ut-.014],[.88*et,ut-.014],[.92*et,ut-.01],[.92*et,ut+.004],[.89*et,nt],[.5*et,nt]],40),qt()),ht.add(a.glow,sn(.915*et,.93*et,ut-.006,ut-.001,40),qt()),ht.add(a.hull,cn(.5*et,j-.01,nt,24),qt());let Nt=Math.max(1,Math.round((ut-st)/.12));for(let pt=1;pt<Nt;pt++){let Wt=Yt(st,ut,pt/Nt);ht.add(a.black,sn(.49*et,.8*et,Wt-.009,Wt+.009,32),qt()),ht.add(a.chrome,sn(.78*et,.83*et,Wt-.005,Wt+.005,32),qt())}let ee=A("ABDOMEN FLANGES");ee.add(ht.done(u)),w(ee,I,{name:"ABDOMEN CORE",layer:"abdomen",role:"abdomenGlass",count:3+Nt,dir:[0,1,0],dist:.22,group:"abdomen-flanges"});let pe=new dn("ABDOMEN GLASS","abdomenGlass"),ae=.86*et;pe.add(a.glazeDark,un([[ae,st+.01],[ae,ut-.01]],40),qt());for(let pt=0;pt<Nt;pt++){let Wt=Yt(st,ut,pt/Nt)+.012,rt=Yt(st,ut,(pt+1)/Nt)-.012,Vt=Math.max(2,Math.round((rt-Wt)/(.3*et)));pe.add(h[T],so(du(.63*et,Wt,rt,Vt,16,T*1.3+pt),.06*et,Vt*16,7),qt())}pe.add(a.glowHi,cn(.03*et,st+.008,ut-.008,6),pn(qt(),Ge(.5*et,0,0)));let ne=A("ABDOMEN GLASS");ne.add(pe.done(u)),w(ne,I,{name:"ABDOMEN GLASS",layer:"abdomen",role:"abdomenGlass",part:"glass",count:2+Nt,dir:[0,1,.2],dist:.18,group:"abdomen-glass"})}for(let st=0;st<3;st++){let ut=st/3*se+Math.PI/3,ht=de(.965*et*Math.sin(ut),.965*et*Math.cos(ut),-j-.01),Nt=de(.965*dt*Math.sin(ut),.965*dt*Math.cos(ut),.004),ee=nt-j-.014,pe=.55*ee,ae=.62*ee,ne=A("ABDOMEN STRUT",ht.toArray()),pt=new dn("ABDOMEN STRUT","abdomenGlass"),Wt=pt.node("aim"),rt=.042*et;pt.add(a.graphite,un([[0,0],[rt*.7,0],[rt,.004],[rt,pe-.003],[rt*.6,pe],[0,pe]],10),null,Wt);for(let W of[.3,.7])pt.add(a.glow,sn(rt*.98,rt*1.15,pe*W-.004,pe*W+.004,10),null,Wt);let Vt=pt.node("rod",Wt);pt.add(a.chrome,cn(rt*.45,0,ae,8),null,Vt),pt.add(a.chrome,cn(rt*.85,ae-.006,ae,8,.001),null,Vt),ne.add(pt.done(u)),w(ne,I,{name:"ABDOMEN STRUT",layer:"abdomen",role:"abdomenGlass",count:2,dir:[Math.sin(ut),Math.cos(ut),0],dist:.2,group:"abdomen-struts"}),Lt.push({aim:Wt,rod:Vt,bone:T,base:ht,endLocal:Nt,Lr:ae})}le.push({bone:I,s0:P,s1:L,r:H,collar:j})}let Qt=new ln;Qt.name="abdomenTip";let Re=[];{let T=tt[l],I=c.cone[0],P=c.cone[1],L=P-I,nt=re(I)*.98,j=Math.max(.035,re(P)*.55),H=new dn("TAIL CONE","abdomen"),et=[[.4*nt,0],[.93*nt,0],[.98*nt,.008],[nt,.022]];for(let ne=1;ne<=6;ne++){let pt=ne/6;et.push([Yt(nt,j,Math.pow(pt,1.15)),Yt(.022,L-.01,pt)])}et.push([j*.9,L],[.35*j,L]),H.add(a.armorCollar,un(et,44),qt(),H.root,"cone"),H.add(a.black,sn(.99*Yt(nt,j,.3),1.02*Yt(nt,j,.3),L*.3-.003,L*.3+.003,40),qt());for(let ne=0;ne<4;ne++){let pt=ne/4*se+Math.PI/4,Wt=Yt(nt,j,.55),rt=de(Math.sin(pt),Math.cos(pt),(nt-j)/L).normalize();H.add(a.rivet,ks(.0062,.005),pn(Ge(Wt*Math.sin(pt),Wt*Math.cos(pt),-L*.55),Mi(rt.toArray())))}let dt=A("TAIL CONE");dt.add(H.done(u)),w(dt,T,{name:"TAIL CONE",layer:"abdomen",role:"abdomen",count:5,dir:[0,.4,-1],dist:.3,group:"abdomen-tail"});let st=Math.max(L+.04,(c.clasp??P)-I);{let ne=new dn("TAIL SOCKET","abdomen"),pt=.9*j,Wt=.72*j;ne.add(a.graphite,un([[.3*j,L-.004],[pt,L-.004],[pt,L+.012],[Yt(pt,Wt,.5)*1.04,Yt(L,st,.5)],[Wt,st-.016],[.86*Wt,st],[.3*j,st]],32),qt());let rt=Math.max(2,Math.round((st-L)/.035));for(let W=1;W<rt;W++){let it=Yt(L+.02,st-.024,W/rt),ot=Yt(pt,Wt,(it-L)/(st-L))*1.035;ne.add(a.black,sn(ot*.97,ot*1.03,it-.004,it+.004,28),qt())}ne.add(a.glow,sn(.4*j,.62*j,L,L+.003,24),qt()),ne.add(a.glow,sn(Wt*.98,Wt*1.06,st-.012,st-.006,24),qt());for(let W=0;W<4;W++){let it=W/4*se;ne.add(a.rivet,ks(.0052,.0042),pn(Ge(pt*1.01*Math.sin(it),pt*1.01*Math.cos(it),-(L+.007)),Mi([Math.sin(it),Math.cos(it),0])))}let Vt=A("TAIL SOCKET");Vt.add(ne.done(u)),w(Vt,T,{name:"TAIL SOCKET",layer:"abdomen",role:"abdomen",count:3+rt,dir:[0,.3,-1],dist:.32,group:"abdomen-tail"})}let ut=new dn("CLASPERS","abdomen"),ht=-st+.004,Nt=(ne,pt,Wt,rt)=>{let Vt=de(Math.sin(ne),Math.cos(ne),0),W=de(Math.cos(ne),-Math.sin(ne),0),it=Vt.clone().multiplyScalar(.5*j).add(de(0,0,ht)),ot=di(16,8),Mt=[],mt=[];for(let Pt=0;Pt<=ot;Pt++){let te=Pt/ot,$t=Wt*te+.6*Wt*te*te,Jt=it.clone().addScaledVector(de(0,0,-1),pt*te).addScaledVector(Vt,pt*Math.sin($t)*.55);mt.push(Jt)}for(let Pt=0;Pt<=ot;Pt++){let te=Pt/ot,$t=mt[Pt],Jt=mt[Math.min(ot,Pt+1)].clone().sub(mt[Math.max(0,Pt-1)]).normalize(),ge=Vt.clone().sub(Jt.clone().multiplyScalar(Vt.dot(Jt))).normalize(),Ce=new k().crossVectors(ge,Jt).normalize(),Be=rt*(1-Math.pow(te,1.4))+.0015,Fe=.0055*(1-.6*te)+.0012,We=.25*Be,Ne=.75*Be,ve=[[We,0],[.5*We,Fe],[-.5*Ne,.6*Fe],[-Ne,0],[-.5*Ne,-.6*Fe],[.5*We,-Fe]];Mt.push({o:$t,e1:ge,e2:Ce,prof:ve})}ut.add(a.claw,pu(Mt,40),null,ut.node("blade"),"clasper");let Tt=[];for(let Pt=0;Pt<=ot-1;Pt++){let te=Pt/ot,$t=rt*(1-Math.pow(te,1.4))+.0015;Tt.push(mt[Pt].clone().addScaledVector(Vt,-(.75*$t*.9)))}return ut.add(a.glow,so(Tt,.0028,40,5)),ut.add(a.armor,un([[rt*.85,-.004],[rt*1.15,0],[rt*1.2,.022],[rt*.95,.034]],16),pn(Ge(it.x,it.y,it.z),Mi([0,0,-1]))),Re.push({ang:ne,len:pt,tip:mt[ot].clone()}),mt[ot]},ee=c.blades||[[0,.29,.18,.022],[2.2,.27,.22,.02],[-2.2,.27,.22,.02]],pe=ee.map(([ne,pt,Wt,rt])=>Nt(ne,pt,Wt,rt));for(let ne of[1,-1]){let pt=de(ne*.82*Yt(nt,j,.85),0,-L*.9),Wt=[0,.33,.66,1].map(rt=>pt.clone().add(de(ne*(.03*rt+.03*rt*rt),-.035*rt*rt,-.075*rt)));ut.add(a.claw,oa(iu(Wt,.011,.0015,di(16,8),di(8,5))),null,ut.root,"hook"),ut.add(a.graphite,cn(.014,-.006,.006,12),pn(Ge(pt.x,pt.y,pt.z),Mi([ne,0,0])))}let ae=A("CLASPERS");ae.add(ut.done(u)),w(ae,T,{name:"CLASPERS",layer:"abdomen",role:"abdomen",count:ee.length+2+ee.length,dir:[0,.2,-1],dist:.35,group:"abdomen-tail"}),Qt.position.set(0,0,-(c.len-c.cone[0])),T.add(Qt)}let Ue=t.leg,_t=Ue.r,fe=Ue.femur,De=Ue.tibia,oe=Ue.tarsus[0],Ye=Ue.tarsus[1],Sn=Ue.claw,Vn=Sn/(Math.PI/2),ri=Ue.koff,Ts=(T,I,P,L,nt,j,H)=>{let et=Math.hypot(H[0],H[1]),dt=H[0]/et,st=I*H[1]/et,ut=ae=>{let ne=Yt(P,L,ae),pt=nt(ne)+j*Math.sin(Math.PI*ae);return de(dt*pt,ne,st*pt)},ht=[];for(let ae=0;ae<=16;ae++)ht.push(ut(ae/16));T.add(a.hose,so(ht,.0042,48,6));let Nt=new Pn(ht),ee=Nt.getLength(),pe=Math.floor(ee*.62/.017);for(let ae=0;ae<=pe;ae++){let ne=.19+.62*ae/Math.max(1,pe),pt=Nt.getPointAt(ne),Wt=Nt.getTangentAt(ne);T.add(ae%3===1?a.glow:a.cyanMetal,sn(.0047,.0078,-.0034,.0034,10),pn(Ge(pt.x,pt.y,pt.z),Mi(Wt.toArray())))}for(let ae of[0,1]){let ne=ut(ae);T.add(a.legMetal,Di([[.012,.012,.012,ne.x*.96,ne.y,ne.z*.96]]))}},Ni=[],mr=[],As=[],oi=["F","M","H"];for(let T=0;T<3;T++)for(let I of[1,-1]){let P=(I>0?"L":"R")+oi[T],L=de(...b(t.hips[oi[T]],I)),nt=t.feet[P],j=de(nt[0],0,nt[1]),H=Ni.length,et=new Se;et.name=`leg ${P}`,et.position.copy(L),y.add(et);let dt=new Se;dt.name="femur",et.add(dt);let st=new Se;st.name="tibia",st.position.set(0,fe,I*ri),dt.add(st);let ut=new Se;ut.name="tarsus 1",ut.position.y=De,st.add(ut);let ht=new Se;ht.name="tarsus 2",ht.position.y=oe,ut.add(ht);let Nt=new Se;Nt.name="claws",Nt.position.y=Ye,ht.add(Nt);let ee=new ln;ee.name=`foot ${P}`,ee.position.set(Vn,Vn,0),Nt.add(ee);let pe=40,ae=[0,.4,1];{let pt=g(ia(p,{r:.95*_t,w:.72*_t,seed:pe,detail:.8*zi,faces:2,screws:4}),"leg","joint");S(pt,.7);let Wt=A("HIP JOINT");Wt.add(pt),w(Wt,et,{name:"HIP JOINT",layer:"legs",role:"leg",part:"joint",count:5,dir:[1,-.5,0],dist:.25,group:"leg-joints"});let rt=new dn("HIP SOCKET","leg"),Vt=.075;rt.add(a.legMetal,cn(.72*_t,0,Vt,16,.003),Ge(L.x,L.y,L.z)),rt.add(a.glow,sn(.72*_t,.8*_t,Vt*.45-.003,Vt*.45+.003,16),Ge(L.x,L.y,L.z)),rt.add(a.chrome,sn(.7*_t,.86*_t,Vt-.012,Vt-.004,16),Ge(L.x,L.y,L.z)),w(rt.done(u),y,{name:"HIP SOCKET",layer:"legs",role:"leg",count:3,dir:[I,-1,0],dist:.2,group:"leg-joints"})}{let pt=_t,Wt=.9*_t,rt=Tt=>Yt(pt,Wt,Tt/fe),Vt=new dn("FEMUR","leg");Vt.add(a.legMetal,cn(.42*_t,.02,fe-.02,12)),Vt.add(a.legMetal,Di([[.5*_t,fe-.1,.9*_t,.25*_t,fe/2+.01,0]]));let W=g(Ic(f,{len:.05,r:.86*_t,n:2,seed:pe+5,detail:.8*zi,lit:0}),"leg");W.position.y=.022;for(let Tt of[fe-.026])Vt.add(a.chrome,sn(.42*_t,.68*_t,Tt-.006,Tt+.006,16));let it=new dn("FEMUR PLATES","leg");for(let[Tt,Pt]of[[.08,.195],[.235,fe-.035]]){if(it.add(a.armorLeg,ra(Tt,Pt,rt(Tt),rt(Pt),{ha:1.55,th:.0085,n:16,bulge:.05})),Pt-Tt>.08){let te=(Tt+Pt)/2;it.add(a.black,ra(te-.004,te+.004,rt(te)*1.05+.0025,rt(te)*1.05+.0025,{ha:1.59,th:.0045,n:16,bulge:0,crown:0,endLen:.003}))}for(let te of[.22,.78]){let $t=Yt(Tt,Pt,te);for(let Jt of[Math.PI-.5,Math.PI+.5])it.add(a.rivet,ks(.005,.004),pn(Ge(rt($t)*1.02*Math.cos(Jt),$t,-rt($t)*1.02*Math.sin(Jt)),Mi([Math.cos(Jt),0,-Math.sin(Jt)])))}}let ot=.215;Vt.add(a.glaze,un([[.82*_t,ot-.02],[.82*_t,ot+.02]],18)),Vt.add(a.glow,cn(.56*_t,ot-.015,ot+.015,14));for(let Tt of[ot-.023,ot+.023])Vt.add(a.chrome,sn(.6*_t,.86*_t,Tt-.004,Tt+.004,18));{let Pt=fe-.075,te=du(1.24*_t,.085,Pt,1.25,24,.6).map($t=>de(...$t));Vt.add(a.hose,oa(Ac(te,.0042,{ribs:150,depth:.16,seg:di(220,80),radial:di(7,5)})));for(let $t of[te[0],te[te.length-1]]){let Jt=de($t.x,0,$t.z).normalize();Vt.add(a.legMetal,Di([[.011,.012,.011,$t.x-Jt.x*.004,$t.y,$t.z-Jt.z*.004]]))}}Ts(Vt,I,.035,fe-.025,Tt=>1.15*_t,.85*_t,[.8,-.6]),Vt.add(a.glow,cn(.004,0,.003,8),pn(Ge(-.7*_t,.14,.7*_t),Mi([-.7,0,.7])));let Mt=A("FEMUR");Mt.add(W),Mt.add(Vt.done(u)),w(Mt,dt,{name:"FEMUR",layer:"legs",role:"leg",part:"femur",count:7,dir:ae,dist:.3,group:"leg-femurs"});let mt=A("FEMUR PLATES");mt.add(it.done(u)),w(mt,dt,{name:"FEMUR PLATES",layer:"legs",role:"leg",count:10,dir:[-1,.5,0],dist:.35,group:"leg-plates"})}{let pt=[.62*_t,.07],Wt=[.55*_t,.062],rt=.5*fe,Vt=.62*fe,W=A("LEG ACTUATOR",[pt[0],pt[1],0]),it=new dn("LEG ACTUATOR","leg"),ot=it.node("aim"),Mt=.3*_t;it.add(a.legMetal,un([[0,-.006],[Mt*.8,-.006],[Mt,-.002],[Mt,rt-.004],[Mt*.7,rt],[0,rt]],12),null,ot),it.add(a.glow,sn(Mt*.98,Mt*1.14,rt*.7-.004,rt*.7+.004,12),null,ot),it.add(a.chrome,sn(Mt*.98,Mt*1.1,rt*.2-.003,rt*.2+.003,12),null,ot);let mt=it.node("rod",ot);it.add(a.chrome,cn(Mt*.45,0,Vt,8),null,mt),it.add(a.chrome,cn(Mt*.8,Vt-.006,Vt+.002,10,.001),null,mt),W.add(it.done(u)),w(W,dt,{name:"LEG ACTUATOR",layer:"legs",role:"leg",part:"legPiston",count:3,dir:[1,-.4,0],dist:.32,group:"leg-actuators"}),As.push({aim:ot,rod:mt,base:pt,endT:Wt,Lr:Vt,tibia:st,LF:fe})}{let pt=g(ia(p,{r:1*_t,w:.62*ri,seed:pe+1,detail:.8*zi,faces:2,screws:4}),"leg","joint");S(pt,.7),pt.position.z=-I*ri*.5;let Wt=A("KNEE JOINT");Wt.add(pt);let rt=new dn("KNEE LUG","leg");rt.add(a.legMetal,Di([[.016,.028,.014,.55*_t,.05,-I*ri]])),rt.add(a.chrome,cn(.0035,-.012,.012,8),pn(Ge(.55*_t,.062,-I*ri),Ji())),Wt.add(rt.done(u)),w(Wt,st,{name:"KNEE JOINT",layer:"legs",role:"leg",part:"joint",count:6,dir:ae,dist:.3,group:"leg-joints"})}{let pt=.85*_t,Wt=.72*_t,rt=mt=>Yt(pt,Wt,mt/De),Vt=new dn("TIBIA","leg");Vt.add(a.legMetal,cn(.36*_t,.02,De-.015,12)),Vt.add(a.legMetal,Di([[.42*_t,De-.1,.8*_t,.22*_t,De*.52,0]]));let W=new dn("TIBIA PLATES","leg");for(let[mt,Tt]of[[.045,.165],[.205,De-.03]]){if(W.add(a.armorLeg,ra(mt,Tt,rt(mt),rt(Tt),{ha:1.5,th:.0075,n:16,bulge:.05})),Tt-mt>.08){let Pt=(mt+Tt)/2;W.add(a.black,ra(Pt-.004,Pt+.004,rt(Pt)*1.05+.0025,rt(Pt)*1.05+.0025,{ha:1.54,th:.0045,n:16,bulge:0,crown:0,endLen:.003}))}for(let Pt of[.25,.75]){let te=Yt(mt,Tt,Pt);W.add(a.rivet,ks(.0045,.0036),pn(Ge(-rt(te)*1.02,te,0),Mi([-1,0,0])))}}let it=.185;Vt.add(a.glaze,un([[.72*_t,it-.02],[.72*_t,it+.02]],16)),Vt.add(a.glow,so(du(.46*_t,it-.015,it+.015,2.5,12),.0042,30,5));for(let mt of[it-.023,it+.023])Vt.add(a.chrome,sn(.5*_t,.76*_t,mt-.004,mt+.004,16));Ts(Vt,I,.03,De-.04,mt=>1.1*rt(mt),.7*_t,[-.6,.8]);for(let mt of[.28,.45,.68,.84]){let Tt=mt*De,Pt=rt(Tt)*.75;Vt.add(a.claw,oa(iu([[Pt,Tt,0],[Pt+.016,Tt+.011,0],[Pt+.027,Tt+.027,0]],.005,8e-4,10,6)))}let ot=A("TIBIA");ot.add(Vt.done(u)),w(ot,st,{name:"TIBIA",layer:"legs",role:"leg",part:"tibia",count:8,dir:ae,dist:.35,group:"leg-tibias"});let Mt=A("TIBIA PLATES");Mt.add(W.done(u)),w(Mt,st,{name:"TIBIA PLATES",layer:"legs",role:"leg",count:6,dir:[-1,.5,0],dist:.4,group:"leg-plates"})}{let pt=g(ia(p,{r:.8*_t,w:.56*_t,seed:pe+2,detail:.75*zi,faces:2,screws:3}),"leg","joint");S(pt,.7);let Wt=A("ANKLE JOINT");Wt.add(pt),w(Wt,ut,{name:"ANKLE JOINT",layer:"legs",role:"leg",part:"joint",count:4,dir:ae,dist:.35,group:"leg-joints"})}{let pt=.66*_t,Wt=.56*_t,rt=it=>Yt(pt,Wt,it/oe),Vt=new dn("TARSUS","leg");Vt.add(a.legMetal,cn(.32*_t,.015,oe-.01,10));for(let it of[.155,oe-.028])Vt.add(a.legMetal,sn(.3*_t,.6*_t,it-.008,it+.008,14)),Vt.add(a.glow,sn(.6*_t,.66*_t,it-.003,it+.003,14));for(let[it,ot]of[[.035,.12],[.19,oe-.06]])Vt.add(a.armorLeg,ra(it,ot,rt(it),rt(ot),{ha:1.6,th:.0065,n:12,bulge:.04,endLen:.012})),Vt.add(a.rivet,ks(.0048,.0038),pn(Ge(-rt((it+ot)/2)*1.02,(it+ot)/2,0),Mi([-1,0,0])));for(let[it,ot]of[[.12,.145],[oe-.06,oe-.036]])Vt.add(a.legMetal,cn(.56*_t,it+.003,ot-.003,14,.002));let W=A("TARSUS");W.add(Vt.done(u)),w(W,ut,{name:"TARSUS 1",layer:"legs",role:"leg",part:"tarsus",count:5,dir:ae,dist:.4,group:"leg-tarsi"})}{let pt=g(ia(p,{r:.64*_t,w:.46*_t,seed:pe+3,detail:.7*zi,faces:2,screws:3}),"leg","joint");S(pt,.7);let Wt=A("TARSAL JOINT");Wt.add(pt);let rt=2,Vt=(Ye-.03)/rt;for(let it=0;it<rt;it++){let ot=Yt(.52,.44,it/Math.max(1,rt-1))*_t,Mt=g(Ic(f,{len:Vt-.006,r:ot,n:3,seed:pe+4+it,detail:.75*zi,lit:1}),"leg");Mt.position.y=.022+it*Vt,Wt.add(Mt)}let W=new dn("TARSUS 2","leg");W.add(a.armorLeg,ra(.026,.022+Vt-.008,.56*_t,.54*_t,{ha:1.5,th:.006,n:8,endLen:.01})),W.add(a.legMetal,cn(.3*_t,0,Ye,10)),Wt.add(W.done(u)),w(Wt,ht,{name:"TARSUS 2",layer:"legs",role:"leg",part:"tarsus",count:1+rt+1,dir:ae,dist:.42,group:"leg-tarsi"})}{let pt=new dn("CLAWS","claw");pt.add(a.chrome,un([[.3*_t,-.006],[.56*_t,-.004],[.58*_t,.012],[.46*_t,.02]],14));for(let rt of[.0135,-.0135]){let Vt=[];for(let W=0;W<=9;W++){let it=W/9*(Math.PI/2);Vt.push(de(Vn-Vn*Math.cos(it),Vn*Math.sin(it)+.004*Math.sin(2*it),rt*(1-.35*W/9)))}Vt[0].y=.006,pt.add(a.claw,oa(iu(Vt,.5*_t,.0012,di(30,12),di(10,6))),null,pt.node("hook"),"claw")}let Wt=A("CLAWS");Wt.add(pt.done(u)),w(Wt,Nt,{name:"CLAW PAIR",layer:"claws",role:"claw",count:3,dir:[.3,1,0],dist:.35,group:"claws"})}let ne={key:P,s:I,pair:T,idx:H,hip:L,rest:j,root:et,femur:dt,tibia:st,tarsus:[ut,ht],claw:Nt,foot:ee,br:Ue.pose[P][0],d1:Ue.pose[P][1]*Ae,d2:Ue.pose[P][2]*Ae,claws:2,lengths:{femur:fe,tibia:De,tarsus:oe+Ye,tarsusParts:[oe,Ye],claw:Sn},tuck:(()=>{let pt=t.tuck.thf[T]*Ae,Wt=pt+t.tuck.knee[T]*Ae,rt=Wt+t.tuck.d1[T]*Ae;return{yaw:I*t.tuck.yaw[T]*Ae,thf:pt,tht:Wt,a1:rt,a2:rt+t.tuck.d2[T]*Ae}})()};Ni.push(ne),mr.push(ee)}let Rs=(T,I)=>{let P=De+oe*Math.cos(T)+(Ye+Vn)*Math.cos(T+I)+Vn*Math.sin(T+I),L=oe*Math.sin(T)+(Ye+Vn)*Math.sin(T+I)-Vn*Math.cos(T+I);return{Lw:Math.hypot(P,L),dl:Math.atan2(L,P)}};for(let T of Ni)Object.assign(T,Rs(T.d1,T.d2));for(let T of Ni){let I=T.claw;I.updateWorldMatrix(!0,!0);let P=I.matrixWorld.clone().invert(),L=new k;T.supportPoints=[],I.traverse(nt=>{if(!nt.isMesh)return;let j=nt.geometry.attributes.position,H=P.clone().multiply(nt.matrixWorld);for(let et=0;et<j.count;et++)L.fromBufferAttribute(j,et).applyMatrix4(H),T.supportPoints.push(L.clone())})}let ts=new he;function uo(T,I){ts.identity();for(let nt of[T.root,T.femur,T.tibia,...T.tarsus,T.claw])nt.updateMatrix(),ts.multiply(nt.matrix);let P=ts.elements,L=1/0;for(let nt of T.supportPoints)L=Math.min(L,P[1]*nt.x+P[5]*nt.y+P[9]*nt.z+P[13]);return I-L}let Ys=(T,I,P)=>{let L=T.rest.x-T.hip.x,nt=T.rest.z-T.hip.z,j=Math.hypot(L,nt),H=T.s*ri,et=Math.sqrt(Math.max(1e-6,j*j-H*H)),dt=I-T.hip.y;P.yaw=Math.atan2(L,nt)+Math.asin(Ie(H/j,-1,1));let st=T.Lw,ut=Math.hypot(et,dt),ht=et,Nt=dt,ee=fe+st-1e-4,pe=Math.abs(fe-st)+1e-4;ut>ee&&(ht*=ee/ut,Nt*=ee/ut,ut=ee),ut<pe&&(ht*=pe/ut,Nt*=pe/ut,ut=pe);let ae=Ie((fe*fe+ut*ut-st*st)/(2*fe*ut),-1,1);P.thf=Math.atan2(Nt,ht)+T.br*Math.acos(ae);let ne=fe*Math.cos(P.thf),pt=fe*Math.sin(P.thf);return P.tht=Math.atan2(Nt-pt,ht-ne)-T.dl,P.a1=P.tht+T.d1,P.a2=P.a1+T.d2,P};for(let T of Ni)T.standing=Ys(T,0,{yaw:0,thf:0,tht:0,a1:0,a2:0});let Hr=(T,I,P)=>{let L=I-T;for(;L>Math.PI;)L-=se;for(;L<-Math.PI;)L+=se;return T+L*P},Ui=(T,I,P,L,nt,j)=>{T.root.rotation.y=I-Math.PI/2,T.femur.rotation.z=P-Math.PI/2,T.tibia.rotation.z=L-P,T.tarsus[0].rotation.z=nt-L,T.tarsus[1].rotation.z=j-nt},Fi=new ln;Fi.name="neck",Fi.position.copy(Ot),y.add(Fi);let es={glow:a.glow.emissiveIntensity,glowHi:a.glowHi.emissiveIntensity,hose:a.hose.emissiveIntensity,glaze:a.glaze.emissiveIntensity,glazeDark:a.glazeDark.emissiveIntensity,glazeLit:a.glazeLit.emissiveIntensity},Zs=2.5,On={yaw:0,thf:0,tht:0,a1:0,a2:0},ps=tt.length,wi=(T={})=>{let I=T.t??0,P=Ie(T.power??1),L=Ie(T.flap??0),nt=Ie(T.perch??1),j=Ie(T.flight??1-nt),H=Ie(T.glow??.5),et=T.spin??I,dt=Ie(T.legsDown??Math.max(nt,1-j)),st=Ie(T.sway??1);a.glow.emissiveIntensity=P*es.glow*(.9+.15*H),a.glowHi.emissiveIntensity=P*es.glowHi*(.85+.25*H),a.coil.emissiveIntensity=Zs*P*(.9+.3*H*(.5+.5*Math.sin(se*1.3*I))),a.heart.emissiveIntensity=Zs*P*(.85+.35*H*(.5+.5*Math.sin(se*.9*I+1))),a.hose.emissiveIntensity=es.hose*(.6+.4*P),a.glaze.emissiveIntensity=es.glaze*(.3+.7*P),a.glazeDark.emissiveIntensity=es.glazeDark*(.3+.7*P),a.glazeLit.emissiveIntensity=es.glazeLit*P*(.85+.3*H*(.5+.5*Math.sin(se*.9*I+1)));for(let rt=0;rt<l;rt++){let Vt=se*(.55*I-.16*rt),W=Math.pow(Math.max(0,Math.sin(Vt)),4);h[rt].emissiveIntensity=2*P*(.8+.12*H+.45*H*W)}let ut=Ie((nt-.8)/.2),ht=ut>0&&ut<1?-t.dip*Math.sin(Math.PI*ut)*Math.sqrt(1-ut)*1.5:0,Nt=.003*P*Math.sin(se*.35*I)*v0(.8,1,nt)*(1-j),ee=T.beat??se*q.hz*I,pe=.005*j*L*Math.sin(ee+.6);y.position.y=ht+Nt+pe;for(let rt=0;rt<4;rt++){let Vt=Me[rt],W=Vt.userData.drive,it=ee+(W.wing==="hind"?se*q.lead:0),ot=Ae*((1-nt)*q.flightDihedral+(q.dihedral&&q.dihedral[W.wing]||0))+L*W.amp*Math.sin(it);W.flap=L,W.phase=it,W.angle=ot,Vt.userData.hinge.rotation.z=ot,Vt.userData.crank.rotation.z=ot}for(let rt of me){let Vt=rt.eyeY(rt.frame.userData.drive.angle),W=Vt[0]-rt.base[0],it=Vt[1]-rt.base[1];rt.aim.rotation.z=Math.atan2(-W,it),rt.rod.position.y=Math.hypot(W,it)-rt.Lr}for(let rt of M)rt.obj.quaternion.copy(rt.rest).multiply(xw.setFromAxisAngle(rt.ax,rt.rate*et));for(let rt of E)rt.obj.position.copy(rt.rest).addScaledVector(rt.ax,rt.travel*(.5+.5*Math.sin(et*4+rt.ph))*P);let ae=st*(1-.7*j);for(let rt=0;rt<ps;rt++){let Vt=rt/(ps-1),W=tt[rt];W.rotation.x=kt[rt]-(rt===0?2.5*Ae*j:0)+ae*Ae*(.22+.5*Vt)*(.6*Math.sin(se*.16*I-1.3*Vt)+.4*Math.sin(se*.27*I+.7-2.1*Vt)),W.rotation.y=ae*Ae*(.3+.6*Vt)*(.7*Math.sin(se*.12*I-1.6*Vt+.4)+.3*Math.sin(se*.31*I-2.4*Vt))}for(let rt of Lt){let Vt=tt[rt.bone+1];Vt.updateMatrix(),Tm.copy(rt.endLocal).applyMatrix4(Vt.matrix),_0.copy(Tm).sub(rt.base);let W=_0.length();rt.aim.quaternion.setFromUnitVectors(Am,_0.multiplyScalar(1/W)),rt.rod.position.y=W-rt.Lr}let ne=v0(.6,.8,nt),pt=v0(0,1,dt),Wt=-y.position.y;for(let rt=0;rt<Ni.length;rt++){let Vt=Ni[rt],W=Vt.standing,it=Vt.tuck,ot=Hr(it.yaw,W.yaw,pt),Mt=Yt(it.thf,W.thf,pt),mt=Yt(it.tht,W.tht,pt),Tt=Yt(it.a1,W.a1,pt),Pt=Yt(it.a2,W.a2,pt);if(ne>0){let te=Wt;for(let $t=0;$t<3;$t++)Ys(Vt,te,On),Ui(Vt,On.yaw,On.thf,On.tht,On.a1,On.a2),te+=uo(Vt,Wt);ot=Hr(ot,On.yaw,ne),Mt=Yt(Mt,On.thf,ne),mt=Yt(mt,On.tht,ne),Tt=Yt(Tt,On.a1,ne),Pt=Yt(Pt,On.a2,ne)}Ui(Vt,ot,Mt,mt,Tt,Pt)}for(let rt of As){let Vt=rt.tibia.rotation.z,W=Math.cos(Vt),it=Math.sin(Vt),ot=rt.endT[0]*W-rt.endT[1]*it-rt.base[0],Mt=rt.LF+rt.endT[0]*it+rt.endT[1]*W-rt.base[1];rt.aim.rotation.z=Math.atan2(-ot,Mt),rt.rod.position.y=Math.hypot(ot,Mt)-rt.Lr}};wi({t:0}),m.updateMatrixWorld(!0);{let T=new ke;for(let I of _)I.modelDir||I.dir.applyQuaternion(I.obj.parent.getWorldQuaternion(T)),I.dir=I.dir.normalize().toArray(),delete I.modelDir}{let T=[a.armorBand,a.armorCollar,a.glazeDark,a.armorLeg,a.legMetal];if(i.env)for(let I of T)I.envMap=i.env;else{for(let P of T)P.userData.adoptEnv=!0;let I=(P,L,nt,j,H)=>{H.userData.adoptEnv&&!H.envMap&&L.environment&&(H.envMap=L.environment,H.needsUpdate=!0)};m.traverse(P=>{P.isMesh&&T.includes(P.material)&&(P.onBeforeRender=I)})}}let ns=new ln;ns.name="thorax",ns.position.set(0,(U(.18)+Y(.18))/2,.18),y.add(ns);let gr={neck:Fi,wingRoots:Me,reactor:D,heart:Dt,abdomenTip:Qt,feet:mr,thorax:ns,abdRoot:tt[0],abdTip:Qt};for(let T of Ni)T.name=T.key,T.knee=T.tibia,T.group=T.root,T.joints=[T.root,T.tibia,T.tarsus[0],T.tarsus[1],T.claw,T.foot];let N=()=>[...tt.map(T=>T.getWorldPosition(new k)),Qt.getWorldPosition(new k)];return{group:m,body:y,parts:_,pose:wi,anchors:gr,clear:u.clear,tris:Math.round(u.tris),materials:{...a,abCoil:h},lit:[...u.lit,a.glazeLit].filter(T=>!h.includes(T)),legs:Ni,abdomen:{root:tt[0],tip:Qt,group:tt[0],curve:N,bones:tt,segs:le,claspers:Re,length:c.len,struts:Lt.length},sizes:{femur:fe,tibia:De,tarsus:oe+Ye,tarsusParts:[oe,Ye],claw:Sn,legTotal:fe+De+oe+Ye+Sn},layout:{bands:It.map(T=>({name:T.name,z:T.z,w:T.w})),windows:G.length,lens:ie,hoses:Te.length*2,disc:{c:ft.toArray(),R:Et,n:xt.toArray()}},opts:t}}var kc=new k;function us(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;kc.copy(t),kc[n]=0,kc.normalize();let l=.5*o/(o+a),h=1-kc.angleTo(i)/c;return Math.sign(kc[e])===1?h*l:a/(o+a)+l+l*(1-h)}var ca=class i extends qi{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,h=new k(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,f=u.length/6,x=new k,g=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:x.set(1,0,0),p[y+0]=us(x,l,"z","y",r,n),p[y+1]=1-us(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[y+0]=1-us(x,l,"z","y",r,n),p[y+1]=1-us(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[y+0]=1-us(x,l,"x","z",r,t),p[y+1]=us(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[y+0]=1-us(x,l,"x","z",r,t),p[y+1]=1-us(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[y+0]=1-us(x,l,"x","y",r,t),p[y+1]=1-us(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[y+0]=us(x,l,"x","y",r,t),p[y+1]=1-us(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var yw=i=>{let t=0;for(let e=0,n=i.length-1;e<i.length;n=e++)t+=(i[n][0]-i[e][0])*(i[n][1]+i[e][1]);return t},Dm=i=>yw(i)>0?i:i.slice().reverse();function gu(i,t){let e=[],n=0;for(let c=0;c<i.length;c++){let l=i[c],h=i[(c+1)%i.length],u=Math.hypot(h[0]-l[0],h[1]-l[1]);e.push(u),n+=u}let s=Math.max(8,Math.round(n/t)),r=[],o=0,a=0;for(let c=0;c<s;c++){let l=c/s*n;for(;o<i.length-1&&a+e[o]<l;)a+=e[o],o++;let h=e[o]>0?(l-a)/e[o]:0,u=i[o],d=i[(o+1)%i.length];r.push([Yt(u[0],d[0],h),Yt(u[1],d[1],h)])}return r}function Nm(i,t){let n=new Pn(i.map(([s,r])=>new k(s,0,r)),!0,"centripetal").getSpacedPoints(Math.max(64,i.length*24)).slice(0,-1).map(s=>[s.x,s.z]);return gu(n,t)}function _w(i,t,e,n){let s=new Pn(i.map(([u,d])=>new k(u,0,d)),!1,"centripetal"),r=Math.max(24,Math.round(s.getLength()/n)),o=typeof t=="function"?t:()=>t,a=[],c=[];for(let u=0;u<=r;u++){let d=u/r,p=s.getPointAt(d),f=s.getTangentAt(d),x=o(d);if(e==="round"){let g=Math.min(1,Math.min(d,1-d)/.08);x*=Math.sqrt(Math.max(0,g*(2-g)))}a.push([p.x-f.z*x,p.z+f.x*x]),c.push([p.x+f.z*x,p.z-f.x*x])}let l=[...a,...c.reverse()],h=[];for(let u of l)(!h.length||Math.hypot(u[0]-h[h.length-1][0],u[1]-h[h.length-1][1])>1e-5)&&h.push(u);return gu(h,n)}function Um(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[c,l]=i[r];a>e!=l>e&&t<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}var Hc={d:0,gx:0,gz:0};function hr(i,t,e){let n=1/0,s=0,r=0;for(let a of i)for(let c=0,l=a.length-1;c<a.length;l=c++){let h=a[l][0],u=a[l][1],d=a[c][0]-h,p=a[c][1]-u,f=d*d+p*p,x=f>0?Ie(((t-h)*d+(e-u)*p)/f):0,g=h+x*d,m=u+x*p,y=(t-g)*(t-g)+(e-m)*(e-m);y<n&&(n=y,s=g,r=m)}let o=Math.sqrt(n);return Hc.d=o,Hc.gx=o>1e-9?(t-s)/o:0,Hc.gz=o>1e-9?(e-r)/o:0,Hc}function Fm(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let[d,p]of i)t=Math.min(t,d),e=Math.min(e,p),n=Math.max(n,d),s=Math.max(s,p);let r=(t+n)/2,o=(e+s)/2,a=Math.max(n-t,s-e)*20+1,c=i.concat([[r-a,o-a],[r+a,o-a],[r,o+a]]),l=i.length,h=(d,p,f)=>{let[x,g]=c[d],[m,y]=c[p],[_,M]=c[f],E=2*(x*(y-M)+m*(M-g)+_*(g-y));if(Math.abs(E)<1e-14)return{a:d,b:p,c:f,x:0,z:0,r2:1/0};let w=x*x+g*g,v=m*m+y*y,S=_*_+M*M,A=(w*(y-M)+v*(M-g)+S*(g-y))/E,b=(w*(_-m)+v*(x-_)+S*(m-x))/E;return{a:d,b:p,c:f,x:A,z:b,r2:(x-A)**2+(g-b)**2}},u=[h(l,l+1,l+2)];for(let d=0;d<l;d++){let[p,f]=c[d],x=[],g=new Map;for(let m of u)if((p-m.x)**2+(f-m.z)**2<m.r2*(1-1e-12))for(let[y,_]of[[m.a,m.b],[m.b,m.c],[m.c,m.a]]){let M=y<_?`${y},${_}`:`${_},${y}`,E=g.get(M);E?E.n++:g.set(M,{p:y,q:_,n:1})}else x.push(m);for(let m of g.values())m.n===1&&x.push(h(m.p,m.q,d));u=x}return u.filter(d=>d.a<l&&d.b<l&&d.c<l).map(d=>[d.a,d.b,d.c])}var Mw=new Hn({color:"#2f6f78",roughness:.35,metalness:.6}),ww=new Hn({color:"#1b2426",roughness:.55,metalness:.3}),bw=new k(0,1,0);function b0(i,t={}){let e={lift:.035,thick:.05,edge:.35,bevel:.032,crown:.018,crownW:.09,res:.034,step:.016,seed:1,smooth:!0,ends:"point",holes:[],rivets:{},...t},n=e.H||(()=>0),s=typeof e.lift=="function"?e.lift:()=>e.lift,r;e.skeleton?r=_w(e.skeleton,e.hw??.06,e.ends,e.step):r=e.smooth?Nm(e.outline,e.step):gu(e.outline,e.step),r=Dm(r);let o=(e.holes||[]).map(O=>Dm(e.smooth?Nm(O,e.step):gu(O,e.step)).reverse()),a=[r,...o],c=(O,D)=>Um(r,O,D)&&!o.some(K=>Um(K,O,D)),l=e.edge,h=e.bevel,u=O=>{let D=Math.min(1,Math.max(0,O)/h);return l+(1-l)*Math.sqrt(Math.max(0,1-(1-D)*(1-D)))},d=O=>{let D=Math.min(1,Math.max(.03,O/h));return D>=1?0:(1-l)*(1-D)/Math.sqrt(1-(1-D)*(1-D))/h},p=e.crownW,f=O=>{let D=Ie(O/p);return e.crown*D*D*(3-2*D)},x=O=>{let D=Ie(O/p);return D<=0||D>=1?0:e.crown*6*D*(1-D)/p},g=(O,D)=>n(O,D)+s(O,D),m=(O,D)=>g(O,D)+e.thick*u(hr(a,O,D).d)+f(Hc.d),y=.004,_=(O,D)=>[(g(O+y,D)-g(O-y,D))/(2*y),(g(O,D+y)-g(O,D-y))/(2*y)],M=(O,D,K)=>{let ft=hr(a,O,D),xt=e.thick*d(ft.d)+x(ft.d),[Et,Dt]=_(O,D);return K.set(-(Et+xt*ft.gx),1,-(Dt+xt*ft.gz)).normalize()},E=Ci(e.seed*7717+3),w=[],v=[];for(let O of a){let D=[];for(let K of O)D.push(w.length),w.push(K);v.push(D)}let S=w.length;for(let O of a)for(let D=0;D<O.length;D++){let K=O[(D+O.length-1)%O.length],ft=O[(D+1)%O.length],xt=ft[0]-K[0],Et=ft[1]-K[1],Dt=Math.hypot(xt,Et)||1;xt/=Dt,Et/=Dt;let Kt=-Et,q=xt;for(let Me of[.45,1]){let zt=O[D][0]+Kt*h*Me,me=O[D][1]+q*h*Me;c(zt,me)&&hr(a,zt,me).d>h*Me*.82&&w.push([zt,me])}}let A=1/0,b=1/0,R=-1/0,U=-1/0;for(let[O,D]of r)A=Math.min(A,O),b=Math.min(b,D),R=Math.max(R,O),U=Math.max(U,D);let Y=e.res;for(let O=0,D=b+Y/2;D<U;D+=Y*.866,O++)for(let K=A+(O%2?Y/2:0);K<R;K+=Y){let ft=K+(E()-.5)*Y*.3,xt=D+(E()-.5)*Y*.3;c(ft,xt)&&hr(a,ft,xt).d>h*1.35&&w.push([ft,xt])}let B=O=>{let[D,K,ft]=O.map(Et=>w[Et]);return[[(D[0]+K[0]+ft[0])/3,(D[1]+K[1]+ft[1])/3],[(D[0]+K[0])/2,(D[1]+K[1])/2],[(K[0]+ft[0])/2,(K[1]+ft[1])/2],[(ft[0]+D[0])/2,(ft[1]+D[1])/2]].every(([Et,Dt])=>c(Et,Dt)||hr(a,Et,Dt).d<1e-6)},V=O=>{let[D,K,ft]=O.map(xt=>w[xt]);return(K[1]-D[1])*(ft[0]-D[0])-(K[0]-D[0])*(ft[1]-D[1])>0?O:[O[0],O[2],O[1]]},z=Fm(w).filter(B).map(V),F=w.slice(0,S).concat(w.slice(S).filter(([O,D])=>hr(a,O,D).d>h*1.2)),Q=Fm(F).filter(O=>{let[D,K,ft]=O.map(Dt=>F[Dt]),xt=(D[0]+K[0]+ft[0])/3,Et=(D[1]+K[1]+ft[1])/3;return c(xt,Et)}),X=[],Z=[],$=[],at=new k,wt=w.map(([O,D])=>m(O,D)),J=w.map(([O,D])=>M(O,D,new k)),bt=e.edgeShade??1,Ot=w.map(([O,D])=>Yt(bt,1,Ie(hr(a,O,D).d/h)));for(let O of z)for(let D of O)X.push(w[D][0],wt[D],w[D][1]),Z.push(J[D].x,J[D].y,J[D].z),$.push(Ot[D],Ot[D],Ot[D]);for(let O of v)for(let D=0;D<O.length;D++){let K=O[D],ft=O[(D+1)%O.length],[xt,Et]=w[K],[Dt,Kt]=w[ft],q=Dt-xt,Me=Kt-Et,zt=Math.hypot(q,Me)||1;q/=zt,Me/=zt;let me=Me,Ft=-q,Te=wt[K],jt=wt[ft],ue=g(xt,Et),G=g(Dt,Kt),C=[[xt,ue,Et],[Dt,G,Kt],[Dt,jt,Kt],[xt,Te,Et]];for(let ct of[0,1,2,0,2,3])X.push(...C[ct]),Z.push(me,.12,Ft),$.push(bt,bt,bt)}for(let O of Q){let D=[O[0],O[2],O[1]];for(let K of D){let[ft,xt]=F[K],[Et,Dt]=_(ft,xt);at.set(Et,-1,Dt).normalize(),X.push(ft,g(ft,xt),xt),Z.push(at.x,at.y,at.z),$.push(bt,bt,bt)}}((O,D)=>{for(let K=0;K<O.length;K+=9){let ft=O[K],xt=O[K+1],Et=O[K+2],Dt=O[K+3]-ft,Kt=O[K+4]-xt,q=O[K+5]-Et,Me=O[K+6]-ft,zt=O[K+7]-xt,me=O[K+8]-Et,Ft=Kt*me-q*zt,Te=q*Me-Dt*me,jt=Dt*zt-Kt*Me,ue=D[K]+D[K+3]+D[K+6],G=D[K+1]+D[K+4]+D[K+7],C=D[K+2]+D[K+5]+D[K+8];if(Ft*ue+Te*G+jt*C<0)for(let ct=0;ct<3;ct++){let Gt=O[K+3+ct];O[K+3+ct]=O[K+6+ct],O[K+6+ct]=Gt;let Rt=D[K+3+ct];D[K+3+ct]=D[K+6+ct],D[K+6+ct]=Rt}}})(X,Z);let It=new He;It.setAttribute("position",new _e(X,3)),It.setAttribute("normal",new _e(Z,3)),It.setAttribute("color",new _e($,3)),It.computeBoundingBox(),It.computeBoundingSphere();let vt=null,yt=0;if(e.rivets!==!1){let O={inset:.03,step:.075,r:.011,h:.012,holes:!0,...e.rivets||{}},D=new sr([[0,-.004],[O.r,-.004],[O.r,O.h*.55],[O.r*.62,O.h*.92],[0,O.h]].map(([xt,Et])=>new Bt(xt,Et)),7),K=[],ft=new ke;(O.holes?a:[r]).forEach(xt=>{let Et=0;for(let Kt=0;Kt<xt.length;Kt++)Et+=Math.hypot(xt[(Kt+1)%xt.length][0]-xt[Kt][0],xt[(Kt+1)%xt.length][1]-xt[Kt][1]);let Dt=Math.floor(Et/O.step);for(let Kt=0;Kt<Dt;Kt++){let q=Math.floor(Kt/Dt*xt.length),Me=xt[(q+xt.length-1)%xt.length],zt=xt[(q+1)%xt.length],me=zt[0]-Me[0],Ft=zt[1]-Me[1],Te=Math.hypot(me,Ft)||1,jt=xt[q][0]-Ft/Te*O.inset,ue=xt[q][1]+me/Te*O.inset;if(!c(jt,ue)||hr(a,jt,ue).d<O.inset*.86)continue;M(jt,ue,at);let G=D.clone().applyQuaternion(ft.setFromUnitVectors(bw,at)).translate(jt,m(jt,ue),ue);K.push(G),yt++}}),K.length&&(vt=ni(K,!1))}let lt=null;if(e.seams!==!1){let O={inset:.058,width:.008,cross:.36,...e.seams||{}},D=[],K=[],ft=Et=>{for(let Dt=0;Dt<Et.length-1;Dt++){let[Kt,q]=Et[Dt],[Me,zt]=Et[Dt+1],me=Me-Kt,Ft=zt-q,Te=Math.hypot(me,Ft)||1;me/=Te,Ft/=Te;let jt=-Ft*O.width*.5,ue=me*O.width*.5,G=[[Kt-jt,q-ue],[Kt+jt,q+ue],[Me+jt,zt+ue],[Me-jt,zt-ue]],C=G.map(([ct,Gt])=>m(ct,Gt)+.0016);for(let ct of[0,1,2,0,2,3])D.push(G[ct][0],C[ct],G[ct][1]),M(G[ct][0],G[ct][1],at),K.push(at.x,at.y,at.z)}},xt=Et=>{let Dt=[];for(let Kt of Et)c(Kt[0],Kt[1])&&hr(a,Kt[0],Kt[1]).d>O.inset*.8?Dt.push(Kt):(Dt.length>2&&ft(Dt),Dt=[]);Dt.length>2&&ft(Dt)};if(a.forEach(Et=>{let Dt=[];for(let Kt=0;Kt<=Et.length;Kt++){let q=Kt%Et.length,Me=Et[(q+Et.length-1)%Et.length],zt=Et[(q+1)%Et.length],me=zt[0]-Me[0],Ft=zt[1]-Me[1],Te=Math.hypot(me,Ft)||1;Dt.push([Et[q][0]-Ft/Te*O.inset,Et[q][1]+me/Te*O.inset])}xt(Dt)}),O.cross>0){let Et=R-A>U-b,[Dt,Kt]=Et?[A,R]:[b,U],[q,Me]=Et?[b,U]:[A,R],zt=Math.floor((Kt-Dt)/O.cross);for(let me=1;me<=zt;me++){let Ft=Dt+(Kt-Dt)*me/(zt+1),Te=[];for(let jt=0;jt<=60;jt++){let ue=Yt(q,Me,jt/60);Te.push(Et?[Ft,ue]:[ue,Ft])}xt(Te)}}D.length&&(lt=new He,lt.setAttribute("position",new _e(D,3)),lt.setAttribute("normal",new _e(K,3)))}let St=new hn(It,i);if(St.castShadow=!0,St.receiveShadow=!0,lt){let O=new hn(lt,e.seams?.mat||ww);O.name="seams",St.add(O)}let Zt=vt?new hn(vt,e.rivets?.mat||Mw):null;Zt&&(Zt.receiveShadow=!0);let gt=0;for(let O of z){let[D,K,ft]=O.map(xt=>w[xt]);gt+=Math.abs((K[0]-D[0])*(ft[1]-D[1])-(ft[0]-D[0])*(K[1]-D[1]))/2}let At=X.length/9+(vt?(vt.index?vt.index.count:vt.attributes.position.count)/3:0)+(lt?lt.attributes.position.count/3:0);return{mesh:St,rivets:Zt,geo:It,rivetGeo:vt,tris:At,rivetCount:yt,area:gt,outline:r,holes:o,top:m,name:e.name}}var je={armor:"#ECEDED",armorLight:"#F7FAFA",armorShadow:"#B1B5B5",graphite:"#171F1F",deepBlack:"#060808",metal:"#394A4B",cyan:"#26CFE0",cyanDark:"#1395AB",cyanGlass:"#7FE2EB",cyanGlow:"#8CF7FF"},Sw={head:{c:[0,1.08,.97],size:[.5,.45,.4],pivot:[0,1.1,.66]},eye:{c:[.123,1.098,.958],R:.133,n:[.1,.38,.92],lattice:.96,cells:17,slide:.95,fan:1,screws:6,mid:.004},face:{c:[0,1.18,1.13],w:.15,h:.22,tilt:-16,bulge:1,lobe:.024},brow:{a0:50,a1:140,r:1.3,z:.08,hw:.3,lean:.55,thick:.085,back:.45},capsule:{crest:[[.965,1.298],[.92,1.31],[.86,1.316],[.8,1.314],[.74,1.305],[.69,1.288],[.65,1.264],[.625,1.24]],crestHw:.03,crestGap:.016,temple:[[[.1,1.245,.8],[.165,1.207,.795],[.213,1.12,.8],[.226,1.04,.814],[.212,.975,.835]]],templeHw:.024,flange:{a0:200,a1:288,r:1.44}},antenna:{socket:[.032,1.274,1.165],len:.45,r:.0082,bands:[.19,.28,.35,.43,.52,.62,.71,.8],bandW:.03,tip:.15,el0:70,turn:72,out:12,ball:.012},mouth:{tip:[.035,.87,1.11],len:.1,open:.5},detail:1},T0=[[-.6335,-.1082],[-.356,.0733]],Xt=(i=0,t=0,e=0)=>new k(i,t,e),la=Xt(0,1,0),Gc=Xt(0,0,1),oo=(i,t,e)=>{let n=Ie((e-i)/(t-i));return n*n*(3-2*n)},Bm=i=>i&&typeof i=="object"&&!Array.isArray(i)&&!i.isVector3&&!i.isColor;function Hm(i,t){let e={...i};for(let[n,s]of Object.entries(t||{}))e[n]=Bm(s)&&Bm(i[n])?Hm(i[n],s):s;return e}var Gn=(i,t=1)=>new we(i).multiplyScalar(t),Fr=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function ds(i){let t=i.filter(Boolean).map(e=>{let n=e.index?e.toNonIndexed():e;for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);return n.attributes.normal||n.computeVertexNormals(),n});return t.length?ni(t,!1):new He}function xu(i,t=48,e=0,n=se){let s=new sr(i.map(([r,o])=>new Bt(Math.max(0,r),o)),t,e,n);return s.rotateX(Math.PI/2),s}function Vc(i,t=16){return new sr(i.map(([e,n])=>new Bt(Math.max(0,e),n)),t)}function vu(i,t,e,n=96,s=32){let r=new Xn(i,n,s,0,se,0,e);return r.rotateX(Math.PI/2),r.translate(0,0,t),r}function Ew(i=.0085,t=.007,e=8){let n=Vc([[0,-.003],[i,-.003],[i,t*.45],[i*.7,t*.86],[i*.3,t],[0,t]],e);return n.deleteAttribute("uv"),n}var Tw=new ke;function ki(i,t){return ds(t.map(({p:e,n,spin:s=0})=>{let r=i.clone();return s&&r.rotateY(s),r.applyQuaternion(Tw.setFromUnitVectors(la,n.clone().normalize())),r.translate(e.x,e.y,e.z),r}))}function Aw(i,t,e){if(typeof document>"u")return null;let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new za(n);return s.colorSpace=li,s}var Rw=i=>{let t=0;return i.traverse(e=>{if(!e.isMesh||!e.geometry)return;let n=e.geometry;t+=n.index?n.index.count/3:n.attributes.position.count/3}),Math.round(t)};function Om(i,t,{seg:e=40,radial:n=14,ell:s=1,up:r=la}={}){let o=new Pn(i,!1,"centripetal"),a=[],c=[];for(let y=0;y<=e;y++)a.push(o.getPointAt(y/e)),c.push(o.getTangentAt(y/e));let l=[],h=[],u=r.clone().addScaledVector(c[0],-r.dot(c[0]));u.lengthSq()<1e-6&&(u=Xt(1,0,0).addScaledVector(c[0],-c[0].x)),u.normalize();for(let y=0;y<=e;y++){if(y>0){let _=new ke().setFromUnitVectors(c[y-1],c[y]);u=l[y-1].clone().applyQuaternion(_),u.addScaledVector(c[y],-u.dot(c[y])).normalize()}l.push(u.clone()),h.push(Xt().crossVectors(c[y],u).normalize())}let d=[],p=[],f=[];for(let y=0;y<=e;y++){let _=y/e,M=typeof t=="function"?t(_):t,E=typeof s=="function"?s(_):s;for(let w=0;w<=n;w++){let v=w/n*se,S=Math.cos(v),A=Math.sin(v);d.push(a[y].x+M*(h[y].x*S+l[y].x*A*E),a[y].y+M*(h[y].y*S+l[y].y*A*E),a[y].z+M*(h[y].z*S+l[y].z*A*E));let b=h[y].x*S*E+l[y].x*A,R=h[y].y*S*E+l[y].y*A,U=h[y].z*S*E+l[y].z*A,Y=Math.hypot(b,R,U)||1;p.push(b/Y,R/Y,U/Y)}}let x=n+1;for(let y=0;y<e;y++)for(let _=0;_<n;_++){let M=y*x+_,E=M+1,w=M+x,v=w+1;f.push(M,w,E,E,w,v)}let g=(y,_)=>{let M=d.length/3;d.push(a[y].x,a[y].y,a[y].z);let E=c[y].clone().multiplyScalar(_?-1:1);p.push(E.x,E.y,E.z);for(let w=0;w<n;w++){let v=y*x+w,S=v+1;_?f.push(M,S,v):f.push(M,v,S)}};g(0,!0),g(e,!1);let m=new He;return m.setAttribute("position",new _e(d,3)),m.setAttribute("normal",new _e(p,3)),m.setIndex(f),Gm(m,a)}function Gm(i,t){let e=i.index?i.toNonIndexed():i,n=e.attributes.position.array,s=e.attributes.normal?e.attributes.normal.array:null,r=e.attributes.color?e.attributes.color.array:null,o=Xt(),a=Xt(),c=Xt(),l=Xt(),h=Xt(),u=Xt();for(let d=0;d<n.length;d+=9){o.fromArray(n,d),a.fromArray(n,d+3),c.fromArray(n,d+6),l.subVectors(a,o).cross(u.subVectors(c,o)),h.copy(o).add(a).add(c).multiplyScalar(1/3);let p=1/0,f=0;for(let g=0;g<t.length;g++){let m=t[g].distanceToSquared(h);m<p&&(p=m,f=g)}let x=h.clone().sub(t[f]);if(x.lengthSq()<1e-10&&s&&x.set(s[d]+s[d+3]+s[d+6],s[d+1]+s[d+4]+s[d+7],s[d+2]+s[d+5]+s[d+8]),l.dot(x)<0)for(let g=0;g<3;g++){let m=n[d+3+g];if(n[d+3+g]=n[d+6+g],n[d+6+g]=m,s){let y=s[d+3+g];s[d+3+g]=s[d+6+g],s[d+6+g]=y}if(r){let y=r[d+3+g];r[d+3+g]=r[d+6+g],r[d+6+g]=y}}}return e}var Cw=[[-1,-1],[-1,.25],[-.97,.68],[-.88,.93],[-.72,1],[.72,1],[.88,.93],[.97,.68],[1,.25],[1,-1]];function S0(i,{hw:t=.03,ht:e=.03,back:n=.03,out:s=()=>la,prof:r=Cw,nv:o=64,ends:a=.06,shade:c=1}={}){let l=new Pn(i,!1,"centripetal"),h=typeof t=="function"?t:()=>t,u=r.length,d=[],p=[],f=[],x=[];for(let y=0;y<=o;y++){let _=y/o,M=l.getPointAt(_),E=l.getTangentAt(_),w=s(_,M).clone(),v=Xt().crossVectors(E,w).normalize();w=Xt().crossVectors(v,E).normalize();let S=Math.min(1,Math.min(_,1-_)/a),A=Math.sqrt(Math.max(.0025,S*(2-S))),b=h(_)*A,R=e*Math.max(.35,A);x.push(M);for(let[U,Y]of r){let B=M.clone().addScaledVector(v,U*b).addScaledVector(w,Y>=0?Y*R:Y*n);d.push(B.x,B.y,B.z);let V=Math.abs(U)>.8||Y<0?c:1;p.push(V,V,V)}}for(let y=0;y<o;y++)for(let _=0;_<u-1;_++){let M=y*u+_,E=y*u+_+1,w=(y+1)*u+_+1,v=(y+1)*u+_;f.push(M,E,w,M,w,v)}for(let y of[0,o]){let _=d.length/3,M=0,E=0,w=0;for(let v=0;v<u;v++)M+=d[(y*u+v)*3],E+=d[(y*u+v)*3+1],w+=d[(y*u+v)*3+2];d.push(M/u,E/u,w/u),p.push(c,c,c);for(let v=0;v<u-1;v++)y===0?f.push(_,y*u+v+1,y*u+v):f.push(_,y*u+v,y*u+v+1)}let g=new He;g.setAttribute("position",new _e(d,3)),g.setAttribute("color",new _e(p,3)),g.setIndex(f),g.computeVertexNormals();let m=Gm(g,x);return m.computeVertexNormals(),{geo:m,curve:l}}function Pw(i,t,e=1){let n={uTime:{value:0},uLight:{value:1},uSpark:{value:0},uOpen:{value:0},uOut:{value:e},uScale:{value:i},uSeed:{value:new Bt(t*3.17,t*1.31)},uCy:{value:Gn(je.cyan)},uCd:{value:Gn(je.cyanDark)},uCg:{value:Gn(je.cyanGlow)}},s=new fn({uniforms:n,vertexShader:`
      varying vec2 vS;
      varying vec3 vN;
      varying vec3 vV;
      varying float vPol;
      void main() {
        vec3 d = normalize( position );
        vS = d.xy / ( 1.0 + max( d.z, -0.6 ) );
        vPol = d.z;
        vec4 mv = modelViewMatrix * vec4( position, 1.0 );
        vN = normalize( normalMatrix * normal );
        vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime, uLight, uSpark, uOpen, uOut, uScale;
      uniform vec2 uSeed;
      uniform vec3 uCy, uCd, uCg;
      varying vec2 vS;
      varying vec3 vN;
      varying vec3 vV;
      varying float vPol;
      vec2 h2( vec2 p ) { p = vec2( dot( p, vec2( 127.1, 311.7 ) ), dot( p, vec2( 269.5, 183.3 ) ) ); return fract( sin( p ) * 43758.5453 ); }
      // Border distance (x), cell id hash (y): the two-pass Voronoi.
      vec2 vor( vec2 x ) {
        vec2 n = floor( x ), f = fract( x );
        vec2 mg, mr; float md = 8.0;
        for ( int j = -1; j <= 1; j++ ) for ( int i = -1; i <= 1; i++ ) {
          vec2 g = vec2( float( i ), float( j ) );
          vec2 o = 0.12 + 0.76 * h2( n + g );
          vec2 r = g + o - f;
          float d = dot( r, r );
          if ( d < md ) { md = d; mr = r; mg = g; }
        }
        md = 8.0;
        for ( int j = -2; j <= 2; j++ ) for ( int i = -2; i <= 2; i++ ) {
          vec2 g = mg + vec2( float( i ), float( j ) );
          vec2 o = 0.12 + 0.76 * h2( n + g );
          vec2 r = g + o - f;
          if ( dot( mr - r, mr - r ) > 0.00001 ) md = min( md, dot( 0.5 * ( mr + r ), normalize( r - mr ) ) );
        }
        return vec2( md, h2( n + mg ).x );
      }
      void main() {
        vec2 p = vS * uScale + uSeed;
        p += 0.2 * vec2( sin( p.y * 0.9 + 1.7 ), sin( p.x * 0.8 + 0.3 ) );
        vec2 v = vor( p );
        float d = v.x;
        float aa = max( fwidth( d ), 1e-4 ) * 1.1;
        float band = smoothstep( 0.56, 0.48, vPol );
        float w = mix( mix( 0.034, 0.17, band ), 0.075, uOpen );
        float line = 1.0 - smoothstep( w - aa, w + aa, d );
        vec2 v2 = vor( p * 2.2 + 11.0 );
        float aa2 = max( fwidth( v2.x ), 1e-4 ) * 1.1;
        float line2 = ( 1.0 - smoothstep( 0.035 - aa2, 0.035 + aa2, v2.x ) ) * ( 1.0 - line );
        float ch = v.y;
        float facing = abs( dot( normalize( vN ), normalize( vV ) ) );
        float gr = 1.0 - facing;
        float L = uLight;
        float sp = uSpark;
        // Where the lattice shows: outside the lit ring (the shell's polar angle past ~62 deg, its picture radius past
        // ~0.82 of the glass), and over the far half (away from the face) inside the ring too, never over the ring's own
        // zone; more toward the silhouette; everywhere once the shell is out of the eye (uOpen).
        float ringZone = smoothstep( 0.44, 0.49, vPol ) * ( 1.0 - smoothstep( 0.68, 0.73, vPol ) );
        float far = smoothstep( 0.04, 0.16, uOut * vS.x ) * ( 1.0 - ringZone ) * ( 1.0 - smoothstep( 0.93, 0.96, vPol ) );
        float vis = mix( clamp( max( band * ( 0.75 + 0.25 * smoothstep( 0.05, 0.45, gr ) ), far ), 0.0, 1.0 ), 1.0, 0.8 * uOpen );
        // In the eye, two looks. The rim band: the glass behind the lattice glows, lit cyan cells (each its own level, a
        // darker sub-net over them) between thick near-black lines. The far half inside the ring: near-black cells
        // (a soft glow in from the cracks) with fine cyan-teal cracks and a dimmer sub-net. Out of the eye (uOpen) the
        // cells go dark everywhere and the cracks brighten to cyan and glow (the knolling's cracked sphere).
        float glow = exp( -d / 0.1 );
        float kc = ( 0.68 + 0.45 * ch ) * ( 0.85 + 0.15 * glow );
        vec3 cellB = uCy * kc * ( 1.0 - 0.35 * line2 ) * L * ( 1.0 + 0.4 * sp );
        vec3 lineB = uCd * 0.02 * L;
        vec3 cellF = uCd * ( 0.012 + 0.015 * glow + 0.04 * step( 0.875, ch ) ) * L * ( 1.0 + 0.6 * sp );
        cellF = mix( cellF, uCd * 0.12 * L, line2 * 0.6 );
        vec3 lineF = mix( uCd, uCy, 0.5 ) * ( 0.8 + 0.3 * ch ) * L;
        vec3 colA = mix( mix( cellF, lineF, line ), mix( cellB, lineB, line ), band );
        vec3 cellO = uCd * ( 0.035 + 0.2 * glow + 0.06 * step( 0.875, ch ) ) * L * ( 1.0 + 0.6 * sp );
        cellO = mix( cellO, uCd * 0.7 * L, line2 * 0.75 );
        float br = 0.78 + 0.22 * sin( uTime * 1.6 + ch * 6.2831 );
        vec3 lineO = min( mix( uCy, uCg, 0.3 * step( 0.55, fract( ch * 7.0 ) ) ) * br * L * ( 1.0 + 0.25 * sp ), vec3( 1.05 ) );
        vec3 col = mix( colA, mix( cellO, lineO, line ), uOpen );
        float aCell = mix( 0.93, 0.62 + 0.2 * glow, uOpen );
        float a = vis * mix( aCell, mix( 1.0, 0.97, uOpen ), line ) + 0.14 * pow( gr, 3.0 ) * ( 1.0 - uOpen );
        // Thin HDR cores on the brightest cracks (out of the eye), flecks of light along the lines with the sparkle.
        float core = ( 1.0 - smoothstep( 0.0, w * 0.35 + aa, d ) ) * step( 0.6, ch ) * uOpen;
        col += uCg * ( 1.1 + 0.8 * sp ) * core * L;
        float f1 = sin( dot( p, vec2( 0.31, 0.17 ) ) * 6.0 - uTime * 6.0 ) * sin( dot( p, vec2( -0.13, 0.29 ) ) * 5.0 + uTime * 4.4 );
        float fl = pow( max( 0.0, f1 ), 16.0 ) * line * vis;
        col += uCg * 2.4 * fl * sp * L;
        a = max( a, fl * sp );
        gl_FragColor = vec4( col, min( a, mix( 0.99, 0.96, uOpen ) ) );
      }`,transparent:!0,depthWrite:!1,side:An});return s.userData.u=n,s}function Iw(i){let t={uTime:{value:0},uLight:{value:1},uSpark:{value:0},uR:{value:i},uCy:{value:Gn(je.cyan)},uCd:{value:Gn(je.cyanDark)},uCg:{value:Gn(je.cyanGlow)}},e=new fn({uniforms:t,vertexShader:`
      uniform float uR;
      varying vec2 vP;
      void main() { vP = position.xy / uR; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`
      uniform float uTime, uLight, uSpark;
      uniform vec3 uCy, uCd, uCg;
      varying vec2 vP;
      float band( float d, float w, float fw ) { return 1.0 - smoothstep( w - fw, w + fw, abs( d ) ); }
      void main() {
        float r = length( vP );
        float a = atan( vP.y, vP.x );
        float fw = max( fwidth( r ), 1e-4 );
        float L = uLight;
        float sp = uSpark;
        float boost = 1.0 + 0.5 * sp;
        // A near-black dish, lit teal toward the rim where the lit ring's glow falls on it.
        vec3 col = uCy * ( 0.012 + 0.24 * smoothstep( 0.7, 1.0, r ) ) * L;
        // 24 bright spokes from the inner ring to the rim (every fourth brighter) under a slow radar sweep, fine dim
        // spokes between them.
        float n = 24.0, st = 6.2831853 / n;
        float sa = ( mod( a + 0.5 * st, st ) - 0.5 * st ) * r;
        float spoke = band( sa, 0.025, max( fwidth( sa ), 1e-4 ) ) * smoothstep( 0.4, 0.45, r ) * ( 1.0 - smoothstep( 0.95, 0.99, r ) );
        float sa2 = ( mod( a, st ) - 0.5 * st ) * r;
        float spoke2 = band( sa2, 0.007, max( fwidth( sa2 ), 1e-4 ) ) * smoothstep( 0.56, 0.6, r ) * ( 1.0 - smoothstep( 0.9, 0.94, r ) );
        float k4 = mod( floor( ( a + 0.5 * st ) / st ), 4.0 ) < 0.5 ? 1.0 : 0.0;
        float sweep = pow( 0.5 + 0.5 * cos( a - uTime * 1.3 ), 10.0 );
        col = mix( col, uCy * ( 1.0 + 0.3 * k4 + 0.35 * sweep ) * L * boost, spoke );
        col = mix( col, uCy * 0.85 * L * boost, spoke2 );
        // Fine concentric rings.
        col = mix( col, uCy * 0.78 * L * boost, clamp( band( r - 0.56, 0.008, fw ) + band( r - 0.73, 0.008, fw ) + band( r - 0.89, 0.009, fw ), 0.0, 1.0 ) );
        // The inner ring (0.24 of the glass radius): a soft glow, a wide LDR band, a thin HDR line.
        float pulse = 0.88 + 0.12 * sin( uTime * 2.4 );
        float d3 = r - 0.37;
        col += uCy * 0.1 * L * boost * exp( -d3 * d3 / 0.003 );
        col = mix( col, min( vec3( 1.0 ), mix( uCy, uCg, 0.4 ) * 1.05 * boost ) * L * pulse, band( d3, 0.045, fw ) );
        col = mix( col, uCg * ( 2.0 + 0.8 * sp ) * L * pulse, band( d3, 0.007, fw ) * 0.9 );
        // Dots in the dark gap between the bead and the inner ring.
        float da = 6.2831853 / 24.0;
        vec2 q = vec2( ( mod( a, da ) - 0.5 * da ) * r, r - 0.245 );
        col = mix( col, uCy * 0.6 * L, ( 1.0 - smoothstep( 0.012, 0.012 + fw, length( q ) ) ) );
        // The glow round the bead.
        col += uCy * 0.5 * L * boost * ( 1.0 - smoothstep( 0.08, 0.24, r ) );
        gl_FragColor = vec4( col, 1.0 );
      }`});return e.userData.u=t,e}function Lw(){let i={uLight:{value:1},uSpark:{value:0},uCy:{value:Gn(je.cyan)},uCg:{value:Gn(je.cyanGlow)}},t=new fn({uniforms:i,vertexShader:`varying vec3 vN; varying vec3 vV;
      void main() { vec4 mv = modelViewMatrix * vec4( position, 1.0 ); vN = normalize( normalMatrix * normal ); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float uLight, uSpark; uniform vec3 uCy, uCg; varying vec3 vN; varying vec3 vV;
      void main() {
        float f = clamp( dot( normalize( vN ), normalize( vV ) ), 0.0, 1.0 );
        vec3 c = mix( uCy, mix( uCg, vec3( 1.0 ), 0.3 ), smoothstep( 0.2, 0.75, f ) ) * uLight;
        c += uCg * ( 1.6 + 1.2 * uSpark ) * smoothstep( 0.86, 0.97, f ) * uLight;
        gl_FragColor = vec4( c, 1.0 );
      }`});return t.userData.u=i,t}function E0(i=1,t=1.3){let e={uK:{value:i},uCrest:{value:t},uCd:{value:Gn(je.cyanDark)},uCy:{value:Gn(je.cyan)},uCg:{value:Gn(je.cyanGlow)}},n=new Hn({color:je.deepBlack,emissive:je.cyan,emissiveIntensity:1,roughness:.4,metalness:0});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uK, uCrest;
uniform vec3 uCd, uCy, uCg;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	{
		float fc = saturate( dot( normal, normalize( vViewPosition ) ) );
		vec3 e = mix( uCd, uCy, smoothstep( 0.05, 0.5, fc ) );
		e = mix( e, mix( uCy, uCg, 0.45 ), smoothstep( 0.6, 0.95, fc ) );
		totalEmissiveRadiance = e * uK + uCg * uCrest * uK * smoothstep( 0.9, 0.99, fc );
	}`)},n.customProgramCacheKey=()=>"dfh-lit-1",n.userData.u=e,n}function zm(i,t,e,n=.3,s=[0,0,0]){let r={uC:{value:Gn(je.cyan)},uK:{value:n},uR:{value:Xt(i,t,e)},uN:{value:Xt(...s)}},o=new fn({uniforms:r,vertexShader:"varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:`uniform vec3 uC, uR, uN; uniform float uK; varying vec2 vP;
      void main() {
        float r = length( vP );
        float k = r < uR.y ? smoothstep( uR.x, uR.y, r ) : 1.0 - smoothstep( uR.y, uR.z, r );
        if ( uN.z > 0.0 ) {
          float fw = max( fwidth( r ), 1e-6 );
          k *= ( 1.0 - 0.9 * ( 1.0 - smoothstep( uN.z - fw, uN.z + fw, abs( r - uN.x ) ) ) ) * ( 1.0 - 0.9 * ( 1.0 - smoothstep( uN.z - fw, uN.z + fw, abs( r - uN.y ) ) ) );
        }
        gl_FragColor = vec4( uC * uK * k, 1.0 );
      }`,transparent:!0,depthWrite:!1,blending:or,side:An});return o.userData.u=r,o}function km(){let i={uLvl:{value:.6},uCd:{value:Gn(je.cyanDark)},uCy:{value:Gn(je.cyan)},uCg:{value:Gn(je.cyanGlow)}},t=new Fn({color:je.graphite,emissive:je.cyan,emissiveIntensity:1,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.08});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLvl;
uniform vec3 uCd, uCy, uCg;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	{
		float fc = saturate( dot( normal, normalize( vViewPosition ) ) );
		vec3 e = mix( uCd, uCy, smoothstep( 0.0, 0.45, fc ) );
		e = mix( e, mix( uCy, uCg, 0.35 ), smoothstep( 0.55, 0.95, fc ) * smoothstep( 0.5, 1.0, uLvl ) );
		totalEmissiveRadiance = e * min( uLvl, 1.0 ) + uCg * 2.4 * max( 0.0, uLvl - 0.9 ) * pow( fc, 6.0 );
	}`)},t.customProgramCacheKey=()=>"dfh-band-1",t.userData.u=i,t}function Dw(i){let t={uGl:{value:[new gn(0,0,1,0),new gn(0,0,1,0),new gn(0,0,1,0)]},uGw:{value:Xt(.0035,.002,.03)},uGlCol:{value:Gn(je.armorLight)},uWin:{value:new gn(-1.5,.5,.8,1.08)},uWinK:{value:.85},uSp:{value:0},uSpC:{value:Gn(je.cyan)},uRimC:{value:Gn(je.cyanGlass)},uBody:{value:Gn(je.cyan)}},e=new Fn({color:je.cyanGlass,roughness:.08,metalness:0,transparent:!0,opacity:.006,depthWrite:!1,clearcoat:1,clearcoatRoughness:.03,specularIntensity:.7,envMap:i||null,envMapIntensity:1});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDomeN;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
	vDomeN = objectNormal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDomeN;
uniform vec4 uGl[3];
uniform vec3 uGw;
uniform vec3 uGlCol;
uniform vec4 uWin;
uniform float uWinK, uSp;
uniform vec3 uSpC, uRimC, uBody;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
	{
		float nv = saturate( dot( normal, geometryViewDir ) );
		float fr = pow( 1.0 - nv, 2.4 );
		gl_FragColor.rgb = mix( gl_FragColor.rgb, uBody, 0.8 * fr );
		gl_FragColor.a = max( gl_FragColor.a, 0.006 + 0.42 * fr );
		float lip = exp( -pow( ( 1.0 - nv - 0.82 ) / 0.06, 2.0 ) );
		gl_FragColor.rgb = mix( gl_FragColor.rgb, uRimC, 0.5 * lip );
		gl_FragColor.a = max( gl_FragColor.a, 0.42 * lip );
		vec3 nW = normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
		vec3 vW = normalize( ( vec4( geometryViewDir, 0.0 ) * viewMatrix ).xyz );
		vec3 rr = reflect( -vW, nW );
		float az = atan( rr.x, rr.z ), el = asin( clamp( rr.y, -1.0, 1.0 ) );
		float inAz = smoothstep( uWin.x, uWin.x + 0.05, az ) * ( 1.0 - smoothstep( uWin.y - 0.05, uWin.y, az ) );
		float inEl = smoothstep( uWin.z, uWin.z + 0.02, el ) * ( 1.0 - smoothstep( uWin.w - 0.02, uWin.w, el ) );
		float mull = 1.0 - smoothstep( 0.004, 0.01, abs( el - 0.5 * ( uWin.z + uWin.w ) ) );
		float win = inAz * inEl * ( 1.0 - 0.85 * mull ) * uWinK;
		float hor = exp( -pow( ( rr.y - 0.06 ) / 0.035, 2.0 ) ) * ( 0.3 + 0.7 * fr ) * 0.2;
		vec3 dn = normalize( vDomeN );
		vec3 d0 = dn - uGl[0].xyz, d1 = dn - uGl[1].xyz, d2 = dn - uGl[2].xyz;
		float g = uGl[0].w * exp( -dot( d0, d0 ) / uGw.x ) + uGl[1].w * exp( -dot( d1, d1 ) / uGw.y ) + uGl[2].w * exp( -dot( d2, d2 ) / uGw.z );
		g = clamp( max( max( g, win ), hor ), 0.0, 1.0 );
		gl_FragColor.rgb = mix( gl_FragColor.rgb, uSpC, 0.2 * uSp * ( 1.0 - fr ) );
		gl_FragColor.a = max( gl_FragColor.a, 0.2 * uSp * ( 1.0 - fr ) );
		gl_FragColor.rgb = mix( gl_FragColor.rgb, uGlCol, g );
		gl_FragColor.a = max( gl_FragColor.a, 0.9 * g );
	}`)},e.customProgramCacheKey=()=>"dfh-dome-1",e.userData.u=t,e}function Vm(i={},t={}){let e=Hm(Sw,t),n=e.eye,s=e.face,r=e.antenna,o=e.mouth,a=e.brow,c=e.head,l=e.capsule,h=n.R,u=e.detail,d=(W,it=6)=>Math.max(it,Math.round(W*u)),p=i.darkEnv||i.M&&(i.M.lens?.envMap||i.M.black?.envMap)||null,f=Xt(...n.c),x=Xt(...c.pivot),g=(W,it,ot,Mt={})=>new Hn({color:W,roughness:it,metalness:ot,...Mt}),m=i.armor||new Fn({color:je.armor,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.1}),y=i.plate||new Fn({color:je.armor,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.42,envMap:i.env||null}),_=y.clone();_.vertexColors=!0;let M=i.rivetMat||g(je.metal,.3,.85),E=g(je.graphite,.3,.85),w=g(je.deepBlack,.3,.85),v=g(je.metal,.3,.85),S=g(je.armorShadow,.3,.85),A=g(je.armorShadow,.3,.85),b=g(je.deepBlack,.3,.85),R=g(je.deepBlack,.3,.85,{side:An}),U=new Fn({color:je.graphite,roughness:.3,metalness:.85,clearcoat:.7,clearcoatRoughness:.12}),Y=new Fn({color:je.deepBlack,roughness:.25,metalness:.85,clearcoat:1,clearcoatRoughness:.05,envMap:p,envMapIntensity:1.3}),B=g(je.deepBlack,.5,0,{emissive:je.cyan,emissiveIntensity:2}),V=g(je.deepBlack,.5,0,{emissive:je.cyanDark,emissiveIntensity:1}),z=new Oi({color:Gn(je.cyanGlow)}),F=E0(1,.9),Q=[],X=[],Z=[],$=[],at=E0(1.15,1.3),wt=E0(.6,.6),J=zm(.58*h,.75*h,.87*h,1,[.665*h,.835*h,.014*h]),bt=zm(-1,0,.24*h,1),Ot=new Se;Ot.name="dragonfly head";let Ht=[],It=[],vt=(W,it,ot=!0,Mt=!0)=>{let mt=new hn(W,it);return mt.castShadow=ot,mt.receiveShadow=Mt,mt},yt=(W,it)=>W.traverse(ot=>{ot.userData.role=it}),lt=(W,it,ot,Mt,mt,Tt,Pt=Ot)=>{W.parent!==Pt&&Pt.add(W),W.name=it,yt(W,Mt),ot==="mandibles"&&W.traverse($t=>{$t.userData.part="mandible"});let te=Tt.clone().normalize();return Ht.push({obj:W,name:it,layer:ot,role:Mt,count:mt,dir:te.toArray().map($t=>+$t.toFixed(4))}),W},St=Ew(.0045,.0034,9),Zt=new Xn(.0017,8,6).translate(0,.0034,0),gt=W=>+W.toFixed(4),At=h*n.lattice,O=[],D=[],K=Aw(128,128,(W,it)=>{let ot=it/2,Mt=W.createRadialGradient(ot,ot,0,ot,ot,ot);Mt.addColorStop(0,"rgba(225,255,255,1)"),Mt.addColorStop(.08,"rgba(160,248,255,0.95)"),Mt.addColorStop(.24,"rgba(56,214,232,0.42)"),Mt.addColorStop(1,"rgba(38,207,224,0)"),W.fillStyle=Mt,W.fillRect(0,0,it,it);let mt=(Tt,Pt,te,$t)=>{W.save(),W.translate(ot,ot),W.rotate(Tt);let Jt=W.createLinearGradient(0,0,Pt,0);Jt.addColorStop(0,`rgba(196,250,255,${$t})`),Jt.addColorStop(.35,`rgba(56,222,238,${$t*.72})`),Jt.addColorStop(1,"rgba(38,207,224,0)"),W.fillStyle=Jt,W.beginPath(),W.moveTo(0,-te),W.lineTo(Pt,0),W.lineTo(0,te),W.closePath(),W.fill(),W.restore()};for(let Tt=0;Tt<4;Tt++)mt(Tt*Math.PI/2,ot*.98,3,1);for(let Tt=0;Tt<4;Tt++)mt(Math.PI/4+Tt*Math.PI/2,ot*.5,2,.75)}),ft=(W,it)=>xu(W.map(([ot,Mt])=>[ot*h,Mt*h]),it),xt=(W,it,ot,Mt)=>{let mt=W.map(([$t,Jt])=>[$t*h,Jt*h]),Tt=xu(mt,Mt,it+Math.PI/2,ot-it).toNonIndexed(),Pt=[],te=gi.triangulateShape(mt.map(([$t,Jt])=>new Bt($t,Jt)),[]);for(let[$t,Jt]of[[it,!0],[ot,!1]]){let ge=[],Ce=Math.cos($t),Be=Math.sin($t);for(let Qe of te){let Nn=Jt?[Qe[0],Qe[2],Qe[1]]:Qe;for(let Mn of Nn)ge.push(mt[Mn][0]*Ce,mt[Mn][0]*Be,mt[Mn][1])}let Fe=new He;Fe.setAttribute("position",new _e(ge,3)),Fe.computeVertexNormals();let We=Fe.attributes.normal.getX(0),Ne=Fe.attributes.normal.getY(0),ve=-Be*(Jt?-1:1),yn=Ce*(Jt?-1:1);if(We*ve+Ne*yn<0){let Qe=Fe.attributes.position.array;for(let Nn=0;Nn<Qe.length;Nn+=9)for(let Mn=0;Mn<3;Mn++){let Jn=Qe[Nn+3+Mn];Qe[Nn+3+Mn]=Qe[Nn+6+Mn],Qe[Nn+6+Mn]=Jn}Fe.computeVertexNormals()}Pt.push(Fe)}return ds([Tt,...Pt])},Et=[[1.003,-.3],[1.075,-.3],[1.075,-.05],[1.06,-.036],[1.02,-.036],[1.006,-.045],[1.003,-.06],[1.003,-.3]],Dt=[[1.07,-.3],[1.2,-.3],[1.205,-.08],[1.196,-.045],[1.175,-.028],[1.14,-.02],[1.1,-.022],[1.08,-.03],[1.072,-.045],[1.07,-.3]],Kt=vu(.995*h,0,Math.acos(.03),d(96),d(24)).rotateX(Math.PI),q=(()=>{let W=.036*h,it=.03*h,ot=Vc([[0,-.002],[W,-.002],[W,it*.42],[W*.82,it*.8],[W*.45,it],[0,it]],14);return ot.deleteAttribute("uv"),ot})(),Me=new ir(.016*h,.016*h,.01*h,6).translate(0,.031*h,0),zt=new ir(.014*h,.014*h,.16*h,10).translate(0,-.08*h,0),me=.088,Ft=.712,Te=.65,jt=Math.asin(Te/Ft),ue=vu(Ft*h,me*h,jt,d(96),d(28)),G=me+Ft*Math.cos(jt),C=ft([[0,.235],[.5,.24],[.6,.29],[Te,G-.004],[Te-.004,G+.002]],d(96)),ct=new Xn(.07*h,28,18).translate(0,0,(me+Ft)*h+.01*h),Gt=(()=>{let W=[];for(let it=0;it<6;it++){let ot=it/6*se+.26;W.push(new Xn(.02*h,8,6).translate(Math.cos(ot)*.6*h,Math.sin(ot)*.6*h,(G-.02)*h))}return ds(W)})(),Rt=new Ga(.24*h,48).translate(0,0,(me+Ft)*h+.004*h),ie=ft([[.7,.02],[.88,.02],[.88,.06],[.865,.07],[.715,.07],[.7,.06],[.7,.02]],d(128)),re=(()=>{let W=[];for(let it=0;it<40;it++){let ot=new qi(.012*h,.05*h,.008*h).translate(0,.8*h,.074*h);ot.rotateZ(it/40*se),W.push(ot)}return ds(W)})(),Ct=ft([[.668,.1],[.832,.1],[.832,.17],[.817,.17],[.817,.13],[.683,.13],[.683,.17],[.668,.17],[.668,.1]],d(128)),Ut=(()=>{let W=[],it=9*Ae;for(let ot=0;ot<4;ot++){let Mt=new Ns(.75*h,.056*h,d(14),d(56),se/4-it);Mt.rotateZ(ot*se/4+it/2+.4),Mt.translate(0,0,.186*h),W.push(Mt)}return ds(W)})(),ce=new Ja(.55*h,.95*h,d(96),1).translate(0,0,.19*h),tt=.645,kt=ft([[.485,tt],[.525,tt],[.525,tt+.014],[.485,tt+.014],[.485,tt]],d(96)),Lt=(()=>{let W=[],it=7*Ae;for(let ot=0;ot<6;ot++){let Mt=new Ns(.505*h,.011*h,d(10),d(24),se/6-it);Mt.rotateZ(ot*se/6+it/2),Mt.translate(0,0,(tt+.026)*h),W.push(Mt)}return ds(W)})(),le=vu(At,0,Math.PI/2,d(128),d(48)),qt=vu(h,0,Math.PI/2,d(128),d(48)),Qt={screws:{w:[0,.16]},screwsOut:{w:[.1,.3],d:.6,out:1.25,tumble:1.6},slide:{w:[.2,.38],d:n.slide,down:38*Ae},dome:{w:[.3,.92],d:3.6,tw:.2,spin:-.25},lattice:{w:[.33,.88],d:2.7,tw:-.2,spin:.45},ringC:{w:[.36,.84],d:1.95,tw:0,spin:1.7},ringB:{w:[.39,.8],d:1.4,tw:0,spin:-1.25},ringA:{w:[.42,.76],d:.95,tw:0,spin:.75},core:{w:[.45,.72],d:.55,tw:0,spin:-.9}};for(let W of["dome","lattice","ringC","ringB","ringA","core"])Qt[W].d*=n.fan;let Re=["dome","lattice","ringC","ringB","ringA","core"],Ue=Xt(...n.n).normalize();for(let W of[1,-1]){let it=W>0?"L":"R",ot=Xt(W*f.x,f.y,f.z),Mt=Xt(W*Ue.x,Ue.y,Ue.z).normalize(),mt=la.clone().addScaledVector(Mt,-la.dot(Mt)).normalize(),Tt=Xt().crossVectors(mt,Mt).normalize(),Pt=new Se;Pt.name=`eye frame ${it}`,Pt.position.copy(ot),Pt.quaternion.setFromRotationMatrix(new he().makeBasis(Tt,mt,Mt)),Pt.userData.lensR=h,Ot.add(Pt);let te=Xt(-W,0,0).addScaledVector(Mt,W*Mt.x).normalize(),$t=Xt().crossVectors(te,Mt).multiplyScalar(W).normalize(),Jt=(Le,qe,wn)=>ot.clone().addScaledVector(te,Math.cos(Le*Ae)*qe).addScaledVector($t,Math.sin(Le*Ae)*qe).addScaledVector(Mt,wn),ge=Le=>{let qe=te.clone().multiplyScalar(Math.cos(Le*Ae)).addScaledVector($t,Math.sin(Le*Ae));return Math.atan2(qe.dot(mt),qe.dot(Tt))},Ce=ge(0),Be=0;for(let Le=0;Le<Math.PI;Le+=.002){let qe=!0;for(let wn of[1,-1]){let on=Ce+wn*Le,en=ot.x+1.21*h*(Math.cos(on)*Tt.x+Math.sin(on)*mt.x);W*en<n.mid&&(qe=!1)}if(qe){Be=Le;break}}let Fe=Ce+Be,We=Ce+se-Be,Ne=()=>{let Le=new Se,qe=new Se;return Le.add(qe),Pt.add(Le),{obj:Le,mover:qe}},ve={};ve.socket=Ne(),ve.socket.mover.add(vt(Kt,R,!1)),lt(ve.socket.obj,`EYE SOCKET ${it}`,"eyes","eye",1,Mt,Pt),ve.housing=Ne(),ve.housing.mover.add(vt(xt(Dt,Fe,We,d(150)),y)),ve.housing.mover.add(vt(xt(Et,Fe,We,d(150)),S));{let Le=l.flange.r,qe=[[1.185,-.4],[1.27,-.42],[1.27,-.35],[1.2,-.31],[1.185,-.31],[1.185,-.4]],wn=[[1.26,-.4],[Le-.02,-.47],[Le+.005,-.445],[Le-.015,-.41],[1.28,-.33],[1.26,-.345],[1.26,-.4]],on=W>0?ge(l.flange.a1):ge(l.flange.a0),en=W>0?ge(l.flange.a0):ge(l.flange.a1);for(;en<on;)en+=se;ve.housing.mover.add(vt(xt(qe,on-.06,en+.06,d(72)),E)),ve.housing.mover.add(vt(xt(wn,on,en,d(72)),y));let bi=(1.28+Le-.015)/2,ai=(-.33-.41)/2,ci=Xt(.08,0,.145).normalize(),En=[.2,.5,.8].map(Ln=>{let zn=Yt(on,en,Ln);return{p:Xt(Math.cos(zn)*bi*h,Math.sin(zn)*bi*h,ai*h),n:Xt(Math.cos(zn)*ci.x,Math.sin(zn)*ci.x,ci.z)}});ve.housing.mover.add(vt(ki(St,En),M,!1)),ve.housing.mover.add(vt(ki(Zt,En),B,!1,!1))}lt(ve.housing.obj,`EYE HOUSING ${it}`,"eyes","head",5,Mt,Pt),ve.screws=Ne();let yn=[];{let Le=a.a1+26,qe=300;for(let wn=0;wn<n.screws;wn++){let on=ge(Yt(Le,qe,n.screws>1?wn/(n.screws-1):.5)),en=new Se;en.position.set(Math.cos(on)*1.135*h,Math.sin(on)*1.135*h,-.02*h);let bi=new Se;bi.rotation.x=Math.PI/2,en.add(bi);let ai=new Se;bi.add(ai),ai.add(vt(q,v,!1)),ai.add(vt(Me,w,!1)),ai.add(vt(zt,A,!1)),ve.screws.mover.add(en),yn.push({g:en,spin:ai,z:en.position.z,x:en.position.x,y:en.position.y,cx:Math.cos(on),cy:Math.sin(on),tum:bi})}}lt(ve.screws.obj,`EYE SCREWS ${it}`,"eyes","head",yn.length,Mt,Pt),ve.core=Ne();let Qe=new Se;Qe.name=`eyeball ${it}`,ve.core.mover.add(Qe);let Nn=Iw(Te*h);X.push(Nn);let Mn=Lw();Z.push(Mn),Qe.add(vt(ue,Nn,!1)),Qe.add(vt(C,E)),Qe.add(vt(ct,Mn,!1,!1)),Qe.add(vt(Gt,z,!1,!1));let Jn=vt(Rt,bt,!1,!1);Jn.renderOrder=5,Qe.add(Jn),It.push(Jn),lt(ve.core.obj,`EYE CORE ${it}`,"eyes","eye",8,Mt,Pt),ve.ringA=Ne(),ve.ringA.mover.add(vt(ie,v)),ve.ringA.mover.add(vt(re,V,!1,!1)),lt(ve.ringA.obj,`EYE RING A ${it}`,"eyes","eye",1,Mt,Pt),ve.ringB=Ne(),ve.ringB.mover.add(vt(Ct,E)),ve.ringB.mover.add(vt(Ut,at,!1,!1));let Gi=vt(ce,J,!1,!1);Gi.renderOrder=5,ve.ringB.mover.add(Gi),It.push(Gi),lt(ve.ringB.obj,`EYE RING B ${it}`,"eyes","eye",5,Mt,Pt),ve.ringC=Ne(),ve.ringC.mover.add(vt(kt,E)),ve.ringC.mover.add(vt(Lt,wt,!1,!1)),lt(ve.ringC.obj,`EYE RING C ${it}`,"eyes","eye",7,Mt,Pt),ve.lattice=Ne();let Pe=Pw(n.cells,W>0?1:2.3,Xt(W,0,0).dot(Tt)>0?1:-1);Q.push(Pe);let Ze=vt(le,Pe,!1,!1);Ze.renderOrder=6,ve.lattice.mover.add(Ze),It.push(Ze),lt(ve.lattice.obj,`EYE LATTICE ${it}`,"eyes","eye",1,Mt,Pt),ve.dome=Ne();let be=Dw(p);$.push(be);let xe=vt(qt,be,!1,!1);xe.renderOrder=8,ve.dome.mover.add(xe);let Xe=[];if(K)for(let[Le,qe,wn]of[[70,.5,1],[230,.42,.6]]){let on=new Ua(new zo({map:K,color:16777215,transparent:!0,depthWrite:!1,opacity:0})),en=ge(Le);on.position.set(Math.cos(en)*qe*h,Math.sin(en)*qe*h,Math.sqrt(1-qe*qe)*h+.004),on.scale.setScalar(.001),on.renderOrder=9,on.visible=!1,ve.dome.mover.add(on),It.push(on),Xe.push({sp:on,k:wn})}lt(ve.dome.obj,`EYE DOME ${it}`,"eyes","eye",1,Mt,Pt);let _n=Xt(W*Math.cos(Qt.slide.down),-Math.sin(Qt.slide.down),0),xn=Xt(_n.dot(Tt),_n.dot(mt),_n.dot(Mt)).normalize(),Rn=Re.map(Le=>({key:Le,mover:ve[Le].mover,act:Qt[Le]}));O.push({anchor:Pt,ball:Qe,n:Mt,s:W,er:h,c:ot,layers:ve,movers:Rn,screwList:yn,sparks:Xe,slideDir:xn,latU:Pe.userData.u,coreU:Nn.userData.u,beadU:Mn.userData.u,domeU:be.userData.u,xv:Tt,yv:mt}),D.push({s:W,c:ot,n:Mt,xv:Tt,yv:mt,eIn:te,eU:$t,inPlane:Jt,anchor:Pt})}let _t=W=>{let it=1/0;for(let ot of D){let Mt=W.x-ot.c.x,mt=W.y-ot.c.y,Tt=W.z-ot.c.z,Pt=Mt*ot.n.x+mt*ot.n.y+Tt*ot.n.z,te=Math.sqrt(Math.max(0,Mt*Mt+mt*mt+Tt*Tt-Pt*Pt)),$t=Math.hypot(te,Pt)-h,Jt=Math.max(1*h-te,te-1.21*h),ge=Math.max(-.3*h-Pt,Pt+.02*h),Ce=Jt>0||ge>0?Math.hypot(Math.max(Jt,0),Math.max(ge,0)):Math.max(Jt,ge);it=Math.min(it,$t,Ce)}return it},fe=(W,it=1.03)=>{let ot=W.attributes.position,Mt=Xt(),mt=Xt(),Tt=Xt();for(let Pt=0;Pt<ot.count;Pt++){Mt.fromBufferAttribute(ot,Pt);for(let te=0;te<12;te++){Tt.set(0,0,0);let $t=!1;for(let Jt of D){mt.copy(Mt).sub(Jt.c);let ge=mt.length();ge<it*h&&($t=!0,Tt.addScaledVector(mt.normalize(),it*h-ge+1e-4));let Ce=Mt.clone().sub(Jt.c).dot(Jt.n),Be=Mt.clone().sub(Jt.c).addScaledVector(Jt.n,-Ce),Fe=Be.length();if(Fe>.95*h&&Fe<1.25*h&&Ce>-.34*h&&Ce<.1*h){$t=!0;let We=1.25*h-Fe,Ne=Ce+.34*h;We<Ne?Tt.addScaledVector(Be.normalize(),We+1e-4):Tt.addScaledVector(Jt.n,-(Ne+1e-4))}}if(!$t)break;Mt.add(Tt)}ot.setXYZ(Pt,Mt.x,Mt.y,Mt.z)}return W.computeVertexNormals(),W},De=s.tilt*Ae,oe=Xt(1,0,0),Ye=Xt(0,Math.sin(De),Math.cos(De)),Sn=Xt().crossVectors(oe,Ye),Vn=new ke().setFromRotationMatrix(new he().makeBasis(oe,Ye,Sn)),ri=Xt(...s.c),Ts=(W,it)=>-s.bulge*(1.6*W*W+.7*it*it),Ni=(W,it,ot=0)=>ri.clone().addScaledVector(oe,W).addScaledVector(Ye,Ts(W,it)+ot).addScaledVector(Sn,it),mr=Xt(...r.socket),As=[mr.clone().sub(ri).dot(oe),mr.clone().sub(ri).dot(Sn)],oi=s.w/2,Rs=-s.h/2,ts=s.h/2,uo=(()=>{let W=[],it=As[0],ot=As[1],Mt=new Pn([Xt(.002,0,ot-.004),Xt(it*.45,0,ot-s.lobe*.8),Xt(it,0,ot-s.lobe),Xt(it*1.55,0,ot-s.lobe*.7),Xt(oi*.97,0,Rs+.008),Xt(oi,0,Rs+.03)],!1,"centripetal");for(let Tt=0;Tt<=30;Tt++){let Pt=Mt.getPoint(Tt/30);W.push([Pt.x,Pt.z])}let mt=new Pn([Xt(oi,0,Rs+.03),Xt(oi*.99,0,0),Xt(oi*.82,0,ts*.55),Xt(oi*.45,0,ts*.88),Xt(.006,0,ts)],!1,"centripetal");for(let Tt=1;Tt<=36;Tt++){let Pt=mt.getPoint(Tt/36);W.push([Math.max(.002,Pt.x),Pt.z])}for(let Tt=1;Tt<30;Tt++)W.push([.002,Yt(ts,ot-.004,Tt/30)]);return W})(),Ys=W=>{let it=[];for(let ot=0;ot<28;ot++){let Mt=ot/28*se;it.push([W*As[0]+.0115*Math.cos(Mt),As[1]+.0135*Math.sin(Mt)])}return it},Hr=[[.056,-.07],[.062,-.012],[.044,.052]];for(let W of[1,-1]){let it=W>0?"L":"R",ot=uo.map(([$t,Jt])=>[W*$t,Jt]),Mt=b0(_,{outline:ot,smooth:!1,holes:[Ys(W)],H:Ts,lift:0,thick:.012,edge:.32,bevel:.006,crown:.0025,crownW:.025,res:.0085,step:.0035,rivets:!1,seams:!1,edgeShade:.8,seed:W>0?3:4}),mt=new Se;mt.position.copy(ri),mt.quaternion.copy(Vn),mt.add(Mt.mesh);let Tt=Hr.map(([$t,Jt])=>[W*$t,Jt]);W>0&&Tt.push([0,-.035],[0,.04]);let Pt=.0015,te=Tt.map(([$t,Jt])=>{let ge=Mt.top($t,Jt),Ce=-(Mt.top($t+Pt,Jt)-Mt.top($t-Pt,Jt))/(2*Pt),Be=-(Mt.top($t,Jt+Pt)-Mt.top($t,Jt-Pt))/(2*Pt);return{p:Xt($t,Number.isFinite(ge)?ge:Ts($t,Jt)+.012,Jt),n:Xt(Number.isFinite(Ce)?Ce:0,1,Number.isFinite(Be)?Be:0).normalize()}});mt.add(vt(ki(St,te),M,!1)),mt.add(vt(ki(Zt,te),B,!1,!1)),lt(mt,`FACE PLATE ${it}`,"head","head",1+te.length,Xt(W*.35,.25,1))}let Ui=Ni(0,ts,0);D.forEach(W=>{let it=[],ot=[];for(let We=0;We<=22;We++){let Ne=Yt(a.a0,a.a1,We/22);it.push(W.inPlane(Ne,a.r*h,a.z*h));let ve=W.eIn.clone().multiplyScalar(Math.cos(Ne*Ae)).addScaledVector(W.eU,Math.sin(Ne*Ae));ot.push(W.n.clone().multiplyScalar(1-a.lean).addScaledVector(ve,a.lean).normalize())}let mt=it[it.length-1],Tt=Xt(W.s*.15,-.1,-1).normalize(),Pt=Xt(W.s*.5,.86,0).normalize(),te=8;for(let We=1;We<=te;We++){let Ne=We/te;it.push(mt.clone().addScaledVector(Tt,a.back*h*Ne)),ot.push(ot[22].clone().lerp(Pt,oo(0,.7,Ne)).normalize())}let $t=it.length-1,Jt=We=>{let Ne=We*$t,ve=Math.min($t-1,Math.floor(Ne));return ot[ve].clone().lerp(ot[ve+1],Ne-ve).normalize()},Ce=S0(it,{hw:We=>a.hw*h*(.6+.4*oo(0,.3,We)),ht:a.thick*h,back:.03*h,out:Jt,nv:90,ends:.05,shade:.8}),Be=new Se;Be.add(vt(Ce.geo,_));let Fe=[];for(let We of[.14,.36,.58,.8,.95]){let Ne=Ce.curve.getPointAt(We),ve=Jt(We);Fe.push({p:Ne.addScaledVector(ve,a.thick*h*.98),n:ve})}Be.add(vt(ki(St,Fe),M,!1)),lt(Be,`BROW ${W.s>0?"L":"R"}`,"head","head",1+Fe.length,Xt(W.s*.5,.85,.1))});{let it=(ot,Mt,mt,Tt,Pt,te)=>Tt.map($t=>{let Jt=ot.curve.getPointAt($t),ge=ot.curve.getTangentAt($t),Ce=Xt().crossVectors(ge,Mt($t,Jt)).normalize();Ce.x*te<0&&Ce.negate();let Be=Xt().crossVectors(Ce,ge).normalize();return Be.dot(Mt($t,Jt))<0&&Be.negate(),{p:Jt.addScaledVector(Ce,Pt*mt).addScaledVector(Be,.01078),n:Be}});for(let ot of[1,-1]){let Mt=ot>0?"L":"R",mt=ot*(l.crestGap+l.crestHw),Tt=l.crest.map(([Be,Fe])=>Xt(mt,Fe-.011,Be)),Pt=()=>Xt(ot*.32,1,0).normalize(),te=S0(Tt,{hw:l.crestHw,ht:.011,back:.006,out:Pt,nv:72,ends:.07,shade:.8}),$t=new Se;$t.add(vt(te.geo,_));let Jt=it(te,Pt,l.crestHw,[.12,.31,.5,.69,.88],.6,ot);$t.add(vt(ki(St,Jt),M,!1)),$t.add(vt(ki(Zt,Jt),B,!1,!1)),lt($t,`CREST ${Mt}`,"head","head",1+Jt.length,Xt(ot*.3,1,-.3));let ge=new Se,Ce=0;for(let Be of l.temple){let Fe=Be.map(([yn,Qe,Nn])=>Xt(ot*yn,Qe,Nn)),We=(yn,Qe)=>Xt(Qe.x,Qe.y-1.08,.12*(Qe.z-.9)).normalize(),Ne=S0(Fe,{hw:l.templeHw,ht:.011,back:.006,out:We,nv:48,ends:.12,shade:.8});ge.add(vt(Ne.geo,_));let ve=it(Ne,We,l.templeHw,[.25,.75],0,ot);ge.add(vt(ki(St,ve),M,!1)),ge.add(vt(ki(Zt,ve),B,!1,!1)),Ce+=ve.length}lt(ge,`TEMPLE PLATE ${Mt}`,"head","head",l.temple.length+Ce,Xt(ot,.2,-.4))}}{let W=new Se,it=Xt(...c.c),ot=c.size,Mt=new Xn(1,40,28).scale(ot[0]*.44,ot[1]*.36,ot[2]*.36).translate(0,it.y+0,it.z-.17),mt=new Xn(1,32,20).scale(ot[0]*.2,ot[1]*.12,ot[2]*.4).translate(0,f.y+h*.95,it.z-.03),Tt=new Xn(1,24,18).scale(.045,.09,.03).translate(0,ri.y-.01,ri.z-.075),Pt=new ca(.1,.1,.07,3,.02).translate(0,Ui.y-.112,Ui.z-.055),te=new Xn(1,32,20).scale(l.crestGap+l.crestHw*1.9,.07,.19).translate(0,1.236,.8);W.add(vt(ds([fe(Mt),fe(mt),fe(Tt),fe(Pt),fe(te)]),b));let $t=[];for(let[Jt,ge,Ce]of[[.024,-.052,.3],[-.024,-.052,-.3],[.052,-.094,1.2],[-.052,-.094,-1.2],[0,-.12,0],[.03,-.142,.9],[-.03,-.142,-.9]])$t.push(new qi(.011,.0024,.002).rotateZ(Ce).translate(Jt,Ui.y+ge,Ui.z-.008));W.add(vt(ds($t),B,!1,!1)),lt(W,"HEAD CORE","head","head",1,Xt(0,1,-.3))}{let W=Ni(0,Rs,0),it=Xt(0,W.y-.012,W.z-.11),ot=Xt(0,.96,.28).normalize(),Mt=Xt(1,0,0),mt=Xt().crossVectors(Mt,ot),Tt=new ke().setFromRotationMatrix(new he().makeBasis(Mt,ot,mt)),$t=b0(E,{outline:[[-.05,-.07],[-.025,-.08],[.025,-.08],[.05,-.07],[.062,0],[.05,.07],[0,.085],[-.05,.07],[-.062,0]],H:(Ne,ve)=>-1.6*Ne*Ne-.8*ve*ve,lift:0,thick:.009,edge:.4,bevel:.005,crown:.0015,crownW:.03,res:.012,step:.005,rivets:!1,seams:!1}),Jt=new Se;Jt.position.copy(it),Jt.quaternion.copy(Tt),Jt.add($t.mesh);let ge=-.04,Ce=$t.top(0,ge);Jt.add(vt(new ca(.056,.011,.034,2,.004).translate(0,Ce+.003,ge),w));let Be=[],Fe=[];for(let[Ne,ve,yn]of[[0,-.05,.0072],[-.016,-.032,.0058],[.016,-.032,.0058]]){let Qe=Ce+.008;Be.push(new Xn(yn,16,10,0,se,0,Math.PI/2).translate(Ne,Qe,ve)),Fe.push(new Ns(yn*1.12,yn*.22,6,20).rotateX(Math.PI/2).translate(Ne,Qe+4e-4,ve))}Jt.add(vt(ds(Be),F,!1,!1)),Jt.add(vt(ds(Fe),A,!1));let We=[];for(let Ne=0;Ne<7;Ne++){let ve=(Ne-3)*.011,yn=.04;We.push(new Xn(.0028,8,6).translate(ve,$t.top(ve,yn)+8e-4,yn))}Jt.add(vt(ds(We),z,!1,!1)),lt(Jt,"VERTEX DECK","head","head",11,Xt(0,1,-.15))}{let W=new Se;W.position.copy(x);let it=.1;W.add(vt(new Xn(it,40,28),E));let ot=.04,Mt=c.c[2]-c.size[2]/2-x.z+.03,mt=.104;W.add(vt(xu([[0,ot],[mt*.92,ot],[mt,ot+.01],[mt,Mt-.01],[mt*.92,Mt],[0,Mt]],48),E)),W.add(vt(xu([[mt+.001,Yt(ot,Mt,.45)],[mt+.008,Yt(ot,Mt,.5)],[mt+.008,Yt(ot,Mt,.75)],[mt+.001,Yt(ot,Mt,.8)]],64),y));let Tt=[];for(let Pt=0;Pt<8;Pt++){let te=Pt/8*se+.2;Tt.push(new Xn(.0045,8,6).translate(Math.sin(te)*(mt+.001),Math.cos(te)*(mt+.001),Yt(ot,Mt,.25)))}W.add(vt(ds(Tt),z,!1,!1)),lt(W,"NECK","head","head",9,Xt(0,.3,-1))}let Fi=(W,it,ot,Mt,mt=3)=>new ca(W,it,ot,mt,Mt),es=(W,it,ot,Mt)=>{let mt=W.attributes.position;for(let Tt=0;Tt<mt.count;Tt++){let Pt=mt.getY(Tt);mt.setX(Tt,mt.getX(Tt)*(1-it*Ie((ot-Pt)/(ot-Mt))))}return W.computeVertexNormals(),W},Zs=(W,it,ot,Mt,mt,Tt,Pt,te,$t=.18)=>{let Jt=new Se;Jt.position.copy(Mt),Jt.rotation.set(Tt[0],Tt[1],Tt[2]),Jt.add(vt(es(Fi(mt[0],mt[1],mt[2],Math.min(...mt)*.3),$t,mt[1]*.5,-mt[1]*.5),y));let ge=Pt.map(([Ce,Be])=>({p:Xt(Ce,Be,mt[2]*.5),n:Gc}));return Jt.add(vt(ki(St,ge),M,!1)),Jt.add(vt(ki(Zt,ge),B,!1,!1)),lt(Jt,W,it,ot,1+Pt.length,te),Jt},On=Xt(...o.tip),ps=Xt(On.x+.015,On.y+.082,On.z-.01),wi=Xt(ps.x-.005,ps.y+.048,ps.z-.006);Zs("CLYPEUS","head","head",Xt(0,Ui.y-.014,Ui.z-.01),[.06,.022,.028],[-.25,0,0],[[-.017,0],[.017,0]],Xt(0,.1,1),.3),Zs("LABRUM","head","head",Xt(0,Ui.y-.047,Ui.z-.004),[.044,.034,.032],[-.12,0,0],[[0,.005]],Xt(0,-.2,1),.22);for(let W of[1,-1])Zs(`MAXILLA ${W>0?"L":"R"}`,"mandibles","head",Xt(W*(wi.x+.043),wi.y-.015,wi.z-.016),[.038,.042,.036],[-.1,W*.42,W*.16],[[W*.004,.008]],Xt(W*.8,.1,.6),.12);let ns=[],gr=[];for(let W of[1,-1]){let it=W>0?"L":"R",ot=Xt(W*wi.x,wi.y,wi.z),Mt=new Se,mt=new Se;mt.position.copy(ot),Mt.add(mt);let Tt=es(Fi(.036,.05,.034,.011),.26,.012,-.025).rotateZ(W*.14).translate(W*.002,-.024,.004);mt.add(vt(Tt,y));let Pt=[{p:Xt(W*.006,-.016,.0185),n:Gc},{p:Xt(W*.001,-.034,.0185),n:Gc}];mt.add(vt(ki(St,Pt),M,!1)),mt.add(vt(ki(Zt,Pt),B,!1,!1)),mt.add(vt(new ir(.0065,.0065,.042,14).rotateX(Math.PI/2).translate(0,0,0),w)),mt.add(vt(new ir(.005,.005,.003,14).rotateX(Math.PI/2).translate(0,0,.0215),A,!1));let te=Xt(W*On.x,On.y,On.z).sub(ot),$t=Xt(W*ps.x,ps.y,ps.z).sub(ot),Jt=$t.clone().add(Xt(W*.003,-.03,.006)),ge=Xt(Yt(Jt.x,te.x,.55),Yt(Jt.y,te.y,.55),Yt(Jt.z,te.z,.55)+.006),Ce=Om([$t,Jt,ge,te],We=>.0115*Math.pow(1-We,.75)+3e-4,{seg:36,radial:16,ell:We=>1.35-.25*We,up:Xt(W,0,0)}),Be=vt(Ce,Y);Be.name="claw",mt.add(Be),mt.add(vt(new Ns(.011,.003,8,20).rotateX(Math.PI/2).translate($t.x,$t.y+.003,$t.z),E,!1));let Fe=new ln;Fe.name=`mandible tip ${it}`,Fe.position.copy(te),mt.add(Fe),gr.push(Fe),lt(Mt,`MANDIBLE ${it}`,"mandibles","head",5,Xt(W*.6,-.6,.55)),ns.push({s:W,hingeG:mt,clawM:Be})}let N;{let W=new Se,it=new Se;it.position.set(0,wi.y-.008,wi.z+.004),W.add(it);for(let ot of[1,-1]){it.add(vt(es(Fi(.02,.032,.022,.006),.22,.016,-.016).translate(ot*.0115,-.016,0),y));let Mt=[{p:Xt(ot*.0115,-.013,.0112),n:Gc}];it.add(vt(ki(St,Mt),M,!1));let mt=[Xt(ot*.011,-.03,.003),Xt(ot*.01,-.044,.007),Xt(ot*.005,-.057,.012)];it.add(vt(Om(mt,Tt=>.005*Math.pow(1-Tt,.8)+2e-4,{seg:18,radial:10,ell:1.2,up:Xt(1,0,0)}),Y))}lt(W,"LABIUM","mandibles","head",4,Xt(0,-1,.4)),N=it}let T=[];{let W=r.len,it=r.bandW,ot=1-r.tip,Mt=[{u0:0,u1:r.bands[0]-it/2,band:!1}];for(let ge=0;ge<r.bands.length;ge++)Mt.push({u0:r.bands[ge]-it/2,u1:ge+1<r.bands.length?r.bands[ge+1]-it/2:ot,band:!0});let mt=ge=>r.r*Yt(1.12,.82,Math.pow(ge,.9)),Tt=ge=>Math.pow(Math.sin(Math.PI*Ie(ge*.92+.04)),.8),Pt=ge=>oo(.18,.62,ge)*(1-.35*oo(.75,1,ge)),te=ge=>{let Ce=0;for(let Be=0;Be<200;Be++)Ce+=ge((Be+.5)/200)/200;return Ce},$t=te(Tt),Jt=te(Pt);for(let ge of[1,-1]){let Ce=ge>0?"L":"R",Be=Xt(ge*r.socket[0],r.socket[1],r.socket[2]),Fe=Xt(0,Math.sin(r.el0*Ae),Math.cos(r.el0*Ae)).normalize(),We=Xt(1,0,0),Ne=Xt().crossVectors(We,Fe).normalize(),ve=new ke().setFromRotationMatrix(new he().makeBasis(We,Fe,Ne)),yn=new Se;yn.name=`antenna ${Ce}`,Ot.add(yn);let Qe=new Se,Nn=new Se,Mn=new Se;yn.add(Qe,Nn,Mn);let Jn=new Se;Jn.position.copy(Be),Jn.add(vt(new Xn(r.ball,20,14),U)),Jn.add(vt(new Ns(r.ball*1.08,r.ball*.2,8,24).applyQuaternion(new ke().setFromUnitVectors(Gc,Ye)),E,!1)),Qe.add(Jn);let Gi=[];Mt.forEach((Rn,Le)=>{let qe=(Rn.u1-Rn.u0)*W,wn=new Se,on=mt(Rn.u0),en=0,bi=null,ai=null;if(Rn.band){let zn=it*W,Bi=km(),Si=vt(Vc([[0,0],[on*.9,0],[on*.92,.0015],[on*.92,zn-.0015],[on*.9,zn],[0,zn]],d(16,8)),Bi,!1);Si.userData.part="band",wn.add(Si),bi=Bi.userData.u,ai=Bi,en=zn}let ci=qe-en,En=Le===0?on*1.15:on,Ln=vt(Vc([[0,en],[En*.84,en],[En*.98,en+ci*.12],[En*1.02,en+ci*.42],[En*.95,en+ci*.48],[En*.95,en+ci*.54],[En*1.02,en+ci*.6],[En*.98,en+ci*.88],[En*.84,en+ci],[0,en+ci]],d(16,8)),U);Ln.userData.part="seg",wn.add(Ln),(Le===0?Qe:Le<=4?Nn:Mn).add(wn),Gi.push({g:wn,l:qe,r:on,u:bi,m:ai,um:(Rn.u0+Rn.u1)/2,uS:Rn.u0})});let Pe=new Se,Ze=km(),be=r.tip*W,xe=mt(ot),Xe=vt(Vc([[0,0],[xe*.9,0],[xe*.86,be*.25],[xe*.62,be*.6],[xe*.28,be*.88],[0,be]],d(16,8)),Ze,!1);Xe.userData.part="tip",Pe.add(Xe),Pe.add(vt(new Ns(xe*.9,xe*.2,6,16).rotateX(Math.PI/2).translate(0,be*.3,0),U,!1)),Mn.add(Pe);let _n=new ln;_n.name=`antenna tip ${Ce}`,_n.position.set(0,be,0),Pe.add(_n);let xn=new ln;xn.name=`antenna root ${Ce}`,Jn.add(xn),lt(Qe,`ANTENNA BASE ${Ce}`,"antennae","antenna",2,Fe.clone().add(Xt(ge*.3,.2,0)),yn),lt(Nn,`ANTENNA ARC A ${Ce}`,"antennae","antenna",8,Xt(ge*.4,1,.4),yn),lt(Mn,`ANTENNA ARC B ${Ce}`,"antennae","antenna",9,Xt(ge*.6,.6,1),yn),T.push({s:ge,root:Be,q0:ve,segs:Gi,tipG:Pe,tipU:Ze.userData.u,tipM:Ze,tipAnchor:_n,rootAnchor:xn,antG:yn,Ln:W,wDown:Tt,wOut:Pt,nDown:$t,nOut:Jt})}}let I=new ln;I.name="head pivot",I.position.copy(x),Ot.add(I);let P=new ln;P.name="mouth",P.position.set(0,wi.y-.04,wi.z+.02),Ot.add(P);let L=new ln;L.name="head centre",L.position.fromArray(c.c),Ot.add(L);let nt={eyeL:O[0].anchor,eyeR:O[1].anchor,antennaL:T[0].tipAnchor,antennaR:T[1].tipAnchor,antTipL:T[0].tipAnchor,antTipR:T[1].tipAnchor,antennaRootL:T[0].rootAnchor,antennaRootR:T[1].rootAnchor,antL:T[0].rootAnchor,antR:T[1].rootAnchor,neck:I,head:I,centre:L,mouth:P,mandL:gr[0],mandR:gr[1]},j=Xt(),H=T.map(W=>({name:W.s>0?"L":"R",root:W.rootAnchor,tip:W.tipAnchor,group:W.antG,curve:()=>{let it=[W.rootAnchor.getWorldPosition(Xt())];for(let ot of W.segs)it.push(ot.g.getWorldPosition(Xt()));return it.push(W.tipG.getWorldPosition(Xt())),it.push(W.tipAnchor.getWorldPosition(j).clone()),it}})),et=new ke,dt=new ke,st=Xt(),ut=Xt(),ht=Xt(),Nt=Xt(1,0,0),ee=Xt(0,0,1),pe={eb:[0,0],flicker:0,burst:0},ae=[0,0],ne={tr:0,tw:0},pt=(W,it,ot=ne)=>{let Mt=Ie((it-W.w[0])/(W.w[1]-W.w[0]));return ot.tw=Ri(Mt/.15),ot.tr=Ri((Mt-.15)/.85),ot},Wt=(W,it)=>Ri((it-W[0])/(W[1]-W[0])),rt=({t:W=0,power:it=1,eyeLight:ot=.9,sparkle:Mt=0,flicker:mt=.5,eyeBreakdown:Tt=0,look:Pt=null,mandible:te=0,sway:$t=1,burst:Jt=0,antennaAim:ge=null}={})=>{let Ce=Ie(it);Array.isArray(Tt)?(ae[0]=Ie(Tt[0]||0),ae[1]=Ie(Tt[1]||0)):(ae[0]=Ie(Tt||0),ae[1]=ae[0]),pe.eb[0]=ae[0],pe.eb[1]=ae[1];let Be=Math.max(ae[0],ae[1]),Fe=Ie(ot)*Ce;for(let be=0;be<O.length;be++){let xe=O[be],Xe=ae[be],_n=oo(0,.12,Xe),xn=Math.max(Ie(Mt),.75*_n)*Ce,Rn=Qt.slide.d*h*Wt(Qt.slide.w,Xe);for(let En=0;En<xe.movers.length;En++){let Ln=xe.movers[En];pt(Ln.act,Xe);let zn=Ln.act.d*h*ne.tr;Ln.mover.position.set(xe.slideDir.x*Rn,xe.slideDir.y*Rn,xe.slideDir.z*Rn+zn),Ln.mover.rotation.z=Ln.act.tw*ne.tw+Ln.act.spin*ne.tr}{let En=Wt(Qt.screws.w,Xe),Ln=Wt(Qt.screwsOut.w,Xe),zn=Qt.screwsOut;for(let Bi=0;Bi<xe.screwList.length;Bi++){let Si=xe.screwList[Bi];Si.g.position.set(Si.x+Si.cx*zn.out*h*Ln,Si.y+Si.cy*zn.out*h*Ln,Si.z+.07*h*En+zn.d*h*Ln),Si.spin.rotation.y=-3*se*En,Si.tum.rotation.set(Math.PI/2+zn.tumble*Ln*(Bi%2?1:-1),0,.6*zn.tumble*Ln)}}let Le=1+.25*_n;xe.latU.uTime.value=W+be*.73,xe.latU.uLight.value=Fe*Le,xe.latU.uSpark.value=xn,xe.latU.uOpen.value=Wt([Qt.lattice.w[0],Qt.lattice.w[0]+.25],Xe),xe.coreU.uTime.value=W+be*1.1,xe.coreU.uLight.value=Fe*Le,xe.coreU.uSpark.value=xn,xe.beadU.uLight.value=Fe*(1+.15*xn),xe.beadU.uSpark.value=xn;let qe=0,wn=0;Pt&&Pt.isVector3?(ut.copy(Pt).sub(xe.c),ht.copy(ut).applyQuaternion(et.copy(xe.anchor.quaternion).invert()).normalize(),qe=Math.atan2(ht.x,ht.z),wn=Math.atan2(ht.y,Math.hypot(ht.x,ht.z))):Pt&&(qe=(Pt[0]??Pt.x??0)*xe.s,wn=Pt[1]??Pt.y??0),xe.ball.rotation.set(-Ie(wn,-.16,.16),Ie(qe,-.16,.16),0);let on=xe.domeU;on.uSp.value=xn*.8,on.uWinK.value=.78*(.55+.45*Ce);let en=on.uGl.value,bi=W*.5+be*1.7,ai=bi%2.6/2.6;ut.set(-.5+1*ai,.45-.2*ai,1).normalize(),en[0].set(ut.x,ut.y,ut.z,.75*Math.sin(Math.PI*ai)*(.4+.6*Fe));let ci=(bi*.7+.9)%3.1/3.1;ut.set(.5-1*ci,-.36+.12*ci,1).normalize(),en[1].set(ut.x,ut.y,ut.z,.55*Math.sin(Math.PI*ci)*(.4+.6*Fe)),ut.set(-.42*xe.s,.5,1).normalize(),en[2].set(ut.x,ut.y,ut.z,(.5+.3*xn)*(.5+.5*Ce));for(let En=0;En<xe.sparks.length;En++){let Ln=xe.sparks[En],zn=.72+.28*Math.sin(W*(21+4*En)+be*2+En),Bi=xn*Ln.k*zn;Ln.sp.material.opacity=Math.min(1,1.4*Bi),Ln.sp.material.rotation=.4*Math.sin(W*1.7+be+En),Ln.sp.scale.setScalar(Math.max(.001,h*(.55+1*Bi))),Ln.sp.visible=Bi>.01}}let We=Ie(Mt);at.userData.u.uK.value=1.15*Fe*(1+.2*We),wt.userData.u.uK.value=.6*Fe,J.userData.u.uK.value=1*Fe*(1+.25*We),bt.userData.u.uK.value=1*Fe*(1+.25*We),F.userData.u.uK.value=.2+.8*Ce,B.emissiveIntensity=2*(.12+.88*Ce),V.emissiveIntensity=(.12+.88*Ce)*(1+.4*oo(0,.2,Be));let Ne=.15+.85*Ce;z.color.copy(Gn(je.cyanGlow)).multiplyScalar(Ne);let ve=Math.max(Ie(mt),mt>0?.85*oo(0,.15,Be):0),yn=Ie(ve*2),Qe=Math.max(Ie(ve*2-1),Ie(Jt));pe.flicker=ve,pe.burst=Qe;let Nn=Ce>.02&&Ce<.98,Mn=Ie($t),Jn=0,Gi=Math.floor(W*3.3);for(let be=Gi-1;be<=Gi;be++){let xe=W-(be+.35*Fr(be,3.1))/3.3;xe>=0&&(Jn=Math.max(Jn,(.45+.55*Fr(be,7.7))*Math.exp(-xe/.075)))}let Pe=(.56+.44*Jn)*(Fr(Math.floor(W*4.1),11.3)<.16?.62:1);for(let be=0;be<T.length;be++){let xe=T[be],Xe=xe.s>0?0:1;et.copy(xe.q0);let _n=ge?ge.L?be===0?ge.L:ge.R:ge[be]:null;_n&&(et.premultiply(dt.setFromAxisAngle(Nt,_n[1]||0)),et.premultiply(dt.setFromAxisAngle(la,_n[0]||0))),dt.setFromAxisAngle(Nt,.035*Mn*Math.sin(W*.9+Xe*1.3)),et.multiply(dt),dt.setFromAxisAngle(ee,.03*Mn*Math.sin(W*.7+Xe*2.1)),et.multiply(dt),st.copy(xe.root);let xn=xe.segs.length;for(let Le=0;Le<xn;Le++){let qe=xe.segs[Le];qe.g.position.copy(st),qe.g.quaternion.copy(et),ut.set(0,qe.l,0).applyQuaternion(et),st.add(ut);let wn=qe.um,on=qe.l/xe.Ln,en=r.turn*Ae*on*xe.wDown(wn)/xe.nDown+.03*Mn*(.3+wn)*Math.sin(W*1.6-Le*.55+Xe*.9),bi=-xe.s*r.out*Ae*on*xe.wOut(wn)/xe.nOut+.022*Mn*(.3+wn)*Math.sin(W*1.15-Le*.45+Xe*2.3+1);if(dt.setFromAxisAngle(Nt,en),et.multiply(dt),dt.setFromAxisAngle(ee,bi),et.multiply(dt),!qe.u)continue;let ai=Math.floor(W*8+Fr(Le,Xe)*5),En=Fr(Le+Xe*37,ai)>.82?Math.pow(1-(W*8+Fr(Le,Xe)*5-ai),2):0,Ln=Math.pow(.5+.5*Math.sin(W*6.2-Le*1.1+Xe*1.3),4),zn=Math.pow(.5+.5*Math.sin(W*3.7-Le*.6+2.1+Xe),6),Bi=.5+.12*Math.sin(W*1.1+Le*.37),Si=yn*Pe*(Bi+.32*Ln+.2*zn+.55*En);if(Qe>0){let Rg=Math.sin(W*38+Le*.9+Xe)>0?1:.35,Cg=Fr(Le*1.7+Xe*11,Math.floor(W*22))>.55?1:0,Pg=Math.pow(.5+.5*Math.sin(W*14-Le*1.4+Xe),3);Si+=Qe*(.3+.35*Pg+.45*Cg*Rg)}Nn&&Fr(Math.floor(W*30),Le*.13+Xe)<.45*(1-Ce)&&(Si*=.12),qe.u.uLvl.value=Math.min(1.6,Si*Ce),qe.m.emissiveIntensity=qe.u.uLvl.value}xe.tipG.position.copy(st),xe.tipG.quaternion.copy(et);let Rn=.75+.25*Math.sin(W*5.3+Xe);xe.tipU.uLvl.value=Math.min(1.6,Ce*(yn*Pe*(.75+.25*Rn)+Qe*.7)),xe.tipM.emissiveIntensity=xe.tipU.uLvl.value}let Ze=Ri(Ie(te));for(let be=0;be<ns.length;be++)ns[be].hingeG.rotation.set(0,0,ns[be].s*o.open*Ze);N.rotation.x=.22*Ze};if(rt(),Ot.updateMatrixWorld(!0),!i.env&&!i.plate){for(let it of[y,_])it.userData.adoptEnv=!0;let W=(it,ot,Mt,mt,Tt)=>{Tt.userData.adoptEnv&&!Tt.envMap&&ot.environment&&(Tt.envMap=ot.environment,Tt.needsUpdate=!0)};Ot.traverse(it=>{it.isMesh&&(it.material===y||it.material===_)&&(it.onBeforeRender=W)})}let Vt=()=>{let W={};Ot.updateMatrixWorld(!0);let it=new he,ot=(Pe,Ze=1)=>{let be=[];return it.copy(Ot.matrixWorld).invert(),Pe.updateMatrixWorld(!0),Pe.traverse(xe=>{if(!xe.isMesh)return;let Xe=xe.geometry.attributes.position,_n=it.clone().multiply(xe.matrixWorld);for(let xn=0;xn<Xe.count;xn+=Ze)be.push(Xt().fromBufferAttribute(Xe,xn).applyMatrix4(_n))}),be};rt({t:0});let Mt={},mt={};for(let Pe of Ht){if(Pe.layer==="eyes")continue;let Ze=1/0,be=1/0;for(let xe of ot(Pe.obj,1)){Ze=Math.min(Ze,_t(xe));for(let Xe of D)be=Math.min(be,xe.distanceTo(Xe.c)-.97*h)}mt[Pe.name]=gt(Ze),be<0&&(Mt[Pe.name]=gt(be))}W.partsToEyes=mt,W.insideBall=Mt;let Tt=1/0;for(let Pe=0;Pe<12;Pe+=.1){rt({t:Pe,sway:1,flicker:.5});for(let Ze of T)for(let be=1;be<Ze.segs.length;be++){let xe=Ze.segs[be];st.set(0,xe.l/2,0).applyQuaternion(xe.g.quaternion).add(xe.g.position),Tt=Math.min(Tt,_t(st)-xe.r)}}W.antennaToEyes=gt(Tt);let Pt=O[0],te=[],$t=[];for(let Pe of Ht)if(Pe.layer!=="eyes")for(let Ze of ot(Pe.obj,2))Ze.x>-.01&&(te.push(Ze),$t.push(Pe.name));let Jt=.02,ge=new Map,Ce=(Pe,Ze,be)=>`${Math.floor(Pe/Jt)},${Math.floor(Ze/Jt)},${Math.floor(be/Jt)}`;te.forEach((Pe,Ze)=>{let be=Ce(Pe.x,Pe.y,Pe.z);ge.has(be)||ge.set(be,[]),ge.get(be).push(Ze)});let Be=Jt,Fe="none within 0.02",We=new he;for(let Pe=0;Pe<=1.0001;Pe+=.01){rt({t:0,eyeBreakdown:[Pe,0]}),Pt.anchor.updateMatrixWorld(!0);for(let Ze of[...Re,"screws"]){let be=ot(Pt.layers[Ze].mover,2);for(let xe of be){let Xe=Math.floor(xe.x/Jt),_n=Math.floor(xe.y/Jt),xn=Math.floor(xe.z/Jt);for(let Rn=-1;Rn<=1;Rn++)for(let Le=-1;Le<=1;Le++)for(let qe=-1;qe<=1;qe++){let wn=ge.get(`${Xe+Rn},${_n+Le},${xn+qe}`);if(wn)for(let on of wn){let en=xe.distanceTo(te[on]);en<Be&&(Be=en,Fe=`${Ze} u ${Pe.toFixed(2)} near ${$t[on]}`)}}}}}W.actToHead=gt(Be),W.actToHeadAt=Fe,rt({t:0,eyeBreakdown:0}),We.copy(Pt.anchor.matrixWorld).invert();let Ne={},ve=[...Re,"housing"];for(let Pe of ve){let Ze=new Float64Array(70).fill(1/0),be=new Float64Array(70).fill(-1/0),xe=Pt.layers[Pe].mover;xe.updateMatrixWorld(!0),xe.traverse(Xe=>{if(!Xe.isMesh||Xe.material===J||Xe.material===bt)return;let _n=Xe.geometry.attributes.position,xn=We.clone().multiply(Xe.matrixWorld);for(let Rn=0;Rn<_n.count;Rn++){let Le=Xt().fromBufferAttribute(_n,Rn).applyMatrix4(xn),qe=Math.min(69,Math.floor(Math.hypot(Le.x,Le.y)/h/.02));Ze[qe]=Math.min(Ze[qe],Le.z/h),be[qe]=Math.max(be[qe],Le.z/h)}}),Ne[Pe]={lo:Ze,hi:be}}let yn=1/0,Qe="";for(let Pe=0;Pe<=1.0001;Pe+=.01){let Ze={housing:0};for(let be of Re)Ze[be]=Qt[be].d*pt(Qt[be],Pe,{}).tr;for(let be=0;be<ve.length;be++)for(let xe=be+1;xe<ve.length;xe++){let Xe=ve[be],_n=ve[xe];if(!(Xe==="dome"&&_n==="lattice")&&!(_n==="housing"&&Wt(Qt.slide.w,Pe)>.02))for(let xn=0;xn<70;xn++){if(!Number.isFinite(Ne[Xe].lo[xn])||!Number.isFinite(Ne[_n].hi[xn]))continue;let Rn=(Ne[Xe].lo[xn]+Ze[Xe]-(Ne[_n].hi[xn]+Ze[_n]))*h;Rn<yn&&(yn=Rn,Qe=`${Xe}/${_n} u ${Pe.toFixed(2)} r ${(xn*.02).toFixed(2)}R`)}}}W.layersGap=gt(yn),W.layersWorst=Qe;let Nn=1/0;for(let Pe of Re)for(let Ze=0;Ze<70;Ze++)Number.isFinite(Ne[Pe].lo[Ze])&&Ze*.02>.95&&(Nn=Math.min(Nn,Ne[Pe].lo[Ze]));let Mn=-1/0;for(let Pe=0;Pe<70;Pe++)Number.isFinite(Ne.housing.hi[Pe])&&(Mn=Math.max(Mn,Ne.housing.hi[Pe]));W.slideOverHousing=gt((Nn-Mn)*h),rt({t:0,mandible:0});let Jn=ns.map(Pe=>ot(Pe.clawM,2)),Gi=1/0;for(let Pe of Jn[0])for(let Ze of Jn[1])Gi=Math.min(Gi,Pe.distanceTo(Ze));return W.clawGap=gt(Gi),rt({t:0}),W};return{group:Ot,parts:Ht,pose:rt,anchors:nt,eyes:O,antennae:H,clear:It,tris:Rw(Ot),opts:e,audit:Vt,state:pe,materials:{armor:m,plate:y,plateV:_,rivetMat:M,graphite:E,deep:w,metal:v,chrome:A,coreMat:b,clawMat:Y,beadDark:U,glowLDR:B,ringLit:at,ringLitC:wt,ringGlow:J,lattices:Q,coreFaces:X,beads:Z,domes:$},lit:[B,V,F,...Z],geo:{R:h,RL:At,face:ri.clone(),pivot:x.clone()}}}var Nw={armor:"#ECEDED",armorLight:"#F7FAFA",armorShadow:"#B1B5B5",graphite:"#171F1F",deepBlack:"#060808",metal:"#394A4B",cyan:"#26CFE0",cyanDark:"#1395AB",cyanGlass:"#7FE2EB",cyanGlow:"#8CF7FF"},co=1,zr=(i,t=4)=>Math.max(t,Math.round(i*co)),Uw=i=>i*i*(3-2*i),Xc=(i,t,e)=>Uw(Ie((e-i)/(t-i)));var ha=i=>typeof i[0]=="string"?i[1]:i[0],Fw={fore:{length:1.4,plan:{s:[.075,.1,.15,.2,.25,.3,.35,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.9,.95],lead:[.041,.0526,.0702,.0842,.0993,.1083,.1178,.1268,.1318,.1369,.1399,.1434,.1444,.1414,.1369,.1273,.1158,.0973,.0682],trail:[.04,.0471,.0607,.0897,.0993,.1113,.1223,.1283,.1343,.1379,.1374,.1429,.1514,.1489,.1464,.1334,.1218,.1033,.0762]},nodes:{N0:[.16,0],N1:[.285,-.004],N2:[.403,.056],N3:[.493,.129],N4:[.518,.04],N5:[.721,.113],N6:[.618,-.117],N7:[.674,0],N8:["te",.915,.012]},spar:[[.044,.036],[.1,.05],[.2,.082],[.3,.103],[.4,.12],[.493,.129],[.6,.126],[.721,.113]],radialTip:[.985,-.022],thin:[[[.735,0],[.8,.045],[.86,.11]],[[.42,.015],[.43,-.045]],[[.57,.048],[.585,-.085]],[[.45,-.07],[.46,-.14]],[[.54,-.093],[.55,-.15]],[[.25,.09],[.255,0]],[[.6,.126],[.63,.063]],[[.8,-.02],[.82,-.08]]],fine:[.98,-.01,.2,.17],membrane:{lineVar:[.3,1.04],fineK:.55}},hind:{length:1.344,plan:{s:[.075,.1,.15,.2,.25,.3,.35,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.9,.95],lead:[.072,.0945,.118,.1274,.1324,.1339,.1316,.126,.1193,.1125,.1125,.1125,.1116,.1098,.1062,.1008,.0923,.081,.0639],trail:[.088,.1155,.1442,.1558,.1618,.1637,.1609,.154,.1458,.1375,.1375,.1375,.1364,.1342,.1298,.1232,.1128,.099,.0781]},nodes:{N0:[.188,0],N1:[.32,-.002],N2:[.455,.042],N3:[.545,.1],N4:[.566,.021],N5:[.754,.083],N6:[.643,-.106],N7:[.722,-.004],N8:["te",.93,.012]},spar:[[.05,.03],[.12,.1],[.2,.122],[.3,.129],[.4,.121],[.545,.1],[.65,.094],[.754,.083]],radialTip:[.985,-.018],thin:[[[.74,-.002],[.81,.035],[.88,.085]],[[.45,.01],[.46,-.045]],[[.6,.03],[.615,-.08]],[[.47,-.07],[.48,-.125]],[[.56,-.088],[.57,-.135]],[[.27,.065],[.275,0]],[[.65,.092],[.68,.045]],[[.82,-.02],[.84,-.075]]],fine:[.98,-.008,.2,.14],membrane:{lineVar:[.3,1.07],fineK:.7}}},Wm={side:1,seed:1,detail:1,chord:null,chordScale:1,rootF:.075,capFrom:.95,cell:.028,tipCell:.008,hz:13,lead:.25,phase0:0,amp:38,feather:22,featherBias:12,sweepAmp:7,hingeScale:1,flightDihedral:5,flightSweep:0,flightIncidence:2,perchDihedral:0,quiver:1,rods:{spar:[.0084,.006],main:[.0077,.0056],brace:[.0064,.0056],cross:[.0053,.0052],lower:[.0066,.0054],radial:[.0054,.0043]},thinR:.0021,tieR:.0029,nodeR:.0143,rimR:[.006,.0043],thick:.0024};function Bw(i){let t=i.wing==="hind"||i.fore===!1||i.hind===!0?"hind":"fore",e=Fw[t],n={...Wm,...e,...i};return n.which=t,n.fore=t==="fore",n.side=n.side<0?-1:1,n.length=i.length??e.length,n.plan=i.plan||e.plan,n.nodes={...e.nodes,...i.nodes||{}},n.thin=i.thin||e.thin,n.spar=i.spar||e.spar,n.radialTip=i.radialTip||e.radialTip,n.fine=i.fine||e.fine,n.rods={...Wm.rods,...i.rods||{}},n.spread={sweep:0,dihedral:0,incidence:0,...i.spread||{}},n.blur={shutter:.15,gain:1,...i.blur||{}},n.explode={layers:1,hinge:1,screws:1.2,up:1,back:1,order:[0,1],...i.explode||{}},n.colors={...Nw,...i.colors||{}},n.membrane={...e.membrane||{},...i.membrane||{}},n}function rg(i,t=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,r=s/3,o=new Float64Array(r*3),a=new Float64Array(r*3);for(let f=0;f<r;f++){let x=f*9,g=n[x+3],m=n[x+4],y=n[x+5],_=n[x+6]-g,M=n[x+7]-m,E=n[x+8]-y,w=n[x]-g,v=n[x+1]-m,S=n[x+2]-y,A=M*S-E*v,b=E*w-_*S,R=_*v-M*w,U=Math.hypot(A,b,R);o[f*3]=A,o[f*3+1]=b,o[f*3+2]=R,U>0&&(a[f*3]=A/U,a[f*3+1]=b/U,a[f*3+2]=R/U)}let c=1e5,l=new Map,h=new Array(s);for(let f=0;f<s;f++){let x=`${Math.round(n[f*3]*c)},${Math.round(n[f*3+1]*c)},${Math.round(n[f*3+2]*c)}`;h[f]=x;let g=l.get(x);g?g.push(f/3|0):l.set(x,[f/3|0])}let u=Math.cos(t*Ae),d=new Float32Array(s*3);for(let f=0;f<s;f++){let x=f/3|0,g=a[x*3],m=a[x*3+1],y=a[x*3+2],_=0,M=0,E=0;for(let v of l.get(h[f]))g*a[v*3]+m*a[v*3+1]+y*a[v*3+2]>=u&&(_+=o[v*3],M+=o[v*3+1],E+=o[v*3+2]);let w=Math.hypot(_,M,E)||1;d[f*3]=_/w,d[f*3+1]=M/w,d[f*3+2]=E/w}let p=new He;return p.setAttribute("position",new Tn(new Float32Array(n),3)),p.setAttribute("normal",new Tn(d,3)),p}function Xm(i,t,e,n){let s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=n[0]-t[0],c=n[1]-t[1],l=n[2]-t[2],h=r*l-o*c,u=o*a-s*l,d=s*c-r*a;h*h+u*u+d*d<1e-20||i.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2])}var Ow=(i,t,e,n,s)=>{Xm(i,t,e,n),Xm(i,t,n,s)};function zw(i,t){let e=new He;return e.setAttribute("position",new _e(i,3)),rg(e,t)}function tn(i,t=16,e=30,n=6){let s=zr(t,n),r=[],o=c=>i.map(([l,h])=>[l*Math.cos(c),h,-l*Math.sin(c)]),a=o(0);for(let c=0;c<s;c++){let l=o((c+1)%s*(se/s));for(let h=0;h<i.length-1;h++)Ow(r,a[h],l[h],l[h+1],a[h+1]);a=l}return zw(r,Math.max(e,360/s+5))}var yu=(i,t,e,n)=>[tn(i,t,e,n),tn(i.map(([s,r])=>[s,-r]).reverse(),t,e,n)];function kw(i){for(let t of Object.keys(i.attributes)){let e=i.attributes[t],n=e.itemSize,s=e.array;for(let r=0;r<e.count;r+=3)for(let o=0;o<n;o++){let a=(r+1)*n+o,c=(r+2)*n+o,l=s[a];s[a]=s[c],s[c]=l}e.needsUpdate=!0}return i}function Hw(i){for(let t of["position","normal","aTan"]){let e=i.attributes[t];if(e){for(let n=0;n<e.count;n++)e.array[n*3]=-e.array[n*3];e.needsUpdate=!0}}return kw(i)}function Gw(i){let t=i.index?i.toNonIndexed():i;t.attributes.normal||t.computeVertexNormals();let e=new He;return e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),e}var Vw=i=>i.length===1?i[0]:ni(i,!1);function _u(i){let t=Object.keys(i).filter(n=>i[n].length),e=t.map(n=>Vw(i[n].map(Gw)));return{geo:t.length===1?e[0]:ni(e,!0),keys:t}}var P0=i=>(i.index?i.index.count:i.attributes.position.count)/3,Kn=(i,t,e)=>new he().makeTranslation(i,t,e),fr=i=>new he().makeRotationX(i),qm=i=>new he().makeRotationY(i),Ww=i=>new he().makeRotationZ(i),Hi=(...i)=>i.reduce((t,e)=>t.multiply(e),new he),ur=()=>Ww(-Math.PI/2),Hs=()=>fr(Math.PI/2),vn=(i,t)=>i.applyMatrix4(t);function dr(i,t,e=0,n=8){let s=new Er(i,{depth:Math.max(1e-4,t-2*e),bevelEnabled:e>0,bevelThickness:e,bevelSize:e*.9,bevelSegments:e>0?2:0,curveSegments:zr(n,3)});return s.translate(0,0,-(t-2*e)/2),rg(s,34)}function A0(i,t,e,n,s){let r=new Ai;return r.moveTo(i+s,t),r.lineTo(e-s,t),r.absarc(e-s,t+s,s,-Math.PI/2,0,!1),r.lineTo(e,n-s),r.absarc(e-s,n-s,s,0,Math.PI/2,!1),r.lineTo(i+s,n),r.absarc(i+s,n-s,s,Math.PI/2,Math.PI,!1),r.lineTo(i,t+s),r.absarc(i+s,t+s,s,Math.PI,1.5*Math.PI,!1),r}var Wc=(i,t,e)=>{let n=new rs;return n.absarc(i,t,e,0,se,!0),n};function Xw(i,t,e){let n=new Ai;return n.moveTo(i,-e),n.lineTo(t,-e),n.absarc(t,0,e,-Math.PI/2,Math.PI/2,!1),n.lineTo(i,e),n.absarc(i,0,e,Math.PI/2,1.5*Math.PI,!1),n}function Ym(i,t,{a0:e=0,a1:n=se,ri:s=0,hub:r=0}={}){let o=n-e>=se-1e-6,a=i+t,c=i-1.25*t,l=t/i,h=Math.max(1,Math.round((n-e)/(Math.PI*l))),u=(n-e)/h,d=[];for(let f=0;f<h;f++){let x=e+f*u;d.push([c,x],[c,x+.18*u],[a,x+.32*u],[a,x+.62*u],[c,x+.78*u])}o||d.push([c,n]);let p=new Ai;if(d.forEach(([f,x],g)=>{let m=f*Math.cos(x),y=f*Math.sin(x);g===0?p.moveTo(m,y):p.lineTo(m,y)}),!o)for(let x=0;x<=10;x++){let g=n-x/10*(n-e);p.lineTo(s*Math.cos(g),s*Math.sin(g))}return p.closePath(),r>0&&p.holes.push(Wc(0,0,r)),p}function R0(i,t){return[tn([[i*1.25,0],[i*1.25,t*.18],[i*1.02,t*.24]],12,40),tn([[i,t*.2],[i,t*.82],[i*.82,t],[0,t*1.06]],6,40,6)]}var qw=(i,t)=>tn([[i,0],[i*.96,t*.45],[i*.7,t*.88],[0,t]],10,50),kr=class{constructor(t){this.pts=t,this.cum=[0];for(let e=1;e<t.length;e++)this.cum.push(this.cum[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.L=this.cum[this.cum.length-1]}at(t){let e=this.cum;t=Ie(t,0,this.L);let n=0,s=e.length-1;for(;s-n>1;){let c=n+s>>1;e[c]<=t?n=c:s=c}let r=e[s]>e[n]?(t-e[n])/(e[s]-e[n]):0,o=this.pts[n],a=this.pts[s];return[Yt(o[0],a[0],r),Yt(o[1],a[1],r)]}atF(t){return this.at(t*this.L)}tan(t){let e=Math.min(.001,this.L*.001),n=this.at(Math.max(0,t-e)),s=this.at(Math.min(this.L,t+e)),r=Math.hypot(s[0]-n[0],s[1]-n[1])||1;return[(s[0]-n[0])/r,(s[1]-n[1])/r]}project(t){let e=1/0,n=0;for(let s=1;s<this.pts.length;s++){let r=this.pts[s-1],o=this.pts[s],a=o[0]-r[0],c=o[1]-r[1],l=a*a+c*c||1e-12,h=Ie(((t[0]-r[0])*a+(t[1]-r[1])*c)/l),u=Math.hypot(r[0]+h*a-t[0],r[1]+h*c-t[1]);u<e&&(e=u,n=this.cum[s-1]+h*(this.cum[s]-this.cum[s-1]))}return{s:n,d:e}}};function ua(i,t,e,n,{s0:s=0,s1:r=i.L,caps:o=!0,attr:a=null,at:c=null,y:l=0,tangent:h=!1}={}){let u=r-s,d=c?c.length-1:Math.max(2,Math.ceil(u/n)),p=[],f=[];for(let E=0;E<=d;E++){let w=c?c[E]:s+E/d*u,[v,S]=i.at(w),[A,b]=i.tan(w),[R,U]=t(w),Y=[];for(let B=0;B<e;B++){let V=B/e*se,z=Math.cos(V),F=Math.sin(V),Q=z/R*b,X=F/U,Z=-(z/R)*A,$=Math.hypot(Q,X,Z);Y.push([v+R*z*b,l+U*F,S-R*z*A,Q/$,X/$,Z/$])}p.push({r:Y,c:[v,l,S],t:[A,0,b]}),a&&f.push(a(w))}let x=[],g=[],m=[],y=[],_=(E,w,v)=>{x.push(E[0],E[1],E[2]),g.push(E[3],E[4],E[5]),a&&m.push(w),h&&y.push(p[v].t[0],0,p[v].t[2])};for(let E=0;E<d;E++){let w=p[E].r,v=p[E+1].r;for(let S=0;S<e;S++){let A=(S+1)%e;_(w[S],f[E],E),_(w[A],f[E],E),_(v[A],f[E+1],E+1),_(w[S],f[E],E),_(v[A],f[E+1],E+1),_(v[S],f[E+1],E+1)}}if(o)for(let[E,w]of[[0,-1],[d,1]]){let{r:v,c:S,t:A}=p[E],b=[S[0],S[1],S[2],A[0]*w,0,A[2]*w];for(let R=0;R<e;R++){let U=(R+1)%e,Y=v[R],B=v[U],V=[Y[0],Y[1],Y[2],b[3],b[4],b[5]],z=[B[0],B[1],B[2],b[3],b[4],b[5]];w<0?(_(b,f[E],E),_(z,f[E],E),_(V,f[E],E)):(_(b,f[E],E),_(V,f[E],E),_(z,f[E],E))}}let M=new He;return M.setAttribute("position",new _e(x,3)),M.setAttribute("normal",new _e(g,3)),a&&M.setAttribute("aGlow",new _e(m,1)),h&&M.setAttribute("aTan",new _e(y,3)),M}function og(i,t,e,n,s,r){let o=Ie(t-e/2,0,i.L),a=Ie(t+e/2,0,i.L);return ua(i,()=>[n,s],r,e,{s0:o,s1:a,caps:!0})}function Zm(i,t){let e=i.length,n=[];for(let r=0;r<e-1;r++)n.push((t[r+1]-t[r])/(i[r+1]-i[r]));let s=new Array(e);s[0]=n[0],s[e-1]=n[e-2];for(let r=1;r<e-1;r++)s[r]=n[r-1]*n[r]<=0?0:(n[r-1]+n[r])/2;for(let r=0;r<e-1;r++){if(n[r]===0){s[r]=0,s[r+1]=0;continue}let o=s[r]/n[r],a=s[r+1]/n[r],c=o*o+a*a;if(c>9){let l=3/Math.sqrt(c);s[r]=l*o*n[r],s[r+1]=l*a*n[r]}}return r=>{if(r<=i[0])return t[0];if(r>=i[e-1])return t[e-1];let o=0;for(;o<e-2&&r>i[o+1];)o++;let a=i[o+1]-i[o],c=(r-i[o])/a,l=c*c,h=l*c;return(2*h-3*l+1)*t[o]+(h-2*l+c)*a*s[o]+(-2*h+3*l)*t[o+1]+(h-l)*a*s[o+1]}}function Yw(i){let t=i.length,e=t/1.6,n=i.plan,s=Zm(n.s,n.lead),r=Zm(n.s,n.trail),o=Math.max(...n.s.map((A,b)=>n.lead[b]+n.trail[b])),a=i.chord?i.chord/(o*t):i.chordScale,c=A=>A*t,l=A=>A*t*a,h=.0115*e,u=i.rootF,d=i.capFrom,p=[];for(let A=u;A<d-1e-6;A+=.005)p.push(A);p.push(d);let f=(A,b)=>(A(b+.001)-A(b-.001))/.002,x=.35*(s(d)-r(d)),g=(A,b,R)=>{let U=1-d,Y=Math.abs(A-x),B=[1.5*U,1.5*U*b],V=[0,-R*1.5*Y],z=[];for(let F=1;F<=40;F++){let Q=F/40,X=Q*Q,Z=X*Q,$=2*Z-3*X+1,at=Z-2*X+Q,wt=-2*Z+3*X,J=Z-X;z.push([c($*d+at*B[0]+wt*1+J*V[0]),l($*A+at*B[1]+wt*x+J*V[1])])}return z},m=(A,b)=>{let R=c(u),U=Math.abs(A)-h,Y=.7*U,B=[];for(let V=0;V<=10;V++){let z=Math.PI-V/10*(Math.PI/2);B.push([R+Y*Math.cos(z),b*(h+U*Math.sin(z))])}return B},y=[...m(l(s(u)),1),...p.slice(1).map(A=>[c(A),l(s(A))]),...g(s(d),f(s,d),1)],_=[...m(-l(r(u)),-1),...p.slice(1).map(A=>[c(A),-l(r(A))]),...g(-r(d),-f(r,d),-1)];y[y.length-1]=[c(1),l(x)],_[_.length-1]=[c(1),l(x)];let M=[...y,..._.slice(0,-1).reverse()],E=A=>A/t,w=(A,b)=>{if(b<=A[0][0]||b>=A[A.length-1][0])return null;let R=0,U=A.length-1;for(;U-R>1;){let V=R+U>>1;A[V][0]<=b?R=V:U=V}let Y=A[R],B=A[U];return Yt(Y[1],B[1],(b-Y[0])/(B[0]-Y[0]||1))};return{k:e,L:t,Lsil:t,kc:a,chordMax:o,S:c,C:l,cLE:A=>A<=d?l(s(Math.max(A,n.s[0]))):w(y,Math.min(c(A),c(1)-1e-6))??l(x),cTE:A=>A<=d?-l(r(Math.max(A,n.s[0]))):w(_,Math.min(c(A),c(1)-1e-6))??l(x),fOf:E,uOf:E,rStalk:h,upper:y,lower:_,poly:M,chainAt:w,vA:x,sApex:c(1),sRoot:c(u),sClose:y[0][0],rim:new kr([...y,..._.slice(0,-1).reverse()])}}function ao(i,t){let e=i.pts,n=null;for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=Math.min(r[0],o[0]),c=Math.max(r[0],o[0]);if(t<a-1e-9||t>c+1e-9)continue;let l=c>a?(t-r[0])/(o[0]-r[0]):0;return Yt(r[1],o[1],l)}return n}function Zw(i,t=12){let e=[i[0].map((s,r)=>2*s-i[1][r]),...i,i[i.length-1].map((s,r)=>2*s-i[i.length-2][r])],n=[i[0]];for(let s=1;s<e.length-2;s++){let r=e[s-1],o=e[s],a=e[s+1],c=e[s+2],l=(p,f)=>Math.pow(Math.hypot(f[0]-p[0],f[1]-p[1]),.5)||1e-6,h=l(r,o),u=h+l(o,a),d=u+l(a,c);for(let p=1;p<=t;p++){let f=h+(u-h)*p/t,x=(E,w,v,S)=>E.map((A,b)=>((S-f)*A+(f-v)*w[b])/(S-v)),g=x(r,o,0,h),m=x(o,a,h,u),y=x(a,c,u,d),_=x(g,m,0,u),M=x(m,y,h,d);n.push(x(_,M,h,u))}}return n}function $w(i,t){let{S:e,C:n,cLE:s,cTE:r}=t,o=t.L,a=v=>v[0]==="le"?[e(v[1]),s(v[1])-n(v[2]??0)]:v[0]==="te"?[e(v[1]),r(v[1])+n(v[2]??0)]:[e(v[0]),n(v[1])],c={};for(let[v,S]of Object.entries(i.nodes))c[v]=a(S);let l=Zw(i.spar.map(a),10).map(([v,S])=>[v,Math.min(S,(s(t.fOf(v))??S)-.3*i.rimR[1]*o)]),h=new kr(l),u=l[0],d=(v,S=[])=>{let A=[v[0]];for(let b=1;b<v.length;b++){let R=v[b-1],U=v[b],Y=U[0]-R[0],B=U[1]-R[1],V=Math.hypot(Y,B)||1e-9,z=(S[b-1]||0)*V,F=[(R[0]+U[0])/2-B/V*z,(R[1]+U[1])/2+Y/V*z],Q=Math.max(4,Math.ceil(V/(.006*o)));for(let X=1;X<=Q;X++){let Z=X/Q,$=1-Z;A.push([$*$*R[0]+2*$*Z*F[0]+Z*Z*U[0],$*$*R[1]+2*$*Z*F[1]+Z*Z*U[1]])}}return new kr(A)},p=v=>{let{s:S}=t.rim.project(v);return d([v,t.rim.at(S)])},f=i.rods,x=t.rim.at(t.rim.project(a(i.radialTip)).s),g=[{id:"spar",name:"LEADING EDGE SPAR",path:h,r:f.spar,cutTo:c.N3[0]},{id:"main",name:"MAIN VEIN",path:d([c.N0,c.N1,c.N4,c.N5],[0,.015,-.02]),r:f.main},{id:"brace",name:"BRACE",path:d([c.N1,c.N2,c.N3],[.01,-.01]),r:f.brace},{id:"cross",name:"CROSS LINK",path:d([c.N2,c.N4],[.03]),r:f.cross},{id:"lower",name:"LOWER VEIN",path:d([c.N0,c.N6],[-.04]),r:f.lower},{id:"radial",name:"RADIAL VEIN",path:d([c.N4,c.N7,x],[.02,.01]),r:f.radial},{id:"radial2",name:"TIP VEIN",path:d([c.N7,c.N8],[.025]),r:f.radial}];for(let v of g)v.rad=S=>Yt(v.r[0],v.r[1],Math.pow(Ie(S/v.path.L),.85))*o;let m=[p(c.N5),p(c.N6),p(c.N8)],y=[...g.map(v=>v.path),t.rim],_=v=>{let S=null;for(let A of y){let{s:b,d:R}=A.project(v);(!S||R<S.d)&&(S={d:R,p:A.at(b)})}return S&&S.d<.06*o?S.p:v},M=i.thin.map(v=>{let S=v.map(a);return S[0]=_(S[0]),S[S.length-1]=_(S[S.length-1]),d(S,S.map(()=>.012))}),E=i.nodeR*o,w=[...["N1","N2","N3","N4","N5","N6"].map(v=>({id:v,p:c[v],r:E})),{id:"N7",p:c.N7,r:.8*E},{id:"N8",p:c.N8,r:.72*E}];return{rods:g,ties:m,thin:M,nodes:w,N:c,yoke:u,sparPath:h,tip:x,k:t.k}}function ag(i,t,e,n,s,r){let o=s-e,a=r-n,c=o*o+a*a||1e-12,l=Ie(((i-e)*o+(t-n)*a)/c);return[Math.hypot(e+l*o-i,n+l*a-t),l]}function Kw(i,t,e){let n=t.Lsil,s=.0021*n,r=.03*n,o=t.sClose-r,a=t.sApex+r,c=1/0,l=-1/0;for(let yt of t.poly)c=Math.min(c,yt[1]),l=Math.max(l,yt[1]);c-=r,l+=r;let h=Math.ceil((a-o)/s)+1,u=Math.ceil((l-c)/s)+1,d=.035*n,p=Math.ceil((a-o)/d)+1,f=Math.ceil((l-c)/d)+1,x=[],g=(yt,lt,St,Zt,gt,At,O)=>x.push([yt,lt,St,Zt,gt,At,O]);for(let yt=0;yt<t.poly.length;yt++){let lt=t.poly[yt],St=t.poly[(yt+1)%t.poly.length];g(lt[0],lt[1],St[0],St[1],0,0,0)}let m=Math.max(1.3*s,i.tieR*n);for(let yt of e.rods){let lt=yt.path;for(let St=1;St<lt.pts.length;St++)yt.cutTo!==void 0&&lt.pts[St-1][0]>t.S(yt.cutTo)||g(lt.pts[St-1][0],lt.pts[St-1][1],lt.pts[St][0],lt.pts[St][1],yt.rad(lt.cum[St-1]),yt.rad(lt.cum[St]),1)}for(let yt of e.ties)for(let lt=1;lt<yt.pts.length;lt++)g(yt.pts[lt-1][0],yt.pts[lt-1][1],yt.pts[lt][0],yt.pts[lt][1],m,m,1);for(let yt of e.nodes)g(yt.p[0],yt.p[1],yt.p[0]+1e-6,yt.p[1],.95*yt.r,.95*yt.r,1);let y=e.N.N0;g(0,0,y[0],y[1],t.rStalk,t.rStalk,1),g(y[0]-.028*t.k,y[1],y[0]+.018*t.k,y[1],.022*t.k,.022*t.k,1);let _=new Array(p*f),M=.02*n;x.forEach((yt,lt)=>{var D;let St=Math.max(yt[4],yt[5])+M,Zt=Math.max(0,Math.floor((Math.min(yt[0],yt[2])-St-o)/d)),gt=Math.min(p-1,Math.floor((Math.max(yt[0],yt[2])+St-o)/d)),At=Math.max(0,Math.floor((Math.min(yt[1],yt[3])-St-c)/d)),O=Math.min(f-1,Math.floor((Math.max(yt[1],yt[3])+St-c)/d));for(let K=At;K<=O;K++)for(let ft=Zt;ft<=gt;ft++)(_[D=K*p+ft]??(_[D]=[])).push(lt)});let E=.95*i.rimR[1]*n,w=1,v=e.rods.find(yt=>yt.id==="spar"),S=t.S(v.cutTo),A=e.sparPath.pts[0][0],b=w*v.r[0]*n,R=M,U=new Float32Array(h*u),Y=new Float32Array(h*u),B=new Float32Array(h*u);for(let yt=0;yt<u;yt++){let lt=c+yt*s;for(let St=0;St<h;St++){let Zt=o+St*s,gt=t.chainAt(t.upper,Zt),At=t.chainAt(t.lower,Zt),O=gt!==null&&At!==null&&lt<gt&&lt>At,D=_[Math.min(f-1,Math.floor((lt-c)/d))*p+Math.min(p-1,Math.floor((Zt-o)/d))],K=R,ft=R;if(D)for(let Dt of D){let Kt=x[Dt],[q,Me]=ag(Zt,lt,Kt[0],Kt[1],Kt[2],Kt[3]);Kt[6]===0?K=Math.min(K,q):ft=Math.min(ft,q-w*Yt(Kt[4],Kt[5],Me))}let xt=O?K:-K;Y[yt*h+St]=xt,B[yt*h+St]=ft;let Et=Math.min(xt-E,ft);if(Zt<=S&&Zt>=A){let Dt=ao(e.sparPath,Zt);Dt!==null&&(Et=Math.min(Et,Dt-b-lt))}U[yt*h+St]=Et}}let V=tb(U,h,u,o,c,s).map(yt=>Qw(Km(Km(yt)),28e-5*n)).filter(yt=>Math.abs($m(yt))>6e-4*n*n),z=e.N,F=(...yt)=>[yt.reduce((lt,St)=>lt+St[0],0)/yt.length,yt.reduce((lt,St)=>lt+St[1],0)/yt.length],Q=yt=>e.rods.find(lt=>lt.id===yt).path,X=(yt,lt,St)=>{let Zt=t.S(yt);return[Zt,(lt(Zt)+St(Zt))/2]},Z=(z.N0[0]+z.N1[0])/(2*t.L)+.02,$=(z.N0[0]+z.N6[0])/(2*t.L),at=.87,wt=[{id:"A",name:"PANEL ROOT LEADING",p:X(Z,()=>t.rStalk,yt=>ao(e.sparPath,yt))},{id:"E",name:"PANEL BRACE",p:F(z.N1,z.N2,z.N4)},{id:"B",name:"PANEL OUTER LEADING",p:F(z.N2,z.N3,z.N5,z.N4)},{id:"C",name:"PANEL MIDDLE",p:F(z.N1,z.N4,z.N7,z.N6)},{id:"D",name:"PANEL TRAILING",p:X($,yt=>t.cTE(t.fOf(yt)),yt=>ao(Q("lower"),yt))},{id:"U",name:"PANEL TIP UPPER",p:X(at,yt=>ao(Q("radial"),yt),yt=>t.cLE(t.fOf(yt)))},{id:"L",name:"PANEL TIP LOWER",p:X(at,yt=>ao(Q("radial2"),yt)??t.cTE(t.fOf(yt)),yt=>ao(Q("radial"),yt))},{id:"W",name:"PANEL LEADING WEDGE",p:X(ha(i.nodes.N5)-.02,yt=>ao(e.sparPath,yt)??t.cLE(t.fOf(yt)),yt=>t.cLE(t.fOf(yt)))}],J=[];for(let yt of V){let lt=wt.find(gt=>jw(gt.p,yt)),St=$m(yt),Zt=Jw(yt);J.push({id:lt?lt.id:`X${J.length}`,name:lt?lt.name:`PANEL ${J.length+1}`,loop:St>0?yt:yt.slice().reverse(),area:Math.abs(St)/2,centroid:Zt})}let bt=["A","E","B","W","D","C","U","L"];J.sort((yt,lt)=>bt.indexOf(yt.id)+99*(bt.indexOf(yt.id)<0)-(bt.indexOf(lt.id)+99*(bt.indexOf(lt.id)<0)));let Ot=.06*n,Ht=new Uint8Array(h*u*2);for(let yt=0;yt<h*u;yt++)Ht[2*yt]=Math.round(255*Ie(Y[yt]/Ot)),Ht[2*yt+1]=Math.round(255*Ie(B[yt]/Ot));let It=new ys(Ht,h,u,Fs,ei);It.magFilter=Qn,It.minFilter=Qn,It.unpackAlignment=1,It.needsUpdate=!0;let vt=new gn(o-s/2,c-s/2,1/(h*s),1/(u*s));return{panels:J,tex:It,box:vt,dMax:Ot,grid:{nx:h,ny:u,dx:s}}}var $m=i=>{let t=0;for(let e=0,n=i.length-1;e<i.length;n=e++)t+=(i[n][0]-i[e][0])*(i[n][1]+i[e][1]);return t};function Jw(i){let t=0,e=0,n=0;for(let s=0,r=i.length-1;s<i.length;r=s++){let o=i[r][0]*i[s][1]-i[s][0]*i[r][1];t+=o,e+=(i[r][0]+i[s][0])*o,n+=(i[r][1]+i[s][1])*o}return t?[e/(3*t),n/(3*t)]:i[0]}function jw(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){let r=t[n],o=t[s];r[1]>i[1]!=o[1]>i[1]&&i[0]<(o[0]-r[0])*(i[1]-r[1])/(o[1]-r[1])+r[0]&&(e=!e)}return e}function Km(i){let t=[];for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t.push([.75*n[0]+.25*s[0],.75*n[1]+.25*s[1]],[.25*n[0]+.75*s[0],.25*n[1]+.75*s[1]])}return t}function Qw(i,t){if(i.length<8)return i;let e=0,n=0;for(let a=1;a<i.length;a++){let c=Math.hypot(i[a][0]-i[0][0],i[a][1]-i[0][1]);c>e&&(e=c,n=a)}let s=a=>{let c=new Uint8Array(a.length);c[0]=c[a.length-1]=1;let l=[[0,a.length-1]];for(;l.length;){let[h,u]=l.pop(),d=0,p=-1;for(let f=h+1;f<u;f++){let[x]=ag(a[f][0],a[f][1],a[h][0],a[h][1],a[u][0],a[u][1]);x>d&&(d=x,p=f)}d>t&&(c[p]=1,l.push([h,p],[p,u]))}return a.filter((h,u)=>c[u])},r=s(i.slice(0,n+1)),o=s([...i.slice(n),i[0]]);return[...r.slice(0,-1),...o.slice(0,-1)]}function tb(i,t,e,n,s,r){let o=(g,m)=>m*t+g,a=(g,m)=>t*e+m*t+g,c=new Map,l=(g,m,y,_,M)=>{if(!c.has(g)){let E=i[y*t+m],w=i[M*t+_],v=E/(E-w);c.set(g,[n+(m+(_-m)*v)*r,s+(y+(M-y)*v)*r])}return g},h=[],u=[],d={1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[0,2]],11:[[1,2]],12:[[1,3]],13:[[0,1]],14:[[3,0]]};for(let g=0;g<e-1;g++)for(let m=0;m<t-1;m++){let y=i[g*t+m],_=i[g*t+m+1],M=i[(g+1)*t+m+1],E=i[(g+1)*t+m],w=(y>0?1:0)|(_>0?2:0)|(M>0?4:0)|(E>0?8:0);if(w===0||w===15)continue;let v=[()=>l(o(m,g),m,g,m+1,g),()=>l(a(m+1,g),m+1,g,m+1,g+1),()=>l(o(m,g+1),m,g+1,m+1,g+1),()=>l(a(m,g),m,g,m,g+1)],S=d[w];w===5&&(S=(y+_+M+E)/4>0?[[0,1],[2,3]]:[[3,0],[1,2]]),w===10&&(S=(y+_+M+E)/4>0?[[3,0],[1,2]]:[[0,1],[2,3]]);for(let[A,b]of S)h.push(v[A]()),u.push(v[b]())}let p=new Map;for(let g=0;g<h.length;g++)for(let m of[h[g],u[g]]){let y=p.get(m);y?y.push(g):p.set(m,[g])}let f=new Uint8Array(h.length),x=[];for(let g=0;g<h.length;g++){if(f[g])continue;let m=[],y=g,_=h[g],M=_;for(let E=0;E<h.length+2&&(f[y]=1,m.push(c.get(_)),_=h[y]===_?u[y]:h[y],_!==M);E++){let v=p.get(_).find(S=>!f[S]);if(v===void 0)break;y=v}m.length>6&&x.push(m)}return x}function eb(i,t,e,n){let s=i.map(([g,m])=>new Bt(g,m)),r=gi.triangulateShape(s,[]),o=[],a=[],c=[],l=[],h=(g,m,y,_,M,E,w)=>{o.push(g,m,y),a.push(_,M,E),c.push(g,y),l.push(e,n,w)},u=t/2;for(let[g,m,y]of r){let _=i[g],M=i[m],E=i[y],v=(M[1]-_[1])*(E[0]-_[0])-(M[0]-_[0])*(E[1]-_[1])>0?[_,M,E]:[_,E,M];for(let S of v)h(S[0],u,S[1],0,1,0,0);for(let S of[v[0],v[2],v[1]])h(S[0],-u,S[1],0,-1,0,0)}let d=i.length,p=[];for(let g=0;g<d;g++){let m=i[g],y=i[(g+1)%d],_=Math.hypot(y[0]-m[0],y[1]-m[1])||1;p.push([(y[1]-m[1])/_,-(y[0]-m[0])/_])}let f=i.map((g,m)=>{let y=p[(m-1+d)%d],_=p[m],M=y[0]+_[0],E=y[1]+_[1],w=Math.hypot(M,E)||1;return[M/w,E/w]});for(let g=0;g<d;g++){let m=(g+1)%d,y=i[g],_=i[m],M=[y[0],-u,y[1],f[g][0],0,f[g][1]],E=[y[0],u,y[1],f[g][0],0,f[g][1]],w=[_[0],-u,_[1],f[m][0],0,f[m][1]],v=[_[0],u,_[1],f[m][0],0,f[m][1]];for(let S of[M,v,w,M,E,v])h(S[0],S[1],S[2],S[3],S[4],S[5],1)}let x=new He;return x.setAttribute("position",new _e(o,3)),x.setAttribute("normal",new _e(a,3)),x.setAttribute("aWing",new _e(c,2)),x.setAttribute("aMem",new _e(l,3)),nb(x),x}function nb(i){let t=i.attributes.position.array,e=i.attributes.normal.array,n=i.attributes.aMem.array,s=(r,o,a)=>{for(let c=0;c<o;c++){let l=(a+1)*o+c,h=(a+2)*o+c,u=r[l];r[l]=r[h],r[h]=u}};for(let r=0;r<t.length/3;r+=3){if(n[r*3+2]<.5)continue;let o=r*3,a=t[o+3]-t[o],c=t[o+4]-t[o+1],l=t[o+5]-t[o+2],h=t[o+6]-t[o],u=t[o+7]-t[o+1],d=t[o+8]-t[o+2],p=c*d-l*u,f=a*u-c*h;if(p*e[o]+f*e[o+2]<0)for(let[x,g]of[["position",3],["normal",3],["aWing",2],["aMem",3]])s(i.attributes[x].array,g,r)}}function ib(i,t,e){let n=t.rim,s=t.Lsil,r=new kr(t.upper).L,o=ha(i.nodes.N5),a=ha(i.nodes.N6),c=u=>{let[d]=n.at(u),p=t.uOf(d);return u<=r?Xc(o-.16,o+.01,p):Xc(a-.16,a+.01,p)},l=u=>{let d=c(u),p=Yt(i.rimR[1],i.rimR[0],d)*s,f=1-.18*Math.exp(-(((u-r)/(.03*s))**2));return[p*f,p*f]},h=[0];for(;h[h.length-1]<n.L;){let u=h[h.length-1],d=.3+.7*Xc(0,.08*s,Math.abs(u-r));h.push(Math.min(n.L,u+.0075*s/co*d))}return ua(n,l,zr(12,6),.01,{attr:c,at:h,tangent:!0})}function sb(i,t,e,n){let s=zr(10,6),r=u=>{let d=e.rad(u);return[d,.86*d]},o=e.path.L,a={spar:[ua(e.path,r,s,.012/co)],chrome:[],glow:[]},c=(u,d)=>{let p=e.path.at(u);return n.every(([f,x,g])=>Math.hypot(p[0]-f,p[1]-x)>g+d)},l=.011*t.Lsil,h=.17*t.Lsil;for(let u=.09*t.Lsil;u<o-.04*t.Lsil;u+=h){if(!c(u,.03*t.Lsil))continue;let[d,p]=r(u);a.chrome.push(og(e.path,u,l,d*1.32,p*1.32,s))}return a}function rb(i,t,e,n){let r={graphite:[],chrome:[],black:[],glow:[]};r.graphite.push(tn([[e,-.5*n],[e,.5*n]],16,40)),r.graphite.push(...yu([[e,.5*n],[.93*e,.68*n]],16,30)),r.chrome.push(...yu([[.93*e,.68*n],[.86*e,.96*n],[.72*e,n],[.61*e,.8*n]],16,70)),r.black.push(...yu([[.61*e,.8*n],[.6*e,.68*n],[.44*e,.68*n]],16,30)),r.glow.push(...yu([[.44*e,.68*n],[.3*e,.78*n],[0,.82*n]],16,60));for(let o in r)r[o]=r[o].map(a=>a.translate(i,0,t));return r}function ob(i,t,e){let n=i.hingeScale,s=.012*n,r=.04*n,o=.052*n,a=.046*n,c=-.075*n,l=.0085*n,h=.01*n,u=a+.004*n+h/2,d=i.fore?1:-1,p=d*(u+h/2+.008*n),f=.042*n,x=.0036*n,g=.018*n,m=[-.125*n,-.105*n,0],y=[0,-.1*n,0],_=.17*n,M=.062*n,E=s-.054*n,w=[],v=A=>(w.push(A),A);{let A={graphite:[],armor:[],rivet:[]},b=u+h/2+.004*n;A.graphite.push(vn(dr(A0(-.155*n,-b,-.1*n,b,.008*n),.06*n,.004*n),Hi(Kn(0,-.045*n,0),fr(Math.PI/2))));for(let U of[1,-1]){let Y=new Ai;Y.moveTo(-.12*n,-.07*n),Y.lineTo(-.02*n,-.024*n),Y.absarc(0,0,.024*n,-Math.PI/2-.3,Math.PI/2,!1),Y.lineTo(-.12*n,-.02*n),Y.lineTo(-.12*n,-.07*n),Y.holes.push(Wc(0,0,l*1.05)),A.graphite.push(vn(dr(Y,h,.0025*n,10),Kn(0,0,U*u)))}A.armor.push(vn(dr(A0(-.16*n,-(b+.004*n),-.095*n,b+.004*n,.014*n),.01*n,.003*n),Hi(Kn(0,-.01*n,0),fr(Math.PI/2))));for(let U of[1,-1])A.rivet.push(vn(qw(.0045*n,.004*n),Kn(-.128*n,-.005*n,U*.042*n)));let R=new Ai;R.moveTo(-.15*n,-.074*n),R.lineTo(-.11*n,-.074*n),R.lineTo(m[0]+.014*n,m[1]),R.absarc(m[0],m[1],.014*n,0,-Math.PI,!0),R.lineTo(-.15*n,-.074*n),R.holes.push(Wc(m[0],m[1],.004*n));for(let U of[1,-1])A.graphite.push(vn(dr(R,.006*n,.0015*n),Kn(0,0,U*.0145*n)));v({name:"HINGE FORK",body:"mount",geo:A,dir:[-1,-.3,0],dist:.5,bd:{id:"hinge",win:[.78,1],off:[.05*n,.12*n,d*.06*n],spin:[0,0,1,-.25]}})}{let A={chrome:[]},b=u+h/2+.011*n;A.chrome.push(vn(tn([[0,-b],[l,-b+.002*n],[l,b-.002*n],[0,b]],12,40),Hs()));for(let R of[1,-1]){let U=tn([[l*1.75,0],[l*1.75,.006*n],[l*1.2,.0075*n],[0,.0075*n]],6,40,6);A.chrome.push(vn(U,Hi(Kn(0,0,R*(u+h/2)),fr(R*Math.PI/2))))}v({name:"PIVOT PIN",body:"mount",geo:A,dir:[0,0,d],dist:.5,bd:{id:"hinge",win:[.62,.84],off:[0,.02*n,d*.45*n],spin:[0,0,1,Math.PI]}})}{let A={graphite:[],chrome:[]};A.graphite.push(dr(Ym(g,x,{hub:.003*n}),.007*n,7e-4*n)),A.chrome.push(vn(tn([[0,-.006*n],[.004*n,-.006*n],[.004*n,.012*n],[0,.012*n]],10,40),d>0?Hi(fr(Math.PI),Hs()):Hs())),v({name:"PINION",body:"mount",geo:A,at:[-(f+g),0,p],live:"pinion",dir:[0,0,d],dist:.5,bd:{id:"hinge",win:[.54,.8],off:[0,.3*n,d*.14*n],spin:[0,0,1,3]}})}{let A={metal:[],chrome:[],glow:[]},b=.011*n;A.metal.push(vn(tn([[0,.006*n],[b*.9,.006*n],[b,.01*n],[b,_-.006*n],[b*.8,_]],14,40),ur()));for(let R of[.05*n,.1*n])A.chrome.push(vn(tn([[b*1.01,R-.004*n],[b*1.12,R-.002*n],[b*1.12,R+.002*n],[b*1.01,R+.004*n]],14,40),ur()));A.glow.push(vn(tn([[b*1.005,_-.022*n],[b*1.07,_-.02*n],[b*1.07,_-.012*n],[b*1.005,_-.01*n]],14,40),ur())),A.chrome.push(vn(tn([[b*.8,_],[.0062*n,_+.002*n],[0,_+.002*n]],14,40),ur())),A.metal.push(vn(tn([[.004*n,-.007*n],[.011*n,-.007*n],[.011*n,.007*n],[.004*n,.007*n]],14,40),Hs())),A.chrome.push(vn(tn([[0,-.022*n],[.0038*n,-.022*n],[.0038*n,.022*n],[0,.022*n]],8,40),Hs())),v({name:"PISTON CYLINDER",body:"mount",geo:A,at:m,live:"cyl",dir:[-.4,-1,0],dist:.5,bd:{id:"hinge",win:[.74,.96],off:[-.02*n,.28*n,-d*.04*n],spin:[0,0,1,.5]}})}{let A={chrome:[],metal:[]},b=.005*n;A.chrome.push(vn(tn([[0,0],[b,0],[b,M-.006*n],[0,M-.006*n]],10,40),ur())),A.metal.push(vn(tn([[.0035*n,-.006*n],[.009*n,-.006*n],[.009*n,.006*n],[.0035*n,.006*n]],12,40),Hi(Kn(M,0,0),Hs()))),A.chrome.push(vn(tn([[0,-.012*n],[.0033*n,-.012*n],[.0033*n,.012*n],[0,.012*n]],8,40),Hi(Kn(M,0,0),Hs()))),v({name:"PISTON ROD",body:"mount",geo:A,at:m,live:"rod",dir:[.3,-1,0],dist:.5,bd:{id:"hinge",win:[.7,.9],off:[.06*n,.4*n,d*.06*n],spin:[0,0,1,-.4]}})}{let A={chrome:[]};for(let b of[1,-1])for(let[R,U]of[[-.1*n,-.05*n],[-.075*n,-.038*n]])for(let Y of R0(.004*n,.004*n))A.chrome.push(vn(Y,Hi(Kn(R,U,b*(u+h/2)),fr(b*Math.PI/2),qm(.3))));v({name:"FORK SCREWS",body:"mount",geo:A,count:4,dir:[0,1,0],dist:.4,bd:{id:"screws",off:[0,.8*n,-.144*n],spin:[0,1,0,4*Math.PI]}})}{let A={graphite:[],chrome:[],glow:[]};A.graphite.push(tn([[.95*a,c],[a,c+.008*n],[a,-.004*n],[.97*a,0]],32,40)),A.chrome.push(tn([[a*1.002,-.03*n],[a*1.025,-.027*n],[a*1.025,-.017*n],[a*1.002,-.014*n]],32,40)),A.graphite.push(tn([[0,c],[.55*a,c],[.6*a,c-.003*n],[.8*a,c-.003*n],[.85*a,c],[.95*a,c]],32,40)),A.glow.push(tn([[.6*a,c-.0035*n],[.8*a,c-.0035*n]],32,30));for(let b of[1,-1])A.chrome.push(vn(tn([[.015*n,a*.85],[.015*n,a+.004*n],[l*1.05,a+.004*n]],16,40),b>0?Hs():Hi(fr(Math.PI),Hs())));A.chrome.push(vn(tn([[.017*n,a*.8],[.017*n,a+.008*n],[.0125*n,a+.01*n]],16,40),ur())),A.graphite.push(vn(tn([[.031*n,a*.7],[.031*n,a+.004*n],[.029*n,a+.006*n]],24,40),Hi(Kn(0,E,0),ur()))),v({name:"GIMBAL",body:"gimbal",geo:A,dir:[0,-1,0],dist:.4,bd:{id:"hinge",win:[.44,.7],off:[0,.55*n,0],spin:[1,0,0,.3]}})}{let A={chrome:[],glow:[],black:[]};A.chrome.push(tn([[.97*a,0],[o,.002*n],[o,s-.003*n],[o-.003*n,s],[r+.004*n,s],[r+.003*n,s-.002*n]],36,50)),A.black.push(tn([[r+.003*n,s-.002*n],[r,s-.003*n]],36,30)),A.glow.push(tn([[r,s-.003*n],[.62*r,s-.002*n]],36,30)),A.chrome.push(tn([[.62*r,s-.002*n],[.6*r,s+.002*n],[.52*r,s+.002*n],[.5*r,s]],36,40)),A.black.push(tn([[.5*r,s],[.32*r,s+.004*n],[.15*r,s+.0055*n]],36,60)),A.glow.push(tn([[.15*r,s+.0055*n],[0,s+.006*n]],24,60)),v({name:"GIMBAL CAP",body:"gimbal",geo:A,dir:[0,1,0],dist:.5,bd:{id:"hinge",win:[.36,.6],off:[0,.8*n,0],spin:[0,1,0,se]}})}{let A={chrome:[],glow:[],black:[]},b=a+.006*n,R=U=>vn(U,Hi(Kn(b,E,0),ur()));A.chrome.push(R(tn([[.031*n,0],[.031*n,.002*n],[.027*n,.004*n]],28,50))),A.glow.push(R(tn([[.027*n,.004*n],[.016*n,.004*n]],28,30))),A.black.push(R(tn([[.016*n,.004*n],[.009*n,.006*n],[.004*n,.0065*n]],24,60))),A.glow.push(R(tn([[.004*n,.0065*n],[0,.0068*n]],16,60))),v({name:"SIDE RING",body:"gimbal",geo:A,dir:[1,0,0],dist:.4,bd:{id:"hinge",win:[.4,.64],off:[.2*n,-.04*n,0],spin:[1,0,0,se]}})}{let A={chrome:[]},b=(o-.004*n+r+.004*n)/2;for(let R=0;R<6;R++){let U=R/6*se+.26;for(let Y of R0(.0028*n,.003*n))A.chrome.push(vn(Y,Hi(Kn(b*Math.cos(U),s,-b*Math.sin(U)),qm(U))))}v({name:"CAP SCREWS",body:"gimbal",geo:A,count:6,dir:[0,1,0],dist:.4,bd:{id:"screws",off:[0,1*n,0],spin:[0,1,0,4*Math.PI]}})}{let A={graphite:[],chrome:[]},b=Ym(f,x,{a0:Math.PI*.58,a1:Math.PI*1.42,ri:.026*n});A.chrome.push(vn(dr(b,.0065*n,7e-4*n),Kn(0,0,p)));let R=Xw(-.028*n,0,.011*n);R.holes.push(Wc(0,0,l*1.05)),A.graphite.push(vn(dr(R,.005*n,.001*n),Kn(0,0,p-d*.0055*n))),v({name:"SECTOR GEAR",body:"gimbal",geo:A,dir:[0,0,d],dist:.5,bd:{id:"hinge",win:[.5,.76],off:[0,.42*n,d*.1*n],spin:[0,0,1,-1.2]}})}{let A={graphite:[],chrome:[]},b=new Ai,R=.011*n;b.moveTo(-R,c+.02*n),b.lineTo(R,c+.02*n),b.lineTo(R*.8,y[1]),b.absarc(0,y[1],R*.8,0,-Math.PI,!0),b.lineTo(-R,c+.02*n),b.holes.push(Wc(0,y[1],.0035*n));for(let U of[1,-1])A.graphite.push(vn(dr(b,.004*n,.001*n),Kn(0,0,U*.0105*n)));A.chrome.push(vn(tn([[0,-.014*n],[.0033*n,-.014*n],[.0033*n,.014*n],[0,.014*n]],8,40),Hi(Kn(0,y[1],0),Hs()))),v({name:"LEVER",body:"gimbal",geo:A,dir:[0,-1,.3],dist:.4,bd:{id:"hinge",win:[.56,.78],off:[.02*n,.22*n,d*.2*n],spin:[1,0,0,.4]}})}let S=e.N.N0[0];{let A={chrome:[],graphite:[],glow:[]},b=t.rStalk,R=B=>vn(tn(B,16,40),ur());A.graphite.push(R([[0,a+.006*n],[b,a+.006*n],[b,S-.02*n]]));let U=[a+.03*n,a+.07*n,S-.05*n];for(let B of U)A.chrome.push(R([[b,B-.006*n],[b*1.25,B-.0045*n],[b*1.25,B+.0045*n],[b,B+.006*n]]));let Y=(U[1]+U[2])/2;A.glow.push(R([[b,Y-.004*n],[b*1.14,Y-.003*n],[b*1.14,Y+.003*n],[b,Y+.004*n]])),v({name:"ARM",body:"pitch",geo:A,dir:[1,-.4,0],dist:.4,bd:{id:"hinge",win:[.64,.86],off:[.12*n,.1*n,0],spin:[1,0,0,1.2]}})}{let A={graphite:[],chrome:[],glow:[],black:[]},[b,R]=e.N.N0,U=A0(b-.03*n,-.021*n,b+.02*n,.021*n,.009*n);A.graphite.push(vn(dr(U,.03*n,.004*n),Hi(Kn(0,0,R),fr(Math.PI/2))));for(let B of[1,-1]){let V=B*.015*n,z=F=>vn(F,Hi(Kn(b-.006*n,V,R),fr(B>0?0:Math.PI)));A.chrome.push(z(tn([[.0135*n,0],[.0135*n,.002*n],[.012*n,.003*n]],20,50))),A.glow.push(z(tn([[.012*n,.003*n],[.0075*n,.003*n]],20,30))),A.black.push(z(tn([[.0075*n,.003*n],[.004*n,.0042*n],[.002*n,.0045*n]],20,50))),A.glow.push(z(tn([[.002*n,.0045*n],[0,.0047*n]],12,50)))}v({name:"ROOT CLAMP",body:"pitch",geo:A,dir:[0,1,0],dist:.4,bd:{id:"hinge",win:[.72,.94],off:[.14*n,.04*n,0],spin:[0,1,0,.6]}});let Y={chrome:[]};for(let B of[-.012*n,.012*n])for(let V of R0(.0034*n,.0034*n))Y.chrome.push(vn(V,Kn(b+.011*n,.015*n,R+B)));v({name:"CLAMP SCREWS",body:"pitch",geo:Y,count:2,dir:[0,1,0],dist:.4,bd:{id:"screws",off:[0,.8*n,-.144*n],spin:[0,1,0,4*Math.PI]}})}{let A={graphite:[],chrome:[]},[b,R]=e.yoke,U=new kr([[b,t.rStalk*.6],[b,R]]);A.graphite.push(ua(U,()=>[.0065*n,.0058*n],zr(10,6),.01)),A.chrome.push(og(U,U.L*.35,.007*n,.0085*n,.0076*n,zr(10,6))),v({name:"YOKE",body:"pitch",geo:A,dir:[0,.6,1],dist:.4,bd:{id:"hinge",win:[.6,.82],off:[0,.14*n,d*.1*n],spin:[0,1,0,.5]}})}for(let A of w)A.layer="wingHinge";return{items:w,A:m,B0:y,cylLen:_,rodLen:M,Rg:f,Rp:g,zG:p,capH:s,rL:r,ySide:E}}var C0=new Map;function ab(i){let t=JSON.stringify([i.which,i.length,i.chord,i.chordScale,i.plan,i.nodes,i.spar,i.radialTip,i.fine,i.thin,i.rods,i.thinR,i.tieR,i.nodeR,i.rimR,i.thick,i.cell,i.tipCell,i.hingeScale,i.fore,i.detail,i.rootF,i.capFrom]);if(C0.has(t))return C0.get(t);co=i.detail;let e=Yw(i),n=$w(i,e),s=Kw(i,e,n),r=e.Lsil,o=e.k,a=[],c=r/1.4,l=1.76,h=M=>[0,.1*M*c*l,-.055*M*c*l],u=(M=0,E=0,w=0)=>[M*l,E*c*l,w*c*l],d=(()=>{let M=0,E=0,w=0;for(let v of s.panels)M+=v.area,E+=v.centroid[0]*v.area,w+=v.centroid[1]*v.area;return[E/M,w/M]})(),p=(M,E)=>{let w=(.04*r)**2;for(let v of M.loop)for(let S of E.loop)if((v[0]-S[0])**2+(v[1]-S[1])**2<w)return!0;return!1},f=[];s.panels.forEach((M,E)=>{let w=new Set;for(let v=0;v<E;v++)p(M,s.panels[v])&&w.add(f[v]);f[E]=[0,1,2].find(v=>!w.has(v))??E%3});let x=[0,.028,-.025];s.panels.forEach((M,E)=>{let w=eb(M.loop,i.thick*r,i.cell*r,i.tipCell*r),v=M.centroid[0]-d[0],S=M.centroid[1]-d[1],A=Math.hypot(v,S)||1;v/=A,S/=A;let b=(E%2?1:-1)*(.1+.04*(E%3));a.push({name:M.name,layer:"wings",role:"wing",body:"pitch",single:w,keys:["membrane"],panel:M.id,dir:[.35*v,1,.35*S],dist:.5,bd:{id:"membrane",off:u(Math.max(0,v)*.16*c,x[f[E]],S*.14),m:h(1),spin:[0,1,0,b],tilt:[S,0,-v,.08*(E%2?1:-1)]}})}),a.push({name:"RIM",layer:"wingRim",role:"wingRim",body:"pitch",single:ib(i,e,n),keys:["rim"],dir:[.4,1,0],dist:.6,bd:{id:"rim",off:u(.05*c),m:h(4),spin:[0,0,1,.05]}});let g=n.nodes.map(M=>[M.p[0],M.p[1],M.r]);n.rods.forEach((M,E)=>{let{geo:w,keys:v}=_u(sb(i,e,M,g)),S=M.path.at(M.path.L/2),A=[(S[0]-d[0])*.15,(S[1]-d[1])*.5];a.push({name:M.name,layer:"wingVeins",role:"wingVein",body:"pitch",geo:w,keys:v,rod:M.id,dir:[.15,1,0],dist:.55,bd:{id:"veins",off:u(A[0],.006*E,A[1]),m:h(2),spin:[0,1,0,.04*(E%2?1:-1)]}})});{let M={thin:[...n.thin.map(v=>ua(v,()=>[i.thinR*r,i.thinR*r*.9],zr(6,4),.015*r/co)),...n.ties.map(v=>ua(v,()=>[i.tieR*r,i.tieR*r*.9],zr(8,5),.01*r/co))]},{geo:E,keys:w}=_u(M);a.push({name:"CROSS VEINS",layer:"wingVeins",role:"wingVein",body:"pitch",geo:E,keys:w,count:n.thin.length+n.ties.length,dir:[.1,1,0],dist:.55,bd:{id:"veins",off:u(),m:h(2.5),spin:[0,1,0,.03]}})}{let M={graphite:[],chrome:[],black:[],glow:[]},E=1.75*i.rods.main[0]*r;for(let S of n.nodes){let A=rb(S.p[0],S.p[1],S.r,E*(S.r/(i.nodeR*r))**.5);for(let b in A)M[b].push(...A[b])}let{geo:w,keys:v}=_u(M);a.push({name:"JOINT NODES",layer:"wingVeins",role:"wingVein",part:"node",body:"pitch",geo:w,keys:v,count:n.nodes.length,dir:[0,1,0],dist:.6,bd:{id:"nodes",off:u(),m:h(3),spin:[0,1,0,0]}})}let m=ob(i,e,n);for(let M of m.items){let{geo:E,keys:w}=_u(M.geo);a.push({...M,role:"mech",geo:E,keys:w,at:M.live?M.at.slice():null})}for(let M of a){let E=M.single||M.geo,w=E.attributes.position,v=new Float32Array(w.count),S=M.at?M.at[0]:0;for(let b=0;b<w.count;b++)v[b]=(w.getX(b)+S)/i.length;E.setAttribute("aS",new Tn(v,1));let A;M.at?A=new k(...M.at):(E.computeBoundingBox(),A=E.boundingBox.getCenter(new k),E.translate(-A.x,-A.y,-A.z)),E.computeBoundingBox(),E.computeBoundingSphere(),M.home=A.toArray(),M.geo=E,M.tris=P0(E),M.count??(M.count=1)}let y=lb(i,e);co=1;let _={F:e,V:n,PN:s,HG:m,items:a,blur:y,wingC:d};return C0.set(t,_),_}var Or=13,cb=[2,4,6,8,10,12];function lb(i,t){let e=t.Lsil,n=[],s=[],r=[],o=[],a=(M,E,w,v)=>{n.push(M[0],M[1],M[2]),s.push(E),r.push(w),o.push(v)},c=Math.max(1,Math.floor(t.poly.length/90)),l=t.poly.filter((M,E)=>E%c===0),h=gi.triangulateShape(l.map(([M,E])=>new Bt(M,E)),[]),u=ha(i.nodes.N5),d=ha(i.nodes.N6),p=[],f=new kr(t.upper).L,x=64,g=t.rim.project([t.S(.42),t.cLE(.42)]).s,m=t.rim.project([t.S(.42),t.cTE(.42)]).s;for(let M=0;M<=x;M++){let E=Yt(g,m,M/x),w=t.rim.at(E),v=t.uOf(w[0]),S=E<=f?Xc(u-.2,u+.02,v):Xc(d-.2,d+.02,v);p.push({p:w,g:S,s:E})}let y=1.15*i.rimR[0]*e;for(let M of cb){for(let[E,w,v]of h)for(let S of[E,w,v])a([l[S][0],0,l[S][1]],M,0,1);for(let E=0;E<x;E++){let w=p[E],v=p[E+1],S=t.rim.tan(w.s),A=[S[1],-S[0]];for(let b=0;b<4;b++){let R=b/4*se,U=(b+1)/4*se,Y=(Q,X)=>[Q[0]+A[0]*y*Math.cos(X),y*Math.sin(X),Q[1]+A[1]*y*Math.cos(X)],B=Y(w.p,R),V=Y(w.p,U),z=Y(v.p,U),F=Y(v.p,R);for(let[Q,X]of[[B,w.g],[V,w.g],[z,v.g],[B,w.g],[z,v.g],[F,v.g]])a(Q,M,1,X)}}}for(let M=0;M<Or-1;M++)for(let E=0;E<x;E++){let w=p[E],v=p[E+1],S=[w.p[0],0,w.p[1]],A=[v.p[0],0,v.p[1]];a(S,M,2,w.g),a(A,M,2,v.g),a(A,M+1,2,v.g),a(S,M,2,w.g),a(A,M+1,2,v.g),a(S,M+1,2,w.g)}let _=new He;return _.setAttribute("position",new _e(n,3)),_.setAttribute("normal",new _e(new Float32Array(n.length).map((M,E)=>E%3===1?1:0),3)),_.setAttribute("aG",new _e(s,1)),_.setAttribute("aK",new _e(r,1)),_.setAttribute("aF",new _e(o,1)),_.computeBoundingSphere(),_}var hb=`
uniform float dwTime, dwPower, dwShimmer, dwBandQ, dwBandW;
float dwBandAt( float u, float w ) { float d = u - dwBandQ; float k = d > 0.0 ? 0.55 * w : 1.6 * w; return exp( - d * d / ( k * k ) ); }
`,ub=`
varying vec2 vWing;
varying vec3 vMem;
uniform float dwJit, dwSeed, dwLineW, dwAlpha, dwLineA, dwLineGlow, dwMarginK, dwGrooveK, dwGrooveA, dwFlashFrac, dwTrailFrac, dwBump, dwCellVar, dwCoreK, dwBleed, dwBleedA, dwWallA, dwDistMax, dwMargin, dwMarginA;
uniform vec3 dwFill, dwFillTip, dwLineC, dwDeep, dwSparkC, dwBleedC, dwWallC, dwBleedTint, dwMemGlow, dwMarginC;
uniform vec4 dwBox, dwFine;
uniform vec2 dwLod, dwLineVar;
uniform float dwFineK;
uniform float dwLinePx;
uniform vec3 dwSpan;
uniform sampler2D dwDist;
vec3 dwHash3( vec2 a ) {
	vec3 p3 = fract( vec3( a.xyx ) * vec3( 0.1031, 0.1030, 0.0973 ) );
	p3 += dot( p3, p3.yxz + 33.33 );
	return fract( ( p3.xxy + p3.yzz ) * p3.zyx );
}
vec2 dwHexC( vec2 a, float sd ) { return vec2( a.x + 0.5 * a.y, 0.8660254 * a.y ) + ( dwHash3( a + sd ).xy - 0.5 ) * dwJit; }
float dwHoney( vec2 p, float sd, out vec2 id, out vec2 cc ) {
	float ar = p.y / 0.8660254;
	vec2 b = floor( vec2( p.x - 0.5 * ar, ar ) + 0.5 );
	float bd = 1e9;
	id = b; cc = vec2( 0.0 );
	for ( int j = - 1; j <= 1; j ++ ) for ( int i = - 1; i <= 1; i ++ ) {
		vec2 a = b + vec2( float( i ), float( j ) );
		vec2 c = dwHexC( a, sd );
		vec2 d = p - c;
		float dd = dot( d, d );
		if ( dd < bd ) { bd = dd; id = a; cc = c; }
	}
	float e = 1e9;
	for ( int j = - 1; j <= 1; j ++ ) for ( int i = - 1; i <= 1; i ++ ) {
		if ( i == 0 && j == 0 ) continue;
		vec2 c = dwHexC( id + vec2( float( i ), float( j ) ), sd );
		vec2 n = normalize( c - cc );
		e = min( e, dot( 0.5 * ( cc + c ) - p, n ) );
	}
	return e;
}
// One lattice of cells of pitch cell at p (wing units): its seam line, the groove inside each cell's border, how far
// inside the cell, the cell's hash, its centre (wing units). Lines and grooves at least about a pixel wide.
void dwCells( vec2 p, float cell, float sd, out float line, out float groove, out float inS, out vec3 H, out vec2 ccW ) {
	vec2 q = p / cell;
	vec2 id; vec2 cc;
	float e = dwHoney( q, sd, id, cc );
	H = dwHash3( id * 1.37 + sd + 5.0 );
	float px = length( fwidth( q ) );
	float lod = 1.0 - smoothstep( dwLod.x, dwLod.y, px );
	float lw = max( dwLineW, dwLinePx * px );
	// each cell draws its own share of a seam, most faintly, a few dark (the reference's seams vary)
	float ls = mix( dwLineVar.x, dwLineVar.y, H.x * H.x * H.x );
	line = ( 1.0 - smoothstep( lw - 0.5 * px, lw + 0.5 * px, e ) ) * lod * ls;
	float gw = max( 0.08, 0.9 * px );
	groove = smoothstep( lw, lw + 0.35 * gw, e ) * ( 1.0 - smoothstep( lw + 0.65 * gw, lw + gw, e ) ) * lod;
	inS = smoothstep( 0.03, 0.2, e );
	ccW = cc * cell;
}
`,db=`
	float dwU = clamp( ( vWing.x - dwSpan.x ) * dwSpan.y, 0.0, 1.0 );
	// The fine cells round the tip: an ellipse, cross-faded over its edge.
	float dwFe = length( ( vWing - dwFine.xy ) * dwFine.zw );
	float dwFw = 1.0 - smoothstep( 0.9, 1.04, dwFe );
	float dwL1, dwG1, dwI1, dwL2, dwG2, dwI2;
	vec3 dwH1, dwH2; vec2 dwC1, dwC2;
	dwCells( vWing, vMem.x, dwSeed, dwL1, dwG1, dwI1, dwH1, dwC1 );
	dwCells( vWing, vMem.y, dwSeed + 17.0, dwL2, dwG2, dwI2, dwH2, dwC2 );
	float dwLine = mix( dwL1, dwL2 * dwFineK, dwFw );
	float dwGroove = mix( dwG1, dwG2, dwFw );
	float dwIn = mix( dwI1, dwI2, dwFw );
	vec3 dwH = dwFw < 0.5 ? dwH1 : dwH2;
	vec2 dwCc = dwFw < 0.5 ? dwC1 : dwC2;
	vec2 dwD2 = texture2D( dwDist, ( vWing - dwBox.xy ) * dwBox.zw ).rg * dwDistMax;
	float dwEdge = dwD2.x;
	// the frosted margin along the frame (rods, nodes, rim): denser glass that hides what lies under it
	float dwMarg = 1.0 - smoothstep( 0.35 * dwMargin, dwMargin, min( dwD2.y, dwEdge ) );
	float dwUc = ( dwCc.x - dwSpan.x ) * dwSpan.y;
	float dwBandC = dwBandAt( dwUc, dwBandW );
	float dwBand = smoothstep( 0.18 + 0.4 * dwH.x, 0.42 + 0.4 * dwH.x, dwBandC );
	float dwBandL = dwBandAt( dwU, dwBandW * 0.9 );
	float dwSince = ( dwBandQ - dwUc ) / 1.4;
	float dwTrail = step( 1.0 - dwTrailFrac, dwH.x ) * exp( - max( dwSince, 0.0 ) * 6.5 ) * smoothstep( 0.0, 0.015, dwSince );
	float dwPer = mix( 1.3, 3.1, dwH.y );
	float dwFt = dwTime / dwPer + dwH.z * 7.0;
	float dwK = floor( dwFt );
	float dwF = fract( dwFt );
	float dwOn = step( dwHash3( dwCc * 31.7 + dwK * 3.17 + dwSeed ).x, dwFlashFrac );
	float dwFlash = dwOn * smoothstep( 0.0, 0.025, dwF ) * exp( - dwF * 11.0 );
	float dwPeak = clamp( dwTrail + dwFlash, 0.0, 1.0 );
	float dwSpark = dwPeak * ( 0.55 + 0.45 * dwIn );
	float dwLit = clamp( dwBand * ( 0.55 + 0.35 * dwIn ) + 0.6 * dwBandL * dwLine + dwSpark, 0.0, 1.0 ) * dwShimmer * dwPower;
	float dwCore = smoothstep( 0.6, 0.95, dwPeak ) * dwIn * dwShimmer * dwPower;
	// The glass: a pale glaze, more cyan towards the tip, each cell a touch different; dark teal seams; the rim's glow
	// bleeding in (a saturated cyan, more opaque) where the rim is lit.
	float dwRimG = smoothstep( dwSpan.z - 0.12, dwSpan.z + 0.02, dwU );
	float dwLe = exp( - dwEdge / dwBleed ) * mix( 0.18, 1.0, dwRimG ) * dwPower;
	vec3 dwBase = mix( dwFill, dwFillTip, smoothstep( 0.55, 1.0, dwU ) * 0.5 + 0.5 * dwFw ) * ( 1.0 + dwCellVar * ( dwH.y - 0.5 ) );
	dwBase = mix( dwBase, dwBleedTint, dwLe );
	vec3 dwCol = mix( mix( dwBase, dwBase * dwGrooveK, dwGroove ), dwLineC, dwLine );
	// the margin is self-lit like the rest of the glass (lit, it would go dark on a wing facing away from the key)
	dwCol = mix( dwCol, dwMarginC * 0.12, dwMarg * ( 1.0 - dwLine ) );
	diffuseColor.rgb = mix( dwCol, dwDeep, dwLit );
	float dwA0 = dwAlpha * ( 1.0 + dwCellVar * ( dwH.z - 0.5 ) );
	dwA0 = mix( mix( dwA0, min( 0.95, dwA0 + dwGrooveA ), dwGroove ), dwLineA, dwLine );
	dwA0 = mix( dwA0, max( dwA0, dwBleedA ), dwLe );
	dwA0 = mix( dwA0, dwMarginA, dwMarg * ( 1.0 - dwLine ) );
	diffuseColor.a = mix( dwA0, 0.94, dwLit );
	if ( vMem.z > 0.5 ) {
		diffuseColor.rgb = dwWallC;
		diffuseColor.a = dwWallA;
		dwLit = 0.0; dwCore = 0.0;
	}
`,fb=`
	if ( vMem.z < 0.5 ) {
		vec2 dwTilt = ( dwH.xy - 0.5 ) * dwBump;
		vec3 dwQ0 = dFdx( - vViewPosition ), dwQ1 = dFdy( - vViewPosition );
		vec2 dwS0 = dFdx( vWing ), dwS1 = dFdy( vWing );
		vec3 dwN = normal;
		vec3 dwQ1p = cross( dwQ1, dwN ), dwQ0p = cross( dwN, dwQ0 );
		vec3 dwTx = dwQ1p * dwS0.x + dwQ0p * dwS1.x;
		vec3 dwTz = dwQ1p * dwS0.y + dwQ0p * dwS1.y;
		float dwDet = max( dot( dwTx, dwTx ), dot( dwTz, dwTz ) );
		float dwSc = dwDet == 0.0 ? 0.0 : inversesqrt( dwDet );
		normal = normalize( dwN + ( dwTx * dwTilt.x + dwTz * dwTilt.y ) * dwSc * ( 1.0 - dwLine ) );
	}
`,pb=`
	// the glass's own light (half of it stays at power off: the glass still reads as glass)
	float dwSelf = ( 0.5 + 0.5 * dwPower ) * ( vMem.z > 0.5 ? 0.0 : 1.0 );
	totalEmissiveRadiance += dwSparkC * ( dwLit + dwCoreK * dwCore ) + dwBleedC * dwLe + dwSelf * ( dwMemGlow * ( 1.0 - ( 1.0 - dwLineGlow ) * dwLine ) * ( 1.0 - dwMarg ) + dwMarginC * dwMarginK * dwMarg * ( 1.0 - dwLine ) );
`,mb=`
varying float vGlow;
varying float vS;
varying vec3 vTan;
uniform float dwRimFloor, dwRimBand;
uniform vec3 dwRimPale, dwRimEdge, dwRimOff;
uniform vec2 dwRimCoreW;
`,gb=`
	float dwG = mix( dwRimFloor, 1.0, vGlow ) * dwPower;
	diffuseColor.rgb = mix( dwRimOff, vec3( 0.0 ), clamp( dwG * 1.6, 0.0, 1.0 ) );
`,xb=`
	{
		// How squarely the tube faces the eye round its own axis: 1 on the line down the middle of the tube as seen,
		// whatever the angle between the view and the tube.
		vec3 dwV = normalize( vViewPosition );
		vec3 dwT = normalize( vTan );
		vec3 dwVp = dwV - dwT * dot( dwV, dwT );
		float dwVl = length( dwVp );
		float dwNV = dwVl > 1e-3 ? abs( dot( normal, dwVp / dwVl ) ) : 0.0;
		float dwB = dwBandAt( vS, dwBandW * 1.3 ) * dwShimmer;
		float dwPulse = 1.0 + dwRimBand * dwB;
		// A saturated cyan tube with a pale, near-white cyan line down its middle (where it faces the eye): LDR, under
		// the bloom threshold, never white (red stays near 0.6 linear).
		float dwC = smoothstep( dwRimCoreW.x, dwRimCoreW.y, dwNV );
		vec3 dwBody = dwRimEdge * dwG * dwPulse;
		vec3 dwPaleC = dwRimPale * dwPower * mix( 0.85, 1.0, vGlow ) * ( 1.0 + 0.2 * dwB );
		totalEmissiveRadiance = mix( dwBody, dwPaleC, dwC );
	}
`,vb=`
varying float vS;
uniform float dwGlowBand;
`,yb=`
	totalEmissiveRadiance *= dwPower * ( 1.0 + dwShimmer * dwGlowBand * dwBandAt( vS, dwBandW ) );
`,_b=`
attribute float aG;
attribute float aK;
attribute float aF;
uniform mat4 dwG[ ${Or} ];
uniform float dwGA[ ${Or} ];
varying float vA;
varying float vK;
`;function Mb(i,t,e){for(let c in e)i.uniforms[c]=e[c];let n="",s="";t==="membrane"&&(n=`attribute vec2 aWing;
attribute vec3 aMem;
varying vec2 vWing;
varying vec3 vMem;
`,s=`	vWing = aWing;
	vMem = aMem;
`),t==="rim"&&(n=`attribute float aGlow;
attribute float aS;
attribute vec3 aTan;
varying float vGlow;
varying float vS;
varying vec3 vTan;
`,s=`	vGlow = aGlow;
	vS = aS;
	vTan = normalize( mat3( modelViewMatrix ) * aTan );
`),t==="glow"&&(n=`attribute float aS;
varying float vS;
`,s=`	vS = aS;
`),t==="ghost"&&(n=_b,s=`	int dwI = int( aG + 0.5 );
	vA = dwGA[ dwI ];
	vK = aK;
`);let r=i.vertexShader.replace("#include <common>",`#include <common>
${n}`);r=r.replace(/void\s+main\(\)\s*\{/,c=>`${c}
${s}`),t==="ghost"&&(r=r.replace("#include <begin_vertex>",`vec3 transformed = ( dwG[ dwI ] * vec4( position, 1.0 ) ).xyz;
vA *= aK > 1.5 ? aF : ( aK > 0.5 ? mix( 0.35, 1.0, aF ) : 1.0 );`)),i.vertexShader=r;let o=hb;t==="membrane"&&(o+=ub),t==="rim"&&(o+=mb),t==="glow"&&(o+=vb),t==="ghost"&&(o+=`varying float vA;
varying float vK;
uniform vec3 dwGhostFill, dwGhostRim, dwGhostTrail;
uniform vec3 dwGhostK;
`);let a=i.fragmentShader.replace("#include <common>",`#include <common>
${o}`);t==="membrane"?(a=a.replace("#include <color_fragment>",`#include <color_fragment>
${db}`),a=a.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${fb}`),a=a.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${pb}`)):t==="rim"?(a=a.replace("#include <color_fragment>",`#include <color_fragment>
${gb}`),a=a.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${xb}`)):t==="glow"?a=a.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${yb}`):t==="ghost"&&(a=a.replace("#include <color_fragment>",["#include <color_fragment>","	vec3 dwGc = vK > 1.5 ? dwGhostTrail : ( vK > 0.5 ? dwGhostRim : dwGhostFill );","	float dwGk = vK > 1.5 ? dwGhostK.z : ( vK > 0.5 ? dwGhostK.y : dwGhostK.x );","	diffuseColor = vec4( dwGc, clamp( vA * dwGk, 0.0, 0.95 ) );","	if ( diffuseColor.a < 0.004 ) discard;"].join(`
`))),i.fragmentShader=a}var bn=(i,t=1)=>new we(i).multiplyScalar(t);function wb(i,t){let{F:e,PN:n}=t,s=i.colors,r=i.membrane,o=new we(s.cyanGlass);return{dwTime:{value:0},dwPower:{value:1},dwShimmer:{value:1},dwBandQ:{value:9},dwBandW:{value:.1},dwJit:{value:.34},dwSeed:{value:(i.seed*37.17+(i.fore?0:13.1)+(i.side<0?5.3:0))%101},dwLineW:{value:r.lineW??.045},dwAlpha:{value:r.alpha??.5},dwLineA:{value:r.lineAlpha??.9},dwLineGlow:{value:r.lineGlow??.2},dwLinePx:{value:r.linePx??.9},dwLod:{value:new Bt(...r.lod??[.6,.85])},dwLineVar:{value:new Bt(...r.lineVar??[1,1])},dwFineK:{value:r.fineK??1},dwGrooveK:{value:r.grooveK??.86},dwGrooveA:{value:r.grooveA??.02},dwFill:{value:r.fill?new we(r.fill):bn(s.cyanGlass).lerp(bn(s.metal),.55)},dwFillTip:{value:r.fillTip?new we(r.fillTip):bn(s.cyanGlass).lerp(bn(s.metal),.6)},dwLineC:{value:(r.line?new we(r.line):bn(s.cyanDark).lerp(bn(s.metal),.4)).multiplyScalar(r.lineK??.3)},dwBump:{value:r.bump??.12},dwCellVar:{value:r.cellVar??.1},dwMargin:{value:(r.margin??.012)*e.L},dwMarginA:{value:r.marginA??.9},dwMarginC:{value:r.marginColor?new we(r.marginColor):bn(s.cyanGlass).lerp(bn(s.armorLight),.5)},dwMarginK:{value:r.marginK??.85},dwBleed:{value:(r.bleed??.006)*e.L},dwBleedC:{value:bn(s.cyan,r.bleedGlow??.22)},dwBleedTint:{value:r.bleedTint?new we(r.bleedTint):bn(s.cyan)},dwBleedA:{value:r.bleedA??.45},dwMemGlow:{value:(r.glowTint?new we(r.glowTint):bn(s.cyan)).multiplyScalar(r.glow??.6)},dwFlashFrac:{value:.045},dwTrailFrac:{value:.3},dwDeep:{value:bn(s.cyanDark,.45)},dwSparkC:{value:bn(s.cyan,1.1)},dwCoreK:{value:4.5},dwWallC:{value:r.wallColor?new we(r.wallColor):bn(s.cyanGlass).lerp(bn(s.cyan),.25)},dwWallA:{value:r.wallA??.6},dwBox:{value:n.box},dwDist:{value:n.tex},dwDistMax:{value:n.dMax},dwSpan:{value:new k(e.sRoot,1/(e.sApex-e.sRoot),(e.S(ha(i.nodes.N6))-e.sRoot)/(e.sApex-e.sRoot))},dwFine:{value:new gn(e.S(i.fine[0]),e.C(i.fine[1]),1/e.S(i.fine[2]),1/e.C(i.fine[3]))},dwRimPale:{value:bn(s.cyanGlow).lerp(bn(s.armorLight),.4).multiplyScalar(1.25)},dwRimCoreW:{value:new Bt(.95,.985)},dwRimEdge:{value:bn(s.cyan).lerp(bn(s.cyanGlow),.42)},dwRimOff:{value:bn(s.cyanDark,.32)},dwRimFloor:{value:.75},dwRimBand:{value:.4},dwGlowBand:{value:1.6},dwG:{value:Array.from({length:Or},()=>new he)},dwGA:{value:new Array(Or).fill(0)},dwGhostFill:{value:bn(s.cyanGlass).lerp(bn(s.cyan),.35)},dwGhostRim:{value:bn(s.cyan).lerp(bn(s.cyanGlow),.3)},dwGhostTrail:{value:bn(s.cyan).lerp(bn(s.cyanGlow),.2)},dwGhostK:{value:new k(.3,.8,.55)}}}var Jm=new WeakMap;function bb(i,t,e){let{M:n}=i,s=(c,l)=>(c.onBeforeCompile=h=>Mb(h,l,t),c.customProgramCacheKey=()=>`dfwing-1-${l}`,c),r=e.colors,o=Jm.get(n);o||(o={spar:new Fn({color:r.metal,metalness:.85,roughness:.3,clearcoat:.62,clearcoatRoughness:.14}),thin:new Fn({color:r.armorShadow,metalness:.85,roughness:.3,clearcoat:.3,clearcoatRoughness:.25}),metal:new Fn({color:r.metal,metalness:.85,roughness:.3,clearcoat:.5,clearcoatRoughness:.16}),graphite:new Fn({color:r.graphite,metalness:.85,roughness:.3,clearcoat:.45,clearcoatRoughness:.18})},o.spar.name="wing rod",Jm.set(n,o));let a={membrane:s(new Fn({color:r.cyanGlass,roughness:.08,metalness:0,transparent:!0,depthWrite:!1,side:as,clearcoat:e.membrane.clearcoat??.15,clearcoatRoughness:.14,specularIntensity:e.membrane.specular??.2,forceSinglePass:!0}),"membrane"),rim:s(new Fn({color:r.deepBlack,roughness:.28,metalness:0,specularIntensity:.15,envMapIntensity:.25,clearcoat:.15,clearcoatRoughness:.1,emissive:r.cyan,emissiveIntensity:1}),"rim"),glow:s(new Hn({color:r.deepBlack,roughness:.4,emissive:bn(r.cyan).lerp(bn(r.cyanGlow),.3),emissiveIntensity:1}),"glow"),ghost:s(new Oi({color:"#ffffff",transparent:!0,depthWrite:!1,side:An,forceSinglePass:!0}),"ghost"),spar:o.spar,thin:o.thin,metal:o.metal,graphite:o.graphite,chrome:n.chrome,black:n.black,armor:i.armor||n.shell,rivet:i.rivetMat||n.chrome};return a.membrane.name="wing membrane",a.rim.name="wing rim",a.glow.name="wing glow",a.ghost.name="wing blur",a}var Gs=new ke,jm=new ke,Br=new k,Qm=new ke,tg=new ke,ST=new k,ET=new he,eg=new k(1,0,0),Sb=new k(0,1,0),ng=new k(0,0,1),ig=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function sg(i,t){let s=i+t*.71,r=Math.floor(s/2.3),o=0;for(let a of[r-1,r]){if(ig(a+t*17.3)>.7)continue;let c=s-a*2.3-ig(a*3.1+t)*(2.3-.42);c>0&&c<.42&&(o=Math.max(o,Math.sin(Math.PI*c/.42)**2))}return o}function cg(i,t={}){let e=Bw(t),n=ab(e),{F:s,V:r,PN:o,HG:a}=n,c=wb(e,n),l=bb(i,c,e),h=e.side,u=`${e.fore?"fore":"hind"} wing ${h>0?"L":"R"}`,d=new Se;d.name=u;let p=new Se;p.name="wing pivot",p.position.set(0,-a.capH,0);let f=new Se;f.name="wing mount";let x=new Se;x.name="wing gimbal";let g=new Se;g.name="wing pitch",d.add(p),p.add(f,x),x.add(g);let m={mount:f,gimbal:x,pitch:g},y=[],_=[],M=[],E=[],w={},v=0;for(let O of n.items){let D=O.geo.clone();h<0&&Hw(D);let K=O.keys.length===1?l[O.keys[0]]:O.keys.map(zt=>l[zt]),ft=new hn(D,K);ft.name=O.name,ft.frustumCulled=!1;let xt=O.keys[0]==="membrane";ft.castShadow=!xt,ft.receiveShadow=!xt,xt&&(ft.renderOrder=2,M.push(ft)),ft.userData.role=O.role,ft.userData.tris=O.tris,O.part&&(ft.userData.part=O.part,ft.userData.count=O.count);let Et=new Se;Et.name=O.name,Et.position.set(h*O.home[0],O.home[1],O.home[2]),Et.userData.role=O.role;let Dt=new Se;Dt.name=`${O.name} (breakdown)`,Et.add(Dt);let Kt=Dt;if(O.live){let zt=new Se;zt.name=`${O.name} (live)`,Dt.add(zt),Kt=zt,w[O.live]=zt}Kt.add(ft),m[O.body].add(Et),_.push(ft),v+=O.tris;let q=new k(h*O.dir[0],O.dir[1],O.dir[2]).normalize(),Me={obj:Et,name:O.name,layer:O.layer,role:O.role,count:O.count,dir:q.toArray(),dist:O.dist??.5,body:O.body,panel:O.panel,rod:O.rod};if(y.push(Me),O.bd){let zt=O.bd,me=zt.spin||[0,1,0,0],Ft=e.explode[zt.id==="hinge"||zt.id==="screws"?zt.id:"layers"],Te=new k(...zt.m?zt.off:[0,0,0]).multiplyScalar(Ft),jt=new k(...zt.m||zt.off).multiplyScalar(Ft);zt.m&&(jt.y*=e.explode.up,jt.z*=e.explode.back),E.push({carrier:Dt,id:zt.id,win:zt.win||null,body:O.body,offL:Te,offM:jt,layer:!!zt.m,axis:new k(me[0],me[1],me[2]).normalize(),ang:me[3],tilt:zt.tilt?{axis:new k(zt.tilt[0],zt.tilt[1],zt.tilt[2]).normalize(),ang:zt.tilt[3]}:null})}}let S=n.blur.clone();if(h<0){let O=S.attributes.position;for(let D=0;D<O.count;D++)O.array[D*3]=-O.array[D*3]}let A=new hn(S,l.ghost);A.name="wing blur",A.frustumCulled=!1,A.renderOrder=3,A.castShadow=!1,A.receiveShadow=!1,A.userData.role="wingBlur",A.visible=!1,A.userData.show=!1,p.add(A),M.push(A);let b={screws:[0,.42],rim:[.06,.55],nodes:[.12,.6],veins:[.16,.66],membrane:[.26,.8],hinge:[.36,1]};{let[O,D]=e.explode.order;for(let K of E){let ft=K.win||b[K.id];K.win=[O+(D-O)*ft[0],O+(D-O)*ft[1]]}}let R=(O,D,K)=>{let ft=new ln;return ft.name=O,ft.position.set(h*K[0],K[1],K[2]),D.add(ft),ft},U=[s.sApex,0,0],Y={pivot:R("wing pivot",p,[0,0,0]),cap:R("wing gimbal cap",x,[0,a.capH,0]),hinge:R("wing gimbal",x,[0,0,0]),root:R("wing root",g,[r.N.N0[0],0,r.N.N0[1]]),tip:R("wing tip",g,U),le:R("wing leading edge",g,[s.S(.5),0,s.cLE(.5)]),te:R("wing trailing edge",g,[s.S(.5),0,s.cTE(.5)]),center:R("wing centre",g,[n.wingC[0],0,n.wingC[1]]),nodes:Object.fromEntries(["N1","N2","N3","N4","N5","N6","N7","N8"].map(O=>[O,R(`wing node ${O}`,g,[r.N[O][0],0,r.N[O][1]])]))},B={t:0,flap:0,perch:1,power:1,breakdown:0,shimmer:1,quiver:1,spread:1},V=new ke,z=new ke,F=new ke,Q=new k(...a.A),X=new k(...a.B0),Z=new k,$={th:0,sw:0,al:0},at=e.phase0+(e.fore?0:se*e.lead),wt=e.seed*1.37+(e.fore?0:.61)+(h<0?.29:0),J=(O,D)=>h<0?O.set(D.x,-D.y,-D.z,D.w):O.copy(D),bt=(O,D,K)=>{let ft=B.flap,xt=B.perch,Et=B.spread,Dt=Yt(e.flightDihedral,Et*e.spread.dihedral+e.perchDihedral,xt)+ft*e.amp*Math.sin(O),Kt=Yt(e.flightSweep,Et*e.spread.sweep,xt)-ft*e.sweepAmp*Math.cos(O),q=Yt(e.flightIncidence,Et*e.spread.incidence,xt)+ft*(e.featherBias+e.feather*Math.cos(O)),Me=Math.sin(se*19*B.t+wt*5);return D.th=(Dt+K*1.6*Me)*Ae,D.sw=(Kt+K*.8*Math.sin(se*13*B.t+wt))*Ae,D.al=(q+K*2.4*Math.sin(se*19*B.t+1.3+wt*5))*Ae,D},Ot=(O,D)=>D.setFromAxisAngle(Sb,-O.sw).multiply(jm.setFromAxisAngle(ng,O.th)),Ht=(O,D)=>D.setFromAxisAngle(eg,-O),It=(O,D)=>{Z.copy(X).applyQuaternion(O).sub(Q);let K=Z.length();Z.divideScalar(K),F.setFromUnitVectors(eg,Z),J(w.cyl.quaternion,F),J(w.rod.quaternion,F);let ft=K-a.rodLen;w.rod.position.set(h*Z.x*ft,Z.y*ft,Z.z*ft),F.setFromAxisAngle(ng,-D*(a.Rg/a.Rp)),J(w.pinion.quaternion,F)},vt=(O={})=>{for(let zt in B)O[zt]!==void 0&&(B[zt]=O[zt]);let D=B.t,K=se*e.hz*D+at,ft=B.perch*B.quiver*e.quiver*sg(D,wt)*(1-B.breakdown);bt(K,$,ft),Ot($,V),J(x.quaternion,V),J(g.quaternion,Ht($.al,z)),It(V,$.th);let xt=B.flap,Et=xt>.02&&B.breakdown<.01;if(A.visible=Et,A.userData.show=Et,Et){let zt=e.blur.shutter*se,me=c.dwGA.value;for(let Ft=0;Ft<Or;Ft++){let Te=K-zt*Ft/(Or-1);bt(Te,$,ft),Ot($,Gs).multiply(Ht($.al,z)),h<0&&Gs.set(Gs.x,-Gs.y,-Gs.z,Gs.w),c.dwG.value[Ft].makeRotationFromQuaternion(Gs);let jt=xt*Math.abs(Math.cos(Te)),ue=Ft/(Or-1);me[Ft]=e.blur.gain*Math.pow(jt,.85)*Math.pow(1-.92*ue,1.3)}}let Dt=B.breakdown;Qm.copy(V).invert(),tg.copy(V).multiply(z).invert();for(let zt of E){let me=Dt<=zt.win[0]?0:Dt>=zt.win[1]?1:Ri((Dt-zt.win[0])/(zt.win[1]-zt.win[0])),Ft=1-(1-me)*(1-me),Te=me>0&&me<.12?-.004*Math.sin(Math.PI*me/.12):0,jt,ue;if(zt.layer){let C=Math.min(1,me/.6),ct=Math.max(0,(me-.3)/.7);jt=1-(1-C)*(1-C),ue=1-(1-ct)*(1-ct)}else jt=ue=Ft;Br.set(zt.offM.x*jt,zt.offM.y*jt,zt.offM.z*ue),zt.body==="gimbal"?Br.applyQuaternion(Qm):zt.body==="pitch"&&Br.applyQuaternion(tg),Br.addScaledVector(zt.offL,jt);let G=1+Te/(Br.length()||1);zt.carrier.position.set(h*Br.x*G,Br.y*G,Br.z*G),Gs.setFromAxisAngle(zt.axis,zt.ang*Ft),zt.tilt&&Gs.multiply(jm.setFromAxisAngle(zt.tilt.axis,zt.tilt.ang*Ft)),J(zt.carrier.quaternion,Gs)}c.dwTime.value=D,c.dwPower.value=B.power,c.dwShimmer.value=B.shimmer;let Kt=1.9,q=.75,Me=((D+wt*.37)%Kt+Kt)%Kt;c.dwBandQ.value=Me<q?-.3+1.6*Me/q:9};vt({t:0,flap:0,perch:1,power:1,breakdown:0,shimmer:1});let yt=[{id:"wingHinge",label:"WING HINGES"},{id:"wingVeins",label:"WING VEINS"},{id:"wings",label:"WING MEMBRANES"},{id:"wingRim",label:"WING RIMS"}],lt=Object.entries(b).map(([O,D])=>({id:O,win:D,parts:E.filter(K=>K.id===O).map(K=>K.carrier.parent)})),St=O=>[h*O[0],O[1]],Zt={side:h,length:e.length,chord:s.chordMax*s.L*s.kc,kc:s.kc,outline:s.poly.map(St),apex:St([s.sApex,0]),rods:r.rods.map(O=>({id:O.id,name:O.name,pts:O.path.pts.map(St),r:O.r.map(D=>D*s.Lsil)})),thin:r.thin.map(O=>O.pts.map(St)),nodes:r.nodes.map(O=>({id:O.id,p:St(O.p),r:O.r})),N:Object.fromEntries(Object.entries(r.N).map(([O,D])=>[O,St(D)])),panels:o.panels.map(O=>({id:O.id,name:O.name,area:O.area,centroid:St(O.centroid),loop:O.loop.map(St)})),cell:e.cell*s.Lsil,tipCell:e.tipCell*s.Lsil},gt={tris:v+P0(S),parts:y.length,meshes:_.length+1,panels:o.panels.length,drawCalls:_.reduce((O,D)=>O+(Array.isArray(D.material)?D.geometry.groups.length:1),0)+1,blurTris:P0(S)},At=O=>e.quiver*sg(O,wt);return{group:d,parts:y,pose:vt,anchors:Y,clear:M,tris:gt.tris,layers:yt,breakdown:lt,meshes:_,blur:A,uniforms:c,materials:l,quiverEnv:At,layout:Zt,side:h,fore:e.fore,opts:e,stats:gt,state:B,bodies:m}}var Mu=["mech","thorax","abdomen","legs","claws","head","eyes","mandibles","antennae","wingHinge","wingVeins","wings","wingRim"];var lg={armor:"#ECEDED",armorLight:"#F7FAFA",armorShadow:"#B1B5B5",graphite:"#171F1F",deepBlack:"#060808",metal:"#394A4B",cyan:"#26CFE0",cyanDark:"#1395AB",cyanGlass:"#7FE2EB",cyanGlow:"#8CF7FF"},hg={hz:13,lead:.25,amp:38,flightDihedral:5},Eb={LF:{sweep:19,dihedral:10,incidence:-20},RF:{sweep:-17,dihedral:-1,incidence:78},LH:{sweep:11.4,dihedral:25.3,incidence:-35.5},RH:{sweep:-10,dihedral:29,incidence:-28}},Tb=14.4,ug=new k(0,1,0);function dg(i,{floorY:t=-1,env:e=null}={}){let n=new Se;n.name="anax";let s=new tu({reach:.85}),r=new nu({floorY:t,gap:.06,shelfGap:.16}),o=[],a=Ci(41),c=new Fn({color:lg.armor,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.1}),l=new Hn({color:lg.metal,roughness:.3,metalness:.85}),h={mech:[.35,1],thorax:[.05,.85],abdomen:[.1,.9],legs:[.1,.9],claws:[.15,.95],head:[.05,.85],eyes:[.15,.95],mandibles:[.2,.95],antennae:[.15,.9],wingHinge:[.25,1],wingVeins:[.1,.9],wings:[.02,.85],wingRim:[.05,.85]},u={mech:1,thorax:.4,abdomen:.3,legs:.5,claws:.8,head:.5,eyes:1.6,mandibles:.8,antennae:.6,wingHinge:1,wingVeins:.3,wings:.25,wingRim:.3},d=new ke,p=(z,{dirModel:F=null,dirLocal:Q=null,group:X})=>{let Z=z.obj;Z.parent.updateWorldMatrix(!0,!1);let $;if(Q)$=new k(...Q).normalize();else{let Ht=new k(...F||[0,1,0]).normalize();Z.parent.getWorldQuaternion(d).invert(),$=Ht.applyQuaternion(d)}let[at,wt]=h[z.layer]||[.1,.9],J=u[z.layer]||.4,bt=new k().crossVectors($,Math.abs($.y)<.9?ug:new k(0,0,1)).normalize(),Ot=F||[0,1,0];r.add(Z,{layer:z.layer,from:Ot,dist:.35,group:X,name:z.name,count:z.count??1}),s.add(Z,{dir:$.toArray(),dist:(z.dist??.6)*(.85+.3*a()),s:at,f:wt,spin:{axis:bt.toArray(),ang:J*(a()<.5?-1:1)},rate:Z.userData.rate||0,raxis:Z.userData.raxis||[0,1,0],layer:z.layer,name:z.name,count:z.count??1})},f=Lm({M:i,armor:c,rivetMat:l,env:e},{wing:hg});n.add(f.group),o.push(...f.clear);let x=["LF","RF","LH","RH"],g=f.anchors.wingRoots.map((z,F)=>{let Q=x[F],X=Q==="LF"||Q==="LH",Z=Q==="LF"?{layers:1.4,hinge:1.2,screws:1.2,order:[.45,1]}:{layers:1.4,hinge:1.2,screws:1.2,back:3.5,order:[0,.55]},$=cg({M:i,armor:c,rivetMat:l},{side:z.userData.side,wing:z.userData.wing,...hg,spread:Eb[Q],seed:3+F,...X?{explode:Z}:{}});return $.group.name=`wing ${Q}`,$.group.position.copy(z.position),f.body.add($.group),o.push(...$.clear),{w:$,name:Q,act:X}}),m=Vm({M:i,armor:c,rivetMat:l},{});f.body.add(m.group),o.push(...m.clear);let y=m.anchors.head.position.clone(),_=new ke,M=new k,E=z=>{_.setFromAxisAngle(ug,z*Math.PI/180),m.group.quaternion.copy(_),m.group.position.copy(y).sub(M.copy(y).applyQuaternion(_))};f.pose({t:0,power:1,flap:0,perch:1,flight:0,glow:.5,spin:0,legsDown:1,sway:0}),g.forEach(({w:z})=>z.pose({t:0,flap:0,perch:1,power:1,breakdown:0,spread:1})),m.pose({t:0,sway:0}),E(0),n.updateMatrixWorld(!0),f.parts.forEach((z,F)=>p(z,{dirModel:z.dir,group:z.group||`body-${z.layer}-${F%6}`})),m.parts.forEach(z=>p(z,{dirModel:z.dir,group:`head-${z.layer}`})),g.forEach(({w:z,name:F})=>z.parts.forEach(Q=>p(Q,{dirLocal:Q.dir,group:`${F}-${Q.layer}`}))),s.freeze();let w=[[0,0],[0,0]],v=[0,0],S=({t:z=0,power:F=1,flap:Q=0,perch:X=1,flight:Z=0,glow:$=.5,spinT:at=0,legsDown:wt=1,abdSway:J=0,eyes:bt=.9,sparkle:Ot=0,flicker:Ht=.5,eyeBreakdown:It=0,wingBreakdown:vt=0,apart:yt=0}={})=>{let lt=1-yt;f.pose({t:z,power:F,flap:Q,perch:X,flight:Z,glow:$,spin:at,legsDown:wt,sway:J*lt}),g.forEach(({w:Zt,act:gt})=>Zt.pose({t:z,flap:Q,perch:X,power:F,breakdown:gt?vt:0,shimmer:F*(.4+.6*Q),spread:1}));let St=X*lt;for(let Zt=0;Zt<2;Zt++)w[Zt][0]=T0[Zt][0]*St,w[Zt][1]=T0[Zt][1]*St;return v[0]=.08*Math.sin(z*.7),v[1]=.05*Math.sin(z*.43),m.pose({t:z,power:F,eyeLight:bt,sparkle:Ot,flicker:Ht,eyeBreakdown:It,mandible:.15+.15*Math.sin(z*1.3),sway:lt,antennaAim:w,look:v}),E(Tb*St),{}};S({t:0});let A=m.anchors,b=f.anchors,R=g[0].w,U={head:A.head,eyeL:A.eyeL,eyeR:A.eyeR,antL:A.antL||A.antennaRootL,antR:A.antR||A.antennaRootR,antTipL:A.antTipL||A.antennaL,antTipR:A.antTipR||A.antennaR,antennaL:A.antennaL,antennaR:A.antennaR,mandL:A.mandL,mandR:A.mandR,thorax:b.thorax,abdRoot:b.abdRoot,abdTip:b.abdTip||b.abdomenTip,reactor:b.reactor,heart:b.heart,wing:R.anchors.center||R.anchors.tip||R.group,wingRoot:R.group},Y=g.map(({w:z,name:F})=>({name:F,root:z.anchors.cap||z.group,tip:z.anchors.tip,group:z.group})),B=[...g.map(({w:z})=>z.group),...(f.legs||[]).map(z=>z.group).filter(z=>z&&z.isObject3D)],V=new Set([...f.lit||[],...m.lit||[]]);return g.forEach(({w:z})=>{z.materials&&z.materials.glow&&V.add(z.materials.glow)}),m.group.traverse(z=>{let F=z.isMesh&&z.material&&z.material.userData&&z.material.userData.u;F&&F.uLvl&&V.add(z.material)}),{root:n,body:f,head:m,wings:g,ex:s,fp:r,clear:o,pose:S,anchors:U,softSkip:B,glowMats:V,heroT:2.3,wingsContract:Y,legs:f.legs,antennae:m.antennae,abdomen:f.abdomen}}var xg=24.5,Ws=xg/10,fg=Ws/4,Ab=[{t:Ws,act:"drop"},{t:2*Ws,act:"build"},{t:4*Ws+2*fg,act:"power"},{t:5*Ws,act:"flap"},{t:6*Ws,act:"eyes"},{t:7*Ws,act:"wings"},{t:8*Ws,act:"exploded"},{t:8*Ws+2*fg,act:"assemble"},{t:9*Ws,act:"hero"}];var Es={windows:{mech:[0,.8],thorax:[.7,1.6],abdomen:[1.5,2.4],legs:[2.3,3],claws:[2.9,3.2],head:[3.1,3.6],eyes:[3.5,3.9],mandibles:[3.8,4],antennae:[3.9,4.2],wingHinge:[4.1,4.6],wingVeins:[4.5,5.1],wings:[5,5.6],wingRim:[5.5,5.85]},durs:{mech:.5,thorax:.5,abdomen:.45,legs:.42,claws:.3,head:.42,eyes:.4,mandibles:.3,antennae:.35,wingHinge:.4,wingVeins:.45,wings:.45,wingRim:.35},end:5.95,fall:.3,collapse:1.4,hold:.6,lead:.1},Rb=Es.fall+Es.collapse+Es.hold,Cb={flap:{open:[.1,.6],close:[1.8,2.35]},eyes:{open:[.35,1],close:[1.6,2.25]},wings:{open:[.35,1],close:[1.6,2.25]},loop:{open:[.1,.6],close:[2,2.6]}},Vs=1e6,I0={yaw:-6,pitch:0,roll:0},wu=[0,1.7],Pb=new k(3.6,3.2,-5),Ib=new k(-.55,.55,-.62).normalize(),bu=i=>[25+1.5*i,23.5,Yt(7.4,7.8,Math.min(1,i/4)),0,1,-.7,0,0],pg=i=>i&&i.flat?[4,86,i.flat.dist,i.flat.x,i.flat.y,i.flat.z,50,-21]:bu(0),mg=i=>{let t=nn(i,3.4,5.9);return[40+4*i,Yt(46,23.5,t),Yt(9,7.4,t),0,Yt(.6,1,t),-.7,0,0]},L0=(i,t,e)=>i.map((n,s)=>typeof n=="number"?Yt(n,t[s],e):n),gg={intro:i=>{let t=nn(i,0,2.2);return[Yt(48,25,t),Yt(30,23.5,t),Yt(10,7.4,t),0,1,-.7,0,0]},drop:(i,t)=>L0(bu(i),pg(t),nn(i,.45,1.75)),build:(i,t)=>L0(pg(t),mg(i),nn(i,.2,1.9)),power:i=>L0(mg(Es.end+i),bu(i),nn(i,0,1.2)),flap:i=>[24+6*i,14,Yt(8.8,9.4,nn(i,0,2)),0,1.25,-.3,0,0],eyes:i=>[36+6*i,12,Yt(4.2,3.6,nn(i,0,1.4)),0,0,0,0,0,"head"],wings:i=>[22+3*i,50,Yt(5.6,5.2,nn(i,0,1.4)),0,.35,-.45,0,0,"wing"],loop:i=>[42+3*i,22,11,0,1.2,-.3,0,0],exploded:i=>[30+8*i,26,Yt(11,13.5,nn(i,0,1.6)),0,1,-.4,0,0],hero:bu,hold:i=>[25+2*i,23.5,7.4,0,1,-.7,0,0]};function Lb(i,t){let e=.008333333333333333,n=[0];for(let s=1;s*e<=t+1;s++)n.push(n[s-1]+i((s-.5)*e)*e);return s=>{let r=Math.max(0,Math.min(n.length-2,s/e)),o=Math.floor(r);return n[o]+(n[o+1]-n[o])*(r-o)}}function Db({script:i=Ab,duration:t=xg,manual:e=!1}={}){let n=[...i].sort((b,R)=>b.t-R.t),s=b=>n.filter(R=>R.act===b).map(R=>R.t),r=s("build").pop(),o=null;if(r!==void 0){let b=s("drop").filter(B=>B<=r).pop(),R=b??r,U=[R+Es.fall,R+Es.fall+Es.collapse],Y=b!==void 0?Math.max(r+Es.lead,U[1]):r+Rb;o={t:R,press:r,a0:Y,collapse:U,windows:Object.fromEntries(Object.entries(Es.windows).map(([B,[V,z]])=>[B,[Y+V,Y+z]])),durs:Es.durs,end:Y+Es.end}}let a=o?s("power").find(b=>b>=o.end)??o.end+.25:-Vs,c=b=>!o||b<o.t?1:Math.max(1-nn(b,o.t,o.t+.5),nn(b,a,a+.7)),l=b=>!o||b<o.t?1:Math.max(1-nn(b,o.t,o.t+.35),nn(b,a+.3,a+1.4)),h=(b,R)=>{let U=Cb[b],Y=0,B=b==="loop"?e?"hero":"-":b;for(let V of s(B))Y=Math.max(Y,nn(R,V+U.open[0],V+U.open[1])*(1-nn(R,V+U.close[0],V+U.close[1])));return Y},u=[];for(let b of n){let R=u[u.length-1];b.act==="exploded"&&!(R&&R.A===Vs)&&u.push({T:b.t,A:Vs}),b.act==="assemble"&&R&&R.A===Vs&&(R.A=b.t)}let d=b=>{let R=0;for(let{T:U,A:Y}of u)R=Math.max(R,nn(b,U+.2,U+1.2)*(1-nn(b,Y,Y+.9)));return R},p=!e&&u.length===1&&u[0].A!==Vs?Vp(u[0].T,u[0].A,200):Lb(b=>{let R=0;for(let{T:U,A:Y}of u)R=Math.max(R,nn(b,U+.2,U+.8)*(1-nn(b,Y+.2,Y+1.5)));return 70*R},t),f=b=>Math.max(h("flap",b),h("eyes",b),h("wings",b),d(b),.4*h("loop",b)),x=Wp(b=>f(b)*c(b),t),g=e?Vs:(s("hero")[0]??Vs)+.35,m=e?-Vs:wu[1],y=b=>{let R=l(b),U=d(b),Y=(1-Math.min(1,U*2.5))*R,B=e?1:Math.min(1,Math.max(0,(b-wu[0])/(wu[1]-wu[0]))),V=1-Math.pow(1-B,3),z=Pb.clone().multiplyScalar(1-V),F=I0.yaw+p(b)+3*Math.sin((b-1.2)*.5)*Y,Q=I0.pitch-10*(1-V),X=I0.roll+8*(1-V)*Math.sin(b*2.2),Z=e?0:1-nn(b,m-.35,m+.1),$=h("flap",b);z.y+=.42*$*Y,Z=Math.max(Z,$);let at=h("loop",b);if(at>0&&(F+=60*at*Math.sin(Math.PI*at),z.y+=1.3*Math.sin(Math.PI*at),z.x+=1*Math.sin(Math.PI*at),Z=Math.max(Z,Math.min(1,2*Math.sin(Math.PI*at)))),b>g){let wt=Math.max(0,b-g-.25);z.addScaledVector(Ib,2.2*wt*wt+1.4*wt),F=Yt(F,F+35,nn(b,g,g+1.2)),Q=Yt(Q,-12,nn(b,g+.1,g+.9)),Z=Math.max(Z,nn(b,g-.1,g+.25))}return z.y+=.05*Math.sin(b*7.1)*Z*(1-U),{pos:z,yaw:F,pitch:Q,roll:X,calm:Y,flight:Z}},_=[{t:-1,key:e?"hold":"intro"}];n.forEach((b,R)=>{let U=n[R+1]?.t??Vs;if(b.act==="drop")_.push({t:b.t,key:"drop"});else if(b.act==="build")!o||b.t!==o.press?_.push({t:b.t,key:e?"hold":"hero"}):o.t<b.t?_.push({t:b.t,key:"build"}):_.push({t:b.t,key:"drop"},{t:o.a0-.1,key:"build"}),e&&o&&b.t===o.press&&a<U&&_.push({t:a,key:"power"});else{let Y=b.act==="assemble"?"exploded":b.act==="hero"?e?"loop":"hero":b.act;if(_.push({t:b.t,key:Y}),e){let B={flap:2.4,eyes:2.4,wings:2.4,hero:2.8,assemble:1.2}[b.act];B&&b.t+B<U&&_.push({t:b.t+B,key:"hold"})}}}),_.sort((b,R)=>b.t-R.t);let M=b=>{let R=0;for(;R<_.length-1&&_[R+1].t<=b;)R++;return R},E=(b,R,U)=>gg[b.key](R-(b.t<0?0:b.t),U),w=(b,R)=>b&&gg[b.key](0,R)[8],v=(b,R,U={},Y=0)=>{let B=M(b),V=E(_[B],b,U);if(_[B].key==="exploded"&&B>0&&_[B-1].key==="exploded")V=E(_[B-1],b,U);else if(B>0){let Z=nn(b,_[B].t,_[B].t+.85);if(Z<1){let $=E(_[B-1],b,U),at=((V[0]-$[0])%360+540)%360-180,wt=V.map((J,bt)=>typeof J=="number"?Yt($[bt]??J,J,Z):J);wt[0]=$[0]+at*Z,wt[2]+=1*Math.sin(Math.PI*Z),V=wt}}let z=_[B].key==="drop"||_[B].key==="build",F=(z?0:.85)-.6*nn(b,g+.4,g+1.6),Q=[V[3]+R.pos.x*F,(z?V[4]:Y+V[4])+R.pos.y*F,V[5]+R.pos.z*F],X=[_[B],_[B-1]].find(Z=>w(Z,U));if(X&&U[w(X,U)]){let Z=U[w(X,U)].map((at,wt)=>at+V[3+wt]),$=X===_[B]?nn(b,_[B].t,_[B].t+.85):1-nn(b,_[B].t,_[B].t+.85);Q=Q.map((at,wt)=>Yt(at,Z[wt],$))}return{az:V[0]*Ae,el:V[1]*Ae,dist:V[2],target:Q,shift:[V[6],V[7]]}},S=b=>!o||b<o.t?null:b<o.collapse[0]?"down":b<o.collapse[1]?"drop":b<o.a0?"flat":b<o.end?"build":b<a?"check":b<a+.9?"power":null;return{duration:t,events:n,state:b=>{let R=y(b),U=d(b),Y=M(b),B=u.find(({T:$,A:at})=>b>=$&&b<at+1),V=c(b),F=o&&(b>o.t&&b<o.t+.5||b>a&&b<a+.7)?.7+.3*Math.sin(b*60):1,Q=!o||b<o.t?1:b<o.end?1-nn(b,o.t,o.t+.3):nn(b,a+.2,a+.5),X=h("eyes",b),Z=h("wings",b);return{t:b,body:R,apart:U,spinT:x(b),turn:(p(b)%360+360)%360,motor:(1+5*f(b))*V,life:R.calm,flight:R.flight,flap:R.flight*V*(1-Z),perch:1-R.flight,legsDown:1-.85*nn(R.flight,.25,.9),abdSway:R.calm*(1-R.flight)*(e?1:Math.min(1,nn(b,m+.8,m+1.6)+(o?nn(b,a+.6,a+1.2):0))),glow:V*F*(.75+.25*Math.sin(b*2.2)),eyes:.9*Math.min(V,Q)*F,flicker:V*Math.min(1,.5+.5*Math.max(nn(b,a,a+.4)*(1-nn(b,a+1,a+2)),X)),sparkle:V*Math.max(nn(b,a+.2,a+.6)*(1-nn(b,a+1.2,a+2.2)),X),eyeBreakdown:X*(1-U),wingBreakdown:Z*(1-U),flapBeat:h("flap",b),power:V,view:_[Y].key,going:b>g,torn:!!(B&&B.A===Vs),reassembling:!!(B&&b>=B.A&&U>.02),build:S(b),snapfit:!!(o&&b>=o.press-.02&&b<a+.9),plan:o}},camAt:v,keys:_,plan:o,tPower:a,T_GO:g,T_LAND:m}}var Su=Db();function vg(i){let t=1/0;return i.traverse(e=>{if(!e.isMesh||e.userData.role==="wingBlur")return;let n=e.geometry.attributes.position.array,s=e.matrixWorld.elements,r=s[1],o=s[5],a=s[9],c=s[13];for(let l=0;l<n.length;l+=3)t=Math.min(t,n[l]*r+n[l+1]*o+n[l+2]*a+c)}),t}var Nb=new k,yg=new Ve;function _g(i,t,e,n){let s=i.root;if(s.updateMatrixWorld(!0),t.build==="flat"||t.build==="drop"||t.build==="build")for(let o of i.fp.parts){let[a,c]=i.fp.phase(o,e);if(a==="home")continue;let l=o.obj,h=n+.002-vg(l),u=a==="floor"?1:a==="collapse"?c:1-c,d=a==="floor"?h:Math.max(0,h-.002*(1-u));Math.abs(d)<1e-10||(yg.setFromMatrix4(l.parent.matrixWorld).invert(),l.position.add(Nb.set(0,d,0).applyMatrix3(yg)),l.updateMatrixWorld(!0))}let r=0;return(t.apart>0||t.flight>0||t.eyeBreakdown>0||t.wingBreakdown>0)&&(r=Math.max(0,n-vg(s),.68*t.apart),r>1e-9&&(s.position.y+=r,s.updateMatrixWorld(!0))),r}var Eu=class extends wr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new qi;t.deleteAttribute("uv");let e=new Hn({side:qn}),n=new Hn,s=new sc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new hn(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ba(t,n,6),a=new ln;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new hn(t,da(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new hn(t,da(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new hn(t,da(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new hn(t,da(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new hn(t,da(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new hn(t,da(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function da(i){return new Qa({color:0,emissive:16777215,emissiveIntensity:i})}var Xs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var si=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ub=new rr(-1,1,1,-1,0,1),D0=class extends He{constructor(){super(),this.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _e([0,2,0,0,2,0],2))}},Fb=new D0,ji=class{constructor(t){this._mesh=new hn(Fb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ub)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Tu=class extends si{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof fn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ui.clone(t.uniforms),this.material=new fn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ji(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qc=class extends si{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Au=class extends si{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ru=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Bt);this._width=n.width,this._height=n.height,e=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tu(Xs),this.copyPass.material.blending=ti,this.timer=new rc}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}qc!==void 0&&(o instanceof qc?n=!0:o instanceof Au&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Cu=class extends si{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new we}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Yc={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Bt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new he},cameraProjectionMatrixInverse:{value:new he},cameraWorldMatrix:{value:new he},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new k(-1,-1,-1)},sceneBoxMax:{value:new k(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Zc={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Pu={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Mg(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=Bb(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],c=2*Math.PI*a/n,l=new k(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new ys(s,t,t);return r.wrapS=Is,r.wrapT=Is,r.needsUpdate=!0,r}function Bb(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var $c={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:N0(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Bt},cameraProjectionMatrixInverse:{value:new he},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function N0(i,t,e){let n=Ob(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Ob(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new k(Math.cos(r),Math.sin(r),o))}return n}var Iu=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(c+l)*h,d=c-u,p=l-u,f=t-d,x=e-p,g,m;f>x?(g=1,m=0):(g=0,m=1);let y=f-g+h,_=x-m+h,M=f-1+2*h,E=x-1+2*h,w=c&255,v=l&255,S=this.perm[w+this.perm[v]]%12,A=this.perm[w+g+this.perm[v+m]]%12,b=this.perm[w+1+this.perm[v+1]]%12,R=.5-f*f-x*x;R<0?n=0:(R*=R,n=R*R*this._dot(this.grad3[S],f,x));let U=.5-y*y-_*_;U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[A],y,_));let Y=.5-M*M-E*E;return Y<0?r=0:(Y*=Y,r=Y*Y*this._dot(this.grad3[b],M,E)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),u=Math.floor(e+l),d=Math.floor(n+l),p=1/6,f=(h+u+d)*p,x=h-f,g=u-f,m=d-f,y=t-x,_=e-g,M=n-m,E,w,v,S,A,b;y>=_?_>=M?(E=1,w=0,v=0,S=1,A=1,b=0):y>=M?(E=1,w=0,v=0,S=1,A=0,b=1):(E=0,w=0,v=1,S=1,A=0,b=1):_<M?(E=0,w=0,v=1,S=0,A=1,b=1):y<M?(E=0,w=1,v=0,S=0,A=1,b=1):(E=0,w=1,v=0,S=1,A=1,b=0);let R=y-E+p,U=_-w+p,Y=M-v+p,B=y-S+2*p,V=_-A+2*p,z=M-b+2*p,F=y-1+3*p,Q=_-1+3*p,X=M-1+3*p,Z=h&255,$=u&255,at=d&255,wt=this.perm[Z+this.perm[$+this.perm[at]]]%12,J=this.perm[Z+E+this.perm[$+w+this.perm[at+v]]]%12,bt=this.perm[Z+S+this.perm[$+A+this.perm[at+b]]]%12,Ot=this.perm[Z+1+this.perm[$+1+this.perm[at+1]]]%12,Ht=.6-y*y-_*_-M*M;Ht<0?s=0:(Ht*=Ht,s=Ht*Ht*this._dot3(this.grad3[wt],y,_,M));let It=.6-R*R-U*U-Y*Y;It<0?r=0:(It*=It,r=It*It*this._dot3(this.grad3[J],R,U,Y));let vt=.6-B*B-V*V-z*z;vt<0?o=0:(vt*=vt,o=vt*vt*this._dot3(this.grad3[bt],B,V,z));let yt=.6-F*F-Q*Q-X*X;return yt<0?a=0:(yt*=yt,a=yt*yt*this._dot3(this.grad3[Ot],F,Q,X)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,u,d,p,f,x=(t+e+n+s)*c,g=Math.floor(t+x),m=Math.floor(e+x),y=Math.floor(n+x),_=Math.floor(s+x),M=(g+m+y+_)*l,E=g-M,w=m-M,v=y-M,S=_-M,A=t-E,b=e-w,R=n-v,U=s-S,Y=A>b?32:0,B=A>R?16:0,V=b>R?8:0,z=A>U?4:0,F=b>U?2:0,Q=R>U?1:0,X=Y+B+V+z+F+Q,Z=o[X][0]>=3?1:0,$=o[X][1]>=3?1:0,at=o[X][2]>=3?1:0,wt=o[X][3]>=3?1:0,J=o[X][0]>=2?1:0,bt=o[X][1]>=2?1:0,Ot=o[X][2]>=2?1:0,Ht=o[X][3]>=2?1:0,It=o[X][0]>=1?1:0,vt=o[X][1]>=1?1:0,yt=o[X][2]>=1?1:0,lt=o[X][3]>=1?1:0,St=A-Z+l,Zt=b-$+l,gt=R-at+l,At=U-wt+l,O=A-J+2*l,D=b-bt+2*l,K=R-Ot+2*l,ft=U-Ht+2*l,xt=A-It+3*l,Et=b-vt+3*l,Dt=R-yt+3*l,Kt=U-lt+3*l,q=A-1+4*l,Me=b-1+4*l,zt=R-1+4*l,me=U-1+4*l,Ft=g&255,Te=m&255,jt=y&255,ue=_&255,G=a[Ft+a[Te+a[jt+a[ue]]]]%32,C=a[Ft+Z+a[Te+$+a[jt+at+a[ue+wt]]]]%32,ct=a[Ft+J+a[Te+bt+a[jt+Ot+a[ue+Ht]]]]%32,Gt=a[Ft+It+a[Te+vt+a[jt+yt+a[ue+lt]]]]%32,Rt=a[Ft+1+a[Te+1+a[jt+1+a[ue+1]]]]%32,ie=.6-A*A-b*b-R*R-U*U;ie<0?h=0:(ie*=ie,h=ie*ie*this._dot4(r[G],A,b,R,U));let re=.6-St*St-Zt*Zt-gt*gt-At*At;re<0?u=0:(re*=re,u=re*re*this._dot4(r[C],St,Zt,gt,At));let Ct=.6-O*O-D*D-K*K-ft*ft;Ct<0?d=0:(Ct*=Ct,d=Ct*Ct*this._dot4(r[ct],O,D,K,ft));let Ut=.6-xt*xt-Et*Et-Dt*Dt-Kt*Kt;Ut<0?p=0:(Ut*=Ut,p=Ut*Ut*this._dot4(r[Gt],xt,Et,Dt,Kt));let ce=.6-q*q-Me*Me-zt*zt-me*me;return ce<0?f=0:(ce*=ce,f=ce*ce*this._dot4(r[Rt],q,Me,zt,me)),27*(h+u+d+p+f)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var Kc=class i extends si{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Mg(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Cn(this.width,this.height,{type:Bn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new fn({defines:Object.assign({},Yc.defines),uniforms:ui.clone(Yc.uniforms),vertexShader:Yc.vertexShader,fragmentShader:Yc.fragmentShader,blending:ti,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ja,this.normalMaterial.blending=ti,this.pdMaterial=new fn({defines:Object.assign({},$c.defines),uniforms:ui.clone($c.uniforms),vertexShader:$c.vertexShader,fragmentShader:$c.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new fn({defines:Object.assign({},Zc.defines),uniforms:ui.clone(Zc.uniforms),vertexShader:Zc.vertexShader,fragmentShader:Zc.fragmentShader,blending:ti}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new fn({uniforms:ui.clone(Xs.uniforms),vertexShader:Xs.vertexShader,fragmentShader:Xs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:cc,blendDst:Jr,blendEquation:cs,blendSrcAlpha:ac,blendDstAlpha:Jr,blendEquationAlpha:cs}),this.blendMaterial=new fn({uniforms:ui.clone(Pu.uniforms),vertexShader:Pu.vertexShader,fragmentShader:Pu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:oh,blendSrc:cc,blendDst:Jr,blendEquation:cs,blendSrcAlpha:ac,blendDstAlpha:Jr,blendEquationAlpha:cs}),this._fsQuad=new ji(null),this._originalClearColor=new we,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new _s;s.format=ws,s.type=cr,this.normalRenderTarget=new Cn(this.width,this.height,{minFilter:kn,magFilter:kn,type:Bn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=N0(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ti,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ti,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ti,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=ti,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ti,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Iu,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new ys(s,t,t,$i,ei);return r.wrapS=Is,r.wrapT=Is,r.needsUpdate=!0,r}};Kc.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Jc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Lu=class extends si{constructor(){super(),this.isOutputPass=!0,this.uniforms=ui.clone(Jc.uniforms),this.material=new Vo({name:Jc.name,uniforms:this.uniforms,vertexShader:Jc.vertexShader,fragmentShader:Jc.fragmentShader}),this._fsQuad=new ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},an.getTransfer(this._outputColorSpace)===mn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===jr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var wg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new we(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var lo=class i extends si{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Bt(t.x,t.y):new Bt(256,256),this.clearColor=new we(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(r,o,{type:Bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Cn(r,o,{type:Bn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Cn(r,o,{type:Bn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=wg;this.highPassUniforms=ui.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ui.clone(Xs.uniforms),this.blendMaterial=new fn({uniforms:this.copyUniforms,vertexShader:Xs.vertexShader,fragmentShader:Xs.fragmentShader,premultipliedAlpha:!0,blending:or,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new we,this._oldClearAlpha=1,this._basic=new Oi,this._fsQuad=new ji(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Bt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new fn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Bt(.5,.5)},direction:{value:new Bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new fn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};lo.BlurDirectionX=new Bt(1,0);lo.BlurDirectionY=new Bt(0,1);var bg={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:.001953125}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`};var Sg={name:"VerticalBlurShader",uniforms:{tDiffuse:{value:null},v:{value:.001953125}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

			gl_FragColor = sum;

		}`};var fa=1.25;Je.tonemapping_pars_fragment=Je.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    const float K = 0.8;
    vec3 u = clamp( ( color - K ) / ${(fa-.8).toFixed(4)}, 0.0, 1.0 );
    vec3 shoulder = K + ( 1.0 - K ) * ( 1.0 - ( 1.0 - u ) * ( 1.0 - u ) );
    return mix( color, shoulder, step( K, color ) );
  }`);var Nu=class extends si{constructor(t){super(),this.fn=t,this.needsSwap=!1}render(){this.fn()}},U0=class extends si{constructor(t,e,n,s){super(),this.scene=t,this.camera=e,this.needsSwap=!1,this.enabled=!1,this.mats=new Set,this.rt=new Cn(n,s,{type:Bn}),this.bloom=new lo(new Bt(n,s),.35,.35,.9),this.black=[as,qn,An].map(r=>new Oi({color:0,side:r})),this.none=new Oi({colorWrite:!1,depthWrite:!1}),this.cache=new Map,this.bg=new we(0,0,0),this.addMat=new fn({uniforms:{tDiffuse:{value:null},uK:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float uK; varying vec2 vUv; void main() { gl_FragColor = vec4( texture2D( tDiffuse, vUv ).rgb * uK, 1.0 ); }",blending:or,depthTest:!1,depthWrite:!1,transparent:!0}),this.quad=new ji(this.addMat)}get strength(){return this.bloom.strength}set strength(t){this.bloom.strength=t}get radius(){return this.bloom.radius}set radius(t){this.bloom.radius=t}get threshold(){return this.bloom.threshold}set threshold(t){this.bloom.threshold=t}setSize(t,e){this.rt.setSize(t,e),this.bloom.setSize(t,e)}blackOf(t){if(!t.isShaderMaterial&&t.onBeforeCompile===Xi.prototype.onBeforeCompile)return this.black[t.side]||this.black[0];let e=this.cache.get(t);if(e)return e;let n=`
  gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
}`;e=t.clone(),t.isShaderMaterial&&(e.uniforms=t.uniforms,e.fragmentShader=t.fragmentShader.replace(/}\s*$/,n));let s=t.onBeforeCompile;e.onBeforeCompile=(o,a)=>{s&&s.call(t,o,a),o.fragmentShader=o.fragmentShader.replace(/}\s*$/,n)};let r=t.customProgramCacheKey?t.customProgramCacheKey.bind(t):null;return e.customProgramCacheKey=()=>`glow-black-${r?r():""}`,Object.assign(e,{transparent:!1,opacity:1,blending:Pr,depthWrite:!0}),e.needsUpdate=!0,this.cache.set(t,e),e}render(t,e,n){if(!this.mats.size)return;let s=[],r=[];this.scene.traverseVisible(u=>{if(u.isLight||!u.material)return;let d=Array.isArray(u.material)?u.material:[u.material],p=d.some(x=>this.mats.has(x));if(!u.isMesh){p||r.push(u);return}if(p&&d.every(x=>this.mats.has(x)))return;if(!p&&d.every(x=>x.transparent||x.colorWrite===!1)){r.push(u);return}s.push([u,u.material]);let f=d.map(x=>this.mats.has(x)?x:x.transparent?this.none:this.blackOf(x));u.material=Array.isArray(u.material)?f:f[0]});for(let u of r)u.visible=!1;let o=this.scene.background,a=t.shadowMap.autoUpdate,c=t.getClearColor(new we),l=t.getClearAlpha();this.scene.background=this.bg,t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(this.scene,this.camera),this.scene.background=o,t.shadowMap.autoUpdate=a,t.setClearColor(c,l);for(let u of r)u.visible=!0;for(let[u,d]of s)u.material=d;this.bloom.render(t,null,this.rt,0,!1),this.addMat.uniforms.tDiffuse.value=this.bloom.renderTargetsHorizontal[0].texture;let h=t.autoClear;t.autoClear=!1,t.setRenderTarget(n),this.quad.render(t),t.autoClear=h}},Du={draft:{samples:0,ao:!1,shadow:1024,contact:256,bloom:!0},high:{samples:4,ao:!0,shadow:2048,contact:512,bloom:!0},ultra:{samples:8,ao:!0,shadow:4096,contact:1024,bloom:!0}};function Eg({canvas:i,width:t=1600,height:e=900,floorY:n=-1.5,span:s=4.5,quality:r="high",softShadow:o=[3.4,3.2,3],keyDir:a=[-.42,.86,.48]}={}){let c=Du[r]||Du.high,l=new Jh({canvas:i,antialias:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});l.toneMapping=jr,l.toneMappingExposure=1,l.outputColorSpace=li,l.shadowMap.enabled=!0,l.shadowMap.type=Kr;let h=new wr,u=new we().setRGB(fa,fa,fa,Yr);h.background=u;let d=new jo(l);h.environment=d.fromScene(new Eu,.04).texture,h.environmentIntensity=.6;let p=(()=>{let lt=new wr;lt.background=new we("#030304");let St=(Zt,gt,At,O)=>{let D=new hn(new Tr(Zt,gt),new Oi({color:new we(1,1,1).multiplyScalar(O),side:An}));D.position.copy(new k(...At).normalize().multiplyScalar(12)),D.lookAt(0,0,0),lt.add(D)};return St(9,5,[-.3,1,.3],5),St(1.4,10,[-.9,.25,.4],6),St(3,2,[.5,.6,.7],8),d.fromScene(lt,.01).texture})(),f=new mi(30,t/e,.05,200),x=new k(...a).normalize(),g=new $r("#ffffff",1.55);g.castShadow=!0,g.shadow.mapSize.set(c.shadow,c.shadow),g.shadow.radius=5,g.shadow.bias=-4e-4,g.shadow.normalBias=.015,Object.assign(g.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.5,far:40}),h.add(g,g.target);let m=new $r("#eef3ff",.4);m.position.set(5,1.5,3.5);let y=new $r("#ffffff",.9);y.position.set(2,3.5,-6),h.add(m,y,new ec("#ffffff","#dde2ea",.25));let _=c.contact,M=()=>{let lt=new Cn(_,_);return lt.texture.generateMipmaps=!1,lt},E=[M(),M()],w=[M(),M()],v=new rr(-s,s,s,-s,0,3);v.rotation.x=Math.PI/2;let S=new Wo;S.userData.darkness={value:1},S.onBeforeCompile=lt=>{lt.uniforms.darkness=S.userData.darkness,lt.fragmentShader=`uniform float darkness;
`+lt.fragmentShader.replace("gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );","gl_FragColor = vec4( vec3( 0.0 ), ( 1.0 - fragCoordZ ) * darkness );")},S.depthTest=!1,S.depthWrite=!1;let A=lt=>new fn({uniforms:ui.clone(lt.uniforms),vertexShader:lt.vertexShader,fragmentShader:lt.fragmentShader,depthTest:!1}),b=A(bg),R=A(Sg),U=new ji,Y=([lt,St],Zt,gt)=>{for(let At=0;At<gt;At++)U.material=b,b.uniforms.tDiffuse.value=lt.texture,b.uniforms.h.value=Zt/_,l.setRenderTarget(St),U.render(l),U.material=R,R.uniforms.tDiffuse.value=St.texture,R.uniforms.v.value=Zt/_,l.setRenderTarget(lt),U.render(l)},B=new fn({uniforms:{tSoft:{value:E[0].texture},tNear:{value:w[0].texture},uCenter:{value:new Bt},uSpan:{value:s},uBG:{value:fa},uSoft:{value:.38},uNear:{value:.55},uMax:{value:1}},vertexShader:`
      varying vec3 vW;
      void main() {
        vec4 w = modelMatrix * vec4( position, 1.0 );
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      uniform sampler2D tSoft;
      uniform sampler2D tNear;
      uniform vec2 uCenter;
      uniform float uSpan, uBG, uSoft, uNear, uMax;
      varying vec3 vW;
      void main() {
        vec2 uv = ( vW.xz - uCenter ) / ( 2.0 * uSpan ) + 0.5;
        vec2 e = smoothstep( 0.0, 0.1, uv ) * smoothstep( 0.0, 0.1, 1.0 - uv );
        float s = min( max( texture2D( tSoft, uv ).a * uSoft, texture2D( tNear, uv ).a * uNear ), uMax ) * e.x * e.y;
        gl_FragColor = vec4( vec3( uBG * ( 1.0 - s ) ), 1.0 );
      }`}),V=new hn(new Tr(400,400).rotateX(-Math.PI/2),B);V.position.y=n,V.renderOrder=-10,V.userData.noAO=!0,h.add(V);let z=new Set,F=lt=>{let St=h.background,Zt=l.getClearColor(new we),gt=l.getClearAlpha(),At=l.shadowMap.autoUpdate;h.background=null,V.visible=!1,l.shadowMap.autoUpdate=!1,l.setClearColor(0,0),h.overrideMaterial=S;for(let[O,D,K,ft,xt]of[[E,...o,!0],[w,.5,1.1,2,!1]]){let Et=[];if(xt)for(let Dt of z)Dt.visible&&(Dt.visible=!1,Et.push(Dt));v.far=D,v.position.set(lt.x,n-.002,lt.z),v.updateProjectionMatrix(),v.updateMatrixWorld(),l.setRenderTarget(O[0]),l.clear(),l.render(h,v);for(let Dt of Et)Dt.visible=!0;Y(O,K,ft)}h.overrideMaterial=null,l.setRenderTarget(null),l.setClearColor(Zt,gt),l.shadowMap.autoUpdate=At,V.visible=!0,h.background=St,B.uniforms.uCenter.value.set(lt.x,lt.z)},Q=new Set([V]),X=lt=>{for(let St of Q)St.visible=lt&&St.userData.show!==!1},Z=new Cn(t,e,{type:Bn,samples:c.samples}),$=new Ru(l,Z);$.addPass(new Cu(h,f));let at=new Kc(h,f,t,e);at.updateGtaoMaterial({radius:.2,distanceExponent:1.4,thickness:1.2,scale:1,samples:16,distanceFallOff:1,screenSpaceRadius:!1}),at.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:16}),at.blendIntensity=.95,at.enabled=c.ao,$.addPass(new Nu(()=>X(!1))),$.addPass(at),$.addPass(new Nu(()=>X(!0)));let wt=new lo(new Bt(t,e),.55,.45,fa+.4);wt.enabled=c.bloom,$.addPass(wt);let J=new U0(h,f,t,e);$.addPass(J),$.addPass(new Lu);let bt={w:t,h:e,pr:1},Ot=(lt,St=t,Zt=e)=>{t=St,e=Zt,bt.w=St,bt.h=Zt,bt.pr=lt,l.setPixelRatio(lt),l.setSize(t,e,!1),$.setPixelRatio(lt),$.setSize(t,e)};Ot(1);let Ht=new k,It=new k;return{renderer:l,scene:h,camera:f,composer:$,gtao:at,bloom:wt,glow:J,key:g,floor:V,darkEnv:p,floorY:n,size:bt,softSkip:z,resize:Ot,frame:({az:lt=0,el:St=.2,dist:Zt=8,target:gt=[0,0,0],shift:At=[0,0],fov:O=30}={},D=null)=>{Ht.set(gt[0],gt[1],gt[2]),f.fov!==O&&(f.fov=O,f.updateProjectionMatrix()),f.position.set(Ht.x+Zt*Math.cos(St)*Math.sin(lt),Ht.y+Zt*Math.sin(St),Ht.z+Zt*Math.cos(St)*Math.cos(lt)),f.lookAt(Ht),f.setViewOffset(t,e,-At[0],-At[1],t,e),f.updateMatrixWorld(),It.copy(D||Ht),g.target.position.copy(It),g.position.copy(It).addScaledVector(x,10),g.target.updateMatrixWorld(),g.updateMatrixWorld(),F(It),$.render()},project:lt=>{let St=lt.clone().project(f);return St.z>1?null:[(St.x*.5+.5)*t,(-St.y*.5+.5)*e]},markClear:lt=>(Q.add(lt),lt),setQuality:lt=>{let St=Du[lt]||Du.high;at.enabled=St.ao;for(let Zt of[$.renderTarget1,$.renderTarget2])Zt.samples=St.samples,Zt.dispose()}}}var jc=[["\u6574\u673A\u6982\u89C8","\u673A\u68B0\u873B\u8713","\u62D6\u52A8\u673A\u8EAB\uFF0C\u89C2\u5BDF\u56DB\u7247\u900F\u660E\u8584\u7FFC\u3001\u53CC\u4FA7\u590D\u773C\u4E0E\u5206\u8282\u957F\u5C3E\u7684\u8FDE\u63A5\u65B9\u5F0F\u3002","OVERVIEW"],["\u590D\u773C\u5206\u5C42","\u590D\u773C\u5206\u5C42","\u955C\u7247\u548C\u73AF\u5F62\u652F\u67B6\u6CBF\u89C6\u8F74\u5C55\u5F00\u3002\u8F6C\u5230\u4FA7\u9762\uFF0C\u53EF\u4EE5\u770B\u5230\u955C\u7247\u540E\u65B9\u7684\u53D1\u5149\u7ED3\u6784\u3002","OPTICS"],["\u7FFC\u7EC4\u7ED3\u6784","\u7FFC\u7EC4\u7ED3\u6784","\u524D\u540E\u7FFC\u9010\u5C42\u5C55\u5F00\uFF0C\u9732\u51FA\u7FFC\u819C\u4E0B\u7684\u652F\u6491\u7EC6\u8109\u3002\u987A\u7740\u7FFC\u8109\u5411\u5185\u770B\uFF0C\u627E\u5230\u7FFC\u6839\u7684\u94F0\u94FE\u3002","WING SYSTEM"],["\u632F\u7FC5\u60AC\u505C","\u632F\u7FC5\u60AC\u505C","\u5C06\u6BCF\u79D2 13 \u6B21\u7684\u632F\u7FC5\u653E\u6162\u5230\u5341\u5206\u4E4B\u4E00\u901F\uFF0C\u89C2\u5BDF\u524D\u540E\u7FFC\u7684\u76F8\u4F4D\u5DEE\u548C\u8DB3\u90E8\u7684\u6536\u62E2\u3002","HOVER \xB7 0.1\xD7"],["\u6574\u673A\u62C6\u89E3","\u6574\u673A\u62C6\u89E3","\u62D6\u52A8\u4E0B\u65B9\u6ED1\u6746\uFF0C\u628A\u5916\u7532\u548C\u5185\u90E8\u673A\u6784\u9010\u6B65\u5206\u5F00\u3002\u6253\u5F00\u56FE\u5C42\uFF0C\u53EF\u5355\u72EC\u9690\u85CF\u4EFB\u4E00\u7EC4\u4EF6\u3002","EXPLODED VIEW"],["\u88C5\u914D\u8FC7\u7A0B","\u88C5\u914D\u8FC7\u7A0B","\u4ECE\u94FA\u5F00\u7684\u96F6\u4EF6\u5F00\u59CB\uFF0C\u5148\u88C5\u5185\u90E8\u673A\u6784\uFF0C\u518D\u63A5\u4E0A\u8179\u8282\u548C\u8DB3\u90E8\uFF0C\u6700\u540E\u6263\u5408\u56DB\u7FFC\u3002","ASSEMBLY"]],F0=["\u52A8\u529B\u673A\u6784","\u80F8\u90E8\u5916\u7532","\u8179\u90E8\u8282\u6BB5","\u516D\u8DB3","\u8DB3\u722A","\u5934\u90E8","\u590D\u773C","\u53E3\u5668","\u89E6\u89D2","\u7FFC\u6839\u94F0\u94FE","\u7FFC\u8109","\u7FFC\u819C","\u7FFC\u7F18"],zb={pin:"M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13z M12 6.2a2.8 2.8 0 1 1-.1 0",layers:"M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",info:"M12 22a10 10 0 1 0 0-20 10 10 0 1 0 0 20 M12 11v5 M12 7.2v.4",play:"M5 3l15 9-15 9z",pause:"M5 4h4v16H5zM15 4h4v16h-4z",next:"M4 12h16m-7-7 7 7-7 7",prev:"M20 12H4m7 7-7-7 7-7",plus:"M5 12h14M12 5v14",minus:"M5 12h14",close:"M6 6l12 12M18 6 6 18",reset:"M4 4v6h6 M4 10a8.5 8.5 0 1 1 1 7",mouse:"M6 8a6 6 0 1 1 12 0v8a6 6 0 1 1-12 0z M12 6v4",rotate:"M6 8c-6 1-6 8 5 8h3m-3-3 3 3-3 3 M18 16c6-1 6-8-5-8H9m3-3L9 8l3 3",box:"M12 2l8 4-8 4-8-4z M3 10l7 4v8l-7-4z M21 10l-7 4v8l7-4z",build:"M4 8l8-5 8 5v8l-8 5-8-5z M4 8l8 5 8-5 M12 13v8 M8 5.5l8 5"},Uu=i=>'<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+zb[i]+'"/></svg></i>';var Ee=i=>document.getElementById(i),Qi=Ee("scene"),qs=Ee("stage"),pr=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),ho=Math.PI/180,Qc=i=>(i=pr(i),i*i*(3-2*i)),fs=(i,t,e)=>i+(t-i)*e,Ag=i=>String(i).padStart(2,"0"),pa=(i,t,e)=>i.setAttribute("aria-"+t,String(e));document.querySelectorAll("[data-icon]").forEach(i=>i.innerHTML=Uu(i.dataset.icon));Ee("help").onclick=()=>Ee("about").showModal();Ee("done").onclick=()=>Ee("about").close();Ee("about").onclick=i=>{i.target===Ee("about")&&i.target.getBoundingClientRect().left>i.clientX&&Ee("about").close()};Ee("full").hidden=!document.fullscreenEnabled;Ee("full").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():document.fullscreenEnabled&&await document.documentElement.requestFullscreen()};Ee("steps").innerHTML=jc.map(([i],t)=>"<button><b>"+Ag(t+1)+"</b>"+i+Uu("next")+"</button>").join("");var Fu=Array.from(Ee("steps").children),Tg=matchMedia("(prefers-reduced-motion: reduce)"),B0=i=>i.getWorldPosition(new k);function kb(){let i=Eg({canvas:Qi,width:qs.clientWidth,height:qs.clientHeight,floorY:-1,span:12,softShadow:[1.12,1.6,3],quality:"draft"});i.bloom.enabled=!1,i.glow.enabled=!1,i.scene.environmentIntensity=.3,i.key.intensity=1.05;for(let D of i.scene.children)D.isDirectionalLight&&D!==i.key&&Math.abs(D.intensity-.4)<.001&&(D.intensity=.55),D.isHemisphereLight&&(D.intensity=.45);let t=i.floor.material.uniforms;t.uSoft.value=6,t.uMax.value=.45,t.uNear.value*=.35;let e=Yp(qp.cyan,{darkEnv:i.darkEnv}),n=dg(e,{floorY:-1,env:i.scene.environment});i.scene.add(n.root),n.clear.forEach(D=>i.markClear(D)),n.softSkip.forEach(D=>i.softSkip.add(D)),n.root.rotation.order="YXZ",n.root.updateMatrixWorld(!0),n.fp.freeze({root:n.root,layers:Mu,center:[0,0],width:21});let s=n.fp.floorBox.getCenter(new k),r=n.fp.floorBox.getSize(new k),{collapse:o,windows:a,durs:c}=Su.plan;n.fp.schedule({collapse:o,windows:a,durs:c});let l=new Map(n.ex.parts.map(D=>[D.obj,D])),h=n.anchors,u=[[h.eyeL,"\u590D\u773C",1,-1,1],[h.wing,"\u524D\u7FFC",2,1,1],[h.abdTip,"\u8179\u8282",4,1,-1]].map(([D,K,ft,xt,Et])=>{let Dt=document.createElement("button");return Dt.className="pin",Dt.innerHTML='<svg aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1"/></svg><b></b><span>'+K+"</span>",Dt.onclick=()=>J(ft),Ee("pins").append(Dt),{b:Dt,obj:D,dir:xt,top:Et}}),d=new Set,p=0,f=0,x=!1,g=1,m=0,y=0,_=0,M=0,E=!0,w=0,v=!0,S=null,A=null,b=0,R=0,U=!1,Y=!1;function B(){let D=qs.clientWidth,K=qs.clientHeight;if(Ee("pins").hidden=!v||p!==0||w>0||d.size>0||!!S,Ee("pins").hidden)return;let ft=[];for(let{b:xt,obj:Et,dir:Dt,top:Kt}of u){let q=i.project(B0(Et));if(!q||q[0]<16||q[0]>D-16||q[1]<42||q[1]>K-55){xt.hidden=!0;continue}let[Me,zt]=q,me=D<590?40:pr(.085*D,66,120),Ft=K<470?32:pr(.082*K,42,85),Te=(Et===h.wing?1.32:1)*me,jt=Me+Te+54>D?-1:Me-Te<54?1:Dt,ue=zt-Ft<64?1:zt+Ft+66>K?-1:Kt,G=Te*jt,C=(Et===h.wing?.57:1)*Ft*ue,ct=Me+G+jt*23,Gt=zt+C;xt.hidden=ft.some(([Rt,ie,re,Ct])=>Math.hypot(Rt-Me,ie-zt)<34||Math.abs(ct-re)<60&&Math.abs(Gt-Ct)<31||Math.hypot(ct-Rt,Gt-ie)<39),!xt.hidden&&(ft.push([Me,zt,ct,Gt]),xt.style.left=Me+"px",xt.style.top=zt+"px",xt.classList.toggle("left",jt<0),xt.style.setProperty("--dx",G+"px"),xt.style.setProperty("--dy",C+"px"),xt.querySelector("path").setAttribute("d","M 0 0 L "+G*.62+" "+C+" H "+G))}}function V(){let D=qs.clientWidth,K=qs.clientHeight;!D||!K||(i.resize(Math.min(2,Math.max(1.85,devicePixelRatio),Math.sqrt(27e5/(D*K))),D,K),X())}let z=0;function F(D){w=pr(D);let K=Math.round(w*100);Ee("amount").value=K,Ee("degree").value=K+"%",Ee("amount").style.setProperty("--pct",K+"%"),pa(Ee("explode"),"pressed",K>0),Ee("explode").querySelector("span").textContent=K>0?"\u5408\u62E2":"\u62C6\u89E3"}function Q(){let D=qs.clientWidth,K=qs.clientHeight,ft=D/K,xt=Qc((f-.28)/1.28),Et=[2.3,16,18.37,13.5,2.3,Math.min(11.96,4.52+Math.max(0,f-.65)*.88)][p];p===4&&U&&F(fs(z,1,Qc(f/1.7))),p===0&&U&&F(z*(1-Qc(f/1.4)));let Dt=Su.state(Et),Kt=Dt.body;Dt.apart=w,p===1&&(Dt.eyeBreakdown=xt),p===2&&(Dt.wingBreakdown=xt),p===3&&(Dt.t=13.5+f*.1,Dt.spinT+=f*.25,Kt.pos.y+=.037*Math.sin(f*2.6)),n.root.position.set(Kt.pos.x,-1+Kt.pos.y,Kt.pos.z),n.root.rotation.set(Kt.pitch*ho,Kt.yaw*ho,Kt.roll*ho),n.root.updateMatrixWorld(!0),n.fp.restore();let q=n.ex.pose(Dt.apart,Dt.spinT);n.pose(Dt),n.root.updateMatrixWorld(!0);let Me=n.fp.apply(Et);n.root.updateMatrixWorld(!0);let zt=_g(n,Dt,Et,-1);for(let Rt of n.ex.parts)Rt.obj.visible=!d.has(Rt.layer);let me=p===5?Me.placed:w>0?q.placed:n.ex.total;Ee("count").firstElementChild.textContent=me.toLocaleString("en-US"),Ee("count").lastElementChild.textContent=p===5||w>0?"\u4E2A\u5DF2\u5C31\u4F4D":"\u4E2A\u96F6\u4EF6";let Ft=Math.max(1,(ft<1&&p===0?1.065:1.18)/ft),Te={x:s.x,y:-1,z:s.z,dist:Math.max((r.z+.55)/.4,(r.x+.6)/(.45*ft))},jt=Su.camAt(Et,Kt,{head:B0(h.head).toArray(),wing:B0(h.wing).toArray(),flat:Te},-1),ue=jt.az/ho,G=jt.el/ho,C=jt.dist,ct=jt.target;if(p===0||p===4)ue=fs(ft<1?28:41,47,w),G=fs(ft<1?29:23,24,w),C=fs(7.8,10.7,w)*Ft,ct=[0,fs(-.19,.03,w),fs(-.88,-.67,w)];else if(p===1)C=2.9*Math.max(1,1.07/ft),ct[2]+=.17;else if(p===2)C=7.18*Math.max(1,1.35/ft),ct[1]+=.27,ct[2]-=.185;else if(p===3)C=8.25*Ft,ct=[0,.31,-.59];else if(p===5){let Rt=Qc((Et-9.7)/2.25);C=fs(Te.dist,7.7*Ft,Rt),ue=fs(0,44,Rt),G=fs(89.75,21,Rt),ct=[s.x*(1-Rt),fs(-1,-.11,Rt),fs(s.z,-.83,Rt)]}ct[1]+=zt;let Gt=[ue*ho+m,pr(G*ho+y,-1.47,1.567),C/g,...ct,_,M];if(S){let Rt=Qc((performance.now()-S.at)/560);Rt>=1?S=null:Gt=Gt.map((ie,re)=>fs(S.from[re],ie,Rt))}A=Gt,i.floor.visible=Gt[1]>=-.015,i.frame({az:Gt[0],el:Gt[1],dist:Gt[2],target:Gt.slice(3,6),shift:Gt.slice(6)},n.root.position),B()}function X(){E=!0,b||(b=requestAnimationFrame(Z))}function Z(D){b=0;let K=R?pr((D-R)*.001,0,.18):0;R=D,!Y&&(U||x)&&(f+=K),x&&f>=[5,5,5,6,5,10][p]&&(p===5?$(!1):J(p+1,!0)),(E||S||U&&!Y)&&(Q(),E=!1,U&&f>=[1.4,1.65,1.65,1/0,1.7,9.3][p]&&(U=!1)),(S||x||U&&!Y)&&!b&&(b=requestAnimationFrame(Z))}function $(D){x=D,Ee("tour").innerHTML=Uu(D?"pause":"play")+"<span>"+(D?"\u6682\u505C\u5BFC\u89C8":"\u81EA\u52A8\u5BFC\u89C8")+"</span>",Ee("tour").title=D?"\u6682\u505C\u5BFC\u89C8 (T)":"\u81EA\u52A8\u5BFC\u89C8 (T)",pa(Ee("tour"),"label",Ee("tour").title),pa(Ee("tour"),"pressed",D),D&&(f=0,R=0,X())}function at(){x&&$(!1),S&&(S=null,X()),Ee("pick").hidden=!0}function wt(){m=y=_=M=0,g=1,Ee("zoom").value="100%",X()}function J(D,K=!1,ft=!1){K||$(!1),Ee("pick").hidden=!0,ft||Ht(!1),D=(D+6)%6,!ft&&A&&!Tg.matches?S={from:A,at:performance.now()}:S=null;let xt=p;p=D,f=0,R=0,Y=!1,z=w,U=!ft&&(D!==0||w>0),D!==0&&D!==4&&F(0),K&&It(),ft||wt(),Tg.matches&&!K&&U&&[0,1,2,4].includes(D)&&(f=2),Fu.forEach((Et,Dt)=>{Et.classList.toggle("active",D===Dt),pa(Et,"current",D===Dt?"step":"false")}),xt!==D&&qs.clientWidth<801&&(Ee("steps").scrollLeft=Fu[D].offsetLeft-Fu[0].offsetLeft-10),Ee("subject").textContent=jc[D][1],Ee("description").textContent=jc[D][2],Ee("en").textContent=jc[D][3],Ee("num").textContent=Ee("fig").textContent=Ag(D+1),X()}function bt(){x?($(!1),Y=!0):($(!0),J(p===5?0:p,!0))}function Ot(){J(w>.01?0:4)}function Ht(D){Ee("palette").hidden=!D,pa(Ee("layers"),"expanded",D)}function It(){d.clear(),Ee("panel").querySelectorAll("input").forEach(D=>D.checked=!0),X()}for(let[D,K]of Mu.entries()){let ft=document.createElement("label");ft.innerHTML='<input type="checkbox" checked>'+F0[D]+"<small>"+n.ex.parts.filter(xt=>xt.layer===K).reduce((xt,Et)=>xt+Et.count,0)+"</small>",ft.firstChild.onchange=xt=>{at(),xt.target.checked?d.delete(K):d.add(K),X()},Ee("panel").append(ft)}Ee("all").onclick=It,Ee("layers").onclick=()=>Ht(Ee("palette").hidden),Ee("close").onclick=()=>Ht(!1),Ee("tags").onclick=()=>{v=!v,pa(Ee("tags"),"pressed",v),X()},Ee("explode").onclick=Ot,Ee("rebuild").onclick=()=>J(5),Ee("tour").onclick=bt,Ee("amount").oninput=D=>{let K=+D.target.value/100;J(K===0?0:4,!1,!0),F(K),X()},Fu.forEach((D,K)=>D.onclick=()=>J(K)),Ee("prev").onclick=()=>J(p-1),Ee("next").onclick=()=>J(p+1);let vt=new oc;function yt(D,K){let ft=Qi.getBoundingClientRect();vt.setFromCamera({x:2*(D-ft.left)/ft.width-1,y:1-2*(K-ft.top)/ft.height},i.camera);for(let xt of vt.intersectObject(n.root,!0)){let Et=null,Dt=!1;for(let q=xt.object;q;q=q.parent)q.visible||(Dt=!0),!Et&&l.has(q)&&(Et=l.get(q));if(!Et||Dt)continue;let Kt=Mu.indexOf(Et.layer);Ee("pick").firstChild.textContent=F0[Kt]+"\u3000/\u3000"+n.ex.parts.filter(q=>q.layer===Et.layer).reduce((q,Me)=>q+Me.count,0)+" \u4E2A\u96F6\u4EF6",Ee("pick").hidden=!1;break}}Ee("pick").lastElementChild.onclick=()=>Ee("pick").hidden=!0;let lt=new Map,St=0,Zt=null,gt=()=>{let[D,K]=lt.values();return Math.hypot(D.x-K.x,D.y-K.y)};function At(D){at(),g=pr(g*D,.38,6),Ee("zoom").value=Math.round(g*100)+"%",X()}function O(D,K){m-=D*.006,y=pr(y+K*.005,-2.7,1.35),X()}Qi.onpointerdown=D=>{at(),Ht(!1),Qi.setPointerCapture(D.pointerId),St=lt.size?10:0,lt.set(D.pointerId,{x:D.clientX,y:D.clientY})},Qi.onpointermove=D=>{let K=lt.get(D.pointerId);if(!K)return;let ft=lt.size===2?gt():0,xt=D.clientX-K.x,Et=D.clientY-K.y;St+=Math.abs(xt)+Math.abs(Et),K.x=D.clientX,K.y=D.clientY,ft>0?At(gt()/ft):D.shiftKey||D.buttons===2?(_+=xt,M+=Et,X()):O(xt,Et)},Qi.onlostpointercapture=Qi.onpointercancel=D=>lt.delete(D.pointerId),Qi.onpointerup=D=>{lt.size===1&&St<5&&(D.pointerType==="touch"&&Zt&&performance.now()-Zt.at<320&&Math.hypot(D.clientX-Zt.x,D.clientY-Zt.y)<28?(Zt=null,at(),wt()):(yt(D.clientX,D.clientY),Zt={at:performance.now(),x:D.clientX,y:D.clientY})),lt.delete(D.pointerId)},Qi.oncontextmenu=D=>D.preventDefault(),Qi.onwheel=D=>{D.preventDefault(),At(Math.exp(-pr(D.deltaY*(D.deltaMode?16:1),-220,220)*.00165))},Qi.ondblclick=Ee("reset").onclick=()=>{at(),wt()},Ee("minus").onclick=()=>At(.8),Ee("plus").onclick=()=>At(1.25),window.onkeydown=D=>{if(D.ctrlKey||D.altKey||D.metaKey||Ee("about").open||D.target.tagName==="INPUT"&&D.key.startsWith("Arrow"))return;let K=D.key.toLowerCase();if(/^[1-6]$/.test(K))return J(Number(K)-1);let ft={r:"reset",t:"tour",e:"explode",a:"tags",l:"layers",f:"full","?":"help","+":"plus","=":"plus","-":"minus"}[K];ft&&(D.preventDefault(),Ee(ft).click()),K==="escape"&&(Ht(!1),Ee("pick").hidden=!0),K.startsWith("arrow")&&(at(),D.preventDefault(),O(K==="arrowleft"?20:K==="arrowright"?-20:0,K==="arrowup"?20:K==="arrowdown"?-20:0))},Qi.onwebglcontextlost=D=>{D.preventDefault(),Ee("status").textContent="\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u6682\u505C\uFF0C\u6B63\u5728\u6062\u590D\u2026",Ee("fallback").hidden=!1},Qi.onwebglcontextrestored=()=>location.reload(),new ResizeObserver(V).observe(qs),J(0),V(),Q(),Ee("fallback").hidden=!0,document.body.dataset.ready="true"}requestAnimationFrame(()=>requestAnimationFrame(()=>{try{kb()}catch(i){console.error(i),Ee("status").textContent="\u4E09\u7EF4\u6A21\u578B\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u652F\u6301\u5E76\u5237\u65B0"}}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
