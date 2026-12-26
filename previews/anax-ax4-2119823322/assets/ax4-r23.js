(()=>{var wf=0,wd=1,bf=2;var Jr=1,Sf=2,Ko=3,ls=0,Zn=1,wn=2,ni=0,Lr=1,lr=2,bd=3,Sd=4,hh=5;var hs=100,Ef=101,Tf=102,Af=103,Rf=104,Qr=200,Cf=201,Pf=202,If=203,Ed=204,Td=205,lc=206,Lf=207,hc=208,Df=209,Nf=210,Uf=211,Ff=212,Bf=213,Of=214,Ll=0,Dl=1,Nl=2,Uo=3,Ul=4,Fl=5,Bl=6,Ol=7,uh=0,zf=1,kf=2,Os=0,uc=1,dc=2,fc=3,pc=4,to=5,mc=6,gc=7;var Ad=300,eo=301,jo=302,dh=303,fh=304,Ns=1e3,Ds=1001,zl=1002,Gn=1003,Hf=1004;var xc=1005;var ei=1006,ph=1007;var hr=1008;var ii=1009,Rd=1010,Cd=1011,Jo=1012,mh=1013,bs=1014,us=1015,On=1016,gh=1017,xh=1018,ur=1020,Pd=35902,Id=35899,Ld=1021,Dd=1022,ji=1023,rr=1026,Ss=1027,vh=1028,yh=1029,zs=1030,_h=1031;var Mh=1033,vc=33776,yc=33777,_c=33778,Mc=33779,wh=35840,bh=35841,Sh=35842,Eh=35843,Th=36196,Ah=37492,Rh=37496,Ch=37488,Ph=37489,wc=37490,Ih=37491,Lh=37808,Dh=37809,Nh=37810,Uh=37811,Fh=37812,Bh=37813,Oh=37814,zh=37815,kh=37816,Hh=37817,Gh=37818,Vh=37819,Wh=37820,Xh=37821,qh=36492,Yh=36494,Zh=36495,$h=36283,Kh=36284,bc=36285,jh=36286;var Ca=2300,kl=2301,Pl=2302,hd=2303,ud=2400,dd=2401,fd=2402;var Gf=3200;var Qo=0,Vf=1,dr="",hi="srgb",$r="srgb-linear",Pa="linear",gn="srgb";var Il=7680;var Wf=519,Xf=512,qf=513,Yf=514,Nd=515,Zf=516,$f=517,Ud=518,Fd=519,Bd=35044;var Od="300 es",os=2e3,Fo=2001;function Dg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ng(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kf(){let i=Ia("canvas");return i.style.display="block",i}var z0={},Bo=null;function La(...i){let t="THREE."+i.shift();Bo?Bo("log",t,...i):console.log(t,...i)}function jf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=jf(i);let t="THREE."+i.shift();if(Bo)Bo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ze(...i){i=jf(i);let t="THREE."+i.shift();if(Bo)Bo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zr(...i){let t=i.join(" ");t in z0||(z0[t]=!0,ke(...i))}function Jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qf={[Ll]:Ll,[Nl]:Bl,[Ul]:Ul,[Uo]:Fl,[Dl]:Dl,[Bl]:Nl,[Ol]:Ol,[Fl]:Uo},Us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ou=Math.PI/180,Hl=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]+"-"+pi[t&255]+pi[t>>8&255]+"-"+pi[t>>16&15|64]+pi[t>>24&255]+"-"+pi[e&63|128]+pi[e>>8&255]+"-"+pi[e>>16&255]+pi[e>>24&255]+pi[n&255]+pi[n>>8&255]+pi[n>>16&255]+pi[n>>24&255]).toLowerCase()}function rn(i,t,e){return Math.max(t,Math.min(e,i))}function Ug(i,t){return(i%t+t)%t}function zu(i,t,e){return(1-e)*i+e*t}function tp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ep(i,t){if(t.constructor===Float32Array)return i;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function np(i,t){if(t.constructor===Float32Array)return i;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Wd=class Wd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=rn(this.x,t.x,e.x),this.y=rn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=rn(this.x,t,e),this.y=rn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wd.prototype.isVector2=!0;var Bt=Wd,He=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],f=r[o+2],x=r[o+3];if(u!==x||c!==d||l!==p||h!==f){let g=c*d+l*p+h*f+u*x;g<0&&(d=-d,p=-p,f=-f,x=-x,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);m=Math.sin(m*y)/_,a=Math.sin(a*y)/_,c=c*m+d*a,l=l*m+p*a,h=h*m+f*a,u=u*m+x*a}else{c=c*m+d*a,l=l*m+p*a,h=h*m+f*a,u=u*m+x*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+h*u+c*p-l*d,t[e+1]=c*f+h*d+l*u-a*p,t[e+2]=l*f+h*p+a*d-c*u,t[e+3]=h*f-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),f=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u+d*p*f;break;case"YZX":this._x=d*h*u+l*p*f,this._y=l*p*u+d*h*f,this._z=l*h*f-d*p*u,this._w=l*h*u-d*p*f;break;case"XZY":this._x=d*h*u-l*p*f,this._y=l*p*u-d*h*f,this._z=l*h*f+d*p*u,this._w=l*h*u+d*p*f;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Xd=class Xd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(k0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(k0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=rn(this.x,t.x,e.x),this.y=rn(this.y,t.y,e.y),this.z=rn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=rn(this.x,t,e),this.y=rn(this.y,t,e),this.z=rn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ku.copy(this).projectOnVector(t),this.sub(ku)}reflect(t){return this.sub(ku.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xd.prototype.isVector3=!0;var k=Xd,ku=new k,k0=new He,qd=class qd{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],M=s[7],S=s[2],w=s[5],v=s[8];return r[0]=o*x+a*y+c*S,r[3]=o*g+a*_+c*w,r[6]=o*m+a*M+c*v,r[1]=l*x+h*y+u*S,r[4]=l*g+h*_+u*w,r[7]=l*m+h*M+u*v,r[2]=d*x+p*y+f*S,r[5]=d*g+p*_+f*w,r[8]=d*m+p*M+f*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,f=e*u+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hu.makeScale(t,e)),this}rotate(t){return Zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hu.makeRotation(-t)),this}translate(t,e){return Zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};qd.prototype.isMatrix3=!0;var We=qd,Hu=new We,H0=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),G0=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fg(){let i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gn&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gn&&(s.r=No(s.r),s.g=No(s.g),s.b=No(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===dr?Pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:t,whitePoint:n,transfer:Pa,toXYZ:H0,fromXYZ:G0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:n,transfer:gn,toXYZ:H0,fromXYZ:G0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),i}var an=Fg();function sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function No(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var go,Gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{go===void 0&&(go=Ia("canvas")),go.width=t.width,go.height=t.height;let s=go.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=go}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=sr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(sr(e[n]/255)*255):e[n]=sr(e[n]);return{data:e,width:t.width,height:t.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bg=0,Oo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gu(s[o].image)):r.push(Gu(s[o]))}else r=Gu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Og=0,Vu=new k,Ai=class i extends Us{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ds,s=Ds,r=ei,o=hr,a=ji,c=ii,l=i.DEFAULT_ANISOTROPY,h=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Dr(),this.name="",this.source=new Oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vu).x}get height(){return this.source.getSize(Vu).y}get depth(){return this.source.getSize(Vu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ns:t.x=t.x-Math.floor(t.x);break;case Ds:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ns:t.y=t.y-Math.floor(t.y);break;case Ds:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ai.DEFAULT_IMAGE=null;Ai.DEFAULT_MAPPING=Ad;Ai.DEFAULT_ANISOTROPY=1;var Yd=class Yd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],f=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,M=(p+1)/2,S=(m+1)/2,w=(h+d)/4,v=(u+x)/4,E=(f+g)/4;return _>M&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=v/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-f)*(g-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-f)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=rn(this.x,t.x,e.x),this.y=rn(this.y,t.y,e.y),this.z=rn(this.z,t.z,e.z),this.w=rn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=rn(this.x,t,e),this.y=rn(this.y,t,e),this.z=rn(this.z,t,e),this.w=rn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yd.prototype.isVector4=!0;var xn=Yd,Vl=class extends Us{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xn(0,0,t,e),this.scissorTest=!1,this.viewport=new xn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ai({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Oo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Da=class extends Ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends Ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var lh=class lh{constructor(t,e,n,s,r,o,a,c,l,h,u,d,p,f,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,p,f,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,p,f,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lh().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xo.setFromMatrixColumn(t,0).length(),r=1/xo.setFromMatrixColumn(t,1).length(),o=1/xo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,f=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+f*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=f+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,f=l*h,x=l*u;e[0]=d+x*a,e[4]=f*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-f,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,f=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,f=a*h,x=a*u;e[0]=c*h,e[4]=f*l-p,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=p*l-f,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,f=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=f*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,p=o*l,f=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zg,t,kg)}lookAt(t,e,n){let s=this.elements;return Xi.subVectors(t,e),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),yr.crossVectors(n,Xi),yr.lengthSq()===0&&(Math.abs(n.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),yr.crossVectors(n,Xi)),yr.normalize(),sl.crossVectors(Xi,yr),s[0]=yr.x,s[4]=sl.x,s[8]=Xi.x,s[1]=yr.y,s[5]=sl.y,s[9]=Xi.y,s[2]=yr.z,s[6]=sl.z,s[10]=Xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],M=n[11],S=n[15],w=s[0],v=s[4],E=s[8],T=s[12],b=s[1],C=s[5],F=s[9],X=s[13],U=s[2],H=s[6],z=s[10],B=s[14],J=s[3],W=s[7],Y=s[11],Z=s[15];return r[0]=o*w+a*b+c*U+l*J,r[4]=o*v+a*C+c*H+l*W,r[8]=o*E+a*F+c*z+l*Y,r[12]=o*T+a*X+c*B+l*Z,r[1]=h*w+u*b+d*U+p*J,r[5]=h*v+u*C+d*H+p*W,r[9]=h*E+u*F+d*z+p*Y,r[13]=h*T+u*X+d*B+p*Z,r[2]=f*w+x*b+g*U+m*J,r[6]=f*v+x*C+g*H+m*W,r[10]=f*E+x*F+g*z+m*Y,r[14]=f*T+x*X+g*B+m*Z,r[3]=y*w+_*b+M*U+S*J,r[7]=y*v+_*C+M*H+S*W,r[11]=y*E+_*F+M*z+S*Y,r[15]=y*T+_*X+M*B+S*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],x=t[7],g=t[11],m=t[15],y=c*p-l*d,_=a*p-l*u,M=a*d-c*u,S=o*p-l*h,w=o*d-c*h,v=o*u-a*h;return e*(x*y-g*_+m*M)-n*(f*y-g*S+m*w)+s*(f*_-x*S+m*v)-r*(f*M-x*w+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],x=t[13],g=t[14],m=t[15],y=e*a-n*o,_=e*c-s*o,M=e*l-r*o,S=n*c-s*a,w=n*l-r*a,v=s*l-r*c,E=h*x-u*f,T=h*g-d*f,b=h*m-p*f,C=u*g-d*x,F=u*m-p*x,X=d*m-p*g,U=y*X-_*F+M*C+S*b-w*T+v*E;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/U;return t[0]=(a*X-c*F+l*C)*H,t[1]=(s*F-n*X-r*C)*H,t[2]=(x*v-g*w+m*S)*H,t[3]=(d*w-u*v-p*S)*H,t[4]=(c*b-o*X-l*T)*H,t[5]=(e*X-s*b+r*T)*H,t[6]=(g*M-f*v-m*_)*H,t[7]=(h*v-d*M+p*_)*H,t[8]=(o*F-a*b+l*E)*H,t[9]=(n*b-e*F-r*E)*H,t[10]=(f*w-x*M+m*y)*H,t[11]=(u*M-h*w-p*y)*H,t[12]=(a*T-o*C-c*E)*H,t[13]=(e*C-n*T+s*E)*H,t[14]=(x*_-f*S-g*y)*H,t[15]=(h*S-u*_+d*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,f=r*u,x=o*h,g=o*u,m=a*u,y=c*l,_=c*h,M=c*u,S=n.x,w=n.y,v=n.z;return s[0]=(1-(x+m))*S,s[1]=(p+M)*S,s[2]=(f-_)*S,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(d+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(f+_)*v,s[9]=(g-y)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=xo.set(s[0],s[1],s[2]).length(),a=xo.set(s[4],s[5],s[6]).length(),c=xo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xs.copy(this);let l=1/o,h=1/a,u=1/c;return xs.elements[0]*=l,xs.elements[1]*=l,xs.elements[2]*=l,xs.elements[4]*=h,xs.elements[5]*=h,xs.elements[6]*=h,xs.elements[8]*=u,xs.elements[9]*=u,xs.elements[10]*=u,e.setFromRotationMatrix(xs),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=os,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),f,x;if(c)f=r/(o-r),x=o*r/(o-r);else if(a===os)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Fo)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=os,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),f,x;if(c)f=1/(o-r),x=o/(o-r);else if(a===os)f=-2/(o-r),x=-(o+r)/(o-r);else if(a===Fo)f=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};lh.prototype.isMatrix4=!0;var fe=lh,xo=new k,xs=new fe,zg=new k(0,0,0),kg=new k(1,1,1),yr=new k,sl=new k,Xi=new k,V0=new fe,W0=new He,Fs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return V0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(V0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return W0.setFromEuler(this),this.setFromQuaternion(W0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fs.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hg=0,X0=new k,vo=new He,Js=new fe,rl=new k,xa=new k,Gg=new k,Vg=new He,q0=new k(1,0,0),Y0=new k(0,1,0),Z0=new k(0,0,1),$0={type:"added"},Wg={type:"removed"},yo={type:"childadded",child:null},Wu={type:"childremoved",child:null},ln=class i extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Fs,n=new He,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new We}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vo.setFromAxisAngle(t,e),this.quaternion.multiply(vo),this}rotateOnWorldAxis(t,e){return vo.setFromAxisAngle(t,e),this.quaternion.premultiply(vo),this}rotateX(t){return this.rotateOnAxis(q0,t)}rotateY(t){return this.rotateOnAxis(Y0,t)}rotateZ(t){return this.rotateOnAxis(Z0,t)}translateOnAxis(t,e){return X0.copy(t).applyQuaternion(this.quaternion),this.position.add(X0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(q0,t)}translateY(t){return this.translateOnAxis(Y0,t)}translateZ(t){return this.translateOnAxis(Z0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Js.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rl.copy(t):rl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Js.lookAt(xa,rl,this.up):Js.lookAt(rl,xa,this.up),this.quaternion.setFromRotationMatrix(Js),s&&(Js.extractRotation(s.matrixWorld),vo.setFromRotationMatrix(Js),this.quaternion.premultiply(vo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($0),yo.child=t,this.dispatchEvent(yo),yo.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wg),Wu.child=t,this.dispatchEvent(Wu),Wu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Js.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Js.multiply(t.parent.matrixWorld)),t.applyMatrix4(Js),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($0),yo.child=t,this.dispatchEvent(yo),yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,Gg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new k(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Te=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},ol={h:0,s:0,l:0};function Xu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,an.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=an.workingColorSpace){return this.r=t,this.g=e,this.b=n,an.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=an.workingColorSpace){if(t=Ug(t,1),e=rn(e,0,1),n=rn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xu(o,r,t+1/3),this.g=Xu(o,r,t),this.b=Xu(o,r,t-1/3)}return an.colorSpaceToWorking(this,s),this}setStyle(t,e=hi){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let n=ip[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}copyLinearToSRGB(t){return this.r=No(t.r),this.g=No(t.g),this.b=No(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return an.workingToColorSpace(mi.copy(this),t),Math.round(rn(mi.r*255,0,255))*65536+Math.round(rn(mi.g*255,0,255))*256+Math.round(rn(mi.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=an.workingColorSpace){an.workingToColorSpace(mi.copy(this),e);let n=mi.r,s=mi.g,r=mi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=an.workingColorSpace){return an.workingToColorSpace(mi.copy(this),e),t.r=mi.r,t.g=mi.g,t.b=mi.b,t}getStyle(t=hi){an.workingToColorSpace(mi.copy(this),t);let e=mi.r,n=mi.g,s=mi.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_r),this.setHSL(_r.h+t,_r.s+e,_r.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_r),t.getHSL(ol);let n=zu(_r.h,ol.h,e),s=zu(_r.s,ol.s,e),r=zu(_r.l,ol.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new Se;Se.NAMES=ip;var Sr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fs,this.environmentIntensity=1,this.environmentRotation=new Fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vs=new k,Qs=new k,qu=new k,tr=new k,_o=new k,Mo=new k,K0=new k,Yu=new k,Zu=new k,$u=new k,Ku=new xn,ju=new xn,Ju=new xn,ir=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vs.subVectors(t,e),s.cross(vs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vs.subVectors(s,e),Qs.subVectors(n,e),qu.subVectors(t,e);let o=vs.dot(vs),a=vs.dot(Qs),c=vs.dot(qu),l=Qs.dot(Qs),h=Qs.dot(qu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,f=(o*h-a*c)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,tr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,tr.x),c.addScaledVector(o,tr.y),c.addScaledVector(a,tr.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ku.setScalar(0),ju.setScalar(0),Ju.setScalar(0),Ku.fromBufferAttribute(t,e),ju.fromBufferAttribute(t,n),Ju.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ku,r.x),o.addScaledVector(ju,r.y),o.addScaledVector(Ju,r.z),o}static isFrontFacing(t,e,n,s){return vs.subVectors(n,e),Qs.subVectors(t,e),vs.cross(Qs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vs.subVectors(this.c,this.b),Qs.subVectors(this.a,this.b),vs.cross(Qs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_o.subVectors(s,n),Mo.subVectors(r,n),Yu.subVectors(t,n);let c=_o.dot(Yu),l=Mo.dot(Yu);if(c<=0&&l<=0)return e.copy(n);Zu.subVectors(t,s);let h=_o.dot(Zu),u=Mo.dot(Zu);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(_o,o);$u.subVectors(t,r);let p=_o.dot($u),f=Mo.dot($u);if(f>=0&&p<=f)return e.copy(r);let x=p*l-c*f;if(x<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(Mo,a);let g=h*f-p*u;if(g<=0&&u-h>=0&&p-f>=0)return K0.subVectors(r,s),a=(u-h)/(u-h+(p-f)),e.copy(s).addScaledVector(K0,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(_o,o).addScaledVector(Mo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ui=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ys.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ys.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ys.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ys):ys.fromBufferAttribute(r,o),ys.applyMatrix4(t.matrixWorld),this.expandByPoint(ys);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),al.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),al.copy(n.boundingBox)),al.applyMatrix4(t.matrixWorld),this.union(al)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ys),ys.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(va),cl.subVectors(this.max,va),wo.subVectors(t.a,va),bo.subVectors(t.b,va),So.subVectors(t.c,va),Mr.subVectors(bo,wo),wr.subVectors(So,bo),Wr.subVectors(wo,So);let e=[0,-Mr.z,Mr.y,0,-wr.z,wr.y,0,-Wr.z,Wr.y,Mr.z,0,-Mr.x,wr.z,0,-wr.x,Wr.z,0,-Wr.x,-Mr.y,Mr.x,0,-wr.y,wr.x,0,-Wr.y,Wr.x,0];return!Qu(e,wo,bo,So,cl)||(e=[1,0,0,0,1,0,0,0,1],!Qu(e,wo,bo,So,cl))?!1:(ll.crossVectors(Mr,wr),e=[ll.x,ll.y,ll.z],Qu(e,wo,bo,So,cl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ys).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ys).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(er),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},er=[new k,new k,new k,new k,new k,new k,new k,new k],ys=new k,al=new ui,wo=new k,bo=new k,So=new k,Mr=new k,wr=new k,Wr=new k,va=new k,cl=new k,ll=new k,Xr=new k;function Qu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xr.fromArray(i,r);let a=s.x*Math.abs(Xr.x)+s.y*Math.abs(Xr.y)+s.z*Math.abs(Xr.z),c=t.dot(Xr),l=e.dot(Xr),h=n.dot(Xr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Wn=new k,hl=new Bt,qg=0,An=class extends Us{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bd,this.updateRanges=[],this.gpuType=us,this.version=0,this._normalizationScale=t!==void 0?Jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hl.fromBufferAttribute(this,e),hl.applyMatrix3(t),this.setXY(e,hl.x,hl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix3(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ep(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):np(t,this.array)}};var Na=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ua=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yg=new ui,ya=new k,td=new k,Er=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ya.subVectors(t,this.center);let e=ya.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ya,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(td.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ya.copy(t.center).add(td)),this.expandByPoint(ya.copy(t.center).sub(td))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zg=0,rs=new fe,ed=new ln,Eo=new k,qi=new ui,_a=new ui,ti=new k,Ge=class i extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dg(t)?Ua:Na)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return rs.makeRotationFromQuaternion(t),this.applyMatrix4(rs),this}rotateX(t){return rs.makeRotationX(t),this.applyMatrix4(rs),this}rotateY(t){return rs.makeRotationY(t),this.applyMatrix4(rs),this}rotateZ(t){return rs.makeRotationZ(t),this.applyMatrix4(rs),this}translate(t,e,n){return rs.makeTranslation(t,e,n),this.applyMatrix4(rs),this}scale(t,e,n){return rs.makeScale(t,e,n),this.applyMatrix4(rs),this}lookAt(t){return ed.lookAt(t),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qi.setFromBufferAttribute(r),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,qi.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,qi.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(qi.min),this.boundingBox.expandByPoint(qi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(qi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(ti.addVectors(qi.min,_a.min),qi.expandByPoint(ti),ti.addVectors(qi.max,_a.max),qi.expandByPoint(ti)):(qi.expandByPoint(_a.min),qi.expandByPoint(_a.max))}qi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ti));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ti.fromBufferAttribute(a,l),c&&(Eo.fromBufferAttribute(t,l),ti.add(Eo)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new k,c[T]=new k;let h=new k,u=new k,d=new k,p=new Bt,f=new Bt,x=new Bt,g=new k,m=new k;function y(T,b,C){l[T]=l[b]=l[C]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,C),p.fromBufferAttribute(r,T),f.fromBufferAttribute(r,b),x.fromBufferAttribute(r,C),u.sub(h),d.sub(h),f.sub(p),x.sub(p);let F=1/(f.x*x.y-x.x*f.y);isFinite(F)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(F),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(F),a[T].add(g),a[b].add(g),a[C].add(g),c[T].add(m),c[b].add(m),c[C].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,b=_.length;T<b;++T){let C=_[T],F=C.start,X=C.count;for(let U=F,H=F+X;U<H;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new k,S=new k,w=new k,v=new k;function E(T){w.fromBufferAttribute(s,T),v.copy(w);let b=a[T];M.copy(b),M.sub(w.multiplyScalar(w.dot(b))).normalize(),S.crossVectors(v,b);let F=S.dot(c[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,F)}for(let T=0,b=n.count;T<b;++T)l[T]&&E(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,f),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,f=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let m=0;m<h;m++)d[f++]=l[p++]}return new An(d,h,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bd,this.updateRanges=[],this.version=0,this.uuid=Dr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=j0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=j0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function j0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Dr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ti=new k,Ho=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Jh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix4(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyNormalMatrix(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.transformDirection(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){La("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){La("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ep(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):np(t,this.data.array)}},nd=new k,$g=new k,Kg=new We,_s=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nd.subVectors(n,e).cross($g.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kg.getNormalMatrix(t),s=this.coplanarPoint(nd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jg=0,Yi=class extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Lr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ed,this.blendDst=Td,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _s().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Go=class extends Yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},To,Ma=new k,Ao=new k,Ro=new k,Co=new Bt,wa=new Bt,sp=new fe,ul=new k,ba=new k,dl=new k,J0=new Bt,id=new Bt,Q0=new Bt,Ba=class extends ln{constructor(t=new Go){if(super(),this.isSprite=!0,this.type="Sprite",To===void 0){To=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fa(e,5);To.setIndex([0,1,2,0,2,3]),To.setAttribute("position",new Ho(n,3,0,!1)),To.setAttribute("uv",new Ho(n,2,3,!1))}this.geometry=To,this.material=t,this.center=new Bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ao.setFromMatrixScale(this.matrixWorld),sp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ro.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ao.multiplyScalar(-Ro.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;fl(ul.set(-.5,-.5,0),Ro,o,Ao,s,r),fl(ba.set(.5,-.5,0),Ro,o,Ao,s,r),fl(dl.set(.5,.5,0),Ro,o,Ao,s,r),J0.set(0,0),id.set(1,0),Q0.set(1,1);let a=t.ray.intersectTriangle(ul,ba,dl,!1,Ma);if(a===null&&(fl(ba.set(-.5,.5,0),Ro,o,Ao,s,r),id.set(0,1),a=t.ray.intersectTriangle(ul,dl,ba,!1,Ma),a===null))return;let c=t.ray.origin.distanceTo(Ma);c<t.near||c>t.far||e.push({distance:c,point:Ma.clone(),uv:ir.getInterpolation(Ma,ul,ba,dl,J0,id,Q0,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function fl(i,t,e,n,s,r){Co.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wa.x=r*Co.x-s*Co.y,wa.y=s*Co.x+r*Co.y):wa.copy(Co),i.copy(t),i.x+=wa.x,i.y+=wa.y,i.applyMatrix4(sp)}var nr=new k,sd=new k,pl=new k,ml=new k,Oa=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,nr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=nr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(nr.copy(this.origin).addScaledVector(this.direction,e),nr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sd.copy(t).add(e).multiplyScalar(.5),pl.copy(e).sub(t).normalize(),ml.copy(this.origin).sub(sd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(pl),a=ml.dot(this.direction),c=-ml.dot(pl),l=ml.lengthSq(),h=Math.abs(1-o*o),u,d,p,f;if(h>0)if(u=o*c-a,d=o*a-c,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=f?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sd).addScaledVector(pl,d),p}intersectSphere(t,e){if(t.radius<0)return null;nr.subVectors(t.center,this.origin);let n=nr.dot(this.direction),s=nr.dot(nr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,nr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,p=t.z-o.z,f=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,y=n.y-o.y,_=n.z-o.z,M=Math.abs(c),S=Math.abs(l),w=Math.abs(h),v,E,T,b,C,F,X,U,H,z,B,J;if(M>=S&&M>=w?(T=c,F=u,H=f,J=m,c>=0?(v=l,E=h,b=d,C=p,X=x,U=g,z=y,B=_):(v=h,E=l,b=p,C=d,X=g,U=x,z=_,B=y)):S>=w?(T=l,F=d,H=x,J=y,l>=0?(v=h,E=c,b=p,C=u,X=g,U=f,z=_,B=m):(v=c,E=h,b=u,C=p,X=f,U=g,z=m,B=_)):(T=h,F=p,H=g,J=_,h>=0?(v=c,E=l,b=u,C=d,X=f,U=x,z=m,B=y):(v=l,E=c,b=d,C=u,X=x,U=f,z=y,B=m)),T===0)return null;let W=v/T,Y=E/T,Z=1/T,ct=b-W*F,wt=C-Y*F,tt=X-W*H,bt=U-Y*H,Ot=z-W*J,Zt=B-Y*J,Nt=Ot*bt-Zt*tt,_t=ct*Zt-wt*Ot,yt=tt*wt-bt*ct;if(s){if(Nt<0||_t<0||yt<0)return null}else if((Nt<0||_t<0||yt<0)&&(Nt>0||_t>0||yt>0))return null;let ut=Nt+_t+yt;if(ut===0)return null;let Rt=Z*(Nt*F+_t*H+yt*J);return(ut>0?Rt<0:Rt>0)?null:this.at(Rt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fs,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tf=new fe,qr=new Oa,gl=new Er,ef=new k,xl=new k,vl=new k,yl=new k,rd=new k,_l=new k,nf=new k,Ml=new k,hn=class extends ln{constructor(t=new Ge,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_l.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(rd.fromBufferAttribute(u,t),o?_l.addScaledVector(rd,h):_l.addScaledVector(rd.sub(e),h))}e.add(_l)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),qr.copy(t.ray).recast(t.near),!(gl.containsPoint(qr.origin)===!1&&(qr.intersectSphere(gl,ef)===null||qr.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(r).invert(),qr.copy(t.ray).applyMatrix4(tf),!(n.boundingBox!==null&&qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let g=d[f],m=o[g.materialIndex],y=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,S=_;M<S;M+=3){let w=a.getX(M),v=a.getX(M+1),E=a.getX(M+2);s=wl(this,m,t,n,l,h,u,w,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),M=a.getX(g+2);s=wl(this,o,t,n,l,h,u,y,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let g=d[f],m=o[g.materialIndex],y=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,S=_;M<S;M+=3){let w=M,v=M+1,E=M+2;s=wl(this,m,t,n,l,h,u,w,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let y=g,_=g+1,M=g+2;s=wl(this,o,t,n,l,h,u,y,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Jg(i,t,e,n,s,r,o,a){let c;if(t.side===Zn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ls,a),c===null)return null;Ml.copy(a),Ml.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ml);return l<e.near||l>e.far?null:{distance:l,point:Ml.clone(),object:i}}function wl(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,xl),i.getVertexPosition(c,vl),i.getVertexPosition(l,yl);let h=Jg(i,t,e,n,xl,vl,yl,nf);if(h){let u=new k;ir.getBarycoord(nf,xl,vl,yl,u),s&&(h.uv=ir.getInterpolatedAttribute(s,a,c,l,u,new Bt)),r&&(h.uv1=ir.getInterpolatedAttribute(r,a,c,l,u,new Bt)),o&&(h.normal=ir.getInterpolatedAttribute(o,a,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new k,materialIndex:0};ir.getNormal(xl,vl,yl,d.normal),h.face=d,h.barycoord=u}return h}var Ms=class extends Ai{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Gn,h=Gn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vo=class extends An{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Po=new fe,sf=new fe,bl=[],rf=new ui,Qg=new fe,Sa=new hn,Ea=new Er,za=class extends hn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Po),rf.copy(t.boundingBox).applyMatrix4(Po),this.boundingBox.union(rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Er),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Po),Ea.copy(t.boundingSphere).applyMatrix4(Po),this.boundingSphere.union(Ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),t.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Po),sf.multiplyMatrices(n,Po),Sa.matrixWorld=sf,Sa.raycast(t,bl);for(let o=0,a=bl.length;o<a;o++){let c=bl[o];c.instanceId=r,c.object=this,e.push(c)}bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(s*this.count),s,this.count,vh,us));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yr=new Er,t1=new Bt(.5,.5),Sl=new k,Tr=class{constructor(t=new _s,e=new _s,n=new _s,s=new _s,r=new _s,o=new _s){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=os,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],x=r[9],g=r[10],m=r[11],y=r[12],_=r[13],M=r[14],S=r[15];if(s[0].setComponents(l-o,p-h,m-f,S-y).normalize(),s[1].setComponents(l+o,p+h,m+f,S+y).normalize(),s[2].setComponents(l+a,p+u,m+x,S+_).normalize(),s[3].setComponents(l-a,p-u,m-x,S-_).normalize(),n)s[4].setComponents(c,d,g,M).normalize(),s[5].setComponents(l-c,p-d,m-g,S-M).normalize();else if(s[4].setComponents(l-c,p-d,m-g,S-M).normalize(),e===os)s[5].setComponents(l+c,p+d,m+g,S+M).normalize();else if(e===Fo)s[5].setComponents(c,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(t){Yr.center.set(0,0,0);let e=t1.distanceTo(t.center);return Yr.radius=.7071067811865476+e,Yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sl.x=s.normal.x>0?t.max.x:t.min.x,Sl.y=s.normal.y>0?t.max.y:t.min.y,Sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},of=new fe,Xl=class i{constructor(){this.coordinateSystem=os,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Tr),n[s].setFromProjectionMatrix(of,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Tr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ka=class extends Ai{constructor(t=[],e=eo,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ha=class extends Ai{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class extends Ai{constructor(t,e,n=bs,s,r,o,a=Gn,c=Gn,l,h=rr,u=1){if(h!==rr&&h!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ga=class extends ws{constructor(t,e=bs,n=eo,s,r,o=Gn,a=Gn,c,l=rr){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends Ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zi=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2));function f(x,g,m,y,_,M,S,w,v,E,T){let b=M/v,C=S/E,F=M/2,X=S/2,U=w/2,H=v+1,z=E+1,B=0,J=0,W=new k;for(let Y=0;Y<z;Y++){let Z=Y*C-X;for(let ct=0;ct<H;ct++){let wt=ct*b-F;W[x]=wt*y,W[g]=Z*_,W[m]=U,l.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(ct/v),u.push(1-Y/E),B+=1}}for(let Y=0;Y<E;Y++)for(let Z=0;Z<v;Z++){let ct=d+Z+H*Y,wt=d+Z+H*(Y+1),tt=d+(Z+1)+H*(Y+1),bt=d+(Z+1)+H*Y;c.push(ct,wt,bt),c.push(wt,tt,bt),J+=6}a.addGroup(p,J,T),p+=J,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wa=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new k,h=new Bt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},or=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],g=n/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2));function y(){let M=new k,S=new k,w=0,v=(e-t)/n;for(let E=0;E<=r;E++){let T=[],b=E/r,C=b*(e-t)+t;for(let F=0;F<=s;F++){let X=F/s,U=X*c+a,H=Math.sin(U),z=Math.cos(U);S.x=C*H,S.y=-b*n+g,S.z=C*z,u.push(S.x,S.y,S.z),M.set(H,v,z).normalize(),d.push(M.x,M.y,M.z),p.push(X,1-b),T.push(f++)}x.push(T)}for(let E=0;E<s;E++)for(let T=0;T<r;T++){let b=x[T][E],C=x[T+1][E],F=x[T+1][E+1],X=x[T][E+1];(t>0||T!==0)&&(h.push(b,C,X),w+=3),(e>0||T!==r-1)&&(h.push(C,F,X),w+=3)}l.addGroup(m,w,0),m+=w}function _(M){let S=f,w=new Bt,v=new k,E=0,T=M===!0?t:e,b=M===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*b,0),d.push(0,b,0),p.push(.5,.5),f++;let C=f;for(let F=0;F<=s;F++){let U=F/s*c+a,H=Math.cos(U),z=Math.sin(U);v.x=T*z,v.y=g*b,v.z=T*H,u.push(v.x,v.y,v.z),d.push(0,b,0),w.x=H*.5+.5,w.y=z*.5*b+.5,p.push(w.x,w.y),f++}for(let F=0;F<s;F++){let X=S+F,U=C+F;M===!0?h.push(U,U+1,X):h.push(U+1,U,X),E+=3}l.addGroup(m,E,M===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Bt:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new fe;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(rn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(rn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Wo=class extends $i{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ql=class extends Wo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var af=new k,cf=new k,od=new zd,ad=new zd,cd=new zd,Pn=class extends $i{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(cf.subVectors(s[0],s[1]).add(s[0]),l=cf);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(af.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=af),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),g<1e-4&&(g=x),od.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,f,x,g),ad.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,f,x,g),cd.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,f,x,g)}else this.curveType==="catmullrom"&&(od.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ad.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),cd.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(od.calc(c),ad.calc(c),cd.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function e1(i,t){let e=1-i;return e*e*t}function n1(i,t){return 2*(1-i)*i*t}function i1(i,t){return i*i*t}function Aa(i,t,e,n){return e1(i,t)+n1(i,e)+i1(i,n)}function s1(i,t){let e=1-i;return e*e*e*t}function r1(i,t){let e=1-i;return 3*e*e*i*t}function o1(i,t){return 3*(1-i)*i*i*t}function a1(i,t){return i*i*i*t}function Ra(i,t,e,n,s){return s1(i,t)+r1(i,e)+o1(i,n)+a1(i,s)}var Xa=class extends $i{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ra(t,s.x,r.x,o.x,a.x),Ra(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yl=class extends $i{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ra(t,s.x,r.x,o.x,a.x),Ra(t,s.y,r.y,o.y,a.y),Ra(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends $i{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends $i{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends $i{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Aa(t,s.x,r.x,o.x),Aa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends $i{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Aa(t,s.x,r.x,o.x),Aa(t,s.y,r.y,o.y),Aa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends $i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(lf(a,c.x,l.x,h.x,u.x),lf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},$l=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Pn,CubicBezierCurve:Xa,CubicBezierCurve3:Yl,EllipseCurve:Wo,LineCurve:qa,LineCurve3:Zl,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:Za,SplineCurve:$a}),Kl=class extends $i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new $l[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},as=class extends Kl{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qa(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ya(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Xa(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s),new Bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $a(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Wo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ri=class extends as{constructor(t){super(t),this.uuid=Dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new as().fromJSON(s))}return this}};function c1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=f1(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let d=e;d<s;d+=e){let p=i[d],f=i[d+1];p<a&&(a=p),f<c&&(c=f),p>h&&(h=p),f>u&&(u=f)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ka(r,o,e,a,c,l,0),o}function rp(i,t,e,n,s){let r;if(s===S1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=hf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=hf(o/n|0,i[o],i[o+1],r);return r&&Xo(r,r.next)&&(Ja(r),r=r.next),r}function Kr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xo(e,e.next)||Un(e.prev,e,e.next)===0)){if(Ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ka(i,t,e,n,s,r,o){if(!i)return;!o&&r&&v1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?h1(i,n,s,r):l1(i)){t.push(c.i,i.i,l.i),Ja(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=u1(Kr(i),t),Ka(i,t,e,n,s,r,2)):o===2&&d1(i,t,e,n,s,r):Ka(Kr(i),t,e,n,s,r,1);break}}}function l1(i){let t=i.prev,e=i,n=i.next;if(Un(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Ta(s,a,r,c,o,l,f.x,f.y)&&Un(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function h1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Un(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,c,l),f=Math.min(h,u,d),x=Math.max(a,c,l),g=Math.max(h,u,d),m=pd(p,f,t,e,n),y=pd(x,g,t,e,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=m&&M&&M.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=g&&_!==s&&_!==o&&Ta(a,h,c,u,l,d,_.x,_.y)&&Un(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=x&&M.y>=f&&M.y<=g&&M!==s&&M!==o&&Ta(a,h,c,u,l,d,M.x,M.y)&&Un(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=g&&_!==s&&_!==o&&Ta(a,h,c,u,l,d,_.x,_.y)&&Un(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=x&&M.y>=f&&M.y<=g&&M!==s&&M!==o&&Ta(a,h,c,u,l,d,M.x,M.y)&&Un(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function u1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xo(n,s)&&ap(n,e,e.next,s)&&ja(n,s)&&ja(s,n)&&(t.push(n.i,e.i,s.i),Ja(e),Ja(e.next),e=i=s),e=e.next}while(e!==i);return Kr(e)}function d1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&M1(o,a)){let c=cp(o,a);o=Kr(o,o.next),c=Kr(c,c.next),Ka(o,t,e,n,s,r,0),Ka(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function f1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=rp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(_1(l))}s.sort(p1);for(let r=0;r<s.length;r++)e=m1(s[r],e);return e}function p1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function m1(i,t){let e=g1(i,t);if(!e)return t;let n=cp(e,i);return Kr(n,n.next),Kr(e,e.next)}function g1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Xo(i,e))return e;do{if(Xo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&op(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ja(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&x1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function x1(i,t){return Un(i.prev,i,t.prev)<0&&Un(t.next,i,i.next)<0}function v1(i,t,e,n){let s=i;do s.z===0&&(s.z=pd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,y1(s)}function y1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function pd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function _1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function op(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ta(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&op(i,t,e,n,s,r,o,a)}function M1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!w1(i,t)&&(ja(i,t)&&ja(t,i)&&b1(i,t)&&(Un(i.prev,i,t.prev)||Un(i,t.prev,t))||Xo(i,t)&&Un(i.prev,i,i.next)>0&&Un(t.prev,t,t.next)>0)}function Un(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xo(i,t){return i.x===t.x&&i.y===t.y}function ap(i,t,e,n){let s=Tl(Un(i,t,e)),r=Tl(Un(i,t,n)),o=Tl(Un(e,n,i)),a=Tl(Un(e,n,t));return!!(s!==r&&o!==a||s===0&&El(i,e,t)||r===0&&El(i,n,t)||o===0&&El(e,i,n)||a===0&&El(e,t,n))}function El(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tl(i){return i>0?1:i<0?-1:0}function w1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ap(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ja(i,t){return Un(i.prev,i,i.next)<0?Un(i,t,i.next)>=0&&Un(i,i.prev,t)>=0:Un(i,t,i.prev)<0||Un(i,i.next,t)<0}function b1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function cp(i,t){let e=md(i.i,i.x,i.y),n=md(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hf(i,t,e,n){let s=md(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function md(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gd=class{static triangulate(t,e,n=2){return c1(t,e,n)}},xi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];uf(t),df(n,t);let o=t.length;e.forEach(uf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,df(n,e[c]);let a=gd.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function uf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function df(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ar=class i extends Ge{constructor(t=new Ri([new Bt(.5,.5),new Bt(-.5,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:E1,_,M=!1,S,w,v,E;if(m){_=m.getSpacedPoints(h),M=!0,d=!1;let gt=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,gt),w=new k,v=new k,E=new k}d||(g=0,p=0,f=0,x=0);let T=a.extractPoints(l),b=T.shape,C=T.holes;if(!xi.isClockWise(b)){b=b.reverse();for(let gt=0,Pt=C.length;gt<Pt;gt++){let O=C[gt];xi.isClockWise(O)&&(C[gt]=O.reverse())}}function X(gt){let O=10000000000000001e-36,$=gt[0];for(let ot=1;ot<=gt.length;ot++){let Et=ot%gt.length,Lt=gt[Et],Ht=Lt.x-$.x,$t=Lt.y-$.y,le=Ht*Ht+$t*$t,q=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs($.x),Math.abs($.y)),be=O*q*q;if(le<=be){gt.splice(Et,1),ot--;continue}$=Lt}}X(b),C.forEach(X);let U=C.length,H=b;for(let gt=0;gt<U;gt++){let Pt=C[gt];b=b.concat(Pt)}function z(gt,Pt,O){return Pt||ze("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(Pt,O)}let B=b.length;function J(gt,Pt,O){let $,ot,Et,Lt=gt.x-Pt.x,Ht=gt.y-Pt.y,$t=O.x-gt.x,le=O.y-gt.y,q=Lt*Lt+Ht*Ht,be=Lt*le-Ht*$t;if(Math.abs(be)>Number.EPSILON){let Gt=Math.sqrt(q),me=Math.sqrt($t*$t+le*le),kt=Pt.x-Ht/Gt,Pe=Pt.y+Lt/Gt,oe=O.x-le/me,et=O.y+$t/me,L=((oe-kt)*le-(et-Pe)*$t)/(Lt*le-Ht*$t);$=kt+Lt*L-gt.x,ot=Pe+Ht*L-gt.y;let R=$*$+ot*ot;if(R<=2)return new Bt($,ot);Et=Math.sqrt(R/2)}else{let Gt=!1;Lt>Number.EPSILON?$t>Number.EPSILON&&(Gt=!0):Lt<-Number.EPSILON?$t<-Number.EPSILON&&(Gt=!0):Math.sign(Ht)===Math.sign(le)&&(Gt=!0),Gt?($=-Ht,ot=Lt,Et=Math.sqrt(q)):($=Lt,ot=Ht,Et=Math.sqrt(q/2))}return new Bt($/Et,ot/Et)}let W=[];for(let gt=0,Pt=H.length,O=Pt-1,$=gt+1;gt<Pt;gt++,O++,$++)O===Pt&&(O=0),$===Pt&&($=0),W[gt]=J(H[gt],H[O],H[$]);let Y=[],Z,ct=W.concat();for(let gt=0,Pt=U;gt<Pt;gt++){let O=C[gt];Z=[];for(let $=0,ot=O.length,Et=ot-1,Lt=$+1;$<ot;$++,Et++,Lt++)Et===ot&&(Et=0),Lt===ot&&(Lt=0),Z[$]=J(O[$],O[Et],O[Lt]);Y.push(Z),ct=ct.concat(Z)}let wt;if(g===0)wt=xi.triangulateShape(H,C);else{let gt=[],Pt=[];for(let O=0;O<g;O++){let $=O/g,ot=p*Math.cos($*Math.PI/2),Et=f*Math.sin($*Math.PI/2)+x;for(let Lt=0,Ht=H.length;Lt<Ht;Lt++){let $t=z(H[Lt],W[Lt],Et);_t($t.x,$t.y,-ot),$===0&&gt.push($t)}for(let Lt=0,Ht=U;Lt<Ht;Lt++){let $t=C[Lt];Z=Y[Lt];let le=[];for(let q=0,be=$t.length;q<be;q++){let Gt=z($t[q],Z[q],Et);_t(Gt.x,Gt.y,-ot),$===0&&le.push(Gt)}$===0&&Pt.push(le)}}wt=xi.triangulateShape(gt,Pt)}let tt=wt.length,bt=f+x;for(let gt=0;gt<B;gt++){let Pt=d?z(b[gt],ct[gt],bt):b[gt];M?(v.copy(S.normals[0]).multiplyScalar(Pt.x),w.copy(S.binormals[0]).multiplyScalar(Pt.y),E.copy(_[0]).add(v).add(w),_t(E.x,E.y,E.z)):_t(Pt.x,Pt.y,0)}for(let gt=1;gt<=h;gt++)for(let Pt=0;Pt<B;Pt++){let O=d?z(b[Pt],ct[Pt],bt):b[Pt];M?(v.copy(S.normals[gt]).multiplyScalar(O.x),w.copy(S.binormals[gt]).multiplyScalar(O.y),E.copy(_[gt]).add(v).add(w),_t(E.x,E.y,E.z)):_t(O.x,O.y,u/h*gt)}for(let gt=g-1;gt>=0;gt--){let Pt=gt/g,O=p*Math.cos(Pt*Math.PI/2),$=f*Math.sin(Pt*Math.PI/2)+x;for(let ot=0,Et=H.length;ot<Et;ot++){let Lt=z(H[ot],W[ot],$);_t(Lt.x,Lt.y,u+O)}for(let ot=0,Et=C.length;ot<Et;ot++){let Lt=C[ot];Z=Y[ot];for(let Ht=0,$t=Lt.length;Ht<$t;Ht++){let le=z(Lt[Ht],Z[Ht],$);M?_t(le.x,le.y+_[h-1].y,_[h-1].x+O):_t(le.x,le.y,u+O)}}}Ot(),Zt();function Ot(){let gt=s.length/3;if(d){let Pt=0,O=B*Pt;for(let $=0;$<tt;$++){let ot=wt[$];yt(ot[2]+O,ot[1]+O,ot[0]+O)}Pt=h+g*2,O=B*Pt;for(let $=0;$<tt;$++){let ot=wt[$];yt(ot[0]+O,ot[1]+O,ot[2]+O)}}else{for(let Pt=0;Pt<tt;Pt++){let O=wt[Pt];yt(O[2],O[1],O[0])}for(let Pt=0;Pt<tt;Pt++){let O=wt[Pt];yt(O[0]+B*h,O[1]+B*h,O[2]+B*h)}}n.addGroup(gt,s.length/3-gt,0)}function Zt(){let gt=s.length/3,Pt=0;Nt(H,Pt),Pt+=H.length;for(let O=0,$=C.length;O<$;O++){let ot=C[O];Nt(ot,Pt),Pt+=ot.length}n.addGroup(gt,s.length/3-gt,1)}function Nt(gt,Pt){let O=gt.length;for(;--O>=0;){let $=O,ot=O-1;ot<0&&(ot=gt.length-1);for(let Et=0,Lt=h+g*2;Et<Lt;Et++){let Ht=B*Et,$t=B*(Et+1),le=Pt+$+Ht,q=Pt+ot+Ht,be=Pt+ot+$t,Gt=Pt+$+$t;ut(le,q,be,Gt)}}}function _t(gt,Pt,O){c.push(gt),c.push(Pt),c.push(O)}function yt(gt,Pt,O){Rt(gt),Rt(Pt),Rt(O);let $=s.length/3,ot=y.generateTopUV(n,s,$-3,$-2,$-1);Vt(ot[0]),Vt(ot[1]),Vt(ot[2])}function ut(gt,Pt,O,$){Rt(gt),Rt(Pt),Rt($),Rt(Pt),Rt(O),Rt($);let ot=s.length/3,Et=y.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);Vt(Et[0]),Vt(Et[1]),Vt(Et[3]),Vt(Et[1]),Vt(Et[2]),Vt(Et[3])}function Rt(gt){s.push(c[gt*3+0]),s.push(c[gt*3+1]),s.push(c[gt*3+2])}function Vt(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return T1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $l[s.type]().fromJSON(s)),new i(n,t.options)}},E1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Bt(r,o),new Bt(a,c),new Bt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],f=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Bt(o,1-c),new Bt(l,1-u),new Bt(d,1-f),new Bt(x,1-m)]:[new Bt(a,1-c),new Bt(h,1-u),new Bt(p,1-f),new Bt(g,1-m)]}};function T1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ar=class i extends Ge{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=rn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new k,d=new Bt,p=new k,f=new k,x=new k,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-g,p.z=m*0,f.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(f)}for(let y=0;y<=e;y++){let _=n+y*h*s,M=Math.sin(_),S=Math.cos(_);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*M,u.y=t[w].y,u.z=t[w].x*S,o.push(u.x,u.y,u.z),d.x=y/e,d.y=w/(t.length-1),a.push(d.x,d.y);let v=c[3*w+0]*M,E=c[3*w+1],T=c[3*w+0]*S;l.push(v,E,T)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,S=M,w=M+t.length,v=M+t.length+1,E=M+1;r.push(S,w,E),r.push(v,E,w)}this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("uv",new we(a,2)),this.setAttribute("normal",new we(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Rr=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],f=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*d-o;for(let _=0;_<l;_++){let M=_*u-r;f.push(M,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,M=y+l*(m+1),S=y+1+l*(m+1),w=y+1+l*m;p.push(_,M,w),p.push(M,S,w)}this.setIndex(p),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Qa=class i extends Ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,p=new k,f=new Bt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,_=y,M=y+n+1,S=y+n+2,w=y+1;a.push(_,M,w),a.push(M,S,w)}}this.setIndex(a),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Xn=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new k,d=new k,p=[],f=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,M=o+_*a,S=t*Math.cos(M),w=Math.sqrt(t*t-S*S),v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let T=E/e,b=s+T*r;u.x=-w*Math.cos(b),u.y=S,u.z=w*Math.sin(b),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(T+v,1-_),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=h[m][y+1],M=h[m][y],S=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&p.push(_,M,w),(m!==n-1||c<Math.PI)&&p.push(M,S,w)}this.setIndex(p),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bs=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new k,p=new k,f=new k;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(t+e*Math.cos(g))*Math.cos(y),p.y=(t+e*Math.cos(g))*Math.sin(y),p.z=e*Math.sin(g),l.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,_=(s+1)*(x-1)+g,M=(s+1)*x+g;c.push(m,y,M),c.push(y,_,M)}this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var cs=class i extends Ge{constructor(t=new Za(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new Bt,h=new k,u=[],d=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){h=t.getPointAt(_/e,h);let M=o.normals[_],S=o.binormals[_];for(let w=0;w<=s;w++){let v=w/s*Math.PI*2,E=Math.sin(v),T=-Math.cos(v);c.x=T*M.x+E*S.x,c.y=T*M.y+E*S.y,c.z=T*M.z+E*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let M=1;M<=s;M++){let S=(s+1)*(_-1)+(M-1),w=(s+1)*_+(M-1),v=(s+1)*_+M,E=(s+1)*(_-1)+M;f.push(S,w,E),f.push(w,v,E)}}function y(){for(let _=0;_<=e;_++)for(let M=0;M<=s;M++)l.x=_/e,l.y=M/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new $l[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function no(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ff(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ff(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vi(i){let t={};for(let e=0;e<i.length;e++){let n=no(i[e]);for(let s in n)t[s]=n[s]}return t}function ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function A1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:an.workingColorSpace}var di={clone:no,merge:vi},R1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=no(t.uniforms),this.uniformsGroups=A1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qo=class extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fn=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bn=class extends Fn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Zr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Zr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var tc=class extends Yi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},ec=class extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fs,this.combine=uh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yo=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jl=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Io(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Al(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Cr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jl=class extends Cr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dd:r=t,a=2*e-n;break;case fd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dd:o=t,c=2*n-e;break;case fd:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),x=f*f,g=x*f,m=-d*g+2*d*x-d*f,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*f+1,_=(-1-p)*g+(1.5+p)*x+.5*f,M=p*g-p*x;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+y*o[l+S]+_*o[c+S]+M*o[u+S];return r}},Ql=class extends Cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},th=class extends Cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eh=class extends Cr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-e)/(s-e),x=1-f;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*f;return r}let d=a*2,p=t-1;for(let f=0;f!==a;++f){let x=o[l+f],g=o[c+f],m=p*d+f*2,y=u[m],_=u[m+1],M=t*d+f*2,S=h[M],w=h[M+1],v=I1(n,e,y,S,s);r[f]=lp(v,x,_,w,g)}return r}};function lp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function P1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function I1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=lp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=P1(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ki=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Io(e,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Io(t.times,Array),values:Io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Al(t.settings)&&(n.settings={inTangents:Io(t.settings.inTangents,Array),outTangents:Io(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case kl:e=this.InterpolantFactoryMethodLinear;break;case Pl:e=this.InterpolantFactoryMethodSmooth;break;case hd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return Pl;case this.InterpolantFactoryMethodBezier:return hd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Al(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Al(this.settings)&&(mf(this.settings.inTangents,t),mf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ze("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ng(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[p+f]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ki.prototype.ValueTypeName="";Ki.prototype.TimeBufferType=Float32Array;Ki.prototype.ValueBufferType=Float32Array;Ki.prototype.DefaultInterpolation=kl;var Pr=class extends Ki{constructor(t,e,n){super(t,e,n)}};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=Ca;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}};nh.prototype.ValueTypeName="color";var ih=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}};ih.prototype.ValueTypeName="number";var sh=class extends Cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)He.slerpFlat(r,0,o,l-a,o,l,c);return r}},nc=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sh(this.times,this.values,this.getValueSize(),t)}};nc.prototype.ValueTypeName="quaternion";nc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ir=class extends Ki{constructor(t,e,n){super(t,e,n)}};Ir.prototype.ValueTypeName="string";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=Ca;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}};rh.prototype.ValueTypeName="vector";var oh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hp=new oh,ah=class{constructor(t){this.manager=t!==void 0?t:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ah.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zo=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ic=class extends Zo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ld=new fe,gf=new k,xf=new k,sc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new xn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ld,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Fo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(ld)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rl=new k,Cl=new He,Ls=new k,rc=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=os,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rl,Cl,Ls),Ls.x===1&&Ls.y===1&&Ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,Ls.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Rl,Cl,Ls),Ls.x===1&&Ls.y===1&&Ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,Ls.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},br=new k,vf=new Bt,yf=new Bt,gi=class extends rc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ou*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hl*2*Math.atan(Math.tan(Ou*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(br.x,br.y).multiplyScalar(-t/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(br.x,br.y).multiplyScalar(-t/br.z)}getViewSize(t,e){return this.getViewBounds(t,vf,yf),e.subVectors(yf,vf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ou*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xd=class extends sc{constructor(){super(new gi(90,1,.5,500)),this.isPointLightShadow=!0}},oc=class extends Zo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},cr=class extends rc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vd=class extends sc{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends Zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new vd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Lo=-90,Do=1,$o=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gi(Lo,Do,t,e);s.layers=this.layers,this.add(s);let r=new gi(Lo,Do,t,e);r.layers=this.layers,this.add(r);let o=new gi(Lo,Do,t,e);o.layers=this.layers,this.add(o);let a=new gi(Lo,Do,t,e);a.layers=this.layers,this.add(a);let c=new gi(Lo,Do,t,e);c.layers=this.layers,this.add(c);let l=new gi(Lo,Do,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===os)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},ch=class extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ac=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=L1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function L1(){this._document.hidden===!1&&this.reset()}var Hd="\\[\\]\\.:\\/",D1=new RegExp("["+Hd+"]","g"),Gd="[^"+Hd+"]",N1="[^"+Hd.replace("\\.","")+"]",U1=/((?:WC+[\/:])*)/.source.replace("WC",Gd),F1=/(WCOD+)?/.source.replace("WCOD",N1),B1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gd),O1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gd),z1=new RegExp("^"+U1+F1+B1+O1+"$"),k1=["material","materials","bones","map"],yd=class{constructor(t,e,n){let s=n||Dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Dn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(D1,"")}static parseTrackName(t){let e=z1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dn.Composite=yd;Dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dn.prototype.GetterByBindingType=[Dn.prototype._getValue_direct,Dn.prototype._getValue_array,Dn.prototype._getValue_arrayElement,Dn.prototype._getValue_toArray];Dn.prototype.SetterByBindingTypeAndVersioning=[[Dn.prototype._setValue_direct,Dn.prototype._setValue_direct_setNeedsUpdate,Dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dn.prototype._setValue_array,Dn.prototype._setValue_array_setNeedsUpdate,Dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dn.prototype._setValue_arrayElement,Dn.prototype._setValue_arrayElement_setNeedsUpdate,Dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dn.prototype._setValue_fromArray,Dn.prototype._setValue_fromArray_setNeedsUpdate,Dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vb=new Float32Array(1);var _f=new fe,cc=class{constructor(t,e,n=0,s=1/0){this.ray=new Oa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ze("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _f.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(t,e=!0,n=[]){return _d(t,this,n,e),n.sort(Mf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_d(t[s],this,n,e);return n.sort(Mf),n}};function Mf(i,t){return i.distance-t.distance}function _d(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)_d(r[o],t,e,!0)}}var Zd=class Zd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Zd.prototype.isMatrix2=!0;var Md=Zd;function Vd(i,t,e,n){let s=H1(n);switch(e){case Ld:return i*t;case vh:return i*t/s.components*s.byteLength;case yh:return i*t/s.components*s.byteLength;case zs:return i*t*2/s.components*s.byteLength;case _h:return i*t*2/s.components*s.byteLength;case Dd:return i*t*3/s.components*s.byteLength;case ji:return i*t*4/s.components*s.byteLength;case Mh:return i*t*4/s.components*s.byteLength;case vc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _c:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bh:case Eh:return Math.max(i,16)*Math.max(t,8)/4;case wh:case Sh:return Math.max(i,8)*Math.max(t,8)/2;case Th:case Ah:case Ch:case Ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rh:case wc:case Ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qh:case Yh:case Zh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $h:case Kh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bc:case jh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H1(i){switch(i){case ii:case Rd:return{byteLength:1,components:1};case Jo:case Cd:case On:return{byteLength:2,components:1};case gh:case xh:return{byteLength:2,components:4};case bs:case mh:case us:return{byteLength:4,components:1};case Pd:case Id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Z1(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<u.length;p++){let f=u[d],x=u[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var $1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K1=`#ifdef USE_ALPHAHASH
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
#endif`,j1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ex=`#ifdef USE_AOMAP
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
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vx=`#define PI 3.141592653589793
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nx=`#ifdef USE_FOG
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
#endif`,Bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#include <lightprobes_pars_fragment>`,kx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`ToonMaterial material;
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sv=`#if defined( USE_POINTS_UV )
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
#endif`,rv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ov=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,av=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cv=`#if defined( USE_MORPHCOLORS )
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
#endif`,lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`#ifdef USE_MORPHTARGETS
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
#endif`,uv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xv=`#ifdef USE_NORMALMAP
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
#endif`,vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dv=`float getShadowMask() {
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
}`,Nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Fv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bv=`#ifdef USE_SKINNING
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
#endif`,Ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#ifdef USE_TRANSMISSION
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$v=`uniform sampler2D t2D;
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform float backgroundBlurriness;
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`#include <common>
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
}`,ey=`#if DEPTH_PACKING == 3200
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
}`,ny=`#define DISTANCE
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
}`,iy=`#define DISTANCE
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`uniform float scale;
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
}`,ay=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,ly=`uniform vec3 diffuse;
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
}`,hy=`#define LAMBERT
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
}`,uy=`#define LAMBERT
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
}`,dy=`#define MATCAP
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
}`,fy=`#define MATCAP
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
}`,py=`#define NORMAL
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
}`,my=`#define NORMAL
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
}`,gy=`#define PHONG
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
}`,xy=`#define PHONG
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
}`,vy=`#define STANDARD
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
}`,yy=`#define STANDARD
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
}`,_y=`#define TOON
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
}`,My=`#define TOON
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
}`,wy=`uniform float size;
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
}`,by=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,Ey=`uniform vec3 color;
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
}`,Ty=`uniform float rotation;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:$1,alphahash_pars_fragment:K1,alphamap_fragment:j1,alphamap_pars_fragment:J1,alphatest_fragment:Q1,alphatest_pars_fragment:tx,aomap_fragment:ex,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:sx,begin_vertex:rx,beginnormal_vertex:ox,bsdfs:ax,iridescence_fragment:cx,bumpmap_pars_fragment:lx,clipping_planes_fragment:hx,clipping_planes_pars_fragment:ux,clipping_planes_pars_vertex:dx,clipping_planes_vertex:fx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:xx,common:vx,defaultnormal_vertex:yx,displacementmap_pars_vertex:_x,displacementmap_vertex:Mx,emissivemap_fragment:wx,emissivemap_pars_fragment:bx,colorspace_fragment:Sx,colorspace_pars_fragment:Ex,envmap_fragment:Tx,envmap_common_pars_fragment:Ax,envmap_pars_fragment:Rx,envmap_pars_vertex:Cx,envmap_physical_pars_fragment:kx,envmap_vertex:Px,fog_vertex:Ix,fog_pars_vertex:Lx,fog_fragment:Dx,fog_pars_fragment:Nx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:Fx,lights_lambert_fragment:Bx,lights_lambert_pars_fragment:Ox,lights_pars_begin:zx,lights_toon_fragment:Hx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Vx,lights_phong_pars_fragment:Wx,lights_physical_fragment:Xx,lights_physical_pars_fragment:qx,lights_fragment_begin:Yx,lights_fragment_maps:Zx,lights_fragment_end:$x,lightprobes_pars_fragment:Kx,logdepthbuf_fragment:jx,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:tv,map_fragment:ev,map_pars_fragment:nv,map_particle_fragment:iv,map_particle_pars_fragment:sv,metalnessmap_fragment:rv,metalnessmap_pars_fragment:ov,morphinstance_vertex:av,morphcolor_vertex:cv,morphnormal_vertex:lv,morphtarget_pars_vertex:hv,morphtarget_vertex:uv,normal_fragment_begin:dv,normal_fragment_maps:fv,normal_pars_fragment:pv,normal_pars_vertex:mv,normal_vertex:gv,normalmap_pars_fragment:xv,clearcoat_normal_fragment_begin:vv,clearcoat_normal_fragment_maps:yv,clearcoat_pars_fragment:_v,iridescence_pars_fragment:Mv,opaque_fragment:wv,packing:bv,premultiplied_alpha_fragment:Sv,project_vertex:Ev,dithering_fragment:Tv,dithering_pars_fragment:Av,roughnessmap_fragment:Rv,roughnessmap_pars_fragment:Cv,shadowmap_pars_fragment:Pv,shadowmap_pars_vertex:Iv,shadowmap_vertex:Lv,shadowmask_pars_fragment:Dv,skinbase_vertex:Nv,skinning_pars_vertex:Uv,skinning_vertex:Fv,skinnormal_vertex:Bv,specularmap_fragment:Ov,specularmap_pars_fragment:zv,tonemapping_fragment:kv,tonemapping_pars_fragment:Hv,transmission_fragment:Gv,transmission_pars_fragment:Vv,uv_pars_fragment:Wv,uv_pars_vertex:Xv,uv_vertex:qv,worldpos_vertex:Yv,background_vert:Zv,background_frag:$v,backgroundCube_vert:Kv,backgroundCube_frag:jv,cube_vert:Jv,cube_frag:Qv,depth_vert:ty,depth_frag:ey,distance_vert:ny,distance_frag:iy,equirect_vert:sy,equirect_frag:ry,linedashed_vert:oy,linedashed_frag:ay,meshbasic_vert:cy,meshbasic_frag:ly,meshlambert_vert:hy,meshlambert_frag:uy,meshmatcap_vert:dy,meshmatcap_frag:fy,meshnormal_vert:py,meshnormal_frag:my,meshphong_vert:gy,meshphong_frag:xy,meshphysical_vert:vy,meshphysical_frag:yy,meshtoon_vert:_y,meshtoon_frag:My,points_vert:wy,points_frag:by,shadow_vert:Sy,shadow_frag:Ey,sprite_vert:Ty,sprite_frag:Ay},Me={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Hs={basic:{uniforms:vi([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:vi([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:vi([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:vi([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:vi([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Se(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:vi([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:vi([Me.points,Me.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:vi([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:vi([Me.common,Me.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:vi([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:vi([Me.sprite,Me.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:vi([Me.common,Me.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:vi([Me.lights,Me.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Hs.physical={uniforms:vi([Hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Qh={r:0,b:0,g:0},Ry=new fe,Dp=new We;Dp.set(-1,0,0,0,1,0,0,0,1);function Cy(i,t,e,n,s,r){let o=new Se(0),a=s===!0?0:1,c,l,h=null,u=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let M=y.backgroundBlurriness>0;_=t.get(_,M)}return _}function f(y){let _=!1,M=p(y);M===null?g(o,a):M&&M.isColor&&(g(M,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,_){let M=p(_);M&&M.isCubeTexture?(l===void 0&&(l=new hn(new Zi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:no(Hs.backgroundCube.uniforms),vertexShader:Hs.backgroundCube.vertexShader,fragmentShader:Hs.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(_.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Dp),l.material.toneMapped=an.getTransfer(M.colorSpace)!==gn,(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new hn(new Rr(2,2),new pn({name:"BackgroundMaterial",uniforms:no(Hs.background.uniforms),vertexShader:Hs.background.vertexShader,fragmentShader:Hs.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=an.getTransfer(M.colorSpace)!==gn,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,_){y.getRGB(Qh,kd(i)),e.buffers.color.setClear(Qh.r,Qh.g,Qh.b,_,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:f,addToRenderList:x,dispose:m}}function Py(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(C,F,X,U,H){let z=!1,B=u(C,U,X,F);r!==B&&(r=B,l(r.object)),z=p(C,U,X,H),z&&f(C,U,X,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(C,F,X,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,F,X,U){let H=U.wireframe===!0,z=n[F.id];z===void 0&&(z={},n[F.id]=z);let B=C.isInstancedMesh===!0?C.id:0,J=z[B];J===void 0&&(J={},z[B]=J);let W=J[X.id];W===void 0&&(W={},J[X.id]=W);let Y=W[H];return Y===void 0&&(Y=d(c()),W[H]=Y),Y}function d(C){let F=[],X=[],U=[];for(let H=0;H<e;H++)F[H]=0,X[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:U,object:C,attributes:{},index:null}}function p(C,F,X,U){let H=r.attributes,z=F.attributes,B=0,J=X.getAttributes();for(let W in J)if(J[W].location>=0){let Z=H[W],ct=z[W];if(ct===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(ct=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(ct=C.instanceColor)),Z===void 0||Z.attribute!==ct||ct&&Z.data!==ct.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function f(C,F,X,U){let H={},z=F.attributes,B=0,J=X.getAttributes();for(let W in J)if(J[W].location>=0){let Z=z[W];Z===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor));let ct={};ct.attribute=Z,Z&&Z.data&&(ct.data=Z.data),H[W]=ct,B++}r.attributes=H,r.attributesNum=B,r.index=U}function x(){let C=r.newAttributes;for(let F=0,X=C.length;F<X;F++)C[F]=0}function g(C){m(C,0)}function m(C,F){let X=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;X[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),H[C]!==F&&(i.vertexAttribDivisor(C,F),H[C]=F)}function y(){let C=r.newAttributes,F=r.enabledAttributes;for(let X=0,U=F.length;X<U;X++)F[X]!==C[X]&&(i.disableVertexAttribArray(X),F[X]=0)}function _(C,F,X,U,H,z,B){B===!0?i.vertexAttribIPointer(C,F,X,H,z):i.vertexAttribPointer(C,F,X,U,H,z)}function M(C,F,X,U){x();let H=U.attributes,z=X.getAttributes(),B=F.defaultAttributeValues;for(let J in z){let W=z[J];if(W.location>=0){let Y=H[J];if(Y===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),Y!==void 0){let Z=Y.normalized,ct=Y.itemSize,wt=t.get(Y);if(wt===void 0)continue;let tt=wt.buffer,bt=wt.type,Ot=wt.bytesPerElement,Zt=bt===i.INT||bt===i.UNSIGNED_INT||Y.gpuType===mh;if(Y.isInterleavedBufferAttribute){let Nt=Y.data,_t=Nt.isInterleavedBuffer===!0?Nt.stride:Nt.itemSize,yt=Y.offset;if(Nt.isInstancedInterleavedBuffer||Nt.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)m(W.location+ut,Nt.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let ut=0;ut<W.locationSize;ut++)g(W.location+ut);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let ut=0;ut<W.locationSize;ut++)_(W.location+ut,ct/W.locationSize,bt,Z,_t*Ot,(yt+ct/W.locationSize*ut)*Ot,Zt)}else{if(Y.isInstancedBufferAttribute){for(let Nt=0;Nt<W.locationSize;Nt++)m(W.location+Nt,Y.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Nt=0;Nt<W.locationSize;Nt++)g(W.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Nt=0;Nt<W.locationSize;Nt++)_(W.location+Nt,ct/W.locationSize,bt,Z,ct*Ot,ct/W.locationSize*Nt*Ot,Zt)}}else if(B!==void 0){let Z=B[J];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(W.location,Z);break;case 3:i.vertexAttrib3fv(W.location,Z);break;case 4:i.vertexAttrib4fv(W.location,Z);break;default:i.vertexAttrib1fv(W.location,Z)}}}}y()}function S(){T();for(let C in n){let F=n[C];for(let X in F){let U=F[X];for(let H in U){let z=U[H];for(let B in z)h(z[B].object),delete z[B];delete U[H]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let F=n[C.id];for(let X in F){let U=F[X];for(let H in U){let z=U[H];for(let B in z)h(z[B].object),delete z[B];delete U[H]}}delete n[C.id]}function v(C){for(let F in n){let X=n[F];for(let U in X){let H=X[U];if(H[C.id]===void 0)continue;let z=H[C.id];for(let B in z)h(z[B].object),delete z[B];delete H[C.id]}}}function E(C){for(let F in n){let X=n[F],U=C.isInstancedMesh===!0?C.id:0,H=X[U];if(H!==void 0){for(let z in H){let B=H[z];for(let J in B)h(B[J].object),delete B[J];delete H[z]}delete X[U],Object.keys(X).length===0&&delete n[F]}}}function T(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Iy(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ly(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ji&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let E=v===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ii&&v!==us&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,maxSamples:S,samples:w}}function Dy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _s,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||f===null||f.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,_=y*4,M=m.clippingState||null;c.value=M,M=h(f,d,_,p);for(let S=0;S!==_;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,f){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,f!==!0||g===null){let m=p+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,M=p;_!==x;++_,M+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Tc=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:no(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zn,blending:ni});r.uniforms.tEquirect.value=e;let o=new hn(s,r),a=e.minFilter;return e.minFilter===hr&&(e.minFilter=ei),new $o(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},up=256,Ny=3,Uy=20,Np=256,Up=16,Fy=3,By=new k,Oy=new Se,ea=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $o(1,10,null),this._boxMesh=new hn(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=By}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,f=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Oy));let g=new $o(n,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(up,tp(t))}_fromTexture(t,e){t.mapping===eo||t.mapping===jo?this._setSize(t.image.length===0?up:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dp(t,!1,!1),n=Math.log2(t)-Ny;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===eo||t.mapping===jo?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zy(),this._integrationMaterial=ky());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Up);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fy)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Np*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function dp(i,t,e){return new Tc(i,{minFilter:hr,generateMipmaps:t,type:On,colorSpace:$r,depthBuffer:e})}function Ac(i,t,e){return new pn({name:i,uniforms:t,vertexShader:je.cube_vert,fragmentShader:e,side:Zn,blending:ni,depthTest:!1,depthWrite:!1})}function zy(){return Ac("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Np}u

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
	`)}function ky(){return Ac("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Up}},`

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
	`)}function Hy(){return Ac("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uy}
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
	`)}function fp(){return Ac("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pp(){return Ac("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===dh||p===fh)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new Tc(f.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===dh||p===fh,x=p===eo||p===jo;if(f||x){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new ea(i)),g=f?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return f&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new ea(i)),g=f?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,p){return p===dh?d.mapping=eo:p===fh&&(d.mapping=jo),d}function c(d){let p=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function l(d){let p=d.target;p.removeEventListener("dispose",l);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Vy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zr("WebGLRenderer: "+n+" extension not supported."),s}}}function Wy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){c(f.target)}function c(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(f){let x=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?Ua:Na,M=new _(Math.ceil(y/3)*6,1),S=M.array;if(x!==null){let v=x.array;m=x.version;for(let E=0,T=0;E<y;E+=3){let b=v[E+0],C=v[E+1],F=v[E+2];S[T++]=b,S[T++]=C,S[T++]=C,S[T++]=F,S[T++]=F,S[T++]=b}}else{m=g.version;for(let v=0,E=0;v<y;v+=3){let T=v+0,b=v+1,C=v+2;S[E++]=T,S[E++]=b,S[E++]=b,S[E++]=C,S[E++]=C,S[E++]=T}}M.version=m;let w=r.get(f);w&&t.remove(w),r.set(f,M)}function d(f){let x=r.get(f);if(x){let g=f.index;g!==null&&x.version<g.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in s){let x=s[f].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function Xy(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let x=0;for(let g=0;g<p;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function qy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yy(i,t,e){let n=new WeakMap,s=new xn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let T=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;p===!0&&(_=1),f===!0&&(_=2),x===!0&&(_=3);let M=a.attributes.position.count*_,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*S*4*u),v=new Da(w,M,S,u);v.type=us,v.needsUpdate=!0;let E=_*4;for(let b=0;b<u;b++){let C=g[b],F=m[b],X=y[b],U=M*S*4*b;for(let H=0;H<C.count;H++){let z=H*E;p===!0&&(s.fromBufferAttribute(C,H),w[U+z+0]=s.x,w[U+z+1]=s.y,w[U+z+2]=s.z,w[U+z+3]=0),f===!0&&(s.fromBufferAttribute(F,H),w[U+z+4]=s.x,w[U+z+5]=s.y,w[U+z+6]=s.z,w[U+z+7]=0),x===!0&&(s.fromBufferAttribute(X,H),w[U+z+8]=s.x,w[U+z+9]=s.y,w[U+z+10]=s.z,w[U+z+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new Bt(M,S)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let f=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",f),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zy(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var $y={[uc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[fc]:"CINEON_TONE_MAPPING",[pc]:"ACES_FILMIC_TONE_MAPPING",[mc]:"AGX_TONE_MAPPING",[gc]:"NEUTRAL_TONE_MAPPING",[to]:"CUSTOM_TONE_MAPPING"};function Ky(i,t,e,n,s,r){let o=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ge;h.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new we([0,2,0,0,2,0],2));let u=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new hn(h,u),p=new cr(-1,1,1,-1,0,1),f=null,x=null,g=!1,m,y=null,_=[],M=!1;this.setSize=function(S,w){o.setSize(S,w),a!==null&&a.setSize(S,w),c!==null&&c.setSize(S,w);for(let v=0;v<_.length;v++){let E=_[v];E.setSize&&E.setSize(S,w)}},this.setEffects=function(S){_=S,M=_.length>0&&_[0].isRenderPass===!0;let w=o.width,v=o.height;_.length>0&&a===null&&(a=new Cn(w,v,{type:On,depthBuffer:!1,stencilBuffer:!1}),c=new Cn(w,v,{type:On,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&_.some(T=>T.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&l===null&&(l=new ws(w,v),r===!0&&(l.format=Ss,l.type=ur)),o.dispose(),o.depthTexture=E?l:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let T=0;T<_.length;T++){let b=_[T];b.setSize&&b.setSize(w,v),E&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(S,w){if(g||S.toneMapping===Os&&_.length===0)return!1;if(y=w,w!==null){let v=w.width,E=w.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return M===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Os,!0},this.hasRenderPass=function(){return M},this.end=function(S,w){S.toneMapping=m,g=!0;let v=o,E=a;for(let T=0;T<_.length;T++){let b=_[T];b.enabled!==!1&&(b.render(S,E,v,w),b.needsSwap!==!1&&(v=E,E=E===a?c:a))}if(f!==S.outputColorSpace||x!==S.toneMapping){f=S.outputColorSpace,x=S.toneMapping,u.defines={},an.getTransfer(f)===gn&&(u.defines.SRGB_TRANSFER="");let T=$y[x];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(y),S.render(d,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Fp=new Ai,Bp=new ws(1,1),Op=new Ga(1),zp=new Da,kp=new Wl,Hp=new ka,mp=[],gp=[],xp=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);function na(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mp[s];if(r===void 0&&(r=new Float32Array(s),mp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Kn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nu(i,t){let e=gp[t];e===void 0&&(e=new Int32Array(t),gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;i.uniform2fv(this.addr,t),Kn(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($n(e,t))return;i.uniform3fv(this.addr,t),Kn(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;i.uniform4fv(this.addr,t),Kn(e,t)}}function e_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Kn(e,t)}else{if($n(e,n))return;yp.set(n),i.uniformMatrix2fv(this.addr,!1,yp),Kn(e,n)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Kn(e,t)}else{if($n(e,n))return;vp.set(n),i.uniformMatrix3fv(this.addr,!1,vp),Kn(e,n)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Kn(e,t)}else{if($n(e,n))return;xp.set(n),i.uniformMatrix4fv(this.addr,!1,xp),Kn(e,n)}}function s_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;i.uniform2iv(this.addr,t),Kn(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($n(e,t))return;i.uniform3iv(this.addr,t),Kn(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;i.uniform4iv(this.addr,t),Kn(e,t)}}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;i.uniform2uiv(this.addr,t),Kn(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($n(e,t))return;i.uniform3uiv(this.addr,t),Kn(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;i.uniform4uiv(this.addr,t),Kn(e,t)}}function iu(i){return i.version===0&&(i.compareFunction=Fd,i.needsUpdate=!0),i}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=iu(Bp):r=Fp,e.setTexture2D(t||r,s)}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kp,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=iu(Op):r=Hp,e.setTextureCube(t||r,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zp,s)}function g_(i){switch(i){case 5126:return jy;case 35664:return Jy;case 35665:return Qy;case 35666:return t_;case 35674:return e_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return c_;case 36294:return l_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function x_(i,t){i.uniform1fv(this.addr,t)}function v_(i,t){let e=na(t,this.size,2);i.uniform2fv(this.addr,e)}function y_(i,t){let e=na(t,this.size,3);i.uniform3fv(this.addr,e)}function __(i,t){let e=na(t,this.size,4);i.uniform4fv(this.addr,e)}function M_(i,t){let e=na(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w_(i,t){let e=na(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b_(i,t){let e=na(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S_(i,t){i.uniform1iv(this.addr,t)}function E_(i,t){i.uniform2iv(this.addr,t)}function T_(i,t){i.uniform3iv(this.addr,t)}function A_(i,t){i.uniform4iv(this.addr,t)}function R_(i,t){i.uniform1uiv(this.addr,t)}function C_(i,t){i.uniform2uiv(this.addr,t)}function P_(i,t){i.uniform3uiv(this.addr,t)}function I_(i,t){i.uniform4uiv(this.addr,t)}function L_(i,t,e){let n=this.cache,s=t.length,r=nu(e,s);$n(n,r)||(i.uniform1iv(this.addr,r),Kn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=iu(Bp):o=Fp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function D_(i,t,e){let n=this.cache,s=t.length,r=nu(e,s);$n(n,r)||(i.uniform1iv(this.addr,r),Kn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kp,r[o])}function N_(i,t,e){let n=this.cache,s=t.length,r=nu(e,s);$n(n,r)||(i.uniform1iv(this.addr,r),Kn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=iu(Op):o=Hp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function U_(i,t,e){let n=this.cache,s=t.length,r=nu(e,s);$n(n,r)||(i.uniform1iv(this.addr,r),Kn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zp,r[o])}function F_(i){switch(i){case 5126:return x_;case 35664:return v_;case 35665:return y_;case 35666:return __;case 35674:return M_;case 35675:return w_;case 35676:return b_;case 5124:case 35670:return S_;case 35667:case 35671:return E_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}var jd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g_(e.type)}},Jd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}},Qd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},$d=/(\w+)(\])?(\[|\.)?/g;function _p(i,t){i.seq.push(t),i.map[t.id]=t}function B_(i,t,e){let n=i.name,s=n.length;for($d.lastIndex=0;;){let r=$d.exec(n),o=$d.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_p(e,l===void 0?new jd(a,i,t):new Jd(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Qd(a),_p(e,u)),e=u}}}var ta=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);B_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Mp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var O_=37297,z_=0;function k_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wp=new We;function H_(i){an._getMatrix(wp,an.workingColorSpace,i);let t=`mat3( ${wp.elements.map(e=>e.toFixed(4))} )`;switch(an.getTransfer(i)){case Pa:return[t,"LinearTransferOETF"];case gn:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+k_(i.getShaderSource(t),a)}else return r}function G_(i,t){let e=H_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V_={[uc]:"Linear",[dc]:"Reinhard",[fc]:"Cineon",[pc]:"ACESFilmic",[mc]:"AgX",[gc]:"Neutral",[to]:"Custom"};function W_(i,t){let e=V_[t];return e===void 0?(ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tu=new k;function X_(){an.getLuminanceCoefficients(tu);let i=tu.x.toFixed(4),t=tu.y.toFixed(4),e=tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ec).join(`
`)}function Y_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ec(i){return i!==""}function Sp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function t0(i){return i.replace($_,K_)}function K_(i,t){let e=je[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return t0(e)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(i){return i.replace(j_,J_)}function J_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ap(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Q_={[Jr]:"SHADOWMAP_TYPE_PCF",[Ko]:"SHADOWMAP_TYPE_VSM"};function tM(i){return Q_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eM={[jo]:"ENVMAP_MODE_REFRACTION"};function nM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":eM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iM={[uh]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function sM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iM[i.combine]||"ENVMAP_BLENDING_NONE"}function rM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=tM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nM(e),u=sM(e),d=q_(e),p=Y_(r),f=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ec).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ec).join(`
`),g.length>0&&(g+=`
`)):(x=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ec).join(`
`),g=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Os?"#define TONE_MAPPING":"",e.toneMapping!==Os?je.tonemapping_pars_fragment:"",e.toneMapping!==Os?W_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),X_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ec).join(`
`)),o=t0(o),o=Sp(o,e),o=Ep(o,e),a=t0(a),a=Sp(a,e),a=Ep(a,e),o=Tp(o),a=Tp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+o,_=m+g+a,M=Mp(s,s.VERTEX_SHADER,y),S=Mp(s,s.FRAGMENT_SHADER,_);s.attachShader(f,M),s.attachShader(f,S),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function w(b){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(f)||"",F=s.getShaderInfoLog(M)||"",X=s.getShaderInfoLog(S)||"",U=C.trim(),H=F.trim(),z=X.trim(),B=!0,J=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,M,S);else{let W=bp(s,M,"vertex"),Y=bp(s,S,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+W+`
`+Y)}else U!==""?ke("WebGLProgram: Program Info Log:",U):(H===""||z==="")&&(J=!1);J&&(b.diagnostics={runnable:B,programLog:U,vertexShader:{log:H,prefix:x},fragmentShader:{log:z,prefix:g}})}s.deleteShader(M),s.deleteShader(S),v=new ta(s,f),E=Z_(s,f)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(f,O_)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z_++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=S,this}var oM=0,e0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new n0(t),e.set(t,n)),n}},n0=class{constructor(t){this.id=oM++,this.code=t,this.usedTimes=0}};function aM(i){return i===zs||i===wc||i===bc}function cM(i,t,e,n,s,r){let o=new zo,a=new e0,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function f(v,E,T,b,C,F){let X=b.fog,U=C.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?b.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||H,z),J=d[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&ke("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Z=Y!==void 0?Y.length:0,ct=0;U.morphAttributes.position!==void 0&&(ct=1),U.morphAttributes.normal!==void 0&&(ct=2),U.morphAttributes.color!==void 0&&(ct=3);let wt,tt,bt,Ot;if(J){let qt=Hs[J];wt=qt.vertexShader,tt=qt.fragmentShader}else{wt=v.vertexShader,tt=v.fragmentShader;let qt=a.getVertexShaderStage(v),Be=a.getFragmentShaderStage(v);a.update(v,qt,Be),bt=qt.id,Ot=Be.id}let Zt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),_t=C.isInstancedMesh===!0,yt=C.isBatchedMesh===!0,ut=!!v.map,Rt=!!v.matcap,Vt=!!B,gt=Vt&&B.isPMREMTexture===!0,Pt=!!v.aoMap,O=!!v.lightMap,$=!!v.bumpMap&&v.wireframe===!1,ot=!!v.normalMap,Et=!!v.displacementMap,Lt=!!v.emissiveMap,Ht=!!v.metalnessMap,$t=!!v.roughnessMap,le=v.anisotropy>0,q=v.clearcoat>0,be=v.diffuseRoughness>0,Gt=v.dispersion>0,me=v.retroreflectivity>0,kt=v.iridescence>0,Pe=v.sheen>0,oe=v.transmission>0,et=le&&!!v.anisotropyMap,L=q&&!!v.clearcoatMap,R=q&&!!v.clearcoatNormalMap,it=q&&!!v.clearcoatRoughnessMap,At=be&&!!v.diffuseRoughnessMap,vt=kt&&!!v.iridescenceMap,Wt=kt&&!!v.iridescenceThicknessMap,zt=Pe&&!!v.sheenColorMap,St=Pe&&!!v.sheenRoughnessMap,Tt=!!v.specularMap,re=!!v.specularColorMap,K=!!v.specularIntensityMap,Ut=oe&&!!v.transmissionMap,Ct=oe&&!!v.thicknessMap,ue=!!v.gradientMap,Xt=!!v.alphaMap,Yt=v.alphaTest>0,_e=!!v.alphaHash,Re=!!v.extensions,xt=Os;v.toneMapped&&(Zt===null||Zt.isXRRenderTarget===!0)&&(xt=i.toneMapping);let de=gt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ae={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:wt,fragmentShader:tt,defines:v.defines,customVertexShaderID:bt,customFragmentShaderID:Ot,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:yt,batchingColor:yt&&C._colorsTexture!==null,instancing:_t,instancingColor:_t&&C.instanceColor!==null,instancingMorph:_t&&C.morphTexture!==null,outputColorSpace:Zt===null?i.outputColorSpace:Zt.isXRRenderTarget===!0?Zt.texture.colorSpace:an.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ut,matcap:Rt,envMap:Vt,envMapMode:Vt&&B.mapping,envMapPMREM:gt,envMapMaxLod:gt?de.length-1:null,envMapSize:gt?de[0].width:null,aoMap:Pt,lightMap:O,bumpMap:$,normalMap:ot,displacementMap:Et,emissiveMap:Lt,normalMapObjectSpace:ot&&v.normalMapType===Vf,normalMapTangentSpace:ot&&v.normalMapType===Qo,packedNormalMap:ot&&v.normalMapType===Qo&&aM(v.normalMap.format),metalnessMap:Ht,roughnessMap:$t,anisotropy:le,anisotropyMap:et,clearcoat:q,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:it,diffuseRoughness:be,diffuseRoughnessMap:At,dispersion:Gt,retroreflection:me,iridescence:kt,iridescenceMap:vt,iridescenceThicknessMap:Wt,sheen:Pe,sheenColorMap:zt,sheenRoughnessMap:St,specularMap:Tt,specularColorMap:re,specularIntensityMap:K,transmission:oe,transmissionMap:Ut,thicknessMap:Ct,gradientMap:ue,opaque:v.transparent===!1&&v.blending===Lr&&v.alphaToCoverage===!1,alphaMap:Xt,alphaTest:Yt,alphaHash:_e,combine:v.combine,mapUv:ut&&p(v.map.channel),aoMapUv:Pt&&p(v.aoMap.channel),lightMapUv:O&&p(v.lightMap.channel),bumpMapUv:$&&p(v.bumpMap.channel),normalMapUv:ot&&p(v.normalMap.channel),displacementMapUv:Et&&p(v.displacementMap.channel),emissiveMapUv:Lt&&p(v.emissiveMap.channel),metalnessMapUv:Ht&&p(v.metalnessMap.channel),roughnessMapUv:$t&&p(v.roughnessMap.channel),anisotropyMapUv:et&&p(v.anisotropyMap.channel),clearcoatMapUv:L&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:St&&p(v.sheenRoughnessMap.channel),specularMapUv:Tt&&p(v.specularMap.channel),specularColorMapUv:re&&p(v.specularColorMap.channel),specularIntensityMapUv:K&&p(v.specularIntensityMap.channel),transmissionMapUv:Ut&&p(v.transmissionMap.channel),thicknessMapUv:Ct&&p(v.thicknessMap.channel),alphaMapUv:Xt&&p(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ot||le),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(ut||Xt),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&ot===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Nt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ct,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:F.filter(qt=>qt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:ut&&v.map.isVideoTexture===!0&&an.getTransfer(v.map.colorSpace)===gn,decodeVideoTextureEmissive:Lt&&v.emissiveMap.isVideoTexture===!0&&an.getTransfer(v.emissiveMap.colorSpace)===gn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===wn,flipSided:v.side===Zn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Re&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&v.extensions.multiDraw===!0||yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function x(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)E.push(T),E.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(g(E,v),m(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function g(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function m(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let E=d[v.type],T;if(E){let b=Hs[E];T=di.clone(b.uniforms)}else T=v.uniforms;return T}function _(v,E){let T=h.get(E);return T!==void 0?++T.usedTimes:(T=new rM(i,E,v,s),l.push(T),h.set(E,T)),T}function M(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function w(){a.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:w}}function lM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,x,g,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=f,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}function c(d,p,f,x,g,m,y){y.reversedDepth===!0&&(g=-g);let _=a(d,p,f,x,g,m);f.transmission>0?n.push(_):f.transparent===!0?s.push(_):e.push(_)}function l(d,p,f,x,g,m){let y=a(d,p,f,x,g,m);f.transmission>0?n.unshift(y):f.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,p){e.length>1&&e.sort(d||hM),n.length>1&&n.sort(p||Rp),s.length>1&&s.sort(p||Rp)}function u(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function uM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Cp,i.set(n,[o])):s>=r.length?(o=new Cp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Se};break;case"SpotLight":e={position:new k,direction:new k,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function fM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var pM=0;function mM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gM(i){let t=new dM,e=fM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new fe,o=new fe;function a(l){let h=0,u=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,f=0,x=0,g=0,m=0,y=0,_=0,M=0,S=0,w=0,v=0,E=0,T=0,b=0;l.sort(mM);for(let F=0,X=l.length;F<X;F++){let U=l[F],H=U.color,z=U.intensity,B=U.distance,J=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===zs?J=U.shadow.map.texture:J=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=H.r*z,u+=H.g*z,d+=H.b*z;else if(U.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(U.sh.coefficients[W],z);b++}else if(U.isSunLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,Z=e.get(U);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[f]=Z,n.sunShadowMap[f]=J;let ct=Y.getViewportCount();for(let wt=0;wt<ct;wt++)n.sunShadowMatrix[x+wt]=Y.getMatrix(wt),n.sunShadowCascade[x+wt]=Y._cascadeData[wt];x+=ct,f++}n.sun[p]=W,p++}else if(U.isDirectionalLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,Z=e.get(U);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=J,n.directionalShadowMatrix[g]=U.shadow.matrix,S++}n.directional[g]=W,g++}else if(U.isSpotLight){let W=t.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(H).multiplyScalar(z),W.distance=B,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,n.spot[y]=W;let Y=U.shadow;if(U.map&&(n.spotLightMap[E]=U.map,E++,Y.updateMatrices(U),U.castShadow&&T++),n.spotLightMatrix[y]=Y.matrix,U.castShadow){let Z=e.get(U);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=J,v++}y++}else if(U.isRectAreaLight){let W=t.get(U);W.color.copy(H).multiplyScalar(z),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),n.rectArea[_]=W,_++}else if(U.isPointLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){let Y=U.shadow,Z=e.get(U);Z.shadowIntensity=Y.intensity,Z.shadowBias=Y.bias,Z.shadowNormalBias=Y.normalBias,Z.shadowRadius=Y.radius,Z.shadowMapSize=Y.mapSize,Z.shadowCameraNear=Y.camera.near,Z.shadowCameraFar=Y.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=U.shadow.matrix,w++}n.point[m]=W,m++}else if(U.isHemisphereLight){let W=t.get(U);W.skyColor.copy(U.color).multiplyScalar(z),W.groundColor.copy(U.groundColor).multiplyScalar(z),n.hemi[M]=W,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==y||C.rectAreaLength!==_||C.hemiLength!==M||C.numSunShadows!==f||C.numDirectionalShadows!==S||C.numPointShadows!==w||C.numSpotShadows!==v||C.numSpotMaps!==E||C.numLightProbes!==b)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=_,n.point.length=m,n.hemi.length=M,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,C.sunLength=p,C.directionalLength=g,C.pointLength=m,C.spotLength=y,C.rectAreaLength=_,C.hemiLength=M,C.numSunShadows=f,C.numDirectionalShadows=S,C.numPointShadows=w,C.numSpotShadows=v,C.numSpotMaps=E,C.numLightProbes=b,n.version=pM++)}function c(l,h){let u=0,d=0,p=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,_=l.length;y<_;y++){let M=l[y];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(M.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Pp(i){let t=new gM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function xM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Pp(i),t.set(s,[a])):r>=o.length?(a=new Pp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var vM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yM=`uniform sampler2D shadow_pass;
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
}`,_M=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],MM=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Ip=new fe,Sc=new k,Kd=new k;function wM(i,t,e){let n=new Tr,s=new Bt,r=new Bt,o=new xn,a=new Yo,c=new jl,l={},h=e.maxTextureSize,u={[ls]:Zn,[Zn]:ls,[wn]:wn},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:vM,fragmentShader:yM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Ge;f.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new hn(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let m=this.type;this.render=function(w,v,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Sf&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let T=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ni),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let X=m!==this.type;X&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(H=>H.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,H=w.length;U<H;U++){let z=w[U],B=z.shadow;if(B===void 0){ke("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let J=B.getFrameExtents();s.multiply(J),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||X===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ko){if(z.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Cn(s.x,s.y,{format:zs,type:On,minFilter:ei,magFilter:ei,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new ws(s.x,s.y,us),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=rr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Gn,B.map.depthTexture.magFilter=Gn}else z.isPointLight?(B.map=new Tc(s.x),B.map.depthTexture=new Ga(s.x,bs)):(B.map=new Cn(s.x,s.y),B.map.depthTexture=new ws(s.x,s.y,bs)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=rr,this.type===Jr?(B.map.depthTexture.compareFunction=W?Ud:Nd,B.map.depthTexture.minFilter=ei,B.map.depthTexture.magFilter=ei):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Gn,B.map.depthTexture.magFilter=Gn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();z.isPointLight!==!0&&B.updateMatrices(z,E);let Z=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let ct=0;ct<Y;ct++){let wt=B.getCamera(ct);if(z.isPointLight){let tt=B.camera,bt=B.matrix,Ot=z.distance||tt.far;Ot!==tt.far&&(tt.far=Ot,tt.updateProjectionMatrix()),Sc.setFromMatrixPosition(z.matrixWorld),tt.position.copy(Sc),Kd.copy(tt.position),Kd.add(_M[ct]),tt.up.copy(MM[ct]),tt.lookAt(Kd),tt.updateMatrixWorld(),bt.makeTranslation(-Sc.x,-Sc.y,-Sc.z),Ip.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ip,tt.coordinateSystem,tt.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ct),i.clear();else{ct===0&&(i.setRenderTarget(B.map),i.clear());let tt=B.getViewport(ct);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),F.viewport(o)}n=B.getFrustum(ct),M(v,E,wt,z,Z,this.type)}B.isPointLightShadow!==!0&&this.type===Ko&&y(B,E),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,b,C)};function y(w,v){let E=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Cn(s.x,s.y,{format:zs,type:On}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,E,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,E,p,x,null)}function _(w,v,E,T){let b=null,C=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)b=C;else if(b=E.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=b.uuid,X=v.uuid,U=l[F];U===void 0&&(U={},l[F]=U);let H=U[X];H===void 0&&(H=b.clone(),U[X]=H,v.addEventListener("dispose",S)),b=H}if(b.visible=v.visible,b.wireframe=v.wireframe,T===Ko?b.side=v.shadowSide!==null?v.shadowSide:v.side:b.side=v.shadowSide!==null?v.shadowSide:u[v.side],b.alphaMap=v.alphaMap,b.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,b.map=v.map,b.clipShadows=v.clipShadows,b.clippingPlanes=v.clippingPlanes,b.clipIntersection=v.clipIntersection,b.displacementMap=v.displacementMap,b.displacementScale=v.displacementScale,b.displacementBias=v.displacementBias,b.wireframeLinewidth=v.wireframeLinewidth,b.linewidth=v.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=i.properties.get(b);F.light=E}return b}function M(w,v,E,T,b,C){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Ko)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let U=t.update(w),H=w.material;if(Array.isArray(H)){let z=U.groups;for(let B=0,J=z.length;B<J;B++){let W=z[B],Y=H[W.materialIndex];if(Y&&Y.visible){let Z=_(w,Y,T,C);w.onBeforeShadow(i,w,v,E,U,Z,W),i.renderBufferDirect(E,null,U,Z,w,W),w.onAfterShadow(i,w,v,E,U,Z,W)}}}else if(H.visible){let z=_(w,H,T,C);w.onBeforeShadow(i,w,v,E,U,z,null),i.renderBufferDirect(E,null,U,z,w,null),w.onAfterShadow(i,w,v,E,U,z,null)}}let X=w.children;for(let U=0,H=X.length;U<H;U++)M(X[U],v,E,T,b,C)}function S(w){w.target.removeEventListener("dispose",S);for(let E in l){let T=l[E],b=w.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}function bM(i,t){function e(){let K=!1,Ut=new xn,Ct=null,ue=new xn(0,0,0,0);return{setMask:function(Xt){Ct!==Xt&&!K&&(i.colorMask(Xt,Xt,Xt,Xt),Ct=Xt)},setLocked:function(Xt){K=Xt},setClear:function(Xt,Yt,_e,Re,xt){xt===!0&&(Xt*=Re,Yt*=Re,_e*=Re),Ut.set(Xt,Yt,_e,Re),ue.equals(Ut)===!1&&(i.clearColor(Xt,Yt,_e,Re),ue.copy(Ut))},reset:function(){K=!1,Ct=null,ue.set(-1,0,0,0)}}}function n(){let K=!1,Ut=!1,Ct=null,ue=null,Xt=null;return{setReversed:function(Yt){if(Ut!==Yt){let _e=t.get("EXT_clip_control");Yt?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),Ut=Yt;let Re=Xt;Xt=null,this.setClear(Re)}},getReversed:function(){return Ut},setTest:function(Yt){Yt?Nt(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(Yt){Ct!==Yt&&!K&&(i.depthMask(Yt),Ct=Yt)},setFunc:function(Yt){if(Ut&&(Yt=Qf[Yt]),ue!==Yt){switch(Yt){case Ll:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case Uo:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case Fl:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case Ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Yt}},setLocked:function(Yt){K=Yt},setClear:function(Yt){Xt!==Yt&&(Xt=Yt,Ut&&(Yt=1-Yt),i.clearDepth(Yt))},reset:function(){K=!1,Ct=null,ue=null,Xt=null,Ut=!1}}}function s(){let K=!1,Ut=null,Ct=null,ue=null,Xt=null,Yt=null,_e=null,Re=null,xt=null;return{setTest:function(de){K||(de?Nt(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(de){Ut!==de&&!K&&(i.stencilMask(de),Ut=de)},setFunc:function(de,Ae,qt){(Ct!==de||ue!==Ae||Xt!==qt)&&(i.stencilFunc(de,Ae,qt),Ct=de,ue=Ae,Xt=qt)},setOp:function(de,Ae,qt){(Yt!==de||_e!==Ae||Re!==qt)&&(i.stencilOp(de,Ae,qt),Yt=de,_e=Ae,Re=qt)},setLocked:function(de){K=de},setClear:function(de){xt!==de&&(i.clearStencil(de),xt=de)},reset:function(){K=!1,Ut=null,Ct=null,ue=null,Xt=null,Yt=null,_e=null,Re=null,xt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],x=null,g=!1,m=null,y=null,_=null,M=null,S=null,w=null,v=null,E=new Se(0,0,0),T=0,b=!1,C=null,F=null,X=null,U=null,H=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=J>=2);let Y=null,Z={},ct=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),tt=new xn().fromArray(ct),bt=new xn().fromArray(wt);function Ot(K,Ut,Ct,ue){let Xt=new Uint8Array(4),Yt=i.createTexture();i.bindTexture(K,Yt),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<Ct;_e++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Xt):i.texImage2D(Ut+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Xt);return Yt}let Zt={};Zt[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Zt[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Zt[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Zt[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Nt(i.DEPTH_TEST),o.setFunc(Uo),$(!1),ot(wd),Nt(i.CULL_FACE),Pt(ni);function Nt(K){h[K]!==!0&&(i.enable(K),h[K]=!0)}function _t(K){h[K]!==!1&&(i.disable(K),h[K]=!1)}function yt(K,Ut){return d[K]!==Ut?(i.bindFramebuffer(K,Ut),d[K]=Ut,K===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ut),K===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ut),!0):!1}function ut(K,Ut){let Ct=f,ue=!1;if(K){Ct=p.get(Ut),Ct===void 0&&(Ct=[],p.set(Ut,Ct));let Xt=K.textures;if(Ct.length!==Xt.length||Ct[0]!==i.COLOR_ATTACHMENT0){for(let Yt=0,_e=Xt.length;Yt<_e;Yt++)Ct[Yt]=i.COLOR_ATTACHMENT0+Yt;Ct.length=Xt.length,ue=!0}}else Ct[0]!==i.BACK&&(Ct[0]=i.BACK,ue=!0);ue&&i.drawBuffers(Ct)}function Rt(K){return x!==K?(i.useProgram(K),x=K,!0):!1}let Vt={[hs]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};Vt[Af]=i.MIN,Vt[Rf]=i.MAX;let gt={[Qr]:i.ZERO,[Cf]:i.ONE,[Pf]:i.SRC_COLOR,[Ed]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[hc]:i.DST_COLOR,[lc]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[Td]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Uf]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[Of]:i.ONE_MINUS_CONSTANT_ALPHA};function Pt(K,Ut,Ct,ue,Xt,Yt,_e,Re,xt,de){if(K===ni){g===!0&&(_t(i.BLEND),g=!1);return}if(g===!1&&(Nt(i.BLEND),g=!0),K!==hh){if(K!==m||de!==b){if((y!==hs||S!==hs)&&(i.blendEquation(i.FUNC_ADD),y=hs,S=hs),de)switch(K){case Lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lr:i.blendFunc(i.ONE,i.ONE);break;case bd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",K);break}else switch(K){case Lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bd:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sd:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",K);break}_=null,M=null,w=null,v=null,E.set(0,0,0),T=0,m=K,b=de}return}Xt=Xt||Ut,Yt=Yt||Ct,_e=_e||ue,(Ut!==y||Xt!==S)&&(i.blendEquationSeparate(Vt[Ut],Vt[Xt]),y=Ut,S=Xt),(Ct!==_||ue!==M||Yt!==w||_e!==v)&&(i.blendFuncSeparate(gt[Ct],gt[ue],gt[Yt],gt[_e]),_=Ct,M=ue,w=Yt,v=_e),(Re.equals(E)===!1||xt!==T)&&(i.blendColor(Re.r,Re.g,Re.b,xt),E.copy(Re),T=xt),m=K,b=!1}function O(K,Ut){K.side===wn?_t(i.CULL_FACE):Nt(i.CULL_FACE);let Ct=K.side===Zn;Ut&&(Ct=!Ct),$(Ct),K.blending===Lr&&K.transparent===!1?Pt(ni):Pt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),r.setMask(K.colorWrite);let ue=K.stencilWrite;a.setTest(ue),ue&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Lt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?Nt(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(K){C!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),C=K)}function ot(K){K!==wf?(Nt(i.CULL_FACE),K!==F&&(K===wd?i.cullFace(i.BACK):K===bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),F=K}function Et(K){K!==X&&(B&&i.lineWidth(K),X=K)}function Lt(K,Ut,Ct){K?(Nt(i.POLYGON_OFFSET_FILL),(U!==Ut||H!==Ct)&&(U=Ut,H=Ct,o.getReversed()&&(Ut=-Ut,Ct=-Ct),i.polygonOffset(Ut,Ct))):_t(i.POLYGON_OFFSET_FILL)}function Ht(K){K?Nt(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function $t(K){K===void 0&&(K=i.TEXTURE0+z-1),Y!==K&&(i.activeTexture(K),Y=K)}function le(K,Ut,Ct){Ct===void 0&&(Y===null?Ct=i.TEXTURE0+z-1:Ct=Y);let ue=Z[Ct];ue===void 0&&(ue={type:void 0,texture:void 0},Z[Ct]=ue),(ue.type!==K||ue.texture!==Ut)&&(Y!==Ct&&(i.activeTexture(Ct),Y=Ct),i.bindTexture(K,Ut||Zt[K]),ue.type=K,ue.texture=Ut)}function q(){let K=Z[Y];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(K){ze("WebGLState:",K)}}function Gt(){try{i.compressedTexImage3D(...arguments)}catch(K){ze("WebGLState:",K)}}function me(){try{i.texSubImage2D(...arguments)}catch(K){ze("WebGLState:",K)}}function kt(){try{i.texSubImage3D(...arguments)}catch(K){ze("WebGLState:",K)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(K){ze("WebGLState:",K)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(K){ze("WebGLState:",K)}}function et(){try{i.texStorage2D(...arguments)}catch(K){ze("WebGLState:",K)}}function L(){try{i.texStorage3D(...arguments)}catch(K){ze("WebGLState:",K)}}function R(){try{i.texImage2D(...arguments)}catch(K){ze("WebGLState:",K)}}function it(){try{i.texImage3D(...arguments)}catch(K){ze("WebGLState:",K)}}function At(K){return u[K]!==void 0?u[K]:i.getParameter(K)}function vt(K,Ut){u[K]!==Ut&&(i.pixelStorei(K,Ut),u[K]=Ut)}function Wt(K){tt.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),tt.copy(K))}function zt(K){bt.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),bt.copy(K))}function St(K,Ut){let Ct=l.get(Ut);Ct===void 0&&(Ct=new WeakMap,l.set(Ut,Ct));let ue=Ct.get(K);ue===void 0&&(ue=i.getUniformBlockIndex(Ut,K.name),i.uniformBlockBinding(Ut,ue,ue),Ct.set(K,ue))}function Tt(K,Ut,Ct){let Xt=l.get(Ut).get(K);c[Xt]!==Ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Xt,Ct),c[Xt]=Ct)}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,Z={},d={},c={},p=new WeakMap,f=[],x=null,g=!1,m=null,y=null,_=null,M=null,S=null,w=null,v=null,E=new Se(0,0,0),T=0,b=!1,C=null,F=null,X=null,U=null,H=null,tt.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Nt,disable:_t,bindFramebuffer:yt,drawBuffers:ut,useProgram:Rt,setBlending:Pt,setMaterial:O,setFlipSided:$,setCullFace:ot,setLineWidth:Et,setPolygonOffset:Lt,setScissorTest:Ht,activeTexture:$t,bindTexture:le,unbindTexture:q,compressedTexImage2D:be,compressedTexImage3D:Gt,texImage2D:R,texImage3D:it,pixelStorei:vt,getParameter:At,updateUBOMapping:St,uniformBlockBinding:Tt,texStorage2D:et,texStorage3D:L,texSubImage2D:me,texSubImage3D:kt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:oe,scissor:Wt,viewport:zt,reset:re}}function SM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Bt,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,x=new FinalizationRegistry(L=>f.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,R){return g?new OffscreenCanvas(L,R):Ia("canvas")}function y(L,R,it){let At=1,vt=et(L);if((vt.width>it||vt.height>it)&&(At=it/Math.max(vt.width,vt.height)),At<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Wt=Math.floor(At*vt.width),zt=Math.floor(At*vt.height);d===void 0&&(d=m(Wt,zt));let St=R?m(Wt,zt):d;return St.width=Wt,St.height=zt,St.getContext("2d").drawImage(L,0,0,Wt,zt),ke("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Wt+"x"+zt+")."),St}else return"data"in L&&ke("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),L;return L}function _(L){return L.generateMipmaps}function M(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,R,it,At,vt,Wt=!1){if(L!==null){if(i[L]!==void 0)return i[L];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let zt;At&&(zt=t.get("EXT_texture_norm16"),zt||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let St=R;if(R===i.RED&&(it===i.FLOAT&&(St=i.R32F),it===i.HALF_FLOAT&&(St=i.R16F),it===i.UNSIGNED_BYTE&&(St=i.R8),it===i.UNSIGNED_SHORT&&zt&&(St=zt.R16_EXT),it===i.SHORT&&zt&&(St=zt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(St=i.R8UI),it===i.UNSIGNED_SHORT&&(St=i.R16UI),it===i.UNSIGNED_INT&&(St=i.R32UI),it===i.BYTE&&(St=i.R8I),it===i.SHORT&&(St=i.R16I),it===i.INT&&(St=i.R32I)),R===i.RG&&(it===i.FLOAT&&(St=i.RG32F),it===i.HALF_FLOAT&&(St=i.RG16F),it===i.UNSIGNED_BYTE&&(St=i.RG8),it===i.UNSIGNED_SHORT&&zt&&(St=zt.RG16_EXT),it===i.SHORT&&zt&&(St=zt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(St=i.RG8UI),it===i.UNSIGNED_SHORT&&(St=i.RG16UI),it===i.UNSIGNED_INT&&(St=i.RG32UI),it===i.BYTE&&(St=i.RG8I),it===i.SHORT&&(St=i.RG16I),it===i.INT&&(St=i.RG32I)),R===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(St=i.RGB8UI),it===i.UNSIGNED_SHORT&&(St=i.RGB16UI),it===i.UNSIGNED_INT&&(St=i.RGB32UI),it===i.BYTE&&(St=i.RGB8I),it===i.SHORT&&(St=i.RGB16I),it===i.INT&&(St=i.RGB32I)),R===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(St=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(St=i.RGBA16UI),it===i.UNSIGNED_INT&&(St=i.RGBA32UI),it===i.BYTE&&(St=i.RGBA8I),it===i.SHORT&&(St=i.RGBA16I),it===i.INT&&(St=i.RGBA32I)),R===i.RGB&&(it===i.UNSIGNED_SHORT&&zt&&(St=zt.RGB16_EXT),it===i.SHORT&&zt&&(St=zt.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(St=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(St=i.R11F_G11F_B10F)),R===i.RGBA){let Tt=Wt?Pa:an.getTransfer(vt);it===i.FLOAT&&(St=i.RGBA32F),it===i.HALF_FLOAT&&(St=i.RGBA16F),it===i.UNSIGNED_BYTE&&(St=Tt===gn?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&zt&&(St=zt.RGBA16_EXT),it===i.SHORT&&zt&&(St=zt.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(St=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(St=i.RGB5_A1)}return(St===i.R16F||St===i.R32F||St===i.RG16F||St===i.RG32F||St===i.RGBA16F||St===i.RGBA32F)&&t.get("EXT_color_buffer_float"),St}function v(L,R){let it;return L?R===null||R===bs||R===ur?it=i.DEPTH24_STENCIL8:R===us?it=i.DEPTH32F_STENCIL8:R===Jo&&(it=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===bs||R===ur?it=i.DEPTH_COMPONENT24:R===us?it=i.DEPTH_COMPONENT32F:R===Jo&&(it=i.DEPTH_COMPONENT16),it}function E(L,R){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==Gn&&L.minFilter!==ei?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function T(L){let R=new WeakRef(L);n.get(L).__ref=R,f.add(R),x.register(L,R,R)}function b(L){let R=n.get(L).__ref;R!==void 0&&(f.delete(R),x.unregister(R))}function C(L){X(L.target)}function F(L){U(L.target)}function X(L){L.removeEventListener("dispose",C),b(L),z(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function U(L){L.removeEventListener("dispose",F),b(L),J(L)}function H(){for(let L of f){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?U(R):X(R))}f.clear(),u.clear()}function z(L){let R=n.get(L);if(R.__webglInit===void 0)return;let it=L.source,At=p.get(it);if(At){let vt=At[R.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&B(L),Object.keys(At).length===0&&p.delete(it)}n.remove(L)}function B(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let it=L.source,At=p.get(it);delete At[R.__cacheKey],o.memory.textures--}function J(L){let R=n.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let it=L.depthTexture;if(it&&it.renderTarget===L&&X(it),L.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(R.__webglFramebuffer[vt]))for(let Wt=0;Wt<R.__webglFramebuffer[vt].length;Wt++)i.deleteFramebuffer(R.__webglFramebuffer[vt][Wt]);else i.deleteFramebuffer(R.__webglFramebuffer[vt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[vt])}else{if(Array.isArray(R.__webglFramebuffer))for(let vt=0;vt<R.__webglFramebuffer.length;vt++)i.deleteFramebuffer(R.__webglFramebuffer[vt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let vt=0;vt<R.__webglColorRenderbuffer.length;vt++)R.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[vt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let At=L.textures;for(let vt=0,Wt=At.length;vt<Wt;vt++){let zt=n.get(At[vt]);zt.__webglTexture&&(i.deleteTexture(zt.__webglTexture),o.memory.textures--),n.remove(At[vt])}n.remove(L)}let W=0;function Y(){W=0}function Z(){return W}function ct(L){W=L}function wt(){let L=W;return L>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,L}function tt(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function bt(L,R){let it=n.get(L);if(L.isVideoTexture&&Pe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&it.__version!==L.version){let At=L.image;if(At===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{O(it,L,R);return}}else L.isExternalTexture&&(it.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+R)}function Ot(L,R){let it=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&it.__version!==L.version){O(it,L,R);return}else L.isExternalTexture&&(it.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+R)}function Zt(L,R){let it=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&it.__version!==L.version){O(it,L,R);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+R)}function Nt(L,R){let it=n.get(L);if(L.version>0&&it.__version!==L.version){$(it,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+R)}let _t={[Ns]:i.REPEAT,[Ds]:i.CLAMP_TO_EDGE,[zl]:i.MIRRORED_REPEAT},yt={[Gn]:i.NEAREST,[Hf]:i.NEAREST_MIPMAP_NEAREST,[xc]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[ph]:i.LINEAR_MIPMAP_NEAREST,[hr]:i.LINEAR_MIPMAP_LINEAR},ut={[Xf]:i.NEVER,[Fd]:i.ALWAYS,[qf]:i.LESS,[Nd]:i.LEQUAL,[Yf]:i.EQUAL,[Ud]:i.GEQUAL,[Zf]:i.GREATER,[$f]:i.NOTEQUAL};function Rt(L,R){if(R.type===us&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ei||R.magFilter===ph||R.magFilter===xc||R.magFilter===hr||R.minFilter===ei||R.minFilter===ph||R.minFilter===xc||R.minFilter===hr)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,_t[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,_t[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,_t[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,yt[R.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,yt[R.minFilter]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ut[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gn||R.minFilter!==xc&&R.minFilter!==hr||R.type===us&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Vt(L,R){let it=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",C),T(R));let At=R.source,vt=p.get(At);vt===void 0&&(vt={},p.set(At,vt));let Wt=tt(R);if(Wt!==L.__cacheKey){vt[Wt]===void 0&&(vt[Wt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,it=!0),vt[Wt].usedTimes++;let zt=vt[L.__cacheKey];zt!==void 0&&(vt[L.__cacheKey].usedTimes--,zt.usedTimes===0&&B(R)),L.__cacheKey=Wt,L.__webglTexture=vt[Wt].texture}return it}function gt(L,R,it){return Math.floor(Math.floor(L/it)/R)}function Pt(L,R,it,At){let Wt=L.updateRanges;if(Wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,it,At,R.data);else{Wt.sort((K,Ut)=>K.start-Ut.start);let zt=0;for(let K=1;K<Wt.length;K++){let Ut=Wt[zt],Ct=Wt[K],ue=Ut.start+Ut.count,Xt=gt(Ct.start,R.width,4),Yt=gt(Ut.start,R.width,4);Ct.start<=ue+1&&Xt===Yt&&gt(Ct.start+Ct.count-1,R.width,4)===Xt?Ut.count=Math.max(Ut.count,Ct.start+Ct.count-Ut.start):(++zt,Wt[zt]=Ct)}Wt.length=zt+1;let St=e.getParameter(i.UNPACK_ROW_LENGTH),Tt=e.getParameter(i.UNPACK_SKIP_PIXELS),re=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let K=0,Ut=Wt.length;K<Ut;K++){let Ct=Wt[K],ue=Math.floor(Ct.start/4),Xt=Math.ceil(Ct.count/4),Yt=ue%R.width,_e=Math.floor(ue/R.width),Re=Xt,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_e),e.texSubImage2D(i.TEXTURE_2D,0,Yt,_e,Re,xt,it,At,R.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,St),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function O(L,R,it){let At=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(At=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(At=i.TEXTURE_3D);let vt=Vt(L,R),Wt=R.source;e.bindTexture(At,L.__webglTexture,i.TEXTURE0+it);let zt=n.get(Wt);if(Wt.version!==zt.__version||vt===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let xt=an.getPrimaries(an.workingColorSpace),de=R.colorSpace===dr?null:an.getPrimaries(R.colorSpace),Ae=R.colorSpace===dr||xt===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let Tt=y(R.image,!1,s.maxTextureSize);Tt=oe(R,Tt);let re=r.convert(R.format,R.colorSpace),K=r.convert(R.type),Ut=w(R.internalFormat,re,K,R.normalized,R.colorSpace,R.isVideoTexture);Rt(At,R);let Ct,ue=R.mipmaps,Xt=R.isVideoTexture!==!0,Yt=zt.__version===void 0||vt===!0,_e=Wt.dataReady,Re=E(R,Tt);if(R.isDepthTexture)Ut=v(R.format===Ss,R.type),Yt&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Ut,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,Tt.width,Tt.height,0,re,K,null));else if(R.isDataTexture)if(ue.length>0){Xt&&Yt&&e.texStorage2D(i.TEXTURE_2D,Re,Ut,ue[0].width,ue[0].height);for(let xt=0,de=ue.length;xt<de;xt++)Ct=ue[xt],Xt?_e&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Ct.width,Ct.height,re,K,Ct.data):e.texImage2D(i.TEXTURE_2D,xt,Ut,Ct.width,Ct.height,0,re,K,Ct.data);R.generateMipmaps=!1}else Xt?(Yt&&e.texStorage2D(i.TEXTURE_2D,Re,Ut,Tt.width,Tt.height),_e&&Pt(R,Tt,re,K)):e.texImage2D(i.TEXTURE_2D,0,Ut,Tt.width,Tt.height,0,re,K,Tt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Xt&&Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ut,ue[0].width,ue[0].height,Tt.depth);for(let xt=0,de=ue.length;xt<de;xt++)if(Ct=ue[xt],R.format!==ji)if(re!==null)if(Xt){if(_e)if(R.layerUpdates.size>0){let Ae=Vd(Ct.width,Ct.height,R.format,R.type);for(let qt of R.layerUpdates){let Be=Ct.data.subarray(qt*Ae/Ct.data.BYTES_PER_ELEMENT,(qt+1)*Ae/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,qt,Ct.width,Ct.height,1,re,Be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Ct.width,Ct.height,Tt.depth,re,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Ut,Ct.width,Ct.height,Tt.depth,0,Ct.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?_e&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Ct.width,Ct.height,Tt.depth,re,K,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Ut,Ct.width,Ct.height,Tt.depth,0,re,K,Ct.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Xt&&Yt&&e.texStorage2D(i.TEXTURE_2D,Re,Ut,ue[0].width,ue[0].height);for(let xt=0,de=ue.length;xt<de;xt++)Ct=ue[xt],R.format!==ji?re!==null?Xt?_e&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Ct.width,Ct.height,re,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Ut,Ct.width,Ct.height,0,Ct.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?_e&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Ct.width,Ct.height,re,K,Ct.data):e.texImage2D(i.TEXTURE_2D,xt,Ut,Ct.width,Ct.height,0,re,K,Ct.data)}else if(R.isDataArrayTexture)if(Xt){if(Yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ut,Tt.width,Tt.height,Tt.depth),_e)if(R.layerUpdates.size>0){let xt=Vd(Tt.width,Tt.height,R.format,R.type);for(let de of R.layerUpdates){let Ae=Tt.data.subarray(de*xt/Tt.data.BYTES_PER_ELEMENT,(de+1)*xt/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,Tt.width,Tt.height,1,re,K,Ae)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,re,K,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,Tt.width,Tt.height,Tt.depth,0,re,K,Tt.data);else if(R.isData3DTexture)Xt?(Yt&&e.texStorage3D(i.TEXTURE_3D,Re,Ut,Tt.width,Tt.height,Tt.depth),_e&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,re,K,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,Tt.width,Tt.height,Tt.depth,0,re,K,Tt.data);else if(R.isFramebufferTexture){if(Yt)if(Xt)e.texStorage2D(i.TEXTURE_2D,Re,Ut,Tt.width,Tt.height);else{let xt=Tt.width,de=Tt.height;for(let Ae=0;Ae<Re;Ae++)e.texImage2D(i.TEXTURE_2D,Ae,Ut,xt,de,0,re,K,null),xt>>=1,de>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let xt=i.canvas;if(xt.hasAttribute("layoutsubtree")||xt.setAttribute("layoutsubtree","true"),Tt.parentNode!==xt){xt.appendChild(Tt),u.add(R),xt.onpaint=de=>{let Ae=de.changedElements;for(let qt of u)Ae.includes(qt.image)&&(qt.needsUpdate=!0)},xt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Tt);else{let Ae=i.RGBA,qt=i.RGBA,Be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ae,qt,Be,Tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(Xt&&Yt){let xt=et(ue[0]);e.texStorage2D(i.TEXTURE_2D,Re,Ut,xt.width,xt.height)}for(let xt=0,de=ue.length;xt<de;xt++)Ct=ue[xt],Xt?_e&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,re,K,Ct):e.texImage2D(i.TEXTURE_2D,xt,Ut,re,K,Ct);R.generateMipmaps=!1}else if(Xt){if(Yt){let xt=et(Tt);e.texStorage2D(i.TEXTURE_2D,Re,Ut,xt.width,xt.height)}_e&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,re,K,Tt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,re,K,Tt);_(R)&&R.mipmapsAutoUpdate===!0&&M(At),zt.__version=Wt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function $(L,R,it){if(R.image.length!==6)return;let At=Vt(L,R),vt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+it);let Wt=n.get(vt);if(vt.version!==Wt.__version||At===!0){e.activeTexture(i.TEXTURE0+it);let zt=an.getPrimaries(an.workingColorSpace),St=R.colorSpace===dr?null:an.getPrimaries(R.colorSpace),Tt=R.colorSpace===dr||zt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let re=R.isCompressedTexture||R.image[0].isCompressedTexture,K=R.image[0]&&R.image[0].isDataTexture,Ut=[];for(let qt=0;qt<6;qt++)!re&&!K?Ut[qt]=y(R.image[qt],!0,s.maxCubemapSize):Ut[qt]=K?R.image[qt].image:R.image[qt],Ut[qt]=oe(R,Ut[qt]);let Ct=Ut[0],ue=r.convert(R.format,R.colorSpace),Xt=r.convert(R.type),Yt=w(R.internalFormat,ue,Xt,R.normalized,R.colorSpace),_e=R.isVideoTexture!==!0,Re=Wt.__version===void 0||At===!0,xt=vt.dataReady,de=E(R,Ct);Rt(i.TEXTURE_CUBE_MAP,R);let Ae;if(R.isDepthTexture){if(Yt=v(R.format===Ss,R.type),Re)if(_e)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Yt,Ct.width,Ct.height);else for(let qt=0;qt<6;qt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Yt,Ct.width,Ct.height,0,ue,Xt,null)}else if(re){_e&&Re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Yt,Ct.width,Ct.height);for(let qt=0;qt<6;qt++){Ae=Ut[qt].mipmaps;for(let Be=0;Be<Ae.length;Be++){let fn=Ae[Be];R.format!==ji?ue!==null?_e?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be,0,0,fn.width,fn.height,ue,fn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be,Yt,fn.width,fn.height,0,fn.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be,0,0,fn.width,fn.height,ue,Xt,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be,Yt,fn.width,fn.height,0,ue,Xt,fn.data)}}}else{if(Ae=R.mipmaps,_e&&Re){Ae.length>0&&de++;let qt=et(Ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Yt,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(K){_e?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,Ut[qt].width,Ut[qt].height,ue,Xt,Ut[qt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Yt,Ut[qt].width,Ut[qt].height,0,ue,Xt,Ut[qt].data);for(let Be=0;Be<Ae.length;Be++){let zn=Ae[Be].image[qt].image;_e?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be+1,0,0,zn.width,zn.height,ue,Xt,zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be+1,Yt,zn.width,zn.height,0,ue,Xt,zn.data)}}else{_e?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,ue,Xt,Ut[qt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Yt,ue,Xt,Ut[qt]);for(let Be=0;Be<Ae.length;Be++){let fn=Ae[Be];_e?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be+1,0,0,ue,Xt,fn.image[qt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Be+1,Yt,ue,Xt,fn.image[qt])}}}_(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Wt.__version=vt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function ot(L,R,it,At,vt,Wt){let zt=r.convert(it.format,it.colorSpace),St=r.convert(it.type),Tt=w(it.internalFormat,zt,St,it.normalized,it.colorSpace),re=n.get(R),K=n.get(it);if(K.__renderTarget=R,!re.__hasExternalTextures){let Ut=Math.max(1,R.width>>Wt),Ct=Math.max(1,R.height>>Wt);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,Wt,Tt,Ut,Ct,R.depth,0,zt,St,null):e.texImage2D(vt,Wt,Tt,Ut,Ct,0,zt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),kt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,vt,K.__webglTexture,0,me(R)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,At,vt,K.__webglTexture,Wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(L,R,it){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let At=R.depthTexture,vt=At&&At.isDepthTexture?At.type:null,Wt=v(R.stencilBuffer,vt),zt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;kt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(R),Wt,R.width,R.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(R),Wt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,L)}else{let At=R.textures;for(let vt=0;vt<At.length;vt++){let Wt=At[vt],zt=r.convert(Wt.format,Wt.colorSpace),St=r.convert(Wt.type),Tt=w(Wt.internalFormat,zt,St,Wt.normalized,Wt.colorSpace);kt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(R),Tt,R.width,R.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(R),Tt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(L,R,it){let At=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=n.get(R.depthTexture);vt.__renderTarget=R;let Wt=At?R.depthTexture.image[0]:R.depthTexture.image;(!vt.__webglTexture||Wt.width!==R.width||Wt.height!==R.height)&&(Wt.width=R.width,Wt.height=R.height,R.depthTexture.needsUpdate=!0),At?Nt(R.depthTexture,0):bt(R.depthTexture,0);let zt=vt.__webglTexture,St=me(R),Tt=At?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,re=R.depthTexture.format===Ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===rr)kt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Tt,zt,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,re,Tt,zt,0);else if(R.depthTexture.format===Ss)kt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Tt,zt,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,re,Tt,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(L){let R=n.get(L),it=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let At=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),At){let vt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,At.removeEventListener("dispose",vt)};At.addEventListener("dispose",vt),R.__depthDisposeCallback=vt}R.__boundDepthTexture=At}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(it)for(let At=0;At<6;At++)Lt(R.__webglFramebuffer[At],L,At);else L.texture.mipmaps.length>0?Lt(R.__webglFramebuffer[0],L,0):Lt(R.__webglFramebuffer,L,0);else if(it){R.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[At]),R.__webglDepthbuffer[At]===void 0)R.__webglDepthbuffer[At]=i.createRenderbuffer(),Et(R.__webglDepthbuffer[At],L,!1);else{let vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=R.__webglDepthbuffer[At];i.bindRenderbuffer(i.RENDERBUFFER,Wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Wt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Et(R.__webglDepthbuffer,L,!1);else{let vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(L,R,it){let At=n.get(L);R!==void 0&&ot(At.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&Ht(L)}function le(L){let R=L.texture,it=n.get(L),At=n.get(R);L.addEventListener("dispose",F),T(L);let vt=L.textures,Wt=L.isWebGLCubeRenderTarget===!0,zt=vt.length>1;if(zt||(At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture()),At.__version=R.version,o.memory.textures++),Wt){it.__webglFramebuffer=[];for(let St=0;St<6;St++)if(R.mipmaps.length>0){it.__webglFramebuffer[St]=[];for(let Tt=0;Tt<R.mipmaps.length;Tt++)it.__webglFramebuffer[St][Tt]=i.createFramebuffer()}else it.__webglFramebuffer[St]=i.createFramebuffer()}else{if(R.mipmaps.length>0){it.__webglFramebuffer=[];for(let St=0;St<R.mipmaps.length;St++)it.__webglFramebuffer[St]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(zt)for(let St=0,Tt=vt.length;St<Tt;St++){let re=n.get(vt[St]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&kt(L)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let St=0;St<vt.length;St++){let Tt=vt[St];it.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[St]);let re=r.convert(Tt.format,Tt.colorSpace),K=r.convert(Tt.type),Ut=w(Tt.internalFormat,re,K,Tt.normalized,Tt.colorSpace,L.isXRRenderTarget===!0),Ct=me(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,Ut,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,it.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(it.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Wt){e.bindTexture(i.TEXTURE_CUBE_MAP,At.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,R);for(let St=0;St<6;St++)if(R.mipmaps.length>0)for(let Tt=0;Tt<R.mipmaps.length;Tt++)ot(it.__webglFramebuffer[St][Tt],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Tt);else ot(it.__webglFramebuffer[St],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);_(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let St=0,Tt=vt.length;St<Tt;St++){let re=vt[St],K=n.get(re),Ut=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ut=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,K.__webglTexture),Rt(Ut,re),ot(it.__webglFramebuffer,L,re,i.COLOR_ATTACHMENT0+St,Ut,0),_(re)&&M(Ut)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(St=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,At.__webglTexture),Rt(St,R),R.mipmaps.length>0)for(let Tt=0;Tt<R.mipmaps.length;Tt++)ot(it.__webglFramebuffer[Tt],L,R,i.COLOR_ATTACHMENT0,St,Tt);else ot(it.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,St,0);_(R)?M(St):R.mipmaps.length>0&&i.texParameteri(St,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ht(L)}function q(L){let R=L.textures;for(let it=0,At=R.length;it<At;it++){let vt=R[it];if(_(vt)&&vt.mipmapsAutoUpdate===!0){let Wt=S(L),zt=n.get(vt).__webglTexture;e.bindTexture(Wt,zt),M(Wt),e.unbindTexture()}}}let be=[];function Gt(L){if(L.samples>0){if(kt(L)===!1){let R=L.textures,it=L.width,At=L.height,vt=i.COLOR_BUFFER_BIT,Wt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(L),St=R.length>1;if(St)for(let re=0;re<R.length;re++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let re=0;re<R.length;re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[re]);let K=n.get(R[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,it,At,0,0,it,At,vt,i.NEAREST),c===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+re),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&be.push(Wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let re=0;re<R.length;re++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,zt.__webglColorRenderbuffer[re]);let K=n.get(R[re]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function me(L){return Math.min(s.maxSamples,L.samples)}function kt(L){let R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Pe(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function oe(L,R){let it=L.colorSpace,At=L.format,vt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||it!==$r&&it!==dr&&(an.getTransfer(it)===gn?(At!==ji||vt!==ii)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",it)),R}function et(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=wt,this.resetTextureUnits=Y,this.getTextureUnits=Z,this.setTextureUnits=ct,this.setTexture2D=bt,this.setTexture2DArray=Ot,this.setTexture3D=Zt,this.setTextureCube=Nt,this.rebindTextures=$t,this.setupRenderTarget=le,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=kt,this.dispose=H}function EM(i,t){function e(n,s=dr){let r,o=an.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===gh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Id)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rd)return i.BYTE;if(n===Cd)return i.SHORT;if(n===Jo)return i.UNSIGNED_SHORT;if(n===mh)return i.INT;if(n===bs)return i.UNSIGNED_INT;if(n===us)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Ld)return i.ALPHA;if(n===Dd)return i.RGB;if(n===ji)return i.RGBA;if(n===rr)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===yh)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===_h)return i.RG_INTEGER;if(n===Mh)return i.RGBA_INTEGER;if(n===vc||n===yc||n===_c||n===Mc)if(o===gn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_c)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wh||n===bh||n===Sh||n===Eh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Th||n===Ah||n===Rh||n===Ch||n===Ph||n===wc||n===Ih)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Th||n===Ah)return o===gn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ch)return r.COMPRESSED_R11_EAC;if(n===Ph)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wc)return r.COMPRESSED_RG11_EAC;if(n===Ih)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lh||n===Dh||n===Nh||n===Uh||n===Fh||n===Bh||n===Oh||n===zh||n===kh||n===Hh||n===Gh||n===Vh||n===Wh||n===Xh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xh)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qh||n===Yh||n===Zh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qh)return o===gn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$h||n===Kh||n===bc||n===jh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$h)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var TM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AM=`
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

}`,i0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:TM,fragmentShader:AM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new hn(new Rr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s0=class extends Us{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,f=null,x=typeof XRWebGLBinding<"u",g=new i0,m={},y=e.getContextAttributes(),_=null,M=null,S=[],w=[],v=new Bt,E=null,T=null,b=new gi;b.viewport=new xn;let C=new gi;C.viewport=new xn;let F=[b,C],X=new ch,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let bt=S[tt];return bt===void 0&&(bt=new ko,S[tt]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(tt){let bt=S[tt];return bt===void 0&&(bt=new ko,S[tt]=bt),bt.getGripSpace()},this.getHand=function(tt){let bt=S[tt];return bt===void 0&&(bt=new ko,S[tt]=bt),bt.getHandSpace()};function z(tt){let bt=w.indexOf(tt.inputSource);if(bt===-1)return;let Ot=S[bt];Ot!==void 0&&(Ot.update(tt.inputSource,tt.frame,l||o),Ot.dispatchEvent({type:tt.type,data:tt.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let tt=0;tt<S.length;tt++){let bt=w[tt];bt!==null&&(w[tt]=null,S[tt].disconnect(bt))}U=null,H=null,g.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(_),p=null,d=null,u=null,s=null,M=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),T!==null){let tt=T.camera;tt.fov=T.fov,tt.zoom=T.zoom,tt.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ot=null,Zt=null,Nt=null;y.depth&&(Nt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ot=y.stencil?Ss:rr,Zt=y.stencil?ur:bs);let _t={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Cn(d.textureWidth,d.textureHeight,{format:ji,type:ii,depthTexture:new ws(d.textureWidth,d.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,Ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Cn(p.framebufferWidth,p.framebufferHeight,{format:ji,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(tt){for(let bt=0;bt<tt.removed.length;bt++){let Ot=tt.removed[bt],Zt=w.indexOf(Ot);Zt>=0&&(w[Zt]=null,S[Zt].disconnect(Ot))}for(let bt=0;bt<tt.added.length;bt++){let Ot=tt.added[bt],Zt=w.indexOf(Ot);if(Zt===-1){for(let _t=0;_t<S.length;_t++)if(_t>=w.length){w.push(Ot),Zt=_t;break}else if(w[_t]===null){w[_t]=Ot,Zt=_t;break}if(Zt===-1)break}let Nt=S[Zt];Nt&&Nt.connect(Ot)}}function W(tt,bt){bt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(bt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let bt=tt.near,Ot=tt.far;g.texture!==null&&(g.depthNear>0&&(bt=g.depthNear),g.depthFar>0&&(Ot=g.depthFar)),X.near=C.near=b.near=bt,X.far=C.far=b.far=Ot,(U!==X.near||H!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),U=X.near,H=X.far),X.layers.mask=tt.layers.mask|6,b.layers.mask=X.layers.mask&-5,C.layers.mask=X.layers.mask&-3;let Zt=tt.parent,Nt=X.cameras;W(X,Zt);for(let _t=0;_t<Nt.length;_t++)W(Nt[_t],Zt);X.projectionMatrix.copy(b.projectionMatrix),X.projectionMatrixInverse.copy(b.projectionMatrixInverse),T===null&&tt.isPerspectiveCamera&&(T={camera:tt,fov:tt.fov,zoom:tt.zoom}),Y(tt,X,Zt)};function Y(tt,bt,Ot){Ot===null?tt.matrix.copy(bt.matrixWorld):(tt.matrix.copy(Ot.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(bt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(bt.projectionMatrix),tt.projectionMatrixInverse.copy(bt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Hl*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(tt){return m[tt]};let Z=null;function ct(tt,bt){if(h=bt.getViewerPose(l||o),f=bt,h!==null){let Ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Zt=!1;Ot.length!==X.cameras.length&&(X.cameras.length=0,Zt=!0);for(let ut=0;ut<Ot.length;ut++){let Rt=Ot[ut],Vt=null;if(p!==null)Vt=p.getViewport(Rt);else{let Pt=u.getViewSubImage(d,Rt);Vt=Pt.viewport,ut===0&&(t.setRenderTargetTextures(M,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(M))}let gt=F[ut];gt===void 0&&(gt=new gi,gt.layers.enable(ut),gt.viewport=new xn,F[ut]=gt),gt.matrix.fromArray(Rt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Rt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),ut===0&&(X.matrix.copy(gt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Zt===!0&&X.cameras.push(gt)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ut=u.getDepthInformation(Ot[0]);ut&&ut.isValid&&ut.texture&&g.init(ut,s.renderState)}if(Nt&&Nt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let ut=0;ut<Ot.length;ut++){let Rt=Ot[ut].camera;if(Rt){let Vt=m[Rt];Vt||(Vt=new Va,m[Rt]=Vt);let gt=u.getCameraImage(Rt);Vt.sourceTexture=gt}}}}for(let Ot=0;Ot<S.length;Ot++){let Zt=w[Ot],Nt=S[Ot];Zt!==null&&Nt!==void 0&&Nt.update(Zt,bt,l||o)}Z&&Z(tt,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),f=null}let wt=new Lp;wt.setAnimationLoop(ct),this.setAnimationLoop=function(tt){Z=tt},this.dispose=function(){}}},RM=new fe,Gp=new We;Gp.set(-1,0,0,0,1,0,0,0,1);function CM(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,kd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Zn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Zn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,M=y.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(RM.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Gp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function PM(i,t,e,n){let s={},r={};function o(y,_){let M=_.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,_){let M=s[y.id];M===void 0&&(f(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(y,S);let w=t.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let _=i.createBuffer(),M=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(y){let _=s[y.id],M=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,v=M.length;w<v;w++){let E=M[w];if(Array.isArray(E))for(let T=0,b=E.length;T<b;T++)h(E[T],w,T,S);else h(E,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,M,S){if(d(y,_,M,S)===!0){let w=y.__offset,v=y.value;if(Array.isArray(v)){let E=0;for(let T=0;T<v.length;T++){let b=v[T],C=x(b,!0);u(b,y.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,_,M){typeof y=="number"||typeof y=="boolean"?_[M]=y:y.isMatrix3?(_[M]=y.elements[0],_[M+1]=y.elements[1],_[M+2]=y.elements[2],_[M+3]=0,_[M+4]=y.elements[3],_[M+5]=y.elements[4],_[M+6]=y.elements[5],_[M+7]=0,_[M+8]=y.elements[6],_[M+9]=y.elements[7],_[M+10]=y.elements[8],_[M+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-M),M):y.toArray(_,M)}function d(y,_,M,S){let w=y.value,v=_+"_"+M;if(Array.isArray(w)){S[v]===void 0&&(S[v]=[]);let E=S[v],T=!1;for(let b=0;b<w.length;b++)p(w[b],E,b)===!0&&(T=!0);return T}return p(w,S,v)}function p(y,_,M){if(_[M]===void 0)return typeof y=="number"||typeof y=="boolean"?_[M]=y:ArrayBuffer.isView(y)?_[M]=y.slice():_[M]=y.clone(),!0;{let S=_[M];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return _[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function f(y){let _=y.uniforms,M=0,S=16;for(let v=0,E=_.length;v<E;v++){let T=Array.isArray(_[v])?_[v]:[_[v]];for(let b=0,C=T.length;b<C;b++){let F=T[b],X=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(_[v])||Array.isArray(F.value),H=M;for(let B=0,J=X.length;B<J;B++){let W=X[B],Y=x(W,U),Z=M%S,ct=Z%Y.boundary,wt=Z+ct;M+=ct,wt!==0&&S-wt<Y.storage&&(M+=S-wt),B===0&&(H=M),M+=Y.storage}let z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new z((M-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let w=M%S;return w>0&&(M+=S-w),y.__size=M,y.__cache={},this}function x(y,_){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let _=y.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var IM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ks=null;function LM(){return ks===null&&(ks=new Ms(IM,16,16,zs,On),ks.name="DFG_LUT",ks.minFilter=ei,ks.magFilter=ei,ks.wrapS=Ds,ks.wrapT=Ds,ks.generateMipmaps=!1,ks.needsUpdate=!0),ks}var eu=class{constructor(t={}){let{canvas:e=Kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ii}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=p,g=new Set([Mh,_h,yh]),m=new Set([ii,bs,Jo,ur,gh,xh]),y=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,w=null,v=[],E=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,C=!1,F=null,X=null,U=null,H=null;this._outputColorSpace=hi;let z=0,B=0,J=null,W=-1,Y=null,Z=new xn,ct=new xn,wt=null,tt=new Se(0),bt=0,Ot=e.width,Zt=e.height,Nt=1,_t=null,yt=null,ut=new xn(0,0,Ot,Zt),Rt=new xn(0,0,Ot,Zt),Vt=!1,gt=new Tr,Pt=new Xl,O=!1,$=!1,ot=new fe,Et=new k,Lt=new xn,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function le(){return J===null?Nt:1}let q=n;function be(N,A){return e.getContext(N,A)}let Gt,me,kt,Pe,oe,et,L,R,it,At,vt,Wt,zt,St,Tt,re,K,Ut,Ct,ue,Xt,Yt,_e;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Ae,!1),e.addEventListener("webglcontextcreationerror",qt,!1),q===null){let A="webgl2";if(q=be(A,N),q===null)throw be(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(N){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),ze("WebGLRenderer: "+N.message),N}function Re(){Gt=new Vy(q),Gt.init(),Xt=new EM(q,Gt),me=new Ly(q,Gt,t,Xt),kt=new bM(q,Gt),me.reversedDepthBuffer&&d&&kt.buffers.depth.setReversed(!0),X=q.createFramebuffer(),U=q.createFramebuffer(),H=q.createFramebuffer(),Pe=new qy(q),oe=new lM,et=new SM(q,Gt,kt,oe,me,Xt,Pe),L=new Gy(b),R=new Z1(q),Yt=new Py(q,R),it=new Wy(q,R,Pe,Yt),At=new Zy(q,it,R,Yt,Pe),Ut=new Yy(q,me,et),Tt=new Dy(oe),vt=new cM(b,L,Gt,me,Yt,Tt),Wt=new CM(b,oe),zt=new uM,St=new xM(Gt),K=new Cy(b,L,kt,At,f,c),re=new wM(b,At,me),_e=new PM(q,Pe,me,kt),Ct=new Iy(q,Gt,Pe),ue=new Xy(q,Gt,Pe),Pe.programs=vt.programs,b.capabilities=me,b.extensions=Gt,b.properties=oe,b.renderLists=zt,b.shadowMap=re,b.state=kt,b.info=Pe}x!==ii&&(T=new Ky(x,e.width,e.height,a,s,r));let xt=new s0(b,q);this.xr=xt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let N=Gt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Gt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(N){N!==void 0&&(Nt=N,this.setSize(Ot,Zt,!1))},this.getSize=function(N){return N.set(Ot,Zt)},this.setSize=function(N,A,I=!0){if(xt.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ot=N,Zt=A,e.width=Math.floor(N*Nt),e.height=Math.floor(A*Nt),I===!0&&(e.style.width=N+"px",e.style.height=A+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,N,A)},this.getDrawingBufferSize=function(N){return N.set(Ot*Nt,Zt*Nt).floor()},this.setDrawingBufferSize=function(N,A,I){Ot=N,Zt=A,Nt=I,e.width=Math.floor(N*I),e.height=Math.floor(A*I),this.setViewport(0,0,N,A)},this.setEffects=function(N){if(x===ii){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let A=0;A<N.length;A++)if(N[A].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(Z)},this.getViewport=function(N){return N.copy(ut)},this.setViewport=function(N,A,I,P){N.isVector4?ut.set(N.x,N.y,N.z,N.w):ut.set(N,A,I,P),kt.viewport(Z.copy(ut).multiplyScalar(le()).round())},this.getScissor=function(N){return N.copy(Rt)},this.setScissor=function(N,A,I,P){N.isVector4?Rt.set(N.x,N.y,N.z,N.w):Rt.set(N,A,I,P),kt.scissor(ct.copy(Rt).multiplyScalar(le()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(N){kt.setScissorTest(Vt=N)},this.setOpaqueSort=function(N){_t=N},this.setTransparentSort=function(N){yt=N},this.getClearColor=function(N){return N.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(N=!0,A=!0,I=!0){let P=0;if(N){let D=!1;if(J!==null){let nt=J.texture.format;D=g.has(nt)}if(D){let nt=J.texture.type,j=m.has(nt),G=K.getClearColor(),Q=K.getClearAlpha(),ft=G.r,rt=G.g,dt=G.b;j?(y[0]=ft,y[1]=rt,y[2]=dt,y[3]=Q,q.clearBufferuiv(q.COLOR,0,y)):(_[0]=ft,_[1]=rt,_[2]=dt,_[3]=Q,q.clearBufferiv(q.COLOR,0,_))}else P|=q.COLOR_BUFFER_BIT}A&&(P|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),I&&(P|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P!==0&&q.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),F=N},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),K.dispose(),zt.dispose(),St.dispose(),et.dispose(),oe.dispose(),L.dispose(),At.dispose(),it.dispose(),Yt.dispose(),_e.dispose(),vt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",xr),xt.removeEventListener("sessionend",Ps),ai.stop()};function de(N){N.preventDefault(),La("WebGLRenderer: Context Lost."),C=!0}function Ae(){La("WebGLRenderer: Context Restored."),C=!1;let N=Pe.autoReset,A=re.enabled,I=re.autoUpdate,P=re.needsUpdate,D=re.type;Re(),Pe.autoReset=N,re.enabled=A,re.autoUpdate=I,re.needsUpdate=P,re.type=D}function qt(N){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Be(N){let A=N.target;A.removeEventListener("dispose",Be),fn(A)}function fn(N){zn(N),oe.remove(N)}function zn(N){let A=oe.get(N).programs;A!==void 0&&(A.forEach(function(I){vt.releaseProgram(I)}),N.isShaderMaterial&&vt.releaseShaderCache(N))}this.renderBufferDirect=function(N,A,I,P,D,nt){A===null&&(A=Ht);let j=D.isMesh&&D.matrixWorld.determinantAffine()<0,G=gs(N,A,I,P,D);kt.setMaterial(P,j);let Q=I.index,ft=1;if(P.wireframe===!0){if(Q=it.getWireframeAttribute(I),Q===void 0)return;ft=2}let rt=I.drawRange,dt=I.attributes.position,ht=rt.start*ft,Ft=(rt.start+rt.count)*ft;nt!==null&&(ht=Math.max(ht,nt.start*ft),Ft=Math.min(Ft,(nt.start+nt.count)*ft)),Q!==null?(ht=Math.max(ht,0),Ft=Math.min(Ft,Q.count)):dt!=null&&(ht=Math.max(ht,0),Ft=Math.min(Ft,dt.count));let ie=Ft-ht;if(ie<0||ie===1/0)return;Yt.setup(D,P,G,I,Q);let ge,he=Ct;if(Q!==null&&(ge=R.get(Q),he=ue,he.setIndex(ge)),D.isMesh)P.wireframe===!0?(kt.setLineWidth(P.wireframeLinewidth*le()),he.setMode(q.LINES)):he.setMode(q.TRIANGLES);else if(D.isLine){let se=P.linewidth;se===void 0&&(se=1),kt.setLineWidth(se*le()),D.isLineSegments?he.setMode(q.LINES):D.isLineLoop?he.setMode(q.LINE_LOOP):he.setMode(q.LINE_STRIP)}else D.isPoints?he.setMode(q.POINTS):D.isSprite&&he.setMode(q.TRIANGLES);if(D.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))he.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let se=D._multiDrawStarts,pt=D._multiDrawCounts,jt=D._multiDrawCount,at=Q?R.get(Q).bytesPerElement:1,Kt=oe.get(P).currentProgram.getUniforms();for(let V=0;V<jt;V++)Kt.setValue(q,"_gl_DrawID",V),he.render(se[V]/at,pt[V])}else if(D.isInstancedMesh)he.renderInstances(ht,ie,D.count);else if(I.isInstancedBufferGeometry){let se=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,pt=Math.min(I.instanceCount,se);he.renderInstances(ht,ie,pt)}else he.render(ht,ie)};function Yn(N,A,I,P){F!==null&&N.isNodeMaterial&&F.setObject(P,N),O===!0&&Tt.setState(N,I,!1),N.transparent===!0&&N.side===wn&&N.forceSinglePass===!1?(N.side=Zn,N.needsUpdate=!0,Bi(N,A,P),N.side=ls,N.needsUpdate=!0,Bi(N,A,P),N.side=wn):Bi(N,A,P)}this.compile=function(N,A,I=null){I===null&&(I=N),F!==null&&F.renderStart(N,A,I),w=St.get(I),w.init(A),E.push(w),I.traverseVisible(function(D){D.isLight&&D.layers.test(A.layers)&&(w.pushLight(D),D.castShadow&&w.pushShadow(D))}),N!==I&&N.traverseVisible(function(D){D.isLight&&D.layers.test(A.layers)&&(w.pushLight(D),D.castShadow&&w.pushShadow(D))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),$=this.localClippingEnabled,O=Tt.init(this.clippingPlanes,$),O===!0&&Tt.setGlobalState(this.clippingPlanes,A),F!==null&&re.render(w.state.shadowsArray,I,A);let P=new Set;return N.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let nt=D.material;if(nt)if(Array.isArray(nt))for(let j=0;j<nt.length;j++){let G=nt[j];Yn(G,I,A,D),P.add(G)}else Yn(nt,I,A,D),P.add(nt)}),w=E.pop(),F!==null&&F.renderEnd(),P},this.compileAsync=function(N,A,I=null){let P=this.compile(N,A,I);return new Promise(D=>{function nt(){if(P.forEach(function(j){let Q=oe.get(j).currentProgram;(Q===void 0||Q.isReady())&&P.delete(j)}),P.size===0){D(N);return}setTimeout(nt,10)}Gt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Vi=null;function Ui(N){Vi&&Vi(N)}function xr(){ai.stop()}function Ps(){ai.start()}let ai=new Lp;ai.setAnimationLoop(Ui),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(N){Vi=N,xt.setAnimationLoop(N),N===null?ai.stop():ai.start()},xt.addEventListener("sessionstart",xr),xt.addEventListener("sessionend",Ps),this.render=function(N,A){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(N,A,this);if(A!==void 0&&A.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(N,A);let I=xt.enabled===!0&&xt.isPresenting===!0,P=T!==null&&(J===null||I)&&T.begin(b,J);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(A),A=xt.getCamera()),N.isScene===!0&&N.onBeforeRender(b,N,A,J),w=St.get(N,E.length),w.init(A),w.state.textureUnits=et.getTextureUnits(),E.push(w),ot.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?Pt.setFromArrayCamera(A):gt.setFromProjectionMatrix(ot,os,A.reversedDepth),$=this.localClippingEnabled,O=Tt.init(this.clippingPlanes,$),S=zt.get(N,v.length),S.init(),v.push(S),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let j=b.xr.getDepthSensingMesh();j!==null&&Is(j,A,-1/0,b.sortObjects)}Is(N,A,0,b.sortObjects),S.finish(),F!==null&&F.updateLights(w.state.lightsArray),b.sortObjects===!0&&S.sort(_t,yt),$t=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,$t&&K.addToRenderList(S,N),this.info.autoReset===!0&&this.info.reset(),O===!0&&Tt.beginShadows();let D=w.state.shadowsArray;if(re.render(D,N,A),O===!0&&Tt.endShadows(),(P&&T.hasRenderPass())===!1){let j=S.opaque,G=S.transmissive;if(w.setupLights(),A.isArrayCamera){let Q=A.cameras;if(G.length>0)for(let ft=0,rt=Q.length;ft<rt;ft++){let dt=Q[ft];mo(j,G,N,dt)}$t&&K.render(N);for(let ft=0,rt=Q.length;ft<rt;ft++){let dt=Q[ft];ns(S,N,dt,dt.viewport)}}else G.length>0&&mo(j,G,N,A),$t&&K.render(N),ns(S,N,A)}J!==null&&B===0&&(et.updateMultisampleRenderTarget(J),et.updateRenderTargetMipmap(J)),P&&T.end(b),N.isScene===!0&&N.onAfterRender(b,N,A),Yt.resetDefaultState(),W=-1,Y=null,E.pop(),E.length>0?(w=E[E.length-1],et.setTextureUnits(w.state.textureUnits),O===!0&&Tt.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,F!==null&&F.renderEnd()};function Is(N,A,I,P){if(N.visible===!1)return;if(N.layers.test(A.layers)){if(N.isGroup)I=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(A);else if(N.isLight)w.pushLight(N),N.castShadow&&w.pushShadow(N);else if(N.isSprite){let j=A.isArrayCamera?Pt:gt;if(!N.frustumCulled||N.intersectsFrustum(j)){P&&Lt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(ot);let G=At.update(N),Q=N.material;Q.visible&&S.push(N,G,Q,I,Lt.z,null,A)}}else if(N.isMesh||N.isLine||N.isPoints){let j=A.isArrayCamera?Pt:gt;if(!N.frustumCulled||N.intersectsFrustum(j)){let G=At.update(N),Q=N.material;if(P&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Lt.copy(N.boundingSphere.center)):(G.boundingSphere===null&&G.computeBoundingSphere(),Lt.copy(G.boundingSphere.center)),Lt.applyMatrix4(N.matrixWorld).applyMatrix4(ot)),Array.isArray(Q)){let ft=G.groups;for(let rt=0,dt=ft.length;rt<dt;rt++){let ht=ft[rt],Ft=Q[ht.materialIndex];Ft&&Ft.visible&&S.push(N,G,Ft,I,Lt.z,ht,A)}}else Q.visible&&S.push(N,G,Q,I,Lt.z,null,A)}}}let nt=N.children;for(let j=0,G=nt.length;j<G;j++)Is(nt[j],A,I,P)}function ns(N,A,I,P){let{opaque:D,transmissive:nt,transparent:j}=N;w.setupLightsView(I),O===!0&&Tt.setGlobalState(b.clippingPlanes,I),P&&kt.viewport(Z.copy(P)),D.length>0&&Ks(D,A,I),nt.length>0&&Ks(nt,A,I),j.length>0&&Ks(j,A,I),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function mo(N,A,I,P){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[P.id]===void 0){let ht=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[P.id]=new Cn(1,1,{generateMipmaps:!0,type:ht?On:ii,minFilter:hr,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:an.workingColorSpace})}let nt=w.state.transmissionRenderTarget[P.id],j=P.viewport||Z;nt.setSize(j.z*b.transmissionResolutionScale,j.w*b.transmissionResolutionScale);let G=b.getRenderTarget(),Q=b.getActiveCubeFace(),ft=b.getActiveMipmapLevel();b.setRenderTarget(nt),b.getClearColor(tt),bt=b.getClearAlpha(),bt<1&&b.setClearColor(16777215,.5),b.clear(),$t&&K.render(I);let rt=b.toneMapping;b.toneMapping=Os;let dt=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),w.setupLightsView(P),O===!0&&Tt.setGlobalState(b.clippingPlanes,P),Ks(N,I,P),et.updateMultisampleRenderTarget(nt),et.updateRenderTargetMipmap(nt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Ft=0,ie=A.length;Ft<ie;Ft++){let ge=A[Ft],{object:he,geometry:se,material:pt,group:jt}=ge;if(pt.side===wn&&he.layers.test(P.layers)){let at=pt.side;pt.side=Zn,pt.needsUpdate=!0,Vr(he,I,P,se,pt,jt),pt.side=at,pt.needsUpdate=!0,ht=!0}}ht===!0&&(et.updateMultisampleRenderTarget(nt),et.updateRenderTargetMipmap(nt))}b.setRenderTarget(G,Q,ft),b.setClearColor(tt,bt),dt!==void 0&&(P.viewport=dt),b.toneMapping=rt}function Ks(N,A,I){let P=A.isScene===!0?A.overrideMaterial:null;for(let D=0,nt=N.length;D<nt;D++){let j=N[D],{object:G,geometry:Q,group:ft}=j,rt=j.material;rt.allowOverride===!0&&P!==null&&(rt=P),G.layers.test(I.layers)&&Vr(G,A,I,Q,rt,ft)}}function Vr(N,A,I,P,D,nt){F!==null&&D.isNodeMaterial&&F.setObject(N,D),N.onBeforeRender(b,A,I,P,D,nt),N.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),D.onBeforeRender(b,A,I,P,N,nt),D.transparent===!0&&D.side===wn&&D.forceSinglePass===!1?(D.side=Zn,D.needsUpdate=!0,b.renderBufferDirect(I,A,P,D,N,nt),D.side=ls,D.needsUpdate=!0,b.renderBufferDirect(I,A,P,D,N,nt),D.side=wn):b.renderBufferDirect(I,A,P,D,N,nt),N.onAfterRender(b,A,I,P,D,nt)}function Fi(N){let A=0;for(let I of N)I.texture!==null&&A++;return A}function Bi(N,A,I){A.isScene!==!0&&(A=Ht);let P=oe.get(N),D=w.state.lights,nt=w.state.shadowsArray,j=D.state.version,G=vt.getParameters(N,D.state,nt,A,I,w.state.lightProbeGridArray),Q=vt.getProgramCacheKey(G),ft=P.programs;P.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?A.environment:null,P.fog=A.fog;let rt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;P.envMap=L.get(N.envMap||P.environment,rt),P.envMapRotation=P.environment!==null&&N.envMap===null?A.environmentRotation:N.envMapRotation,ft===void 0&&(N.addEventListener("dispose",Be),ft=new Map,P.programs=ft,P.programVariants=new Map);let dt=ft.get(Q);if(dt!==void 0){if(P.currentProgram===dt&&P.lightsStateVersion===j)return kn(N,G),dt}else G.uniforms=vt.getUniforms(N),F!==null&&N.isNodeMaterial&&F.build(N,I,G),N.onBeforeCompile(G,b),dt=vt.acquireProgram(G,Q),ft.set(Q,dt),P.uniforms=G.uniforms;let ht=P.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(ht.clippingPlanes=Tt.uniform),kn(N,G),P.needsLights=ss(N),P.lightsStateVersion=j,P.needsLights&&(ht.ambientLightColor.value=D.state.ambient,ht.lightProbe.value=D.state.probe,ht.sunLights.value=D.state.sun,ht.sunLightShadows.value=D.state.sunShadow,ht.directionalLights.value=D.state.directional,ht.directionalLightShadows.value=D.state.directionalShadow,ht.spotLights.value=D.state.spot,ht.spotLightShadows.value=D.state.spotShadow,ht.rectAreaLights.value=D.state.rectArea,ht.ltc_1.value=D.state.rectAreaLTC1,ht.ltc_2.value=D.state.rectAreaLTC2,ht.pointLights.value=D.state.point,ht.pointLightShadows.value=D.state.pointShadow,ht.hemisphereLights.value=D.state.hemi,ht.sunShadowMatrix.value=D.state.sunShadowMatrix,ht.sunShadowCascade.value=D.state.sunShadowCascade,ht.directionalShadowMatrix.value=D.state.directionalShadowMatrix,ht.spotLightMatrix.value=D.state.spotLightMatrix,ht.spotLightMap.value=D.state.spotLightMap,ht.pointShadowMatrix.value=D.state.pointShadowMatrix),P.numLightProbeGrids=Fi(w.state.lightProbeGridArray),P.currentProgram=dt,P.uniformsList=null,dt}function is(N,A,I,P,D){let nt=oe.get(N),j=nt.currentProgram.id+","+P+","+D,G=nt.programVariants.get(j);return G===void 0?(G=Bi(N,A,I),nt.programVariants.set(j,G)):(nt.currentProgram=G,nt.uniformsList=null,nt.outputColorSpace=P,nt.toneMapping=D),G}function js(N){if(N.uniformsList===null){let A=N.currentProgram.getUniforms();N.uniformsList=ta.seqWithValue(A.seq,N.uniforms)}return N.uniformsList}function kn(N,A){let I=oe.get(N);I.outputColorSpace=A.outputColorSpace,I.batching=A.batching,I.batchingColor=A.batchingColor,I.instancing=A.instancing,I.instancingColor=A.instancingColor,I.instancingMorph=A.instancingMorph,I.skinning=A.skinning,I.morphTargets=A.morphTargets,I.morphNormals=A.morphNormals,I.morphColors=A.morphColors,I.morphTargetsCount=A.morphTargetsCount,I.numClippingPlanes=A.numClippingPlanes,I.numIntersection=A.numClipIntersection,I.vertexAlphas=A.vertexAlphas,I.vertexTangents=A.vertexTangents,I.toneMapping=A.toneMapping}function gs(N,A,I,P,D){A.isScene!==!0&&(A=Ht),et.resetTextureUnits();let nt=A.fog,j=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?A.environment:null,G=J===null?b.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:an.workingColorSpace,Q=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,ft=L.get(P.envMap||j,Q),rt=P.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,dt=!!I.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),ht=!!I.morphAttributes.position,Ft=!!I.morphAttributes.normal,ie=!!I.morphAttributes.color,ge=Os;P.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ge=b.toneMapping);let he=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,se=he!==void 0?he.length:0,pt=oe.get(P),jt=w.state.lights;if(O===!0&&($===!0||N!==Y)){let ne=N===Y&&P.id===W;Tt.setState(P,N,ne)}let at=!1,Kt=!1;P.version===pt.__version?pt.needsLights&&pt.lightsStateVersion!==jt.state.version||D.isBatchedMesh&&pt.batching===!1||!D.isBatchedMesh&&pt.batching===!0||D.isBatchedMesh&&pt.batchingColor===!0&&D._colorsTexture===null||D.isBatchedMesh&&pt.batchingColor===!1&&D._colorsTexture!==null||D.isInstancedMesh&&pt.instancing===!1||!D.isInstancedMesh&&pt.instancing===!0||D.isSkinnedMesh&&pt.skinning===!1||!D.isSkinnedMesh&&pt.skinning===!0||D.isInstancedMesh&&pt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&pt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&pt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&pt.instancingMorph===!1&&D.morphTexture!==null||pt.envMap!==ft||P.fog===!0&&pt.fog!==nt||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Tt.numPlanes||pt.numIntersection!==Tt.numIntersection)||pt.vertexAlphas!==rt||pt.vertexTangents!==dt||pt.morphTargets!==ht||pt.morphNormals!==Ft||pt.morphColors!==ie||pt.morphTargetsCount!==se||pt.numLightProbeGrids!==Fi(w.state.lightProbeGridArray)?at=!0:(pt.outputColorSpace!==G||pt.toneMapping!==ge)&&(Kt=!0):(at=!0,pt.__version=P.version);let V=pt.currentProgram;(at===!0||Kt===!0)&&(V=Kt===!0?is(P,A,D,G,ge):Bi(P,A,D),F&&P.isNodeMaterial&&F.onUpdateProgram(P,V,pt));let st=!1,lt=!1,Mt=!1,mt=V.getUniforms(),It=pt.uniforms;if(kt.useProgram(V.program)&&(st=!0,lt=!0,Mt=!0),P.id!==W&&(W=P.id,lt=!0),st||Y!==N){kt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),mt.setValue(q,"projectionMatrix",N.projectionMatrix),mt.setValue(q,"viewMatrix",N.matrixWorldInverse);let te=mt.map.cameraPosition;te!==void 0&&te.setValue(q,Et.setFromMatrixPosition(N.matrixWorld)),me.logarithmicDepthBuffer&&mt.setValue(q,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&mt.setValue(q,"isOrthographic",N.isOrthographicCamera===!0),Y!==N&&(Y=N,lt=!0,Mt=!0)}if(pt.needsLights&&(jt.state.sunShadowMap.length>0&&mt.setValue(q,"sunShadowMap",jt.state.sunShadowMap,et),jt.state.directionalShadowMap.length>0&&mt.setValue(q,"directionalShadowMap",jt.state.directionalShadowMap,et),jt.state.spotShadowMap.length>0&&mt.setValue(q,"spotShadowMap",jt.state.spotShadowMap,et),jt.state.pointShadowMap.length>0&&mt.setValue(q,"pointShadowMap",jt.state.pointShadowMap,et)),D.isSkinnedMesh){mt.setOptional(q,D,"bindMatrix"),mt.setOptional(q,D,"bindMatrixInverse");let ne=D.skeleton;ne&&(ne.boneTexture===null&&ne.computeBoneTexture(),mt.setValue(q,"boneTexture",ne.boneTexture,et))}D.isBatchedMesh&&(mt.setOptional(q,D,"batchingTexture"),mt.setValue(q,"batchingTexture",D._matricesTexture,et),mt.setOptional(q,D,"batchingIdTexture"),mt.setValue(q,"batchingIdTexture",D._indirectTexture,et),mt.setOptional(q,D,"batchingColorTexture"),D._colorsTexture!==null&&mt.setValue(q,"batchingColorTexture",D._colorsTexture,et));let Dt=I.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&Ut.update(D,I,V),(lt||pt.receiveShadow!==D.receiveShadow)&&(pt.receiveShadow=D.receiveShadow,mt.setValue(q,"receiveShadow",D.receiveShadow)),(P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&A.environment!==null&&(It.envMapIntensity.value=A.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=LM()),lt){if(mt.setValue(q,"toneMappingExposure",b.toneMappingExposure),pt.needsLights&&bi(It,Mt),nt&&P.fog===!0&&Wt.refreshFogUniforms(It,nt),Wt.refreshMaterialUniforms(It,P,Nt,Zt,w.state.transmissionRenderTarget[N.id]),pt.needsLights&&pt.numLightProbeGrids>0){let ne=M,te=0;for(let ee of w.state.lightProbeGridArray)ee.texture!==null&&(ne.textures[te]=ee.texture,ne.min[te]=ee.boundingBox.min,ne.max[te]=ee.boundingBox.max,ne.resolution[te]=ee.resolution,te++);for(let ee in ne)ne[ee].length=te;It.probesSH.value=ne.textures,It.probesMin.value=ne.min,It.probesMax.value=ne.max,It.probesResolution.value=ne.resolution}ta.upload(q,js(pt),It,et)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(ta.upload(q,js(pt),It,et),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&mt.setValue(q,"center",D.center),mt.setValue(q,"modelViewMatrix",D.modelViewMatrix),mt.setValue(q,"normalMatrix",D.normalMatrix),mt.setValue(q,"modelMatrix",D.matrixWorld),P.uniformsGroups!==void 0){let ne=P.uniformsGroups;for(let te=0,ee=ne.length;te<ee;te++){let xe=ne[te];_e.update(xe,V),_e.bind(xe,V)}}return V}function bi(N,A){N.ambientLightColor.needsUpdate=A,N.lightProbe.needsUpdate=A,N.sunLights.needsUpdate=A,N.sunLightShadows.needsUpdate=A,N.directionalLights.needsUpdate=A,N.directionalLightShadows.needsUpdate=A,N.pointLights.needsUpdate=A,N.pointLightShadows.needsUpdate=A,N.spotLights.needsUpdate=A,N.spotLightShadows.needsUpdate=A,N.rectAreaLights.needsUpdate=A,N.hemisphereLights.needsUpdate=A}function ss(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(N,A,I){let P=oe.get(N);P.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),oe.get(N.texture).__webglTexture=A,oe.get(N.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:I,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,A){let I=oe.get(N);I.__webglFramebuffer=A,I.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(N,A=0,I=0){J=N,z=A,B=I;let P=null,D=!1,nt=!1;if(N){let G=oe.get(N);if(G.__useDefaultFramebuffer!==void 0){kt.bindFramebuffer(q.FRAMEBUFFER,G.__webglFramebuffer),Z.copy(N.viewport),ct.copy(N.scissor),wt=N.scissorTest,kt.viewport(Z),kt.scissor(ct),kt.setScissorTest(wt),W=-1;return}else if(G.__webglFramebuffer===void 0)et.setupRenderTarget(N);else if(G.__hasExternalTextures)et.rebindTextures(N,oe.get(N.texture).__webglTexture,oe.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let rt=N.depthTexture;if(G.__boundDepthTexture!==rt){if(rt!==null&&oe.has(rt)&&(N.width!==rt.image.width||N.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(N)}}let Q=N.texture;(Q.isData3DTexture||Q.isDataArrayTexture||Q.isCompressedArrayTexture)&&(nt=!0);let ft=oe.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ft[A])?P=ft[A][I]:P=ft[A],D=!0):N.samples>0&&et.useMultisampledRTT(N)===!1?P=oe.get(N).__webglMultisampledFramebuffer:Array.isArray(ft)?P=ft[I]:P=ft,Z.copy(N.viewport),ct.copy(N.scissor),wt=N.scissorTest}else Z.copy(ut).multiplyScalar(Nt).floor(),ct.copy(Rt).multiplyScalar(Nt).floor(),wt=Vt;if(I!==0&&(P=X),kt.bindFramebuffer(q.FRAMEBUFFER,P)&&kt.drawBuffers(N,P),kt.viewport(Z),kt.scissor(ct),kt.setScissorTest(wt),D){let G=oe.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+A,G.__webglTexture,I)}else if(nt){let G=A;for(let Q=0;Q<N.textures.length;Q++){let ft=oe.get(N.textures[Q]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Q,ft.__webglTexture,I,G)}}else if(N!==null&&I!==0){let G=oe.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,G.__webglTexture,I)}W=-1};function vr(N){let A=oe.get(N);return(A.__readFormat!==N.format||A.__readType!==N.type)&&(A.__readFormat=N.format,A.__readType=N.type,A.__formatReadable=me.textureFormatReadable(N.format),A.__typeReadable=me.textureTypeReadable(N.type)),A}this.readRenderTargetPixels=function(N,A,I,P,D,nt,j,G=0){if(!(N&&N.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Q=oe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&j!==void 0&&(Q=Q[j],Array.isArray(Q)&&(Q=Q[0])),Q){kt.bindFramebuffer(q.FRAMEBUFFER,Q);try{let ft=N.textures[G],rt=ft.format,dt=ft.type;N.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+G);let ht=vr(ft);if(ht.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=N.width-P&&I>=0&&I<=N.height-D&&q.readPixels(A,I,P,D,Xt.convert(rt),Xt.convert(dt),nt)}finally{let ft=J!==null?oe.get(J).__webglFramebuffer:null;kt.bindFramebuffer(q.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(N,A,I,P,D,nt,j,G=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Q=oe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&j!==void 0&&(Q=Q[j],Array.isArray(Q)&&(Q=Q[0])),Q)if(A>=0&&A<=N.width-P&&I>=0&&I<=N.height-D){kt.bindFramebuffer(q.FRAMEBUFFER,Q);let ft=N.textures[G],rt=ft.format,dt=ft.type;N.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+G);let ht=vr(ft);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ft),q.bufferData(q.PIXEL_PACK_BUFFER,nt.byteLength,q.STREAM_READ),q.readPixels(A,I,P,D,Xt.convert(rt),Xt.convert(dt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let ie=J!==null?oe.get(J).__webglFramebuffer:null;kt.bindFramebuffer(q.FRAMEBUFFER,ie);let ge=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Jf(q,ge,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ft),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,nt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ft),q.deleteSync(ge),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,A=null,I=0){let P=Math.pow(2,-I),D=Math.floor(N.image.width*P),nt=Math.floor(N.image.height*P),j=A!==null?A.x:0,G=A!==null?A.y:0;et.setTexture2D(N,0),q.copyTexSubImage2D(q.TEXTURE_2D,I,0,0,j,G,D,nt),kt.unbindTexture()},this.copyTextureToTexture=function(N,A,I=null,P=null,D=0,nt=0){let j,G,Q,ft,rt,dt,ht,Ft,ie,ge=N.isCompressedTexture?N.mipmaps[nt]:N.image;if(I!==null)j=I.max.x-I.min.x,G=I.max.y-I.min.y,Q=I.isBox3?I.max.z-I.min.z:1,ft=I.min.x,rt=I.min.y,dt=I.isBox3?I.min.z:0;else{let mt=Math.pow(2,-D);j=Math.floor(ge.width*mt),G=Math.floor(ge.height*mt),N.isDataArrayTexture?Q=ge.depth:N.isData3DTexture?Q=Math.floor(ge.depth*mt):Q=1,ft=0,rt=0,dt=0}P!==null?(ht=P.x,Ft=P.y,ie=P.z):(ht=0,Ft=0,ie=0);let he=Xt.convert(A.format),se=Xt.convert(A.type),pt;A.isData3DTexture?(et.setTexture3D(A,0),pt=q.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(et.setTexture2DArray(A,0),pt=q.TEXTURE_2D_ARRAY):(et.setTexture2D(A,0),pt=q.TEXTURE_2D),kt.activeTexture(q.TEXTURE0),kt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,A.flipY),kt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),kt.pixelStorei(q.UNPACK_ALIGNMENT,A.unpackAlignment);let jt=kt.getParameter(q.UNPACK_ROW_LENGTH),at=kt.getParameter(q.UNPACK_IMAGE_HEIGHT),Kt=kt.getParameter(q.UNPACK_SKIP_PIXELS),V=kt.getParameter(q.UNPACK_SKIP_ROWS),st=kt.getParameter(q.UNPACK_SKIP_IMAGES);kt.pixelStorei(q.UNPACK_ROW_LENGTH,ge.width),kt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ge.height),kt.pixelStorei(q.UNPACK_SKIP_PIXELS,ft),kt.pixelStorei(q.UNPACK_SKIP_ROWS,rt),kt.pixelStorei(q.UNPACK_SKIP_IMAGES,dt);let lt=N.isDataArrayTexture||N.isData3DTexture,Mt=A.isDataArrayTexture||A.isData3DTexture;if(N.isDepthTexture){let mt=oe.get(N),It=oe.get(A),Dt=oe.get(mt.__renderTarget),ne=oe.get(It.__renderTarget);kt.bindFramebuffer(q.READ_FRAMEBUFFER,Dt.__webglFramebuffer),kt.bindFramebuffer(q.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let te=0;te<Q;te++)lt&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,oe.get(N).__webglTexture,D,dt+te),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,oe.get(A).__webglTexture,nt,ie+te)),q.blitFramebuffer(ft,rt,ft+j,rt+G,ht,Ft,ht+j,Ft+G,q.DEPTH_BUFFER_BIT,q.NEAREST);kt.bindFramebuffer(q.READ_FRAMEBUFFER,null),kt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(D!==0||N.isRenderTargetTexture||oe.has(N)){let mt=oe.get(N),It=oe.get(A);kt.bindFramebuffer(q.READ_FRAMEBUFFER,U),kt.bindFramebuffer(q.DRAW_FRAMEBUFFER,H);for(let Dt=0;Dt<Q;Dt++)lt?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,mt.__webglTexture,D,dt+Dt):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,mt.__webglTexture,D),Mt?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,It.__webglTexture,nt,ie+Dt):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,It.__webglTexture,nt),D!==0?q.blitFramebuffer(ft,rt,ft+j,rt+G,ht,Ft,ht+j,Ft+G,q.COLOR_BUFFER_BIT,q.NEAREST):Mt?q.copyTexSubImage3D(pt,nt,ht,Ft,ie+Dt,ft,rt,j,G):q.copyTexSubImage2D(pt,nt,ht,Ft,ft,rt,j,G);kt.bindFramebuffer(q.READ_FRAMEBUFFER,null),kt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Mt?N.isDataTexture||N.isData3DTexture?q.texSubImage3D(pt,nt,ht,Ft,ie,j,G,Q,he,se,ge.data):A.isCompressedArrayTexture?q.compressedTexSubImage3D(pt,nt,ht,Ft,ie,j,G,Q,he,ge.data):q.texSubImage3D(pt,nt,ht,Ft,ie,j,G,Q,he,se,ge):N.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,nt,ht,Ft,j,G,he,se,ge.data):N.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,nt,ht,Ft,ge.width,ge.height,he,ge.data):q.texSubImage2D(q.TEXTURE_2D,nt,ht,Ft,j,G,he,se,ge);kt.pixelStorei(q.UNPACK_ROW_LENGTH,jt),kt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,at),kt.pixelStorei(q.UNPACK_SKIP_PIXELS,Kt),kt.pixelStorei(q.UNPACK_SKIP_ROWS,V),kt.pixelStorei(q.UNPACK_SKIP_IMAGES,st),nt===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&q.generateMipmap(pt),kt.unbindTexture()},this.initRenderTarget=function(N){oe.get(N).__webglFramebuffer===void 0&&et.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?et.setTextureCube(N,0):N.isData3DTexture?et.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?et.setTexture2DArray(N,0):et.setTexture2D(N,0),kt.unbindTexture()},this.resetState=function(){z=0,B=0,J=null,kt.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=an._getDrawingBufferColorSpace(t),e.unpackColorSpace=an._getUnpackColorSpace()}};var ae=Math.PI*2,Ce=Math.PI/180,De=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Qt=(i,t,e)=>i+(t-i)*e,Ci=i=>(i=De(i),i*i*i*(i*(i*6-15)+10));var Vp=i=>1-Math.pow(1-De(i),3);var r0=i=>(i=De(i),i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2);function Pi(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var nn=(i,t,e)=>Ci((i-t)/(e-t)),o0=new He,su=class{constructor({reach:t=.62,seed:e=9}={}){this.reach=t,this.parts=[],this.debris=[],this.rand=Pi(e)}add(t,{dir:e=[0,1,0],dist:n=.5,s=0,f:r=1,spin:o=null,rate:a=0,raxis:c=[0,1,0],layer:l="body",name:h="",count:u=1}={}){return this.parts.push({obj:t,layer:l,name:h||t.name||l,count:u,dir:new k(...e).normalize(),dist:n,s,f:r,rate:a,raxis:new k(...c).normalize(),spin:o?{axis:new k(...o.axis).normalize(),ang:o.ang}:null,home:t.position.clone(),q0:t.quaternion.clone()}),t}addDebris(t,e,n){let s=this.rand;return t.rotation.set(s()*6.28,s()*6.28,s()*6.28),this.debris.push({obj:t,home:t.position.clone(),q0:t.quaternion.clone(),dir:new k(s()*2-1,s()*1.6-.5,s()*2-1).normalize(),dist:e+(n-e)*s(),spin:new k(s()-.5,s()-.5,s()-.5).normalize(),ang:1+s()*2.5,s:s()*.15}),t}freeze(){for(let t of this.parts)t.home.copy(t.obj.position),t.q0.copy(t.obj.quaternion);for(let t of this.debris)t.home.copy(t.obj.position),t.q0.copy(t.obj.quaternion);return this.total=this.parts.reduce((t,e)=>t+e.count,0),this}pose(t,e=0){var o;t=De(t);let n=this.reach,s=0,r={};for(let a of this.parts){let c=nn(t,a.s,a.f);a.obj.position.copy(a.home).addScaledVector(a.dir,a.dist*c*n),(a.spin||a.rate)&&(a.obj.quaternion.copy(a.q0),a.spin&&a.obj.quaternion.multiply(o0.setFromAxisAngle(a.spin.axis,a.spin.ang*c)),a.rate&&a.obj.quaternion.multiply(o0.setFromAxisAngle(a.raxis,a.rate*e))),r[o=a.layer]??(r[o]={placed:0,total:0}),r[a.layer].total+=a.count,c<.02&&(s+=a.count,r[a.layer].placed+=a.count)}for(let a of this.debris){let c=Math.pow(nn(t,a.s,.95),.75);a.obj.position.copy(a.home).addScaledVector(a.dir,a.dist*c*n),a.obj.quaternion.copy(a.q0).multiply(o0.setFromAxisAngle(a.spin,a.ang*c+.9*e*c));let l=nn(t,a.s*.5,a.s*.5+.1);a.obj.scale.setScalar(Math.max(1e-4,l)),a.obj.visible=l>.001}return{placed:s,total:this.total,perLayer:r}}};function Wp(i,t,e=330){let n=i+.2,s=t+1.5;return r=>{if(r<=n)return 0;let o=.6,a=s-n,c=e/(a-o),l=Math.min(r,s)-n;if(l<o)return c*l*l/(2*o);if(l<a-o)return c*(l-o/2);let h=l-(a-o);return c*(a-1.5*o)+c*h-c*h*h/(2*o)}}function Xp(i,t){let e=.004166666666666667,n=[0];for(let s=1;s*e<=t+1;s++)n.push(n[s-1]+(1+5*i((s-.5)*e))*e);return s=>{if(s<0)return s;let r=Math.max(0,Math.min(n.length-2,s/e)),o=Math.floor(r);return n[o]+(n[o+1]-n[o])*(r-o)}}var a0=new k(0,1,0),Rc=new fe,ru=new fe,XE=new fe,qE=new k,YE=new He,DM=new k,NM=new He,UM=new k;function FM(i,t=4e3){i.updateWorldMatrix(!0,!0),ru.copy(i.matrixWorld).invert();let e=[],n=new k,s=0;i.traverse(o=>{o.isMesh&&(s+=o.geometry.attributes.position.count)});let r=Math.max(1,Math.floor(s/t));return i.traverse(o=>{if(!o.isMesh)return;Rc.multiplyMatrices(ru,o.matrixWorld);let a=o.geometry.attributes.position;for(let c=0;c<a.count;c+=r)e.push(n.fromBufferAttribute(a,c).applyMatrix4(Rc).clone())}),e}function BM(i){let t=new k;for(let s of i)t.add(s);t.divideScalar(i.length);let e=[[0,0,0],[0,0,0],[0,0,0]];for(let s of i){let r=[s.x-t.x,s.y-t.y,s.z-t.z];for(let o=0;o<3;o++)for(let a=0;a<3;a++)e[o][a]+=r[o]*r[a]}let n=[[1,0,0],[0,1,0],[0,0,1]];for(let s=0;s<24;s++)for(let[r,o]of[[0,1],[0,2],[1,2]]){if(Math.abs(e[r][o])<1e-12)continue;let a=.5*Math.atan2(2*e[r][o],e[o][o]-e[r][r]),c=Math.cos(a),l=Math.sin(a);for(let h=0;h<3;h++){let u=e[h][r],d=e[h][o];e[h][r]=c*u-l*d,e[h][o]=l*u+c*d}for(let h=0;h<3;h++){let u=e[r][h],d=e[o][h];e[r][h]=c*u-l*d,e[o][h]=l*u+c*d}for(let h=0;h<3;h++){let u=n[h][r],d=n[h][o];n[h][r]=c*u-l*d,n[h][o]=l*u+c*d}}return[0,1,2].map(s=>({val:e[s][s],dir:new k(n[0][s],n[1][s],n[2][s]).normalize()})).sort((s,r)=>s.val-r.val)}function OM(i,t){let e=FM(i).map(x=>x.multiply(t)),[n,s,r]=BM(e),o=e.reduce((x,g)=>x+g.dot(n.dir),0)/e.length,a=e.reduce((x,g)=>x+(g.dot(n.dir)-o)**3,0),c=n.dir.clone().multiplyScalar(a<0?-1:1),l=r.dir.clone().sub(c.clone().multiplyScalar(r.dir.dot(c))).normalize(),h=new k().crossVectors(l,c).normalize(),u=new fe().set(l.x,l.y,l.z,0,c.x,c.y,c.z,0,h.x,h.y,h.z,0,0,0,0,1),d=new He().setFromRotationMatrix(u),p=new ui;for(let x of e)p.expandByPoint(x.clone().applyQuaternion(d));let f=p.getSize(new k);return{quat:d,box:p,w:f.x,h:f.y,d:f.z}}var zM=(i,t,e,n,s,r)=>{let o=1-r;return i.set(0,0,0).addScaledVector(t,o*o*o).addScaledVector(e,3*o*o*r).addScaledVector(n,3*o*r*r).addScaledVector(s,r*r*r)},ou=class{constructor({floorY:t=-1.5,gap:e=.05,shelfGap:n=.12}={}){this.floorY=t,this.gap=e,this.shelfGap=n,this.parts=[]}add(t,{layer:e,from:n=[0,1,0],dist:s=.35,spin:r=0,group:o=null,cols:a=null,seq:c=null,name:l="",count:h=1}={}){return this.parts.push({obj:t,layer:e,from:new k(...n).normalize(),dist:s,spin:r,count:h,group:o??`${e}#${this.parts.length}`,cols:a,seq:c,name:l||t.name||e}),t}byLayer(t){return this.parts.filter(e=>e.layer===t)}freeze({root:t,layers:e,center:n=[0,0],width:s=7,plan:r={}}){this.root=t,this.layers=e,t.updateWorldMatrix(!0,!0);let o=new Map(e.map((m,y)=>[m,y])),a=new Map;for(let m of[...this.parts].sort((y,_)=>(o.get(y.layer)??99)-(o.get(_.layer)??99)))a.has(m.group)||a.set(m.group,[]),a.get(m.group).push(m);for(let m of this.parts){let y=m.obj;m.homeLocal={pos:y.position.clone(),quat:y.quaternion.clone(),scale:y.scale.clone()},m.homeScale=new k,y.matrixWorld.decompose(new k,new He,m.homeScale),m.lay=OM(y,m.homeScale);let _=(r[m.group]?.rot??0)+(r[m.group]?.flip?180:0);if(_){let M=new He().setFromAxisAngle(a0,_*Math.PI/180);m.lay.quat.premultiply(M),m.lay.box.applyMatrix4(new fe().makeRotationFromQuaternion(M));let S=m.lay.box.getSize(new k);m.lay.w=S.x,m.lay.d=S.z}}let c=(m,y,_)=>{let M=m.lay.box.getCenter(new k);m.flat={pos:new k(y-M.x,this.floorY-m.lay.box.min.y+.002,_-M.z),quat:m.lay.quat.clone()}},l=new ui,h=(m,y={})=>{if(y.chain){let E=y.gap??.004,T=y.flip?[...m].reverse():m;return{items:T,chain:!0,g:E,w:T.reduce((b,C)=>b+C.lay.w,0)+E*(T.length-1),d:Math.max(...T.map(b=>b.lay.d))}}let _=Math.max(1,Math.min(y.cols??m[0].cols??m.length,m.length)),M=Math.max(...m.map(E=>E.lay.w)),S=Math.max(...m.map(E=>E.lay.d)),w=y.gap??Math.max(.012,Math.min(this.gap,.35*Math.max(M,S)));y.w&&_>1&&(w=Math.max(.004,(y.w-_*M)/(_-1)));let v=Math.ceil(m.length/_);return{items:m,cols:_,cw:M,cd:S,g:w,w:_*M+(_-1)*w,d:v*S+(v-1)*w}},u=(m,y,_)=>{if(m.chain){let M=y;for(let S of m.items)c(S,M+S.lay.w/2,_+m.d/2),M+=S.lay.w+m.g}else m.items.forEach((M,S)=>c(M,y+S%m.cols*(m.cw+m.g)+m.cw/2,_+Math.floor(S/m.cols)*(m.cd+m.g)+m.cd/2));l.expandByPoint(new k(y,this.floorY,_)),l.expandByPoint(new k(y+m.w,this.floorY,_+m.d))},d=[];for(let[m,y]of a){let _=r[m];_?u(h(y,_),_.x,_.z):d.push(h(y))}let p=[],f=null;for(let m of d){let y=Math.max(this.gap*1.6,m.g*3);!f||f.w+y+m.w>s?(f={blocks:[],w:0,d:0},p.push(f)):f.w+=y,m.x=f.w,f.w+=m.w,f.d=Math.max(f.d,m.d),f.blocks.push(m)}let x=p.reduce((m,y)=>m+y.d,0)+this.shelfGap*Math.max(0,p.length-1),g=l.isEmpty()?n[1]-x/2:l.max.z+this.shelfGap*2;for(let m of p){let y=n[0]-m.w/2;for(let _ of m.blocks)u(_,y+_.x,g+(m.d-_.d)/2);g+=m.d+this.shelfGap}return this.floorBox=l,this.total=this.parts.reduce((m,y)=>m+y.count,0),this}schedule({collapse:t=null,windows:e,dur:n=.8,durs:s={}}){let r=Pi(7);for(let o of this.parts)if(o.c0=o.c1=-1,t){let[a,c]=t,l=Math.min(.9,(c-a)*.7);o.c0=a+r()*(c-a-l),o.c1=o.c0+l}for(let o of this.layers){let a=e[o],c=this.byLayer(o);if(!a){for(let d of c)d.a0=d.a1=-1;continue}let l=s[o]??n,h=[...new Set(c.map((d,p)=>d.seq??p))].sort((d,p)=>d-p),u=Math.max(0,a[1]-a[0]-l);c.forEach((d,p)=>{let f=h.indexOf(d.seq??p);d.a0=a[0]+(h.length>1?u*(f/(h.length-1)):0),d.a1=d.a0+l})}return this.events=this.parts.filter(o=>o.a1>0).map(o=>({t:o.a1,layer:o.layer,part:o})).sort((o,a)=>o.t-a.t),this.landings=this.parts.filter(o=>o.c1>0).map(o=>o.c1).sort((o,a)=>o-a),this}phase(t,e){return t.c0>=0&&e<t.c0?["home",1]:t.c0>=0&&e<t.c1?["collapse",(e-t.c0)/(t.c1-t.c0)]:t.a0<0||e<t.a0?t.c0>=0||t.a0>=0?["floor",0]:["home",1]:e<t.a1?["build",(e-t.a0)/(t.a1-t.a0)]:["home",1]}restore(){for(let t of this.parts)t.obj.position.copy(t.homeLocal.pos),t.obj.quaternion.copy(t.homeLocal.quat),t.obj.scale.copy(t.homeLocal.scale)}at(t,e,n,s,r,o){let a=n.pos.clone().addScaledVector(s,t.dist),c=.78;if(e<c){let l=r0(e/c),h=.5+.12*t.flat.pos.distanceTo(a),u=t.flat.pos.clone().addScaledVector(a0,h),d=a.clone().addScaledVector(s,t.dist*.9).addScaledVector(a0,.15);zM(r,t.flat.pos,u,d,a,l),o.slerpQuaternions(t.flat.quat,n.quat,Ci((e/c-.05)/.85))}else{let l=Vp((e-c)/(1-c));r.copy(a).lerp(n.pos,l),o.copy(n.quat),t.spin&&o.premultiply(NM.setFromAxisAngle(s,t.spin*Math.PI*2*(1-l)))}}apply(t){var l;this.root.updateWorldMatrix(!0,!0);let e=this.root.getWorldQuaternion(new He),n=new k,s=new He,r={pos:new k,quat:new He},o=new k,a=0,c={};for(let h of this.parts){let[u,d]=this.phase(h,t);if(c[l=h.layer]??(c[l]={placed:0,total:0}),c[h.layer].total+=h.count,u==="home"){a+=h.count,c[h.layer].placed+=h.count;continue}let p=h.obj;u==="floor"?(n.copy(h.flat.pos),s.copy(h.flat.quat)):(p.updateWorldMatrix(!0,!1),p.matrixWorld.decompose(r.pos,r.quat,DM),o.copy(h.from).applyQuaternion(e),this.at(h,u==="collapse"?1-r0(d):d,r,o,n,s)),Rc.compose(n,s,h.homeScale),ru.copy(p.parent.matrixWorld).invert(),Rc.premultiply(ru),Rc.decompose(p.position,p.quaternion,UM),p.updateMatrixWorld(!0)}return{placed:a,total:this.total,perLayer:c}}};function si(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ge;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=qp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);let f=qp(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(f)}}}return c}function qp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new An(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<e;f++){let x=h.getComponent(d,f);a.setComponent(d+u,f,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Yp={cyan:{accent:"#22c6e3",glow:"#4ceffe",deep:"#1999b6"},magenta:{accent:"#ff1f8e",glow:"#c040ff",deep:"#c4126a"},violet:{accent:"#7b2cff",glow:"#a46bff",deep:"#5418c9"},cobalt:{accent:"#1f4dff",glow:"#5a85ff",deep:"#1636b8"},lime:{accent:"#bff21a",glow:"#d8ff3c",deep:"#7fae00"}};function Zp(i,{darkEnv:t=null}={}){let e=r=>new Bn(r),n=r=>new Fn(r),s={color:"#eef1f6",roughness:.42,metalness:0,transparent:!0,opacity:.55,depthWrite:!1,side:wn,clearcoat:1,clearcoatRoughness:.06,iridescence:.3,iridescenceIOR:1.3};return{pal:i,shell:e({color:"#eceef1",roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.06}),shellIn:e({color:"#dfe2e7",roughness:.55,metalness:0,clearcoat:.3,clearcoatRoughness:.3}),accent:e({color:i.accent,roughness:.26,metalness:0,clearcoat:1,clearcoatRoughness:.06}),anodized:e({color:i.accent,roughness:.3,metalness:.6,clearcoat:.6,clearcoatRoughness:.12}),glow:n({color:"#000000",emissive:i.glow,emissiveIntensity:2.2}),graphite:n({color:"#2b2f36",roughness:.38,metalness:.7}),gunmetal:n({color:"#4d545e",roughness:.28,metalness:.9}),black:e({color:"#0b0c0f",roughness:.3,metalness:.1,clearcoat:.8,clearcoatRoughness:.12,envMap:t}),steel:n({color:"#c3c9d1",roughness:.2,metalness:1}),rubber:n({color:"#17181b",roughness:.78,metalness:0}),pcb:n({color:"#121a26",roughness:.55,metalness:.15}),lens:e({color:"#020203",roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMap:t,envMapIntensity:1.4}),glass:e({color:"#ffffff",roughness:.02,metalness:0,transmission:1,thickness:.04,ior:1.45,specularIntensity:.7,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1}),frost:e(s),frostTint:e({...s,color:"#ffffff",vertexColors:!0}),jelly:e({color:i.accent,roughness:.22,metalness:0,transparent:!0,opacity:.42,depthWrite:!1,side:wn,clearcoat:1,clearcoatRoughness:.08,emissive:i.accent,emissiveIntensity:.05}),jellyEdge:n({color:i.deep,emissive:i.accent,emissiveIntensity:.5,roughness:.3}),clearPlastic:e({color:"#f4fbff",roughness:.12,metalness:0,transparent:!0,opacity:.45,depthWrite:!1,side:wn,clearcoat:1,clearcoatRoughness:.04}),chrome:n({color:"#e9edf2",roughness:.12,metalness:1}),deep:e({color:i.deep,roughness:.3,metalness:.4,clearcoat:.6,clearcoatRoughness:.12})}}function Cc(i,t=.03,{ribs:e=40,depth:n=.18,seg:s=null,radial:r=10}={}){let o=new Pn(i.map(p=>p.isVector3?p:new k(...p))),a=o.getLength(),c=s??Math.max(24,Math.round(a*e*4)),l=new cs(o,c,t,r,!1),h=l.attributes.position,u=new k,d=new k;for(let p=0;p<=c;p++){o.getPointAt(p/c,u);let f=1+n*Math.sin(p/c*a*e*Math.PI*2);for(let x=0;x<=r;x++){let g=p*(r+1)+x;d.fromBufferAttribute(h,g).sub(u).multiplyScalar(f).add(u),h.setXYZ(g,d.x,d.y,d.z)}}return l.computeVertexNormals(),l}function au(i,t,e,n=32,s=10){let r=new Pn(i.map(h=>h.isVector3?h:new k(...h))),o=new cs(r,n,1,s,!1),a=o.attributes.position,c=new k,l=new k;for(let h=0;h<=n;h++){r.getPointAt(h/n,c);let u=t+(e-t)*Math.pow(h/n,.8);for(let d=0;d<=s;d++){let p=h*(s+1)+d;l.fromBufferAttribute(a,p).sub(c).multiplyScalar(u).add(c),a.setXYZ(p,l.x,l.y,l.z)}}return o.computeVertexNormals(),o}function io(i,t,{cast:e=!0,receive:n=!0}={}){let s=new hn(i,t);return s.castShadow=e,s.receiveShadow=n,s}function $p(i,{u:t=[0,1,16],v:e=[0,1,16],thick:n=.02}={}){let[s,r,o]=t,[a,c,l]=e,h=(w,v)=>i(s+(r-s)*(w/o),a+(c-a)*(v/l)),u=Math.abs(r-s)*.001,d=Math.abs(c-a)*.001,p=(w,v,E)=>Math.max(Math.min(v,E),w),f=(w,v,E)=>Math.min(Math.max(v,E),w),x=(w,v)=>{let E=s+(r-s)*(w/o),T=a+(c-a)*(v/l),b=Math.sign(r-s)||1,C=Math.sign(c-a)||1,F=i(f(E+b*u,s,r),T).sub(i(p(E-b*u,s,r),T)).multiplyScalar(b),X=i(E,f(T+C*d,a,c)).sub(i(E,p(T-C*d,a,c))).multiplyScalar(C);return F.cross(X).normalize()},g=[],m=[],y=w=>{let v=g.length/3;for(let E=0;E<=l;E++)for(let T=0;T<=o;T++){let b=h(T,E).addScaledVector(x(T,E),w*n/2);g.push(b.x,b.y,b.z)}for(let E=0;E<l;E++)for(let T=0;T<o;T++){let b=v+E*(o+1)+T,C=b+1,F=b+(o+1),X=F+1;w>0?m.push(b,C,X,b,X,F):m.push(b,X,C,b,F,X)}};y(1),y(-1);let _=w=>{let v=g.length/3;for(let[E,T]of w){let b=h(E,T),C=x(E,T),F=b.clone().addScaledVector(C,n/2),X=b.clone().addScaledVector(C,-n/2);g.push(F.x,F.y,F.z,X.x,X.y,X.z)}for(let E=0;E<w.length-1;E++){let T=v+E*2;m.push(T,T+1,T+3,T,T+3,T+2)}},M=w=>Array.from({length:w+1},(v,E)=>E);_(M(o).map(w=>[w,0])),_(M(o).map(w=>[w,l]).reverse()),_(M(l).map(w=>[0,w]).reverse()),_(M(l).map(w=>[o,w]));let S=new Ge;return S.setAttribute("position",new we(g,3)),S.setIndex(m),S.computeVertexNormals(),S}var c0=1,lu=(i,t=6)=>Math.max(t,Math.round(i*c0));var ds=(i,t,e)=>new fe().makeTranslation(i,t,e),Jp=i=>new fe().makeRotationX(i);var kM=i=>new fe().makeRotationZ(i),so=(...i)=>i.reduce((t,e)=>t.multiply(e),new fe),Nr=()=>Jp(Math.PI/2),l0=()=>Jp(-Math.PI/2),HM=()=>kM(-Math.PI/2);function GM(i,t=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,r=s/3,o=new Float64Array(r*3),a=new Float64Array(r*3);for(let f=0;f<r;f++){let x=f*9,g=n[x+3],m=n[x+4],y=n[x+5],_=n[x+6]-g,M=n[x+7]-m,S=n[x+8]-y,w=n[x]-g,v=n[x+1]-m,E=n[x+2]-y,T=M*E-S*v,b=S*w-_*E,C=_*v-M*w,F=Math.hypot(T,b,C);o[f*3]=T,o[f*3+1]=b,o[f*3+2]=C,F>0&&(a[f*3]=T/F,a[f*3+1]=b/F,a[f*3+2]=C/F)}let c=1e5,l=new Map,h=new Array(s);for(let f=0;f<s;f++){let x=`${Math.round(n[f*3]*c)},${Math.round(n[f*3+1]*c)},${Math.round(n[f*3+2]*c)}`;h[f]=x;let g=l.get(x);g?g.push(f/3|0):l.set(x,[f/3|0])}let u=Math.cos(t*Ce),d=new Float32Array(s*3);for(let f=0;f<s;f++){let x=f/3|0,g=a[x*3],m=a[x*3+1],y=a[x*3+2],_=0,M=0,S=0;for(let v of l.get(h[f]))g*a[v*3]+m*a[v*3+1]+y*a[v*3+2]>=u&&(_+=o[v*3],M+=o[v*3+1],S+=o[v*3+2]);let w=Math.hypot(_,M,S)||1;d[f*3]=_/w,d[f*3+1]=M/w,d[f*3+2]=S/w}let p=new Ge;return p.setAttribute("position",new An(new Float32Array(n),3)),p.setAttribute("normal",new An(d,3)),p}function VM(i){let t=i.index?i.toNonIndexed():i,e=new Ge;return e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),e}function hu(i,t,e,n){let s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=n[0]-t[0],c=n[1]-t[1],l=n[2]-t[2],h=r*l-o*c,u=o*a-s*l,d=s*c-r*a;h*h+u*u+d*d<1e-18||i.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2])}var Ii=(i,t,e,n,s)=>{hu(i,t,e,n),hu(i,t,n,s)};function Kp(i,t,e,n,s,r){let o=n[0]-e[0],a=n[1]-e[1],c=n[2]-e[2],l=s[0]-e[0],h=s[1]-e[1],u=s[2]-e[2];(a*u-c*h)*t[0]+(c*l-o*u)*t[1]+(o*h-a*l)*t[2]>=0?Ii(i,e,n,s,r):Ii(i,e,r,s,n)}function Ic(i,t){let e=new Ge;return e.setAttribute("position",new we(i,3)),GM(e,t)}function sa(i){let t=[];for(let[e,n,s,r,o,a]of i){let c=r-e/2,l=r+e/2,h=o-n/2,u=o+n/2,d=a-s/2,p=a+s/2;Ii(t,[c,u,p],[l,u,p],[l,u,d],[c,u,d]),Ii(t,[l,h,p],[l,h,d],[l,u,d],[l,u,p]),Ii(t,[c,h,d],[c,h,p],[c,u,p],[c,u,d]),Ii(t,[c,h,p],[l,h,p],[l,u,p],[c,u,p]),Ii(t,[l,h,d],[c,h,d],[c,u,d],[l,u,d]),Ii(t,[c,h,d],[l,h,d],[l,h,p],[c,h,p])}return Ic(t,30)}var ia=(i,t,e)=>sa([[i,t,e,0,0,0]]);function WM(i,t=!0,e=30){let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let o=i[r],a=i[(r+1)%s];for(let c=0;c<o.length-1;c++)Ii(n,o[c],a[c],a[c+1],o[c+1])}return Ic(n,e)}var XM=(i,t=0)=>Array.from({length:i},(e,n)=>t+n/i*ae);function In(i,t=16,e=30,n=0,s=6){let r=lu(t,s),o=XM(r,n);return WM(o.map(a=>i.map(([c,l])=>[c*Math.cos(a),l,-c*Math.sin(a)])),!0,Math.max(e,360/r+5))}function qM(i,t,e,n,s,r,o=3){let a=[],c=(h,u,d)=>[h*Math.cos(u),d,-h*Math.sin(u)],l=lu(o,2);for(let h=0;h<l;h++){let u=Qt(s,r,h/l),d=Qt(s,r,(h+1)/l);Ii(a,c(t,u,e),c(t,d,e),c(t,d,n),c(t,u,n)),Ii(a,c(t,u,n),c(t,d,n),c(i,d,n),c(i,u,n)),Ii(a,c(i,u,n),c(i,d,n),c(i,d,e),c(i,u,e))}return Kp(a,[Math.sin(s),0,Math.cos(s)],c(i,s,e),c(t,s,e),c(t,s,n),c(i,s,n)),Kp(a,[-Math.sin(r),0,-Math.cos(r)],c(i,r,e),c(t,r,e),c(t,r,n),c(i,r,n)),Ic(a,40)}function Pc(i,t,e=16,n=6){let s=new Pn(i.map(r=>r.isVector3?r:new k(...r)),!1,"catmullrom",.5);return VM(new cs(s,lu(e,4),t,lu(n,4),!1))}function YM(i,t,e,n,s=8,r=0){let o=Math.round(n*s),a=[];for(let c=0;c<=o;c++){let l=r+c/s*ae;a.push([i*Math.cos(l),Qt(t,e,c/o),-i*Math.sin(l)])}return a}function cu(i,t,e=!1){let n=i/Math.sqrt(3),s=[],r=[];for(let c=0;c<6;c++){let l=c/6*ae+Math.PI/6;r.push([n*Math.cos(l),-n*Math.sin(l)])}let o=e?t*.68:t,a=e?.74:1;for(let c=0;c<6;c++){let[l,h]=r[c],[u,d]=r[(c+1)%6];Ii(s,[l,0,h],[u,0,d],[u,o,d],[l,o,h]),e&&Ii(s,[l,o,h],[u,o,d],[u*a,t,d*a],[l*a,t,h*a]),hu(s,[l*a,t,h*a],[u*a,t,d*a],[0,t*.6,0])}return Ic(s,40)}function ZM(i,t,e,n){let s=[],r=[],o=ae/i;for(let c=0;c<i;c++){let l=c*o;r.push([t,l-.29*o],[e,l-.15*o],[e,l+.15*o],[t,l+.29*o])}let a=([c,l],h)=>[c*Math.cos(l),h,-c*Math.sin(l)];for(let c=0;c<r.length;c++){let l=r[c],h=r[(c+1)%r.length];Ii(s,a(l,0),a(h,0),a(h,n),a(l,n)),hu(s,a(l,n),a(h,n),[0,n,0])}return Ic(s,30)}var uu=class{constructor(){this.m=new Map}add(t,e,n=null){return n&&e.applyMatrix4(n),this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e),this}},ra=class{constructor(t){this.mats=t,this.root=new Te,this.bags=new Map([[this.root,new uu]]),this.spinners=[],this.slides=[]}get B(){return this.bags.get(this.root)}node(t,e=this.root){let n=new Te;return n.name=t,e.add(n),this.bags.set(n,new uu),n}bag(t){return this.bags.get(t)}spin(t,e,n){this.spinners.push({name:t.name,axis:e,rate:n})}slide(t,e,n){this.slides.push({name:t.name,axis:e,travel:n})}done(){let{glow:t,glass:e}=this.mats;for(let[n,s]of this.bags)for(let[r,o]of s.m){let a=o.length===1?o[0]:si(o,!1),c=r===t||r===e,l=io(a,r,{cast:!c,receive:!c});r===e&&(l.userData.clear=!0),n.add(l)}return this}};function h0(i,t,{y0:e,y1:n,r:s,rc:r=.8*s,n:o=3,lit:a=-1,segs:c=12,ends:l=!0}){let{M:h,glow:u}=t,d=(n-e)/(o-.32),p=.68*d;l&&(i.add(h.black,In([[.5*r,e],[r,e]],c)),i.add(h.black,In([[r,n],[.5*r,n]],c)));for(let f=0;f<o;f++){let x=e+f*d,g=x+p;if(i.add(h.black,In([[r,x],[s,x+.24*p],[s,g-.3*p]],c)),i.add(h.chrome,In([[s,g-.3*p],[r,g]],c)),f<o-1){let m=f===a;i.add(m?u:h.black,In([[r*(m?1.015:1),g],[r*(m?1.015:1),x+d]],c))}}}var Lc={};Lc.jointCap=(i,t,e)=>{let{M:n,glow:s,glass:r}=i,o=new ra(i),a=e.r,c=e.w??.5*a,l=e.faces===1?[1]:[1,-1],h=e.screws??5,u=t()*ae,d=16;o.B.add(n.graphite,In([[.78*a,-c],[.95*a,-c],[a,-c+.05*a],[a,c-.05*a],[.95*a,c],[.78*a,c]],d,30,0,10),Nr()),l.length===1&&(o.B.add(n.graphite,In([[0,-c],[.78*a,-c]],d),Nr()),o.B.add(n.chrome,In([[0,-c-.06*a],[.2*a,-c-.06*a],[.26*a,-c]],10),Nr())),o.B.add(n.chrome,In([[a,-.035*a],[1.025*a,0],[a,.035*a]],d,30,0,10),Nr());let p=o.node("lens"),f=o.bag(p),x=[[.8*a,c-.01*a],...[0,1,2,3].map(g=>{let m=g/3*Math.PI;return[.6825*a+.1175*a*Math.cos(m),c+.07*a*Math.sin(m)]}),[.565*a,c-.09*a]];for(let g of l){let m=y=>y?so(g>0?Nr():l0(),y):g>0?Nr():l0();o.B.add(n.chrome,In(x,d,65,0,10),m());for(let y=0;y<h;y++){let _=u+(y+.5)/h*ae;o.B.add(n.chrome,cu(.085*a,.045*a,!1),m(ds(.875*a*Math.cos(_),c,-.875*a*Math.sin(_))))}o.B.add(n.accent,In([[.6*a,c-.08*a],[0,c-.08*a]],d),m()),o.B.add(s,In([[.355*a,c-.072*a],[.305*a,c-.072*a]],d),m()),o.B.add(s,In([[.09*a,c-.072*a],[0,c-.05*a]],10),m()),o.B.add(r,In([[.6*a,c-.05*a],[.3*a,c-.022*a],[0,c-.015*a]],d),m()),f.add(n.black,In([[.25*a,c-.006*a],[.165*a,c-.006*a]],d),m());for(let y=0;y<3;y++){let _=u+y/3*ae+.22,M=u+(y+1)/3*ae-.22;f.add(n.black,qM(.42*a,.54*a,c-.045*a,c-.012*a,_,M,2),m())}}return o.spin(p,[0,0,1],1),o};Lc.segmentMech=(i,t,e)=>{let{M:n,glow:s}=i,r=new ra(i),o=r.B,a=e.len,c=e.r,l=e.r1??.82*c,h=H=>Qt(c,l,De(H/a)),u=a*(e.t0??.05),d=a*(e.t1??.95),p=H=>Qt(u,d,H),f=h((u+d)/2),x=e.core?[e.core[0]*a,e.core[1]*a]:null,g=e.coreR??.72*c,m=t()<.5?1:-1,y=()=>(t()-.5)*.06,_=.075*c,M=H=>H>0?Nr():l0(),S=(H,z,B)=>o.add(n.black,In([[0,H],[B*h(H),H],[B*h(z),z],[0,z]],10)),w=(H,z,B,J,W=!0)=>{o.add(n.graphite,ia((B-z)*f,_,2*J*f),ds((z+B)/2*f,H,0)),W&&o.add(n.chrome,ia(.035*f,_*.7,1.8*J*f),ds((B+.0175)*f,H,0))},v=(H,z,B,J)=>{let W=B/f+.03,Y=W+.13;w(H,-.1,.45,.58,!1);let Z=.45*f,ct=J+.08*f;o.add(n.chrome,sa([[.15*f,_*.9,.3*f,J,H,.57*f],[.15*f,_*.9,.3*f,J,H,-.57*f]]));let wt=(W+Y)/2*f,tt=(Y-W)*f;o.add(n.graphite,sa([[ct-Z,_,tt,(Z+ct)/2,H,wt],[ct-Z,_,tt,(Z+ct)/2,H,-wt]])),o.add(n.chrome,sa([[.03*f,_*.7,tt*.85,ct+.015*f,H,wt],[.03*f,_*.7,tt*.85,ct+.015*f,H,-wt]])),o.add(n.chrome,In([[0,-(Y+.03)*f],[.05*c,-(Y+.03)*f],[.05*c,(Y+.03)*f],[0,(Y+.03)*f]],8),so(ds(z,H,0),Nr()))},E=(H,z,B,J,W,Y=!1)=>{let Z=Math.sign(J);o.add(n.graphite,ia(1.5*W,_,Math.abs(J-B)),ds(z,H,(B+J)/2)),o.add(n.chrome,cu(.075*c,.04*c),so(ds(z,H,J),M(Z))),Y&&o.add(s,ia(.3*W,.45*_,.02*c),ds(z-.5*W,H,J+Z*.01*c))},T=(H,z,B,J,W=[.18,.76],Y=10,Z=n.graphite)=>{let ct=new k(...H),wt=new k(...z).sub(ct),tt=wt.length();wt.normalize();let bt=new He().setFromUnitVectors(new k(0,1,0),wt),Ot=()=>new fe().compose(ct,bt,new k(1,1,1)),Zt=.58*tt,Nt=.16*B;o.add(Z,In([[.5*B,0],[B-Nt,0],[B,Nt],[B,Zt-Nt],[B-Nt,Zt],[.56*B,Zt],[.56*B,Zt+.55*B],[.36*B,Zt+.65*B]],Y),Ot());for(let Rt of W)o.add(n.chrome,In([[B,Rt*Zt-.09*B],[1.09*B,Rt*Zt],[B,Rt*Zt+.09*B]],Y),Ot());o.add(n.graphite,ia(.95*B,.36*B,.95*B),so(Ot(),ds(0,-.18*B,0)));let _t=.085*tt,yt=tt-_t,ut=r.node(J);r.bag(ut).add(n.chrome,In([[.3*B,Zt-1.4*_t],[.3*B,yt-.45*B],[.5*B,yt-.36*B],[.5*B,yt],[0,yt]],8),Ot()),r.slide(ut,wt.toArray(),_t)},b=(H,z)=>o.add(n.black,Pc(H,z,12,5)),C=(H,z,B,J,W)=>{let Y=.045*f;o.add(n.graphite,sa([[Y,.08*c,2*B,W,H,z],[W-J,.08*c,Y,(J+W)/2,H,z+B-Y/2],[W-J,.08*c,Y,(J+W)/2,H,z-B+Y/2]])),o.add(n.chrome,cu(.06*c,.03*c),so(ds(W+Y/2,H,z+.45*B*m),HM()))},F=(H,z,B,J)=>{for(let W=0;W<z;W++){let Y=(W-(z-1)/2)*J;o.add(W===1?n.gunmetal:n.black,Pc(H.map(([Z,ct,wt])=>[Z+Y,ct,wt]),B,8,4))}},X=(H,z,B,J,W,Y=!1)=>{let Z=Math.sign(B),ct=B+Z*.07*c;o.add(n.graphite,sa([[W,.07*c,.035*c,H,z,ct],[.04*c,.07*c,Math.abs(ct-J),H-W/2,z,(ct+J)/2]])),o.add(n.chrome,cu(.055*c,.03*c),so(ds(H+.22*W,z,ct+Z*.0175*c),M(Z))),Y&&o.add(s,ia(.05*c,.035*c,.02*c),ds(H-.18*W,z,ct+Z*.0275*c))},U=(H,z,B,J,W,Y,Z,ct,wt,tt=0)=>{let bt=Z*(Y+1.6)/2,Ot=Z*(Y-2)/2,Zt=.06*c,Nt=r.node(H);Nt.position.set(z,B,J),Nt.rotation.z=tt;let _t=r.bag(Nt);_t.add(ct,ZM(Y,Ot,bt,Zt),M(W)),_t.add(ct,In([[.34*bt,Zt-.005],[.12*bt,Zt+.04*c],[0,Zt+.045*c]],7),M(W)),o.add(n.black,In([[.2*bt,-.18*c],[.2*bt,.005]],8),so(ds(z,B,J),M(W))),r.spin(Nt,[0,0,1],wt*W)};if(x){let H=[u+_/2,d-_/2];x[0]-u>.03&&S(u,x[0]-.01,.36),d-x[1]>.03&&S(x[1]+.01,d,.36),w(H[0],-.1,.92,.2),w(H[1],-.1,.92,.2);let z=.12*c,B=.78*f,J=m*.6*f;T([B,H[0]+_/2,J],[B,H[1]-_/2,J],z,"rod"),E(H[0],B,m*.18*f,m*.8*f,z),E(H[1],B,m*.18*f,m*.8*f,z);let W=.07*c,Y=g+.05*c+W,Z=-m*.14*f;b([H[0],x[0]-.02*a,(x[0]+x[1])/2,x[1]+.02*a,H[1]].map((wt,tt)=>[tt===0||tt===4?.6*f:Y+(tt===2?.01*c:0),wt,Z*[.6,.95,1,.95,.6][tt]]),W),o.add(s,Pc([[Y-.01*c,p(.1),m*.1*f],[Y-.01*c,p(.9),m*.1*f]],.032*c,1,6));for(let wt of[x[0]+.035*a,x[1]-.035*a])C(wt,-m*.02*f,.28*f,g,Y+W+.03*c);let ct=m*.9*f;F([0,.33,.66,1].map((wt,tt)=>[[.46,.5,.5,.46][tt]*f,p(wt),ct]),2,.042*c,.09*c);for(let wt of[.33,.66])X(.5*f,p(wt),ct,m*.8*f,.3*c);U("gear",.55*f,p(.84),-m*.62*f,-m,10,.035*c,n.gunmetal,1.2)}else{S(u,d,.36);let H=.3*c,z=tt=>Qt(1.1,.7,tt)*f,B=[p(0)+_/2,p(.35+y()),p(.66+y()),p(1)-_/2],J=tt=>z(tt)+.26*f;v(B[0],z(0),H,J(0)),v(B[3],z(1),H,J(1)),w(B[1],-.1,.38,.58,!1),w(B[2],-.1,.38,.58,!1),o.add(s,Pc([[.6*f,p(.04),0],[.41*f,p(.8),0]],.03*c,1,6)),T([z(0),B[0]+_/2,0],[z(1),B[3]-_/2,0],H,"rod",[.12,.5,.86],12);let W=.07*c;for(let tt of[1,-1])b([0,.33,.66,1].map((bt,Ot)=>[J(bt)+[0,.02,.025,0][Ot]*f,Qt(B[0],B[3],bt),tt*(.6+[0,.02,.02,0][Ot]*tt*m)*f]),W);C(p(.5),0,.72*f,z(.5)-.05*f,z(.5)+.39*f);let Y=.45*f,Z=-m*.82*f,ct=.12*c;T([Y,B[3]-_/2,Z],[Y,B[1]+_/2,Z],ct,"rod2",[.18,.76],10,n.gunmetal),E(B[3],Y,-m*.5*f,-m*.97*f,ct,!0),E(B[1],Y,-m*.5*f,-m*.97*f,ct,!0);let wt=m*.8*f;F([0,.3,.6,.74].map((tt,bt)=>[[.48,.54,.54,.48][bt]*f,p(tt),wt]),3,.042*c,.088*c);for(let tt of[B[1],B[2]])X(.52*f,tt,wt,m*.55*f,.34*c,!0);{let tt=p(.84),bt=m*.74*f,Ot=.042*c,Zt=11,Nt=8;U("gearA",.74*f,tt,bt,m,Zt,Ot,n.gunmetal,1);let _t=Ot*(Zt+Nt)/2,yt=-.3,ut=Math.atan2(Math.cos(yt),Math.sin(yt));U("gearB",.74*f+_t*Math.sin(yt),tt+_t*Math.cos(yt),bt,m,Nt,Ot,n.chrome,-Zt/Nt,ut+Math.PI+Zt/Nt*ut-Math.PI/Nt)}U("gearC",.76*f,p(.18),-m*.74*f,-m,10,.04*c,n.gunmetal,1.3)}return r};Lc.glassRam=(i,t,e)=>{let{M:n,glow:s,glass:r}=i,o=new ra(i),a=e.len,c=e.r,l=Math.min(.13*a,.75*c),h=1.2*c;h0(o.B,i,{y0:0,y1:l,r:h,rc:.9*h,n:2,segs:12}),h0(o.B,i,{y0:a-l,y1:a,r:h,rc:.9*h,n:2,segs:12}),o.B.add(r,In([[c,l-.01*a],[c,a-l+.01*a]],18)),o.B.add(n.black,In([[.36*c,.5*l],[.36*c,a-.5*l]],10));let u=l+.015*a,d=a-l-.015*a,p=De(Math.round((d-u)/(.4*c)),5,14);o.B.add(n.black,Pc(YM(.66*c,u,d,p,5,t()*ae),.085*c,p*5,4));let f=d-u,x=u+.06*f,g=x+.3*f,m=(x+g)/2,y=o.node("sleeve");return o.bag(y).add(n.graphite,In([[.36*c,x],[.43*c,x],[.5*c,x+.06*c],[.5*c,g-.06*c],[.43*c,g],[.36*c,g]],12)),o.bag(y).add(s,In([[.51*c,m-.05*c],[.51*c,m+.05*c]],12)),o.slide(y,[0,1,0],.58*f),o};Lc.ribbedNeck=(i,t,e)=>{let n=new ra(i),s=e.n??3;return h0(n.B,i,{y0:0,y1:e.len,r:e.r,rc:.8*e.r,n:s,lit:e.lit??Math.min(1,s-2),segs:12}),n};var jp=new WeakMap,$M=i=>JSON.stringify(i,(t,e)=>typeof e=="number"?Math.round(e*1e4)/1e4:e);function KM(i,t,e){let n=jp.get(t.M);n||jp.set(t.M,n=new Map);let s=`${i}|${t.glow.uuid}|${t.glass.uuid}|${$M(e)}`,r=n.get(s);if(r)return r;c0=De(e.detail??1,.3,1.5);let o;try{o=Lc[i](t,Pi((e.seed??1)*2654435761>>>0),e).done()}finally{c0=1}let a=0,c=0;o.root.traverse(h=>{h.isMesh&&(a+=h.geometry.attributes.position.count/3,c++)}),o.root.updateMatrixWorld(!0);let l=new ui().setFromObject(o.root,!0).getCenter(new k).toArray();return r={root:o.root,spinners:o.spinners,slides:o.slides,tris:Math.round(a),meshes:c,center:l},n.set(s,r),r}function jM(i,t,e,n=1){let s=t.root.clone(!0);s.name=i;let r=[];s.traverse(c=>{c.isMesh&&c.userData.clear&&r.push(c)});let o=t.spinners.map(c=>{let l=s.getObjectByName(c.name);return{obj:l,axis:[...c.axis],rate:c.rate*n,rest:l.quaternion.clone(),ax:new k(...c.axis)}}),a=t.slides.map(c=>{let l=s.getObjectByName(c.name);return{obj:l,axis:[...c.axis],travel:c.travel,rest:l.position.clone(),ax:new k(...c.axis)}});return s.userData={kind:i,r:e.r,len:e.len??0,tris:t.tris,meshes:t.meshes,center:[...t.center],spinners:o,slides:a,clear:r},s}function Qp(i,t,e,n){return jM(i,KM(i,t,e),e,n)}function oa(i,{r:t=.32,w:e=null,seed:n=1,detail:s=1,faces:r=2,screws:o=5,rate:a=1}={}){return Qp("jointCap",i,{r:t,w:e??.5*t,seed:n,detail:s,faces:r,screws:o},a)}function Dc(i,{len:t=.15,r:e=.19,n=3,seed:s=1,detail:r=1,lit:o=null}={}){return Qp("ribbedNeck",i,{len:t,r:e,n,seed:s,detail:r,lit:o??Math.min(1,n-2)})}var eT=new He;var Bc=1,Br=(i,t=6)=>Math.max(t,Math.round(i*Bc)),$e=(i,t,e)=>new fe().makeTranslation(i,t,e),lm=i=>new fe().makeRotationX(i),fu=i=>new fe().makeRotationY(i),hm=i=>new fe().makeRotationZ(i),_i=(...i)=>i.reduce((t,e)=>t.multiply(e),new fe),Ur=()=>hm(-Math.PI/2),um=()=>hm(Math.PI/2),tm=()=>lm(Math.PI/2),JM=()=>new fe().set(0,1,0,0,0,0,-1,0,-1,0,0,0,0,0,0,1),u0=()=>lm(Math.PI/2);function dm(i,t=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,r=s/3,o=new Float64Array(r*3),a=new Float64Array(r*3);for(let f=0;f<r;f++){let x=f*9,g=n[x+3],m=n[x+4],y=n[x+5],_=n[x+6]-g,M=n[x+7]-m,S=n[x+8]-y,w=n[x]-g,v=n[x+1]-m,E=n[x+2]-y,T=M*E-S*v,b=S*w-_*E,C=_*v-M*w,F=Math.hypot(T,b,C);o[f*3]=T,o[f*3+1]=b,o[f*3+2]=C,F>0&&(a[f*3]=T/F,a[f*3+1]=b/F,a[f*3+2]=C/F)}let c=1e5,l=new Map,h=new Array(s);for(let f=0;f<s;f++){let x=`${Math.round(n[f*3]*c)},${Math.round(n[f*3+1]*c)},${Math.round(n[f*3+2]*c)}`;h[f]=x;let g=l.get(x);g?g.push(f/3|0):l.set(x,[f/3|0])}let u=Math.cos(t*Ce),d=new Float32Array(s*3);for(let f=0;f<s;f++){let x=f/3|0,g=a[x*3],m=a[x*3+1],y=a[x*3+2],_=0,M=0,S=0;for(let v of l.get(h[f]))g*a[v*3]+m*a[v*3+1]+y*a[v*3+2]>=u&&(_+=o[v*3],M+=o[v*3+1],S+=o[v*3+2]);let w=Math.hypot(_,M,S)||1;d[f*3]=_/w,d[f*3+1]=M/w,d[f*3+2]=S/w}let p=new Ge;return p.setAttribute("position",new An(new Float32Array(n),3)),p.setAttribute("normal",new An(d,3)),p}function pu(i){let t=i.index?i.toNonIndexed():i,e=new Ge;return e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),e}function d0(i,t,e,n){let s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=n[0]-t[0],c=n[1]-t[1],l=n[2]-t[2],h=r*l-o*c,u=o*a-s*l,d=s*c-r*a;h*h+u*u+d*d<1e-18||i.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2])}var Gs=(i,t,e,n,s)=>{d0(i,t,e,n),d0(i,t,n,s)};function m0(i,t){let e=new Ge;return e.setAttribute("position",new we(i,3)),dm(e,t)}function yi(i,{bottom:t=!1,topOnly:e=!1}={}){let n=[];for(let[s,r,o,a,c,l]of i){let h=a-s/2,u=a+s/2,d=c-r/2,p=c+r/2,f=l-o/2,x=l+o/2;Gs(n,[h,p,x],[u,p,x],[u,p,f],[h,p,f]),!e&&(Gs(n,[u,d,x],[u,d,f],[u,p,f],[u,p,x]),Gs(n,[h,d,f],[h,d,x],[h,p,x],[h,p,f]),Gs(n,[h,d,x],[u,d,x],[u,p,x],[h,p,x]),Gs(n,[u,d,f],[h,d,f],[h,p,f],[u,p,f]),t&&Gs(n,[h,d,f],[u,d,f],[u,d,x],[h,d,x]))}return m0(n,30)}function g0(i,t=!0,e=30){let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let o=i[r],a=i[(r+1)%s];for(let c=0;c<o.length-1;c++)Gs(n,o[c],a[c],a[c+1],o[c+1])}return m0(n,e)}var fm=(i,t=0)=>Array.from({length:i},(e,n)=>t+n/i*ae);function x0(i,t,e=30){return g0(i.map((n,s)=>t(n,s).map(([r,o])=>[r*Math.cos(n),o,-r*Math.sin(n)])),!0,e)}var Ke=(i,t=16,e=30)=>x0(fm(Br(t,6)),()=>i,e),em=(i,t,e,n)=>[[e,n-t],[i+.045,n-t],[i+.045,n-t+.02],[i,n-.02],[i,n+.02],[i+.045,n+t-.02],[i+.045,n+t],[e,n+t]];function mu(i,t,e=16,n=6,s=!1){let r=new Pn(i.map(o=>o.isVector3?o:new k(...o)),s,"catmullrom",.5);return pu(new cs(r,Br(e,6),t,Br(n,4),s))}function pm(i,t,e,n,s=10,{endPitch:r=0,phase:o=0}={}){let a=Math.round(n*s),c=[];for(let f=0;f<a;f++){let x=(f+.5)/s;c.push(r>0?Ci(Math.min(x,n-x)/.9):1)}let l=e-t,h=c.reduce((f,x)=>f+x,0),u=r>0?r+(l*s-a*r)/h:l/n,d=[[t,i*Math.cos(o),i*Math.sin(o)]],p=t;for(let f=0;f<a;f++){p+=(r>0?r+(u-r)*c[f]:u)/s;let x=o+(f+1)/s*ae;d.push([p,i*Math.cos(x),i*Math.sin(x)])}return d}var Li=(i,t,e=0,n=0)=>[e+i*Math.cos(t),n+i*Math.sin(t)],ro=(i,t,e=0)=>[i*Math.cos(t),e,-i*Math.sin(t)],Di=(i,t=16,e=0,n=0,s=0)=>{let r=Br(t,6);return Array.from({length:r},(o,a)=>Li(i,s+a/r*ae,e,n))};function Uc(i,t,e,n=2,s=0,r=0){let o=[],a=[[i/2-e,t/2-e,0],[-i/2+e,t/2-e,.5],[-i/2+e,-t/2+e,1],[i/2-e,-t/2+e,1.5]];for(let[c,l,h]of a)for(let u=0;u<=n;u++)o.push(Li(e,(h+.5*u/n)*Math.PI,s+c,r+l));return o}function nm(i){let t=0;for(let e=0;e<i.length;e++){let[n,s]=i[e],[r,o]=i[(e+1)%i.length];t+=n*o-r*s}return t}function im(i){let t=[];for(let e of i){let n=t[t.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>1e-7)&&t.push(e)}for(;t.length>2&&Math.hypot(t[0][0]-t[t.length-1][0],t[0][1]-t[t.length-1][1])<1e-7;)t.pop();return t}function mm(i){let t=[...i].sort((r,o)=>r[0]-o[0]||r[1]-o[1]),e=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[];for(let r of t){for(;n.length>=2&&e(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}let s=[];for(let r=t.length-1;r>=0;r--){let o=t[r];for(;s.length>=2&&e(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return n.slice(0,-1).concat(s.slice(0,-1))}function gm(i,t,e,n,s=3){let r=[],o=Br(s,2);for(let c=0;c<=o;c++)r.push(Li(t,Qt(e,n,c/o)));let a=Math.max(1,Math.round(o*i/t));for(let c=0;c<=a;c++)r.push(Li(i,Qt(n,e,c/a)));return r}function QM(i,t,e,n,s=6){let r=Math.asin(De((n-t)/e,-1,1)),o=Br(s,4),a=Array.from({length:o+1},(c,l)=>Li(e,-r-l/o*(Math.PI-2*r),0,n));return[[-i,0],[i,0],[i,t],...a,[-i,t]]}function sm(i,t){let e=i.length;return i.map((n,s)=>{let r=i[(s-1+e)%e],o=i[(s+1)%e],a=n[0]-r[0],c=n[1]-r[1],l=o[0]-n[0],h=o[1]-n[1],u=Math.hypot(a,c)||1,d=Math.hypot(l,h)||1,p=-c/u,f=a/u,x=-h/d,g=l/d,m=p+x,y=f+g,_=Math.hypot(m,y);_<1e-9?(m=p,y=f):(m/=_,y/=_);let M=t/Math.max(.35,m*p+y*f);return[n[0]+m*M,n[1]+y*M]})}function rm(i,t,e,n){let s=a=>a.map(([c,l])=>new Bt(c,l)),r=t.flat(),o=xi.triangulateShape(s(t[0]),t.slice(1).map(s));for(let[a,c,l]of o){let h=r[a],u=r[c],d=r[l],p=(u[0]-h[0])*(d[1]-h[1])-(u[1]-h[1])*(d[0]-h[0])>0,[f,x,g]=p===n?[h,u,d]:[h,d,u];d0(i,[f[0],e,-f[1]],[x[0],e,-x[1]],[g[0],e,-g[1]])}}function Mi(i,t=[],e=.1,{bevel:n=0,back:s=0,holeBevel:r=!0,bottom:o=!0,deg:a=30}={}){i=im(i),nm(i)<0&&i.reverse(),t=t.map(im).map(x=>nm(x)>0?x.reverse():x);let c=[i,...t],l=x=>x===0||r?n:0,h=x=>x===0||r?s:0,u=c.map((x,g)=>l(g)>0?sm(x,l(g)):x),d=c.map((x,g)=>h(g)>0?sm(x,h(g)):x),p=(x,g)=>[x[0],g,-x[1]],f=[];return c.forEach((x,g)=>{let m=h(g),y=e-l(g);for(let _=0;_<x.length;_++){let M=(_+1)%x.length;Gs(f,p(x[_],m),p(x[M],m),p(x[M],y),p(x[_],y)),l(g)>0&&Gs(f,p(x[_],y),p(x[M],y),p(u[g][M],e),p(u[g][_],e)),h(g)>0&&Gs(f,p(d[g][_],0),p(d[g][M],0),p(x[M],m),p(x[_],m))}}),rm(f,u,e,!0),o&&rm(f,d,0,!1),m0(f,a)}var Fr=.8,Oc=1;function Fc(i,t,{internal:e=!1,phase:n=0}={}){let s=t*i/2,r=s*Math.cos(20*Ce),o=e?s-Fr*t:s+Fr*t,a=e?s+Oc*t:s-Oc*t,c=Math.tan(20*Ce)-20*Ce,l=p=>{let f=Math.acos(r/Math.max(p,r));return Math.PI/(2*i)+c-(Math.tan(f)-f)},h=(e?.14:.04)*t,u=p=>(e?Math.PI/i-l(p):l(p))-h/p,d=[];for(let p=0;p<i;p++){let f=n+p/i*ae;d.push(Li(a,f-u(a)),Li(o,f-u(o)),Li(o,f+u(o)),Li(a,f+u(a)))}return d}var f0=(i,t,e,n)=>n+Math.PI+i/e*(n-t)-Math.PI/e,tw=(i,t,e,n)=>n+i/e*(t-n)-Math.PI/e;function p0(i,t,e,n,{style:s="holes",n:r=4,bore:o=.1,hub:a=.22,shaft:c=.06,lift:l=0,mat:h,hubMat:u,phase:d=0,bottom:p=!0}={}){let f=e*(t/2-Oc),x=Math.min(.028,.28*e,n*.22),g=[Di(o,8)],m=a+.02,y=f-Math.max(.9*e,.05);if(s!=="solid"&&r>0&&y-m>.1){let M=(m+y)/2;if(s==="spokes"){let S=Math.min(.6,.11/M);for(let w=0;w<r;w++)g.push(gm(m+.01,y,d+w/r*ae+S/2,d+(w+1)/r*ae-S/2,2))}else{let S=Math.min((y-m)*.36,Math.PI*M/r*.55);for(let w=0;w<r;w++)g.push(Di(S,8,...Li(M,d+(w+.5)/r*ae)))}}i.add(h,Mi(Fc(t,e,{phase:d}),g,n,{bevel:x,holeBevel:!1,bottom:p}));let _=n+.045;i.add(u,Ke([[a,n-.005],[a-.03,_],[c,_],[c,_+.05],[c-.016,_+.066],[0,_+.066]],8)),l>0&&i.add(u,Ke([[c,-l],[c,0]],6))}function zc(i,t,{top:e=30,bot:n=0,hole:s=0,k:r=1,bottom:o=!0}={}){let a=i/Math.sqrt(3),c=i/2*.97,l=Math.tan(e*Ce),h=Math.tan(n*Ce),u=[];for(let d=0;d<6;d++){let p=Li(a,d/6*ae),f=Li(a,(d+1)/6*ae);for(let x=0;x<r;x++){let g=Qt(p[0],f[0],x/r),m=Qt(p[1],f[1],x/r),y=Math.hypot(g,m),_=g/y,M=-m/y,S=n?Math.max(0,y-c)*h:0,w=t-(e?Math.max(0,y-c)*l:0),v=n?Math.min(c,y):y,E=e?Math.min(c,y):y,T=[[g,S,-m],[g,w,-m],[E*_,t,E*M],[s*_,t,s*M]],b=o?[[s*_,0,s*M],[v*_,0,v*M],...T]:T;s&&o&&b.push([s*_,0,s*M]),u.push(b)}}return g0(u,!0,24)}function ew(i=1,t=1.1,{sock:e=.5,depth:n=.5}={}){let s=e*i*Math.cos(Math.PI/6),r=.1*i,o=Math.PI/3;return x0(fm(12),a=>{let c=s/Math.cos((a%o+o)%o-o/2);return[[i,0],[i,t-r],[i-r,t],[c,t],[0,t-n*t]]},40)}function nw(i=1,t=.7,{arm:e=.12,len:n=.54,depth:s=.55}={}){let r=Math.atan2(e,n),o=Math.PI/4,a=[0,1,2,3].flatMap(l=>[0,r,o,Math.PI/2-r].map(h=>h+l*Math.PI/2)),c=l=>{let h=l%(Math.PI/2);return h>o&&(h=Math.PI/2-h),h<=r+1e-6?n/Math.cos(h):e/Math.sin(h)};return x0(a,l=>{let h=c(l)*i;return[[i,0],[.9*i,.72*t],[h,t-.05*t],[0,t-s*t]]},50)}var Es=(i,t)=>zc(i,t,{top:30,bottom:!1}),du=class{constructor(){this.m=new Map}add(t,e,n=null){return n&&e.applyMatrix4(n),this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e),this}},jn=class{constructor(t){this.mats=t,this.root=new Te,this.bags=new Map([[this.root,new du]]),this.spinners=[],this.slides=[],this.feet=[]}get B(){return this.bags.get(this.root)}node(t,e=this.root){let n=new Te;return n.name=t,e.add(n),this.bags.set(n,new du),n}bag(t){return this.bags.get(t)}spin(t,e,n){this.spinners.push({name:t.name,axis:e,rate:n})}slide(t,e,n){this.slides.push({name:t.name,axis:e,travel:n})}done(){let{glow:t,glass:e}=this.mats;for(let[n,s]of this.bags)for(let[r,o]of s.m){let a=o.length===1?o[0]:si(o,!1),c=r===t||r===e,l=io(a,r,{cast:!c,receive:!c});r===e&&(l.userData.clear=!0),n.add(l)}return this}};function v0(i,t,e,n){i.add(t,Ke([[e*.78,-n],[e,-n+.14],[e,.02]],6))}var ri={};ri.hexBolt=(i,t)=>{let{M:e}=i,n=new jn(i),s=t()<.35?e.graphite:e.chrome;return n.B.add(e.chrome,Ke([[1,0],[1,.1],[.55,.16]],12,40)),n.B.add(s,zc(1.3,.52,{top:30,bottom:!1}),$e(0,.14,0)),v0(n.B,s,.4,1.1),n};ri.capScrew=(i,t)=>{let{M:e}=i,n=new jn(i),s=t()<.55?e.graphite:e.chrome;return n.B.add(s,ew(1,.95)),v0(n.B,s,.6,1.2),n};ri.panScrew=(i,t)=>{let{M:e}=i,n=new jn(i),s=t()<.75?e.chrome:e.graphite;return n.B.add(s,nw(1,.7)),v0(n.B,s,.5,1.1),n};ri.spurGear=(i,t,{lift:e=.22}={})=>{let{M:n}=i,s=new jn(i),r=10+Math.floor(t()*5),o=2/(r+2*Fr),a=t()<.45,c=s.node("spin0");return c.position.y=e,p0(s.bag(c),r,o,.2,{style:["solid","spokes","holes"][Math.floor(t()*3)],n:4,bore:.09,hub:.22,shaft:.07,lift:e,mat:a?n.chrome:n.gunmetal,hubMat:n.chrome}),s.B.add(n.black,Ke([[.24,0],[.24,.05],[.2,.07],[.09,.07]],10)),s.spin(c,[0,1,0],1),s};ri.gearPair=(i,t)=>{let{M:e}=i,n=new jn(i),s=[[18,10],[16,10],[16,11],[16,12],[15,10],[17,11]],[r,o]=s[Math.floor(t()*s.length)],a=.08,c=2*(1-a)/(r+o+2*Fr),l=c*(r+2*Fr)/2,h=c*(o+2*Fr)/2,u=-(1-a)+l,d=u+c*(r+o)/2,p=.15,f=.11;n.B.add(e.black,Mi(mm([...Di(l+a*.75,14,u,0),...Di(h+a*.75,10,d,0)]),[],.07,{bevel:.02,bottom:!1}));let x=(u+l+d-h)/2;for(let _ of[1,-1])n.B.add(e.chrome,Es(.07,.03),$e(x,.07,_*Math.min(l,h)*1.02));let g=t()<.5,m=n.node("spin0");m.position.set(u,f,0),p0(n.bag(m),r,c,p,{style:t()<.5?"spokes":"holes",n:4,bore:.07,hub:.17,shaft:.06,lift:f-.07,mat:g?e.chrome:e.gunmetal,hubMat:e.chrome});let y=n.node("spin1");return y.position.set(d,f,0),y.rotation.y=f0(r,0,o,0),p0(n.bag(y),o,c,p,{style:"solid",bore:.055,hub:.12,shaft:.048,lift:f-.07,mat:g?e.gunmetal:e.chrome,hubMat:g?e.gunmetal:e.chrome}),n.spin(m,[0,1,0],1),n.spin(y,[0,1,0],-r/o),n.feet=[[u,0],[d,0]],n};ri.planetary=(i,t)=>{let{M:e,glow:n}=i,s=new jn(i),[r,o]=t()<.6?[12,9]:[15,9],a=r+2*o,c=1/(a/2+Oc+2.6),l=c*(r+o)/2,h=.18,u=c*(a/2+Oc),d=Math.min(.026,.26*c),p=f0(r,0,o,0),f=tw(o,p,a,0);s.B.add(e.graphite,Mi(Di(1,16),[Fc(a,c,{internal:!0,phase:f})],h+.06,{bevel:.03,holeBevel:!1,bottom:!1}));let x=(u+1)/2,g=Math.min(.09,(1-u)*.62);for(let w=0;w<6;w++)s.B.add(e.graphite,Es(g,g*.45),$e(...ro(x,(w+.5)/6*ae+f,h+.06)));let m=s.node("sun");m.position.y=.07,s.bag(m).add(e.chrome,Mi(Fc(r,c),[],h,{bevel:d,bottom:!1})),s.bag(m).add(e.chrome,Ke([[.06,h],[.06,h+.09],[.045,h+.105],[0,h+.105]],8)),s.bag(m).add(e.chrome,zc(.15,.04,{hole:.06,bottom:!1}),$e(0,h+.02,0));let y=r/(r+a),_=s.node("carrier");_.position.y=.03;let M=s.bag(_),S=Math.min(c*(a/2-Fr)-.02,l+c*o*.4);M.add(e.gunmetal,Ke([[S,0],[S,.03],[S-.012,.04],[.07,.04]],16)),s.B.add(n,Ke([[l+.014,.072],[l-.014,.072]],16));for(let w=0;w<3;w++){let v=w/3*ae,E=s.node(`planet${w}`,_);E.position.set(...ro(l,v,.04)),E.rotation.y=f0(r,0,o,v),s.bag(E).add(e.gunmetal,Mi(Fc(o,c),[],h,{bevel:d,bottom:!1})),M.add(e.gunmetal,Ke([[.046,.04],[.046,h+.1],[.032,h+.115],[0,h+.115]],6),$e(...ro(l,v,0))),s.spin(E,[0,1,0],-(1-y)*(r/o))}return s.spin(m,[0,1,0],1),s.spin(_,[0,1,0],y),s.feet=[0,1,2].map(w=>ro(.82,(w+.25)/3*ae)).map(([w,,v])=>[w,v]),s};function xm(i,t,e,{w:n=.5,sweep:s=.3,pitch:r=[38,24],y:o=0,camber:a=.02,thick:c=.02,phase:l=0}={}){let h=[];for(let u=0;u<i;u++){let d=l+u/i*ae;h.push(dm($p((p,f)=>{let x=Qt(t,e,f),g=Qt(n,n*.78,f),m=d+s*f+(p-.5)*g,y=Qt(r[0],r[1],f)*Ce,_=o+(p-.5)*g*x*Math.tan(y)+a*Math.sin(Math.PI*p);return new k(x*Math.cos(m),_,-x*Math.sin(m))},{u:[0,1,2],v:[0,1,Bc<1?2:3],thick:c}),35))}return si(h,!1)}ri.rotor=(i,t)=>{let{M:e,glow:n}=i,s=new jn(i);s.B.add(e.black,Ke([[1,0],[1,.27],[.975,.3],[.915,.3],[.9,.285],[.9,.06],[0,.06]],20)),s.B.add(n,Ke([[.8,.066],[.36,.066]],20)),s.B.add(n,Ke([[.892,.235],[.892,.255],[.88,.255]],20));let r=[];for(let u=0;u<5;u++)r.push(yi([[.48,.045,.035,.6,.085,0]]).applyMatrix4(fu(u/5*ae+.2)));s.B.add(e.black,si(r,!1)),s.B.add(e.black,Ke([[.16,.06],[.16,.1],[.14,.12],[0,.12]],10));let o=s.node("spin0"),a=s.bag(o),c=7+Math.floor(t()*3);a.add(e.graphite,xm(c,.2,.76,{w:.48,sweep:.22,pitch:[40,26],y:.185,camber:.012,thick:.022}));let l=24,h=2*.875/(l+2*Fr);return a.add(e.graphite,Mi(Fc(l,h),[Di(.74,16)],.11,{bevel:.02,holeBevel:!1,bottom:!1}),$e(0,.13,0)),a.add(e.chrome,Ke([[.22,.13],[.22,.21],[.19,.24],[.12,.26],[.1,.275],[0,.275]],12)),a.add(e.chrome,Es(.13,.03),$e(0,.272,0)),s.spin(o,[0,1,0],1),s.feet=[0,1,2].map(u=>ro(.72,(u+.5)/3*ae)).map(([u,,d])=>[u,d]),s};ri.glowCoil=(i,t)=>{let{M:e,glow:n,glass:s}=i,r=new jn(i),o=.37;for(let l of[1,-1])r.B.add(e.black,Mi(QM(.43,o-.06,.335,o),[],.15,{bevel:.018,bottom:!1}),_i($e(l*.62-.075,0,0),JM())),r.B.add(e.chrome,Es(.08,.04),$e(l*.62,o-.06,l*.38));let a=[[0,0],[.31,0],[.33,.02],[.33,.2],[.31,.22],[.15,.22],[.13,.25],[0,.25]];for(let l of[1,-1]){let h=u=>_i($e(l*.58,o,0),l>0?Ur():um(),u||new fe);r.B.add(e.chrome,Ke(a,12),h());for(let u=0;u<2;u++)r.B.add(e.chrome,Es(.07,.035),h($e(...ro(.225,u*Math.PI+Math.PI/2,.22))))}r.B.add(s,Ke([[.245,-.58],[.245,.58]],14),_i($e(0,o,0),Ur())),r.B.add(s,Ke([[.215,.58],[.215,-.58]],14),_i($e(0,o,0),Ur())),r.B.add(e.chrome,Ke([[.032,-.6],[.032,.6]],6),_i($e(0,o,0),Ur()));let c=r.node("spin0");return c.position.y=o,r.bag(c).add(n,mu(pm(.15,-.54,.54,4.5,12),.038,54,5)),r.spin(c,[1,0,0],1),r.feet=[[-.62,0],[.62,0]],r};ri.spring=(i,t)=>{let{M:e,glow:n}=i,s=new jn(i),r=.33,o=.042,a=6;s.B.add(e.chrome,mu(pm(.21,-.58,.58,a,8,{endPitch:o*2.15}),o,a*8,4),$e(0,r,0)),s.B.add(n,Ke([[.065,-.66],[.065,.66]],8),_i($e(0,r,0),Ur()));let c=[[.07,0],[.275,0],[.275,.07],[.17,.09],[.17,.21],[.07,.23]];for(let l of[1,-1])s.B.add(e.chrome,Ke(c,8),_i($e(l*.6,r,0),l>0?Ur():um())),s.B.add(e.black,yi([[.12,r-.12,.34,l*.72,(r-.12)/2,0]]));return s.feet=[[-.72,0],[.72,0]],s};ri.piston=(i,t)=>{let{M:e}=i,n=new jn(i),s=.27,r=c=>_i($e(0,s,0),Ur(),c||new fe);n.B.add(e.graphite,Ke([[.19,-.61],[.19,.19]],12),r()),n.B.add(e.graphite,Ke([[0,-.76],[.21,-.76],[.235,-.735],[.235,-.625],[.215,-.6],[.19,-.6]],12),r()),n.B.add(e.graphite,Ke([[.19,.18],[.235,.2],[.235,.29],[.215,.31],[.09,.31],[.072,.325]],12),r());for(let c of[-.42,-.12])n.B.add(e.chrome,Ke([[.19,c-.03],[.205,c-.02],[.205,c+.02],[.19,c+.03]],12),r());let o=n.node("rod"),a=n.bag(o);a.add(e.chrome,Ke([[.068,.3],[.068,.79],[.095,.79],[.095,.85],[.085,.86],[0,.86]],10),r()),a.add(e.chrome,Mi([...Array.from({length:6},(c,l)=>Li(.1,-Math.PI/2+l/5*Math.PI,.93,0)),[.83,.1],[.83,-.1]],[Di(.035,6,.93,0)],.08,{bevel:.014,back:.014,holeBevel:!1}),_i($e(0,s,-.04),u0())),a.add(e.chrome,Ke([[0,-.085],[.03,-.075],[.03,.075],[0,.085]],8),_i($e(.93,s,0),tm())),n.slide(o,[1,0,0],.16),n.B.add(e.graphite,Mi([...Array.from({length:6},(c,l)=>Li(.1,Math.PI/2+l/5*Math.PI,-.86,0)),[-.76,-.1],[-.76,.1]],[Di(.035,6,-.86,0)],.08,{bevel:.014,back:.014,holeBevel:!1}),_i($e(0,s,-.04),u0()));for(let c of[-.075,.075]){let l=[[-.98,0],[-.74,0],[-.74,.06],...Array.from({length:6},(h,u)=>Li(.11,u/5*Math.PI,-.86,s))];n.B.add(e.black,Mi(l,[Di(.035,6,-.86,s)],.035,{bevel:.01,holeBevel:!1,bottom:!1}),_i($e(0,0,c+(c>0?0:-.035)),u0()))}n.B.add(e.chrome,Ke([[0,-.14],[.03,-.13],[.03,.13],[0,.14]],8),_i($e(-.86,s,0),tm()));for(let[c,l]of[[-.68,1],[.245,-1]])n.B.add(e.chrome,Es(.09,.05),$e(c,s+.235,0)),n.B.add(e.black,mu([[c,s+.28,0],[c,s+.36,0],[c+l*.06,s+.41,.03],[c+l*.2,s+.43,.08]],.034,8,5)),n.B.add(e.chrome,Ke([[0,0],[.046,.01],[.046,.06],[.036,.075],[0,.075]],6),_i($e(c+l*.2,s+.43,.08),fu(l>0?-.36:Math.PI+.36),Ur()));return n.feet=[[-.86,0],[.245,0]],n};ri.hose=(i,t)=>{let{M:e}=i,n=new jn(i),s=(t()-.5)*.7,r=.5+t()*.22;for(let l of[-.72,.72])n.B.add(e.chrome,zc(.2,.09,{top:30,bottom:!1}),$e(l,0,0)),n.B.add(e.chrome,Ke([[.085,.09],[.098,.1],[.098,.2],[.085,.225],[.07,.225]],8),$e(l,0,0));let o=[[-.72,.19,0],[-.72,.3,0],[-.68,.42*r/.6,s*.3],[-.45,r,s*.85],[0,r+.02,s],[.45,r,s*.85],[.68,.42*r/.6,s*.3],[.72,.3,0],[.72,.19,0]],a=new Pn(o.map(l=>new k(...l))),c=Math.round(10*Math.sqrt(Bc));return n.B.add(e.rubber,pu(Cc(o,.07,{ribs:c/a.getLength(),depth:.18,seg:c*4,radial:Br(5,4)}))),n};ri.cables=(i,t)=>{let{M:e,glow:n}=i,s=new jn(i),r=3+Math.floor(t()*2),o=Math.floor(t()*r),a=(t()-.5)*.6,c=new Pn([[-.7,.07,0],[-.4,.1,a*.4],[0,.14,a],[.4,.1,a*.5],[.7,.07,0]].map(u=>new k(...u))),l=.088;for(let u=0;u<r;u++){let d=(u-(r-1)/2)*l,p=[];for(let f=0;f<=6;f++){let x=f/6,g=c.getPointAt(x),m=c.getTangentAt(x);p.push(g.addScaledVector(new k(-m.z,0,m.x).normalize(),d))}s.B.add(u===o?n:e.black,mu(p,.038,10,4))}let h=r*l+.06;for(let u of[1,-1])s.B.add(e.black,yi([[.2,.15,h,u*.82,.075,0]])),s.B.add(n,yi([[.04,.02,.04,u*.86,.16,h*.3]],{topOnly:!1}));for(let u of[.3,.7]){let d=c.getPointAt(u),p=c.getTangentAt(u),f=Math.atan2(-p.z,p.x),x=d.y+.06,g=_i($e(d.x,0,d.z),fu(f+Math.PI/2));s.B.add(e.graphite,yi([[h+.04,.03,.05,0,x-.015,0],[.025,x-.03,.05,-(h/2+.008),(x-.03)/2,0],[.025,x-.03,.05,h/2+.008,(x-.03)/2,0],[.11,.02,.09,h/2+.07,.01,0]]).applyMatrix4(g)),s.B.add(e.chrome,Es(.05,.02).applyMatrix4(_i(g,$e(h/2+.08,.02,0))))}return s};ri.board=(i,t,{lift:e=.14}={})=>{let{M:n,glow:s}=i,r=new jn(i),o=1.48,a=1,c=.05,l=[[o/2-.09,a/2-.09],[-o/2+.09,a/2-.09],[-o/2+.09,-a/2+.09],[o/2-.09,-a/2+.09]];r.B.add(n.pcb,Mi(Uc(o,a,.07,2),l.map(([_,M])=>Di(.035,4,_,M,Math.PI/4)),c,{bevel:.01,holeBevel:!1}),$e(0,e,0));let h=e+c;r.B.add(n.chrome,yi(l.map(([_,M])=>[.06,e,.06,_,e/2,-M])));for(let[_,M]of l)r.B.add(n.chrome,Es(.09,.03),$e(_,h,-M));let u=-.2+t()*.1,d=-.05;r.B.add(n.black,Mi(Uc(.4,.4,.03,1),[],.06,{bevel:.016,bottom:!1}),$e(u,h,d));let p=[];for(let _=0;_<4;_++)for(let M=0;M<4;M++){let S=(M-1.5)*.08,[w,,v]=new k(.225,0,S).applyAxisAngle(new k(0,1,0),_*Math.PI/2).toArray();p.push(_%2?[.026,.016,.06,u+w,h+.012,d+v]:[.06,.016,.026,u+w,h+.012,d+v])}let f=.36,x=.22;for(let _ of[1,-1])for(let M=0;M<3;M++)p.push([.03,.014,.04,f-.07+M*.07,h+.01,x+_*.085]);r.B.add(n.chrome,yi(p)),t()<.5&&r.B.add(n.black,yi([[.34,.03,.34,u,h+.075,d],...Array.from({length:5},(_,M)=>[.026,.09,.32,u-.13+M*.065,h+.135,d])])),r.B.add(n.black,Mi(Uc(.26,.14,.012,1),[],.045,{bevel:.012,bottom:!1}),$e(f,h,x));for(let[_,M]of[[.42,-.25],[.6,-.08]])r.B.add(n.black,Ke([[.075,0],[.075,.19],[.066,.2],[0,.2]],8),$e(_,h,M)),r.B.add(n.chrome,yi([[.1,.004,.014,_,h+.2,M],[.014,.004,.1,_,h+.2,M]],{topOnly:!0}));let g=[],m=[];for(let _=0;_<4;_++){let M=.12+_%2*.14,S=-.36+Math.floor(_/2)*.09;g.push([.05,.03,.035,M,h+.015,S]);for(let w of[1,-1])m.push([.016,.032,.037,M+w*.032,h+.016,S])}r.B.add(n.black,yi(g)),r.B.add(n.chrome,yi(m)),r.B.add(s,yi(Array.from({length:4},(_,M)=>[.045,.025,.03,-.62+M*.07,h+.0125,.4]))),r.B.add(n.black,yi([[.07,.06,.4,-.6,h+.03,.02]])),r.B.add(n.chrome,yi(Array.from({length:5},(_,M)=>[.02,.1,.02,-.6,h+.08,-.14+M*.07])));let y=[];for(let _=0;_<4;_++)y.push([u-.26+.54,.004,.012,(u-.26-.54)/2,h+.002,d-.09+_*.06]);for(let _=0;_<3;_++)y.push([.012,.004,.18,u-.06+_*.06,h+.002,d+.32]);return r.B.add(n.accent,yi(y,{topOnly:!0})),r.feet=l.map(([_,M])=>[_,-M]),r};ri.motor=(i,t)=>{let{M:e}=i,n=new jn(i),s=-.47,r=.5,o=.12,a=.25,c=.06;n.B.add(e.black,Mi(Uc(1.86,.84,.1,2),[],c,{bevel:.016,bottom:!1}));for(let[y,_]of[[-.85,.34],[.85,-.34]])n.B.add(e.chrome,Es(.07,.03),$e(y,c,_));let l=[[.33,c],[.345,c+.03],[.345,.14],[.41,.15],[.41,.19],[.345,.2],[.345,.23],[.41,.24],[.41,.28],[.345,.29],[.345,.43],[.36,.45],[.36,.64],[.345,.66],[.345,.7],[.32,.72]];n.B.add(e.graphite,Ke(l,14),$e(s,0,0)),n.B.add(e.accent,Ke([[.362,.535],[.362,.55]],14),$e(s,0,0));let h=Array.from({length:4},(y,_)=>gm(.14,.25,_/4*ae+.2,(_+1)/4*ae-.2,3));n.B.add(e.graphite,Mi(Di(.32,16),h,.05,{bevel:.014,holeBevel:!1,bottom:!1}),$e(s,.72,0)),n.B.add(e.black,Ke([[.32,.72],[0,.72]],8),$e(s,0,0)),n.B.add(e.chrome,Ke([[.1,.77],[.1,.8],[.085,.815],[0,.815]],10),$e(s,0,0));for(let y of[Math.PI/4,5*Math.PI/4])n.B.add(e.chrome,Es(.06,.025),$e(s+.285*Math.cos(y),.77,-.285*Math.sin(y)));let u=.92,d=n.node("spin0");d.position.x=s,n.bag(d).add(e.chrome,Ke([...em(o,.07,.045,u).slice(0,-1),[.075,u+.07],[.075,u+.11],[.06,u+.12],[.045,u+.12],[.045,u+.14],[0,u+.14]],10)),n.bag(d).add(e.chrome,Ke([[.045,.8],[.045,u-.07]],6));let p=n.node("spin1");p.position.x=r,n.bag(p).add(e.chrome,Ke([...em(a,.07,a-.05,u),[a-.05,u+.025],[.085,u+.025],[.085,u+.06],[.07,u+.075],[.04,u+.075],[.04,u+.09],[0,u+.09]],14)),n.B.add(e.graphite,Ke([[.2,c],[.2,c+.05],[.11,c+.08],[.1,u-.12],[.12,u-.1],[.12,u-.07]],12),$e(r,0,0));let f=mm([...Di(o,10,s,0),...Di(a,14,r,0)]),x=.05,g=.035,m=f.map((y,_)=>{let M=f[(_-1+f.length)%f.length],S=f[(_+1)%f.length],w=S[0]-M[0],v=S[1]-M[1],E=Math.hypot(w,v),T=v/E,b=-w/E,C=(F,X)=>[y[0]+T*F,X,-(y[1]+b*F)];return[C(.005,u-x/2),C(g,u-x/2),C(g,u+x/2),C(.005,u+x/2)]});return n.B.add(e.black,g0(m,!0,40)),n.spin(d,[0,1,0],1),n.spin(p,[0,1,0],o/a),n.feet=[[s,0],[r,0]],n};ri.bearing=(i,t)=>{let{M:e}=i,n=new jn(i),s=.34,r=s/2,o=.1,a=.633;n.B.add(e.chrome,Ke([[1,0],[1,s-.03],[.97,s],[.735,s],[.72,s-.02],[.72,.04]],14));let c=n.node("spin0");n.bag(c).add(e.chrome,Ke([[.545,.04],[.545,s-.02],[.53,s],[.32,s],[.3,s-.02],[.3,0]],16));let l=n.node("spin1"),h=8,u=[];for(let d=0;d<h;d++)u.push(pu(new Xn(o,Br(6,5),3).translate(...ro(a,d/h*ae,r))));return n.bag(l).add(e.chrome,si(u,!1)),n.bag(l).add(e.chrome,Ke([[.695,r+.035],[.575,r+.035]],14)),n.spin(c,[0,1,0],1),n.spin(l,[0,1,0],.53/(.53+.737)),n};ri.fan=(i,t)=>{let{M:e,glow:n}=i,s=new jn(i),r=.7,o=.24,a=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,d])=>[u*(r-.09),d*(r-.09)]);s.B.add(e.black,Mi(Uc(2*r,2*r,.1,2),[Di(.625,24),...a.map(([u,d])=>Di(.04,4,u,d,Math.PI/4))],o,{bevel:.025,holeBevel:!1,bottom:!1}));for(let[u,d]of a)s.B.add(e.chrome,Es(.1,.035),$e(u,o,-d));let c=[];for(let u=0;u<4;u++)c.push(yi([[.42,.035,.05,.42,.03,0]]).applyMatrix4(fu(u/4*ae+Math.PI/4)));s.B.add(e.black,si(c,!1)),s.B.add(e.black,Ke([[.215,.01],[.215,.06],[.2,.07],[0,.07]],12)),s.B.add(n,Ke([[.215,.205],[.215,.214],[.17,.214]],16));let l=s.node("spin0"),h=s.bag(l);return h.add(e.graphite,xm(7,.2,.6,{w:.62,sweep:.42,pitch:[42,28],y:.14,camber:.016,thick:.016})),h.add(e.graphite,Ke([[.2,.07],[.2,.19],[.185,.21],[.05,.21],[.04,.222],[0,.222]],14)),s.spin(l,[0,1,0],1),s.feet=a.map(([u,d])=>[u,-d]),s};var vm={spurGear:1.2,gearPair:1.2,planetary:1.6,rotor:3,glowCoil:2.5,motor:4,bearing:2,fan:7},om=new WeakMap;function Nc(i,t,e){let n=om.get(t.M);n||om.set(t.M,n=new Map);let s=`${i}|${t.glow.uuid}|${t.glass.uuid}|${JSON.stringify(e)}`,r=n.get(s);if(r)return r;Bc=De(e.detail??1,.3,1.5);let o;try{o=ri[i](t,Pi((e.seed??1)*2654435761>>>0),e).done()}finally{Bc=1}o.root.updateMatrixWorld(!0);let a=new ui().setFromObject(o.root,!0),c=0;return o.root.traverse(l=>{l.isMesh&&(c+=l.geometry.attributes.position.count/3)}),r={root:o.root,spinners:o.spinners,slides:o.slides,feet:o.feet,box:a,h:a.max.y,tris:Math.round(c)},n.set(s,r),r}function ym(i,t,e,n){let s=t.root.clone(!0);s.traverse(o=>{o!==s&&(o.position.multiplyScalar(e),o.isMesh&&o.scale.setScalar(e))}),s.name=i;let r=[];return s.traverse(o=>{o.isMesh&&o.userData.clear&&r.push(o)}),s.userData={kind:i,size:e,h:t.h*e,tris:t.tris,feet:t.feet.map(([o,a])=>[o*e,a*e]),spinners:t.spinners.map(o=>({obj:s.getObjectByName(o.name),axis:[...o.axis],rate:o.rate*n})),slides:t.slides.map(o=>({obj:s.getObjectByName(o.name),axis:[...o.axis],travel:o.travel*e})),clear:r},s}function _m(i,t,{size:e=.1,seed:n=1,rate:s=null,detail:r=1,...o}={}){if(!ri[i])throw new Error(`mechkit: unknown kind ${i}`);let a=Nc(i,t,{seed:n,detail:r,...o});return ym(i,a,e,s??vm[i]??1)}function iw(i,{points:t,h:e,r:n=.012}){let s=new jn(i);for(let[a,c]of t)s.B.add(i.M.graphite,zc(n*2,e,{top:30,bottom:!1}),$e(a,0,c));s.done();let r=s.root;r.name="standoffs";let o=0;return r.traverse(a=>{a.isMesh&&(o+=a.geometry.attributes.position.count/3)}),r.userData={kind:"standoffs",size:0,h:e,tris:Math.round(o),feet:[],spinners:[],slides:[],clear:[]},r}function sw(i){let t=i.box,e=Math.max(-t.min.x,t.max.x),n=Math.max(-t.min.z,t.max.z);if(e>1.3*n||n>1.3*e){let s=e>n,r=s?e:n,o=s?n:e,a=1+2*Math.ceil((r-o)/(1.3*o));return Array.from({length:a},(c,l)=>{let h=a>1?Qt(-(r-o),r-o,l/(a-1)):0;return s?[h,0,o]:[0,h,o]})}return[[0,0,Math.max(e,n)]]}var am=["gearPair","planetary","rotor","glowCoil"],rw=[["spurGear",1.2,[.3,.4]],["bearing",.7,[.24,.32]],["spring",1,[.4,.52]],["piston",1,[.4,.52]],["motor",.7,[.36,.46]],["fan",.7,[.3,.38]],["rotor",.4,[.3,.38]],["glowCoil",.6,[.38,.48]]],ow=[["hexBolt",3,[.07,.1]],["capScrew",2.4,[.06,.085]],["panScrew",2.4,[.06,.085]],["hose",1.1,[.3,.42]],["cables",1.1,[.32,.46]],["board",.8,[.24,.32]],["bearing",.3,[.13,.19]],["spurGear",.3,[.14,.21]]],cm=(i,t)=>{let e=i.reduce((s,r)=>s+r[1],0),n=t()*e;for(let s of i)if((n-=s[1])<=0)return s;return i[i.length-1]};function Mm({M:i,glow:t,glass:e,radius:n=.25,seed:s=1,depth:r=.25,density:o=1,detail:a=1}={}){let c={M:i,glow:t,glass:e},l=n,h=Pi(s*7919+17>>>0),u=new Te;u.name="mech-window";let d=[],p=[],f=[],x=-r,g=-.025*l,m=()=>1+Math.floor(h()*5),y=(B,J,W,Y,Z)=>sw(B).map(([ct,wt,tt])=>{let bt=Math.cos(Z),Ot=Math.sin(Z);return[W+(ct*bt+wt*Ot)*J,Y+(-ct*Ot+wt*bt)*J,tt*J]}),_=(B,J,W)=>B.every(([Y,Z,ct])=>Math.hypot(Y,Z)+ct<=l*J)&&B.every(([Y,Z,ct])=>f.every(([wt,tt,bt])=>Math.hypot(Y-wt,Z-tt)>=(ct+bt)*W)),M=(B,J,{lim:W=1,slack:Y=.92,tries:Z=40,maxD:ct=l}={})=>{let wt=null;for(let tt=0;tt<Z;tt++){let bt=h()*ae,Ot=Math.sqrt(h())*ct,Zt=Ot*Math.cos(bt),Nt=Ot*Math.sin(bt),_t=h()*ae,yt=y(B,J,Zt,Nt,_t);if(!_(yt,W,Y))continue;let ut=1/0;for(let[Rt,Vt,gt]of yt)for(let[Pt,O,$]of f)ut=Math.min(ut,Math.hypot(Rt-Pt,Vt-O)-gt-$);(!wt||ut>wt.gap)&&(wt={x:Zt,z:Nt,yaw:_t,cs:yt,gap:ut})}return wt},S=(B,J,W,Y,Z,ct)=>{let wt=Nc(J,c,W),tt=ym(J,wt,Y,(vm[J]??1)*(.7+.6*h())*(h()<.5?-1:1));return tt.position.set(Z.x,ct,Z.z),tt.rotation.y=Z.yaw,u.add(tt),B.push(tt),f.push(...Z.cs),tt},w=(B,J,W,Y)=>{if(Y-x<.06*l||!B.feet.length)return;let Z=Math.cos(W.yaw),ct=Math.sin(W.yaw),wt=B.feet.map(([bt,Ot])=>[W.x+(bt*Z+Ot*ct)*J,W.z+(-bt*ct+Ot*Z)*J]),tt=iw(c,{points:wt,h:Y-x,r:Math.max(.005,.075*J)});tt.position.y=x,u.add(tt),p.push(tt)},v=()=>({seed:m(),detail:a});{let B=am[Math.floor(h()*am.length)],J=v(),W=Nc(B,c,J),Y=l*Qt(.66,.82,h());Y=Math.min(Y,r*.92/W.h);let Z=null;for(let ct=0;ct<6&&!Z;ct++)Z=M(W,Y,{lim:1.03,maxD:l*.3,tries:30}),Z||(Y*=.92);if(Z){let ct=g-W.h*Y;S(d,B,J,Y,Z,ct),w(W,Y,Z,ct)}}if(h()<.55+.4*Math.min(1,o)){let[B,,[J,W]]=cm(rw,h),Y=v(),Z=Nc(B,c,Y),ct=l*Qt(J,W,h());ct=Math.min(ct,r*.8/Z.h);let wt=null;for(let tt=0;tt<5&&!wt;tt++)wt=M(Z,ct,{lim:1.03}),wt||(ct*=.85);if(wt){let tt=g-r*Qt(.06,.3,h()),bt=Z.h*ct>.45*r?x:Math.max(x,tt-Z.h*ct);S(d,B,Y,ct,wt,bt),w(Z,ct,wt,bt)}}let E=Math.max(2,Math.round(Qt(7,14,h())*o));for(let B=0;B<E;B++){let[J,,[W,Y]]=cm(ow,h),Z=v(),ct=Nc(J,c,Z),wt=l*Qt(W,Y,h());wt=Math.min(wt,r*.85/ct.h);let tt=null;for(let bt=0;bt<3&&!tt;bt++)tt=M(ct,wt,{lim:1.06,slack:.9,tries:24}),tt||(wt*=.82);tt&&S(p,J,Z,wt,tt,x)}u.updateMatrixWorld(!0);let T=new Map,b=0,C=B=>{let J=B.material===i.rubber?i.black:B.material===i.accent?t:B.material;T.has(J)||T.set(J,[]),T.get(J).push(pu(B.geometry.clone().applyMatrix4(B.matrixWorld)))},F=[];for(let B of p)if(b++,!B.userData.spinners.length&&!B.userData.slides.length)B.traverse(J=>{J.isMesh&&C(J)}),u.remove(B);else{for(let J of[...B.children])J.isMesh&&(C(J),B.remove(J));F.push(B)}let X=[...d,...F];if(T.size){let B=new Te;B.name="cluster";let J=0,W=x;for(let[Y,Z]of T){let ct=si(Z,!1);ct.computeBoundingBox(),W=Math.max(W,ct.boundingBox.max.y),J+=ct.attributes.position.count/3;let wt=Y===t||Y===e;B.add(io(ct,Y,{cast:!wt,receive:!wt}))}B.userData={kind:"cluster",size:l,h:W-x,tris:Math.round(J),count:b,feet:[],spinners:[],slides:[],clear:[]},u.add(B),X.push(B)}let U=X.flatMap(B=>B.userData.spinners),H=X.flatMap(B=>B.userData.slides),z=X.flatMap(B=>B.userData.clear);return{group:u,parts:X,spinners:U,slides:H,clear:z}}var aw={armor:"#ECEDED",armorLight:"#F7FAFA",armorShadow:"#B1B5B5",graphite:"#171F1F",deepBlack:"#060808",metal:"#394A4B",cyan:"#26CFE0",cyanDark:"#1395AB",cyanGlass:"#7FE2EB",cyanGlow:"#8CF7FF"};var cw={seed:1,detail:1,colors:null,thorax:{top:[[-.43,1.2],[-.25,1.205],[0,1.195],[.25,1.19],[.5,1.16],[.68,1.135],[.78,1.115]],bottom:[[-.43,.97],[-.3,.74],[-.13,.63],[.04,.6],[.25,.645],[.45,.72],[.62,.8],[.78,.92]],half:[[-.43,.13],[-.3,.19],[-.1,.24],[.15,.252],[.35,.248],[.55,.218],[.7,.172],[.78,.14]],p:2.4,bands:null,reactor:{c:[0,1,.545],r:.08,half:.16,frame:.145},disc:{c:[.245,.875,.27],R:.125,core:.04,turn:14,tilt:12},gears:{m:.0068,at:[.22,.785,.02]}},neck:[0,1.08,.78],wing:{fore:[.216,1.179,.113],hind:[.179,1.221,-.024],hz:13,lead:.25,amp:38,flightDihedral:5,dihedral:{fore:0,hind:0},pivotDrop:.012,crank:.058,crankAng:-58,crankZ:-.075},abdomen:{root:[0,1.099,-.432],rise:-1.1,bend:5.7,len:3.45,r:[[0,.15],[1.035,.13],[1.55,.12],[2.07,.1],[2.59,.095],[3.1,.09],[3.45,.03]],collars:[[0,.05],[.675,.865],[1.035,1.225],[1.42,1.535],[1.835,2.045],[2.17,2.38]],cone:[2.58,2.95],clasp:3.15},gloss:{band:{roughness:.18,clearcoatRoughness:.02,envMapIntensity:.42},collar:{roughness:.18,clearcoat:1,clearcoatRoughness:.4,envMapIntensity:.2},glass:{roughness:.32,specularIntensity:1,envMapIntensity:1.4,opacity:.12},leg:{roughness:.18,clearcoatRoughness:.04,envMapIntensity:.38},legMetal:{roughness:.3,envMapIntensity:.15}},hips:{F:[.15,.8,.55],M:[.15,.55,.04],H:[.15,.59,-.13]},feet:{LF:[.179,1.111],RF:[-.362,1.068],LM:[.958,.184],RM:[-.846,.538],LH:[.974,-.714],RH:[-.97,-.71]},leg:{r:.045,femur:.34,tibia:.36,tarsus:[.3,.22],claw:.15,koff:.088,pose:{LF:[-1,52.5,30],RF:[-1,-60,22.5],LM:[1,7.5,60],RM:[1,-22.5,30],LH:[1,-22.5,60],RH:[1,-22.5,60]}},tuck:{yaw:[20,30,70],thf:[-80,-80,-80],knee:[130,130,130],d1:[-45,-45,-45],d2:[-45,-45,-45]},dip:.03},wm=i=>i&&typeof i=="object"&&!Array.isArray(i)&&!i.isVector3;function Cm(i,t){let e={...i};for(let[n,s]of Object.entries(t||{}))e[n]=wm(s)&&wm(i[n])?Cm(i[n],s):s;return e}var pe=(i=0,t=0,e=0)=>new k(i,t,e),y0=(i,t,e)=>Ci(De((e-i)/(t-i))),ki=1,fi=(i,t=6)=>Math.max(t,Math.round(i*ki)),Ve=(i,t,e)=>new fe().makeTranslation(i,t,e),ha=i=>new fe().makeRotationX(i),lw=i=>new fe().makeRotationY(i),b0=i=>new fe().makeRotationZ(i),mn=(...i)=>i.reduce((t,e)=>t.multiply(e),new fe),Qi=()=>ha(Math.PI/2),kc=()=>ha(-Math.PI/2),bm=()=>b0(-Math.PI/2),Sm=()=>b0(Math.PI/2),wi=i=>new fe().makeRotationFromQuaternion(new He().setFromUnitVectors(pe(0,1,0),pe(...i).normalize()));function Pm(i,t=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,r=s/3,o=new Float64Array(r*3),a=new Float64Array(r*3);for(let f=0;f<r;f++){let x=f*9,g=n[x+3],m=n[x+4],y=n[x+5],_=n[x+6]-g,M=n[x+7]-m,S=n[x+8]-y,w=n[x]-g,v=n[x+1]-m,E=n[x+2]-y,T=M*E-S*v,b=S*w-_*E,C=_*v-M*w,F=Math.hypot(T,b,C);o[f*3]=T,o[f*3+1]=b,o[f*3+2]=C,F>0&&(a[f*3]=T/F,a[f*3+1]=b/F,a[f*3+2]=C/F)}let c=1e5,l=new Map,h=new Array(s);for(let f=0;f<s;f++){let x=`${Math.round(n[f*3]*c)},${Math.round(n[f*3+1]*c)},${Math.round(n[f*3+2]*c)}`;h[f]=x;let g=l.get(x);g?g.push(f/3|0):l.set(x,[f/3|0])}let u=Math.cos(t*Ce),d=new Float32Array(s*3);for(let f=0;f<s;f++){let x=f/3|0,g=a[x*3],m=a[x*3+1],y=a[x*3+2],_=0,M=0,S=0;for(let v of l.get(h[f]))g*a[v*3]+m*a[v*3+1]+y*a[v*3+2]>=u&&(_+=o[v*3],M+=o[v*3+1],S+=o[v*3+2]);let w=Math.hypot(_,M,S)||1;d[f*3]=_/w,d[f*3+1]=M/w,d[f*3+2]=S/w}let p=new Ge;return p.setAttribute("position",new An(new Float32Array(n),3)),p.setAttribute("normal",new An(d,3)),p}function la(i){let t=i.index?i.toNonIndexed():i,e=new Ge;return e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),e}function Hc(i,t,e,n){let s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=n[0]-t[0],c=n[1]-t[1],l=n[2]-t[2],h=r*l-o*c,u=o*a-s*l,d=s*c-r*a;h*h+u*u+d*d<1e-20||i.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2])}var Ts=(i,t,e,n,s)=>{Hc(i,t,e,n),Hc(i,t,n,s)};function hw(i,t,e,n,s){let r=n[0]-e[0],o=n[1]-e[1],a=n[2]-e[2],c=s[0]-e[0],l=s[1]-e[1],h=s[2]-e[2];(o*h-a*l)*t[0]+(a*c-r*h)*t[1]+(r*l-o*c)*t[2]>=0?Hc(i,e,n,s):Hc(i,e,s,n)}function uw(i,t,e,n,s,r){let o=s[0]-e[0],a=s[1]-e[1],c=s[2]-e[2],l=r[0]-n[0],h=r[1]-n[1],u=r[2]-n[2];(a*u-c*h)*t[0]+(c*l-o*u)*t[1]+(o*h-a*l)*t[2]>=0?Ts(i,e,n,s,r):Ts(i,e,r,s,n)}function yu(i,t){let e=new Ge;return e.setAttribute("position",new we(i,3)),Pm(e,t)}function Ni(i){let t=[];for(let[e,n,s,r,o,a]of i){let c=r-e/2,l=r+e/2,h=o-n/2,u=o+n/2,d=a-s/2,p=a+s/2;Ts(t,[c,u,p],[l,u,p],[l,u,d],[c,u,d]),Ts(t,[l,h,p],[l,h,d],[l,u,d],[l,u,p]),Ts(t,[c,h,d],[c,h,p],[c,u,p],[c,u,d]),Ts(t,[c,h,p],[l,h,p],[l,u,p],[c,u,p]),Ts(t,[l,h,d],[c,h,d],[c,u,d],[l,u,d]),Ts(t,[c,h,d],[l,h,d],[l,h,p],[c,h,p])}return yu(t,30)}var Em=(i,t,e)=>Ni([[i,t,e,0,0,0]]);function dw(i,t=!0,e=30){let n=[],s=i.length;for(let r=0;r<(t?s:s-1);r++){let o=i[r],a=i[(r+1)%s];for(let c=0;c<o.length-1;c++)Ts(n,o[c],a[c],a[c+1],o[c+1])}return yu(n,e)}var fw=(i,t=0)=>Array.from({length:i},(e,n)=>t+n/i*ae);function un(i,t=16,e=30,n=0,s=6){let r=fi(t,s),o=fw(r,n);return dw(o.map(a=>i.map(([c,l])=>[c*Math.cos(a),l,-c*Math.sin(a)])),!0,Math.max(e,360/r+5))}var sn=(i,t,e,n,s=24)=>un([[i,e],[t,e],[t,n],[i,n],[i,e]],s),aa=(i,t,e=24)=>un([[i,t],[0,t]],e),cn=(i,t,e,n=16,s=0)=>un([[0,t],[i-s,t],[i,t+s],[i,e-s],[i-s,e],[0,e]],n);function oo(i,t,e=16,n=6,s=!1){let r=new Pn(i.map(o=>o.isVector3?o:pe(...o)),s,"catmullrom",.5);return la(new cs(r,fi(e,4),t,fi(n,4),s))}function gu(i,t,e,n,s=10,r=0){let o=Math.round(n*s),a=[];for(let c=0;c<=o;c++){let l=r+c/s*ae;a.push([i*Math.cos(l),Qt(t,e,c/o),-i*Math.sin(l)])}return a}function _0(i,t){let e=i/Math.sqrt(3),n=[],s=[];for(let r=0;r<6;r++){let o=r/6*ae+Math.PI/6;s.push([e*Math.cos(o),-e*Math.sin(o)])}for(let r=0;r<6;r++){let[o,a]=s[r],[c,l]=s[(r+1)%6];Ts(n,[o,0,a],[c,0,l],[c,t*.7,l],[o,t*.7,a]),Ts(n,[o,t*.7,a],[c,t*.7,l],[c*.78,t,l*.78],[o*.78,t,a*.78]),Hc(n,[o*.78,t,a*.78],[c*.78,t,l*.78],[0,t*.7,0])}return yu(n,40)}var Vs=(i,t)=>un([[i,0],[i,.18*t],[.86*i,.55*t],[.55*i,.88*t],[0,t]],10,40);function vu(i,t=32,e=!0){let n=[],s=i.length,r=i[0].prof.length,o=(c,l)=>{let{o:h,e1:u,e2:d,prof:p}=i[c],[f,x]=p[l];return[h.x+f*u.x+x*d.x,h.y+f*u.y+x*d.y,h.z+f*u.z+x*d.z]},a=(c,l)=>{let{e1:h,e2:u,prof:d}=i[c],[p,f]=d[l],[x,g]=d[(l+1)%r],m=x-p,y=g-f;return[y*h.x-m*u.x,y*h.y-m*u.y,y*h.z-m*u.z]};for(let c=0;c<s-1;c++)for(let l=0;l<r;l++){let h=(l+1)%r,u=a(c,l),d=a(c+1,l);uw(n,[u[0]+d[0],u[1]+d[1],u[2]+d[2]],o(c,l),o(c,h),o(c+1,h),o(c+1,l))}if(e)for(let[c,l]of[[0,1],[s-1,s-2]]){let h=i[c].o.clone().sub(i[l].o).normalize(),u=xi.triangulateShape(i[c].prof.map(([d,p])=>new Bt(d,p)),[]);for(let[d,p,f]of u)hw(n,[h.x,h.y,h.z],o(c,d),o(c,p),o(c,f))}return yu(n,t)}function pw(i,t,e,n,s,r=0,o=3,a=4){let c=[],l=e/2;n=Math.min(n,l*.95,(t-i)*.6),s=Math.min(s,l*.95,(t-i)*.4);let h=d=>r*Math.max(0,1-(2*d/e)**2),u=(d,p,f,x,g,m)=>{for(let y=0;y<=o;y++){let _=Qt(x,g,y/o),M=p+f*Math.sin(_);c.push([d+f*Math.cos(_)+(m?h(M):0),M])}};u(t-n,-l+n,n,-Math.PI/2,0,!0);for(let d=1;d<a;d++){let p=Qt(-l+n,l-n,d/a);c.push([t+h(p),p])}return u(t-n,l-n,n,0,Math.PI/2,!0),u(i+s,l-s,s,Math.PI/2,Math.PI,!1),u(i+s,-l+s,s,Math.PI,1.5*Math.PI,!1),c}function mw(i,t,e,n,s=12,r=.35,o=0){let a=[],c=t-i,l=Math.min(n*.3,r*c/t),h=(u,d)=>[u*Math.cos(d),u*Math.sin(d)];for(let u=0;u<=s;u++){let d=Qt(e-n+l,e+n-l,u/s),p=(d-e)/n;a.push(h(t+o*Math.max(0,1-p*p),d))}a.push(h(t-.3*c,e+n-.15*l),h(t-.7*c,e+n));for(let u=0;u<=s;u++)a.push(h(i,Qt(e+n-.4*l,e-n+.4*l,u/s)));return a.push(h(t-.7*c,e-n),h(t-.3*c,e-n+.15*l)),a}function ca(i,t,e,n,{c:s=Math.PI,ha:r=1.75,th:o=.008,n:a=18,bulge:c=.04,crown:l=.002,endLen:h=.018}={}){let u=[],d=fi(a,8);for(let p=0;p<=d;p++){let f=p/d,x=Qt(i,t,f),g=Math.min(x-i,t-x),m=g<h?Math.sqrt(Math.max(0,1-(1-g/h)**2)):1,y=Qt(e,n,f)*(1+c*Math.sin(Math.PI*f)),_=.35+.65*m;u.push({o:pe(0,x,0),e1:pe(1,0,0),e2:pe(0,0,-1),prof:mw(y-o*(.4+.6*m),y,s,r*(.86+.14*m),12,.35,l*_)})}return vu(u,34)}var Tm=.8,w0=1,ao=(i,t,e=0,n=0)=>[e+i*Math.cos(t),n+i*Math.sin(t)];function Im(i,t,{internal:e=!1,phase:n=0}={}){let s=t*i/2,r=s*Math.cos(20*Ce),o=e?s-Tm*t:s+Tm*t,a=e?s+w0*t:s-w0*t,c=Math.tan(20*Ce)-20*Ce,l=p=>{let f=Math.acos(r/Math.max(p,r));return Math.PI/(2*i)+c-(Math.tan(f)-f)},h=(e?.14:.04)*t,u=p=>(e?Math.PI/i-l(p):l(p))-h/p,d=[];for(let p=0;p<i;p++){let f=n+p/i*ae;d.push(ao(a,f-u(a)),ao(o,f-u(o)),ao(o,f+u(o)),ao(a,f+u(a)))}return d}var gw=(i,t,e,n)=>n+Math.PI+i/e*(n-t)-Math.PI/e,xw=(i,t=16,e=0,n=0)=>{let s=new as;for(let r=0;r<=t;r++){let[o,a]=ao(i,-(r/t)*ae,e,n);r===0?s.moveTo(o,a):s.lineTo(o,a)}return s};function Lm(i,t,e=.15){let n=Math.min(t*e,.004),s=new Ar(i,{depth:t-2*n,bevelEnabled:n>0,bevelThickness:n,bevelSize:n*.8,bevelSegments:1,curveSegments:fi(6,3),steps:1});return s.translate(0,0,n),s.rotateX(-Math.PI/2),Pm(s,32)}function vw(i,t,e,{spokes:n=5,hubK:s=.34,bore:r=.12}={}){let o=t*i/2,a=o-w0*t,c=new Ri(Im(i,t).map(([u,d])=>new Bt(u,d)));c.holes.push(xw(r*o,10));let l=s*o,h=a-Math.max(.9*t,.14*o);if(n&&h-l>.01){let u=Math.min(.5,.32*o/((l+h)/2)/n*2.2);for(let d=0;d<n;d++){let p=d/n*ae+u/2,f=(d+1)/n*ae-u/2,x=new as,g=6;for(let m=0;m<=g;m++){let[y,_]=ao(h,Qt(f,p,m/g));m===0?x.moveTo(y,_):x.lineTo(y,_)}for(let m=0;m<=3;m++){let[y,_]=ao(l,Qt(p+.08,f-.08,m/3));x.lineTo(y,_)}c.holes.push(x)}}return Lm(c,e,.18)}var dn=class{constructor(t,e){this.root=new Te,this.root.name=t,this.role=e,this.bags=new Map([[this.root,new Map]])}node(t,e=this.root){let n=new Te;return n.name=t,e.add(n),this.bags.set(n,new Map),n}add(t,e,n=null,s=this.root,r=null){n&&e.applyMatrix4(n);let o=this.bags.get(s),a=r?`${t.uuid}|${r}`:t.uuid;return o.has(a)||o.set(a,{mat:t,tag:r,gs:[]}),o.get(a).gs.push(e),this}done(t){for(let[e,n]of this.bags)for(let{mat:s,tag:r,gs:o}of n.values()){let a=o.length===1?o[0]:si(o,!1),c=t.lit.has(s),l=io(a,s,{cast:!c,receive:!c});l.userData.role=this.role,r&&(l.userData.part=r),t.glass.has(s)&&t.clear.push(l),e.add(l),t.tris+=a.attributes.position.count/3}return this.root.userData.role=this.role,this.root}},yw=new He,Am=new k,M0=new k,Rm=new k(0,1,0),dT=new fe;function xu(i){let t=i.length,e=i.map(o=>o[0]),n=i.map(o=>o[1]),s=[];for(let o=0;o<t-1;o++)s.push((n[o+1]-n[o])/(e[o+1]-e[o]));let r=new Array(t);r[0]=s[0],r[t-1]=s[t-2];for(let o=1;o<t-1;o++)r[o]=s[o-1]*s[o]<=0?0:(s[o-1]+s[o])/2;for(let o=0;o<t-1;o++){if(s[o]===0){r[o]=0,r[o+1]=0;continue}let a=r[o]/s[o],c=r[o+1]/s[o],l=Math.hypot(a,c);l>3&&(r[o]=3*a*s[o]/l,r[o+1]=3*c*s[o]/l)}return o=>{if(o<=e[0])return n[0];if(o>=e[t-1])return n[t-1];let a=0;for(;a<t-2&&o>e[a+1];)a++;let c=e[a+1]-e[a],l=(o-e[a])/c,h=l*l,u=h*l;return(2*u-3*h+1)*n[a]+(u-2*h+l)*c*r[a]+(-2*u+3*h)*n[a+1]+(u-h)*c*r[a+1]}}function Dm(i={},t={}){let e=Cm(cw,t),n={...aw,...e.colors||{}};ki=De(e.detail,.4,1.5);try{return _w(i,e,n)}finally{ki=1}}function _w(i,t,e){let n=i.M||{},s=i.darkEnv||n.lens?.envMap||n.black?.envMap||null,r=A=>new Bn(A),o=A=>new Fn(A),a={armor:i.armor||r({color:e.armor,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:.6}),graphite:r({color:e.graphite,roughness:.3,metalness:.85,envMapIntensity:.55}),armorBand:r({color:e.armor,metalness:0,clearcoat:1,...t.gloss.band}),armorCollar:r({color:e.armor,metalness:0,...t.gloss.collar}),armorLeg:r({color:e.armor,metalness:0,clearcoat:1,...t.gloss.leg}),legMetal:r({color:e.metal,metalness:.85,clearcoat:.6,clearcoatRoughness:.2,...t.gloss.legMetal}),hull:o({color:e.deepBlack,roughness:.3,metalness:.85,envMapIntensity:.5}),metal:r({color:e.metal,roughness:.3,metalness:.85,envMapIntensity:.6}),black:r({color:e.deepBlack,roughness:.3,metalness:.85,clearcoat:.6,clearcoatRoughness:.16}),chrome:o({color:e.armorShadow,roughness:.3,metalness:.85,envMapIntensity:.8}),steel:o({color:e.armorShadow,roughness:.3,metalness:.85}),rivet:i.rivetMat||o({color:e.metal,roughness:.3,metalness:.85}),hose:r({color:e.cyanDark,roughness:.38,metalness:.15,clearcoat:.6,clearcoatRoughness:.16,emissive:e.cyanDark,emissiveIntensity:.12}),hoseDark:o({color:e.metal,roughness:.3,metalness:.85}),cyanMetal:r({color:e.cyanDark,roughness:.3,metalness:.55,clearcoat:.5,clearcoatRoughness:.14}),glow:o({color:e.deepBlack,emissive:e.cyan,emissiveIntensity:2}),glowHi:o({color:e.deepBlack,emissive:e.cyanGlow,emissiveIntensity:1.4}),coil:o({color:e.deepBlack,emissive:e.cyan,emissiveIntensity:1}),heart:o({color:e.deepBlack,emissive:e.cyan,emissiveIntensity:1}),glaze:r({color:e.cyanGlass,roughness:.08,metalness:0,transparent:!0,opacity:.3,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04,emissive:e.cyan,emissiveIntensity:.06,side:wn}),glazeLit:r({color:e.cyanGlass,roughness:.08,metalness:0,transparent:!0,opacity:.55,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04,emissive:e.cyan,emissiveIntensity:.9,side:wn}),glazeDark:r({color:e.cyanDark,metalness:0,transparent:!0,depthWrite:!1,emissive:e.cyanDark,emissiveIntensity:.04,side:wn,...t.gloss.glass}),claw:r({color:e.armorShadow,roughness:.25,metalness:.85,clearcoat:1,clearcoatRoughness:.05})},c=t.abdomen,l=c.collars.length,h=Array.from({length:l},()=>o({color:e.deepBlack,emissive:e.cyan,emissiveIntensity:1})),u={tris:0,clear:[],lit:new Set([a.glow,a.glowHi,a.coil,a.heart,...h]),glass:new Set([a.glaze,a.glazeDark,a.glazeLit])},d={...n,graphite:a.graphite,gunmetal:a.metal,black:a.black,chrome:a.chrome,steel:a.steel,rubber:a.black,accent:a.cyanMetal,pcb:a.black},p={M:d,glow:a.glow,glass:a.glaze},f={M:{...d,graphite:a.legMetal,gunmetal:a.legMetal,black:a.legMetal,rubber:a.legMetal},glow:a.glow,glass:a.glaze},x={M:{...d,accent:a.black},glow:a.glow,glass:a.glaze},g=(A,I,P=null)=>(A.traverse(D=>{D.userData.role=I,P&&(D.userData.part=P),D.isMesh&&(u.tris+=(D.geometry.index?D.geometry.index.count:D.geometry.attributes.position.count)/3,u.glass.has(D.material)&&u.clear.push(D))}),A),m=new Te;m.name="dragonfly body";let y=new Te;y.name="body",m.add(y);let _=[],M=[],S=[],w=(A,I,{name:P,layer:D,role:nt,part:j=null,count:G=1,dir:Q=[0,1,0],dist:ft=.3,group:rt=null})=>(I.add(A),A.name=A.name||P,A.userData.role=nt,j&&(A.userData.part=j),A.traverse(dt=>{dt.userData.role||(dt.userData.role=nt),j&&!dt.userData.part&&(dt.userData.part=j)}),_.push({obj:A,name:P,layer:D,role:nt,part:j,count:G,dir:pe(...Q).normalize(),dist:ft,group:rt||P}),A),v=(A,I,P)=>(M.push({obj:A,ax:pe(...I).normalize(),rate:P,rest:A.quaternion.clone()}),A),E=(A,I=1)=>{for(let P of A.userData.spinners||[])M.push({obj:P.obj,ax:pe(...P.axis).normalize(),rate:P.rate*I,rest:P.obj.quaternion.clone()})},T=(A,I=[0,0,0])=>{let P=new Te;return P.name=A,P.position.set(...I),P},b=(A,I)=>[I*A[0],A[1],A[2]],C=t.thorax,F=xu(C.top),X=xu(C.bottom),U=xu(C.half),H=C.p,z=C.top[C.top.length-1][0],B=C.top[0][0],J=A=>{let I=F(A),P=X(A);return{a:U(A),b:(I-P)/2,yc:(I+P)/2}},W=(A,I,P)=>{let D=Math.sin(A),nt=Math.cos(A),j=2/H,G=I*Math.sign(D)*Math.pow(Math.abs(D),j),Q=P*Math.sign(nt)*Math.pow(Math.abs(nt),j),ft=Math.sign(G)*Math.pow(Math.abs(G/I),H-1)/I,rt=Math.sign(Q)*Math.pow(Math.abs(Q/P),H-1)/P,dt=Math.hypot(ft,rt)||1;return[G,Q,ft/dt,rt/dt]},Y=(A,I,P=0)=>{let D=J(I),[nt,j,G,Q]=W(A,D.a,D.b);return{p:pe(nt+G*P,D.yc+j+Q*P,I),n:pe(G,Q,0)}},Z=(A,I)=>{let P=J(A),D=0,nt=Math.PI;for(let j=0;j<40;j++){let G=(D+nt)/2;P.yc+W(G,P.a,P.b)[1]>I?D=G:nt=G}return(D+nt)/2},ct=[],wt=(A,I,P,D,nt=4)=>{for(let j=0;j<=nt;j++)ct.push({c:A.clone().lerp(I,j/nt),r:P,kind:D})},tt=C.reactor,bt=A=>A>tt.c[2]-tt.half-.06?tt.c[1]-tt.r-.014:J(A).yc+.07;{let A=[],I=fi(30,14),P=fi(40,16),D=B+.03,nt=z-.035;for(let G=0;G<=I;G++){let Q=Qt(D,nt,G/I),ft=J(Q),rt=Math.min(Q-D,nt-Q)/.06,dt=.74*(rt<1?.55+.45*Math.sqrt(Math.max(0,rt*(2-rt))):1),ht=bt(Q)-ft.yc,Ft=[];for(let ie=0;ie<P;ie++){let ge=ie/P*ae,[he,se]=W(Math.PI/2-ge,ft.a*dt,ft.b*dt);Ft.push([he,Math.min(se,ht)])}A.push({o:pe(0,ft.yc,Q),e1:pe(1,0,0),e2:pe(0,1,0),prof:Ft})}let j=new dn("HULL","mech");j.add(a.hull,vu(A,38));for(let G of[1,-1]){let Q=[];for(let ft=0;ft<=24;ft++){let rt=Qt(D+.05,nt-.05,ft/24),dt=J(rt),[ht,Ft]=W(G*1.85,dt.a*.74,dt.b*.74);Q.push(pe(ht*1.02,dt.yc+Ft,rt))}j.add(a.glow,oo(Q,.0035,60,5)),j.add(a.chrome,oo(Q.map(ft=>ft.clone().add(pe(0,.012,0))),.006,60,6))}w(j.done(u),y,{name:"HULL",layer:"mech",role:"mech",count:3,dir:[0,-1,0],dist:.18,group:"frame"})}let Ot=pe(...t.neck),Zt=pe(...c.root);for(let[A,I,P,D,nt]of[[z-.04,"FRONT BULKHEAD",1,Ot.y,.12],[B+.035,"REAR BULKHEAD",-1,Zt.y-.01,.12]]){let j=new dn(I,"mech");j.add(a.graphite,cn(nt,-.01,.01,32,.003),mn(Ve(0,D,A),Qi())),j.add(a.chrome,sn(nt-.006,nt+.004,-.014,-.002,40),mn(Ve(0,D,A),P>0?Qi():kc())),j.add(a.glow,sn(nt*.6,nt*.65,.01,.0125,32),mn(Ve(0,D,A),P>0?Qi():kc()));for(let G=0;G<8;G++){let Q=G/8*ae+.2;j.add(a.chrome,_0(.013,.005),mn(Ve(.8*nt*Math.cos(Q),D+.8*nt*Math.sin(Q),A+P*.01),P>0?Qi():kc()))}w(j.done(u),y,{name:I,layer:"mech",role:"mech",count:10,dir:[0,.2,P],dist:.2,group:"frame"})}{let A=g(Dc(p,{len:.03,r:.128,n:2,seed:3,detail:ki,lit:0}),"mech");A.applyMatrix4(Qi());let I=T("NECK COUPLING",[0,Ot.y,Ot.z-.03]);I.add(A),w(I,y,{name:"NECK COUPLING",layer:"mech",role:"mech",count:3,dir:[0,.3,1],dist:.25,group:"couplings"});let P=g(Dc(p,{len:Math.max(.02,B+.025-Zt.z),r:.125,n:2,seed:4,detail:ki,lit:0}),"mech");P.applyMatrix4(kc());let D=T("ABDOMEN COUPLING",[0,Zt.y-.01,B+.025]);D.add(P),w(D,y,{name:"ABDOMEN COUPLING",layer:"mech",role:"mech",count:3,dir:[0,.3,-1],dist:.25,group:"couplings"})}let Nt=C.bands||[{name:"FRONT BAND",z:.662,w:.052,t:.019,reach:124,tilt:8},{name:"C-BAND",z:.45,w:.066,t:.021,reach:132,tilt:20},{name:"MID BAND",z:-.168,w:.064,t:.02,reach:126,tilt:6},{name:"REAR BAND",z:-.318,w:.058,t:.019,reach:122,tilt:4}],_t=A=>{let I=J(A.z);return{E:I,m:mn(Ve(0,I.yc,A.z),ha(-A.tilt*Ce),Ve(0,-I.yc,-A.z))}},yt=(A,I,P,D,nt,j=44)=>{let G=[],Q=fi(j,14),ft=[];for(let ie=0;ie<=Q;ie++)ft.push(Qt(P,D,ie/Q));let rt=0,dt=ft.map(ie=>W(ie,I.a,I.b)),ht=[0];for(let ie=1;ie<=Q;ie++)rt+=Math.hypot(dt[ie][0]-dt[ie-1][0],dt[ie][1]-dt[ie-1][1]),ht.push(rt);let Ft=.5*A.w;for(let ie=0;ie<=Q;ie++){let[ge,he,se,pt]=dt[ie],jt=ht[ie],at=1;nt[0]&&jt<Ft&&(at=.3+.7*Math.sqrt(Math.max(0,1-(1-jt/Ft)**2))),nt[1]&&rt-jt<Ft&&(at=.3+.7*Math.sqrt(Math.max(0,1-(1-(rt-jt)/Ft)**2))),G.push({o:pe(ge,I.yc+he,A.z),e1:pe(se,pt,0),e2:pe(0,0,1),prof:pw(0,A.t,A.w*at,.3*A.t,.16*A.t,.004*at)})}return vu(G,34)},ut=(A,I,P,D,nt=0)=>{let[j,G,Q,ft]=W(P,I.a,I.b),rt=A.t+.004*Math.max(0,1-(2*D/A.w)**2)+nt;return{p:pe(j+Q*rt,I.yc+G+ft*rt,A.z+D),n:pe(Q,ft,0)}},Rt=[];for(let A of Nt){let{E:I,m:P}=_t(A),D=new dn(A.name,"thorax"),nt=A.reach*Ce,j=.0045/I.b;for(let ft of[1,-1])D.add(a.armorBand,yt(A,I,ft*j,ft*nt,[!1,!0]),P.clone(),D.root,"band");D.add(a.black,Ni([[.012,.024,A.w*.8,0,I.yc+I.b+.01,A.z]]),P.clone());let G=new dn(A.name+" RIVETS","thorax"),Q=0;for(let ft of[1,-1]){let rt=Math.max(3,Math.round(nt/.34));for(let dt=0;dt<rt;dt++){let ht=j+.1+dt/(rt-1)*(nt-j-.24);for(let Ft of[.33,-.33]){let{p:ie,n:ge}=ut(A,I,ft*ht,Ft*A.w);G.add(a.rivet,Vs(.0075,.006),mn(P.clone(),Ve(ie.x,ie.y,ie.z),wi(ge.toArray()))),Q++}}}w(D.done(u),y,{name:A.name,layer:"thorax",role:"thorax",count:2,dir:[0,1,.3*Math.sign(A.z-.18)],dist:.45,group:"bands"}),w(G.done(u),y,{name:"BAND RIVETS",layer:"thorax",role:"thorax",count:Q,dir:[0,1,.3*Math.sign(A.z-.18)],dist:.5,group:"rivets"}),Rt.push({...A,E:I,reachR:nt})}let Vt=(A,I,P=.004)=>Rt.every(D=>{let nt=D.z-(A.y-D.E.yc)*Math.tan(D.tilt*Ce);return Math.abs(A.z-nt)>D.w/2+I+P?!0:Math.atan2(Math.abs(A.x),A.y-D.E.yc)>D.reachR+.12});{let A=t.wing,I=(A.fore[2]+A.hind[2])/2+.045,P=J(I),D={z:I,w:.06,t:.018},nt=Math.min(.5,Math.asin(Math.min(.95,.06/P.a))+.12),j=new dn("SADDLE","thorax");for(let rt of[1,-1])j.add(a.armorBand,yt(D,P,rt*1e-4,rt*nt,[!1,!0],14),null,j.root,"band");let G=P.yc+P.b+D.t+.004,Q=A.fore[2]+A.hind[2]>0?(A.fore[2]+A.hind[2])/2:0,ft=new fe().makeScale(1.25,1,.85);j.add(a.armor,un([[0,0],[.04,0],[.045,.005],[.043,.012],[.034,.017],[0,.017]],32).applyMatrix4(ft),Ve(0,G-.006,Q+.02)),j.add(a.black,sn(.019,.027,.01,.016,28).applyMatrix4(ft),Ve(0,G-.004,Q+.02)),j.add(a.cyanMetal,aa(.02,.0115,24).applyMatrix4(ft),Ve(0,G-.004,Q+.02)),j.add(a.glow,sn(.009,.015,.012,.0135,24).applyMatrix4(ft),Ve(0,G-.004,Q+.02)),j.add(a.glowHi,aa(.004,.0138,12),Ve(0,G-.004,Q+.02)),j.add(a.glaze,un([[.02,.0115],[.012,.0165],[0,.0175]],24).applyMatrix4(ft),Ve(0,G-.004,Q+.02));for(let rt of[.045,-.045])j.add(a.rivet,Vs(.0055,.0045),Ve(rt,G-.007,I));w(j.done(u),y,{name:"SADDLE",layer:"thorax",role:"thorax",count:4,dir:[0,1,0],dist:.5,group:"bands"}),Rt.push({...D,tilt:0,E:P,reachR:nt})}for(let[A,I,P]of[[.31,.11,34],[-.27,.095,40],[.69,.08,46]]){let D=J(A),nt={z:A,w:I,t:.016},j=new dn("UNDERSIDE SHELL","thorax");j.add(a.armor,yt(nt,D,Math.PI-P*Ce,Math.PI+P*Ce,[!0,!0],16),null,j.root,"shell");for(let G of[1,-1])for(let Q of[.3,-.3]){let{p:ft,n:rt}=ut(nt,D,Math.PI+G*P*Ce*.55,Q*I);j.add(a.rivet,Vs(.0065,.005),mn(Ve(ft.x,ft.y,ft.z),wi(rt.toArray())))}w(j.done(u),y,{name:"UNDERSIDE SHELL",layer:"thorax",role:"thorax",count:5,dir:[0,-1,0],dist:.35,group:"bands"}),Rt.push({...nt,tilt:0,E:D,reachR:Math.PI,under:P*Ce})}let gt=pe(...tt.c),Pt=tt.half,O=tt.r,$=new ln;$.name="reactor",$.position.copy(gt),y.add($);{let A=T("REACTOR",gt.toArray());A.rotation.x=Math.PI/2;let I=new dn("REACTOR","mech");I.add(a.glazeLit,un([[O,-Pt],[O,Pt]],44)),I.add(a.glazeLit,un([[O-.006,Pt],[O-.006,-Pt]],44)),I.add(a.graphite,cn(.02,-Pt-.03,Pt+.03,16));let P=Math.max(3,Math.round(Pt/.04));for(let Q=0;Q<P;Q++){let ft=Qt(-Pt+.04,Pt-.04,Q/(P-1));I.add(a.glowHi,sn(.0202,.025,ft-.003,ft+.003,16))}for(let Q of[-Pt*.34,Pt*.34])I.add(a.black,sn(.03,O-.009,Q-.006,Q+.006,36));let D=I.node("coil"),nt=Math.round(Pt/.02);I.add(a.coil,oo(gu(O*.7,-Pt+.014,Pt-.014,nt,18),.0095,nt*18,8),null,D),v(D,[0,1,0],.6);let j=Q=>{let ft=ht=>Q>0?ht:mn(ha(Math.PI),ht),rt=Pt-.002,dt=O+.014;I.add(a.graphite,un([[.03,rt],[dt-.004,rt],[dt,rt+.005],[dt,rt+.045],[dt-.006,rt+.052],[0,rt+.052]],44),ft(new fe)),I.add(a.armor,un([[dt-.002,rt+.008],[dt+.006,rt+.01],[dt+.009,rt+.016],[dt+.009,rt+.036],[dt+.006,rt+.042],[dt-.002,rt+.044],[dt-.002,rt+.008]],48),ft(new fe));for(let ht=0;ht<8;ht++){let Ft=ht/8*ae+.2;I.add(a.chrome,_0(.012,.006),ft(Ve((dt-.012)*Math.cos(Ft),rt+.052,-(dt-.012)*Math.sin(Ft))))}for(let[ht,Ft]of[[.022,.03],[.042,.05],[.062,.068]])I.add(a.glow,sn(ht,Ft,rt+.052,rt+.054,32),ft(new fe));I.add(a.black,sn(.03,.042,rt+.052,rt+.0535,32),ft(new fe)),I.add(a.chrome,un([[0,rt+.052],[.016,rt+.052],[.016,rt+.062],[.011,rt+.067],[0,rt+.067]],16),ft(new fe)),I.add(a.glowHi,aa(.005,rt+.0675,10),ft(new fe))};j(1),j(-1);let G=tt.frame;for(let Q of[1,-1]){I.add(a.graphite,Ni([[.022,2*Pt+.12,.034,Q*(G-.011),0,0]])),I.add(a.chrome,Ni([[.004,2*Pt+.08,.02,Q*(G+.001),0,0]]));for(let ft of[1,-1])I.add(a.black,Ni([[G-O-.01,.026,.03,Q*(O+.014+(G-O-.014)/2),ft*(Pt+.026),0]])),I.add(a.chrome,_0(.014,.006),mn(Ve(Q*(G-.011),ft*(Pt+.026),-.017),ha(-Math.PI/2)));I.add(a.glow,sn(.008,.013,0,.002,18),mn(Ve(Q*G,0,0),Q>0?bm():Sm())),I.add(a.black,cn(.016,-.004,0,18),mn(Ve(Q*G,0,0),Q>0?bm():Sm()))}I.add(a.black,Ni([[.08,.05,gt.y-bt(gt.z)-O+.02,0,-Pt*.6,(gt.y-bt(gt.z)+O)/2],[.08,.05,gt.y-bt(gt.z)-O+.02,0,Pt*.6,(gt.y-bt(gt.z)+O)/2]])),A.add(I.done(u)),w(A,y,{name:"REACTOR",layer:"mech",role:"mech",part:"reactor",count:29,dir:[0,1,.2],dist:.32,group:"reactor"}),wt(pe(0,gt.y,gt.z-Pt-.06),pe(0,gt.y,gt.z+Pt+.06),G+.02,"reactor",6)}let ot=C.disc,Et=pe(...ot.c),Lt=(()=>{let A=Z(Et.z,Et.y);return Y(A,Et.z).n.applyAxisAngle(pe(0,1,0),-ot.turn*Ce).applyAxisAngle(pe(0,0,1),-ot.tilt*Ce*0).normalize()})(),Ht=ot.R,$t=new ln;$t.name="heart",$t.position.copy(Et),$t.quaternion.setFromUnitVectors(Rm,Lt),y.add($t),ct.push({c:Et.clone().addScaledVector(Lt,-.04),r:Ht+.012,kind:"heart"}),ct.push({c:Et.clone().addScaledVector(Lt,.004),r:Ht+.008,kind:"heart"});let le=A=>{let I=Ht,P=pe(A*Et.x,Et.y,Et.z),D=pe(A*Lt.x,Lt.y,Lt.z).normalize(),nt=T(A>0?"DISC":"DISC TWIN",P.toArray());nt.quaternion.setFromUnitVectors(pe(0,1,0),D);let j=new dn(nt.name,"mech"),G=I/.105;j.add(a.graphite,un([[0,-.07*G],[.07*G,-.07*G],[.086*G,-.06*G],[.092*G,-.04*G],[.092*G,.002]],44)),j.add(a.armor,un([[.075*G,0],[.1*G,0],[.105*G,.005*G],[.106*G,.014*G],[.101*G,.022*G],[.092*G,.026*G],[.082*G,.026*G],[.077*G,.021*G],[.075*G,.012*G],[.075*G,0]],64));for(let dt=0;dt<10;dt++){let ht=dt/10*ae+.31;j.add(a.rivet,Vs(.0062*G,.005*G),Ve(.088*G*Math.cos(ht),.0258*G,-.088*G*Math.sin(ht)))}j.add(a.heart,aa(.07*G,-.03*G,48)),j.add(a.black,sn(.066*G,.075*G,-.03*G,-.019*G,48));let Q=j.node("rotor");{let dt=new Ri;dt.absarc(0,0,.0742*G,0,ae,!1);let ht=32,Ft=.126*G/ht;dt.holes.push(new as(Im(ht,Ft,{internal:!0}).map(([ie,ge])=>new Bt(ie,ge)))),j.add(a.graphite,Lm(dt,.012*G,.15),Ve(0,-.0135*G,0),Q);for(let ie=0;ie<8;ie++){let ge=ie/8*ae;j.add(a.glow,cn(.0028*G,-.0015*G,3e-4,6),Ve(.069*G*Math.cos(ge),0,-.069*G*Math.sin(ge)),Q)}}v(Q,[0,1,0],-.35);let ft=j.node("fins"),rt=ot.core/I*.105*G;for(let dt=0;dt<14;dt++){let ht=dt/14*ae,Ft=Em(.03*G,.009*G,.0026*G);Ft.applyMatrix4(mn(lw(ht),Ve(rt+.017*G,-.022*G,0),ha(.62))),j.add(a.black,Ft,null,ft)}v(ft,[0,1,0],3.2),j.add(a.chrome,sn(rt,rt+.004*G,-.026*G,-.006*G,32)),j.add(a.glow,aa(rt,-.0085*G,32)),j.add(a.glowHi,sn(rt*.42,rt*.55,-.008*G,-.0065*G,24)),j.add(a.glowHi,un([[rt*.24,-.0082*G],[rt*.14,-.004*G],[0,-.0025*G]],16)),j.add(a.glazeLit,un([[.075*G,.004*G],[.06*G,.01*G],[.035*G,.015*G],[0,.017*G]],48)),j.add(a.black,sn(.052*G,.056*G,.0108*G,.012*G,44)),nt.add(j.done(u)),w(nt,y,{name:A>0?"DISC":"DISC TWIN",layer:"mech",role:"mech",part:"disc",count:28,dir:D.clone().add(pe(0,.3,0)).toArray(),dist:.4,group:"disc"})};le(1),le(-1);let q=t.wing,be=[],Gt=[],me=[];for(let[A,I]of[["fore",q.fore],["hind",q.hind]])for(let P of[1,-1]){let D=new ln;D.name=`wingRoot ${A} ${P>0?"L":"R"}`,D.position.set(P*I[0],I[1],I[2]),P<0&&(D.rotation.y=Math.PI),y.add(D);let nt=new Te;nt.name="hinge",nt.position.set(0,-q.pivotDrop,0),D.add(nt);let j=(A==="fore"?1:-1)*Math.abs(q.crankZ)*P,G=new Te;G.name="crank",G.position.set(0,-q.pivotDrop,j),D.add(G);let Q=q.crankAng*Ce,ft=q.crank,rt=[ft*Math.cos(Q),ft*Math.sin(Q)];{let ht=T("CRANK"),Ft=new dn("CRANK","mech");Ft.add(a.graphite,cn(.024,-.012,.012,24,.003),Qi()),Ft.add(a.glow,sn(.011,.016,.012,.0135,20),Qi()),Ft.add(a.chrome,cn(.007,-.03,.03,10),Qi());let ie=Em(.018,ft,.016);ie.applyMatrix4(mn(b0(Q+Math.PI/2),Ve(0,-ft/2,0))),Ft.add(a.graphite,ie),Ft.add(a.graphite,cn(.012,-.011,.011,16,.002),mn(Ve(rt[0],rt[1],0),Qi())),Ft.add(a.chrome,cn(.0045,-.016,.016,8),mn(Ve(rt[0],rt[1],0),Qi())),ht.add(Ft.done(u)),w(ht,G,{name:"CRANK",layer:"mech",role:"mech",count:3,dir:[.4,1,0],dist:.3,group:"actuators"}),Gt.push({frame:D,node:G})}{let ht=[-.085,-q.pivotDrop-.15],Ft=mt=>[rt[0]*Math.cos(mt)-rt[1]*Math.sin(mt),rt[0]*Math.sin(mt)+rt[1]*Math.cos(mt)-q.pivotDrop],ie=[-1,0,1].map(mt=>{let[It,Dt]=Ft(mt*(q.amp+q.flightDihedral)*Ce);return Math.hypot(It-ht[0],Dt-ht[1])}),ge=Math.min(...ie),he=Math.max(...ie),se=Math.min(.62*ge,.1),pt=he-se+.02,jt=T("PISTON",[ht[0],ht[1],j]),at=new dn("PISTON","mech"),Kt=at.node("aim"),V=.025,st=.28*se,lt=.7*se;at.add(a.graphite,un([[0,.01],[V-.004,.01],[V,.014],[V,st]],24),null,Kt),at.add(a.graphite,un([[V,lt],[V,se-.005],[V-.005,se],[.01,se],[.01,se+.008],[0,se+.008]],24),null,Kt),at.add(a.glaze,un([[V-.001,st],[V-.001,lt]],24),null,Kt),at.add(a.glow,cn(.013,st,lt,14),null,Kt);for(let mt of[st,lt])at.add(a.glow,sn(V-.001,V+.0035,mt-.004,mt+.004,24),null,Kt);at.add(a.chrome,sn(V-.001,V+.003,se*.86-.003,se*.86+.003,24),null,Kt),at.add(a.graphite,cn(.013,-.016,.016,16,.003),Qi(),Kt),at.add(a.graphite,Ni([[.02,.02,.026,0,.005,0]]),null,Kt),at.add(a.black,Ni([[.05,.016,.05,0,-.024,0]]));let Mt=at.node("rod",Kt);if(at.add(a.chrome,un([[0,0],[.0085,0],[.0085,pt-.01],[0,pt-.01]],14),null,Mt),at.add(a.chrome,cn(.012,-.011,.011,16,.002),mn(Ve(0,pt,0),Qi()),Mt),at.add(a.chrome,Ni([[.012,.018,.014,0,pt-.013,0]]),null,Mt),jt.add(at.done(u)),w(jt,D,{name:"PISTON",layer:"mech",role:"mech",part:"piston",count:5,dir:[-.3,1,0],dist:.3,group:"pistons"}),me.push({frame:D,aim:Kt,rod:Mt,base:ht,Lr:pt,la:Q,L:ft,eyeY:Ft}),P>0){let mt=pe(I[0]+ht[0],I[1]+ht[1],I[2]+j),It=pe(I[0]+rt[0],I[1]-q.pivotDrop+rt[1],I[2]+j);wt(mt,It,.04,"act"),ct.push({c:pe(I[0],I[1]-q.pivotDrop,I[2]+j),r:.035,kind:"act"})}}if(P>0){let ht=pe(I[0],I[1]-q.pivotDrop,I[2]);ct.push({c:ht.clone(),r:.075,kind:"gimbal"}),ct.push({c:ht.clone().add(pe(-.075,-.03,0)),r:.06,kind:"gimbal"})}let dt={flap:0,phase:0,angle:0,amp:q.amp*Ce,hz:q.hz,lead:q.lead,side:P,wing:A};D.userData={hinge:nt,crank:G,pivot:pe(0,-q.pivotDrop,0),drive:dt,side:P,wing:A},be.push(D)}for(let A of["F","M","H"])ct.push({c:pe(...t.hips[A]),r:.075,kind:"hip"});{let A=C.gears,I=A.m,P=[{z:22,at:[A.at[1],A.at[2]],rate:.9},{z:16,on:0,dir:[.7,-.71]},{z:14,on:0,dir:[-.58,-.81]}];for(let D of[1,-1]){let nt=[];P.forEach((j,G)=>{let Q,ft,rt=0,dt,ht=(jt,at)=>[D>0?-jt:jt,at];if(j.at)[Q,ft]=j.at,dt=j.rate;else{let jt=nt[j.on],at=I*(jt.z+j.z)/2,Kt=Math.hypot(...j.dir);Q=jt.y+j.dir[0]/Kt*at,ft=jt.zz+j.dir[1]/Kt*at;let[V,st]=ht(jt.y,jt.zz),[lt,Mt]=ht(Q,ft);rt=gw(jt.z,jt.rot,j.z,Math.atan2(-(Mt-st),lt-V)),dt=-jt.rate*(jt.z/j.z)}nt.push({y:Q,zz:ft,z:j.z,rot:rt,rate:dt});let Ft=.013,ie=A.at[0]-(G?.004:0),ge=T("GEAR",[D*ie,Q,ft]);ge.quaternion.setFromUnitVectors(pe(0,1,0),pe(D,0,0));let he=new dn("GEAR","mech"),se=he.node("gear");se.rotation.y=rt;let pt=I*j.z/2;he.add(G===0?a.metal:a.graphite,vw(j.z,I,Ft,{spokes:5}),Ve(0,-Ft/2,0),se),he.add(a.chrome,un([[.3*pt,Ft/2-.001],[.28*pt,Ft/2+.005],[.19*pt,Ft/2+.007],[.19*pt,Ft/2+.005]],20),null,se),he.add(a.cyanMetal,aa(.19*pt,Ft/2+.0055,18),null,se),he.add(a.glow,cn(.08*pt,Ft/2+.005,Ft/2+.009,12),null,se);for(let jt=0;jt<5;jt++){let at=(jt+.5)/5*ae;he.add(a.glow,cn(.0034,Ft/2,Ft/2+.002,6),Ve(.66*pt*Math.cos(at),0,-.66*pt*Math.sin(at)),se)}he.add(a.chrome,cn(.007,-.06,-Ft/2,10)),he.add(a.black,cn(.016,-.065,-.05,12)),v(se,[0,1,0],dt*D),ge.add(he.done(u)),w(ge,y,{name:G===0?"BIG GEAR":"GEAR",layer:"mech",role:"mech",part:"gear",count:2,dir:[D,.25,0],dist:.3+.04*G,group:"gears"}),D>0&&ct.push({c:pe(ie-.02,Q,ft),r:pt+.8*I+.012,kind:"gear"})})}}for(let A of[1,-1]){{let I=Y(Z(.565,.95),.565,-.022),P=g(_m("bearing",p,{size:.06,seed:3,detail:ki}),"mech","bearing"),D=T("BEARING",[A*I.p.x,I.p.y,I.p.z]);D.quaternion.setFromUnitVectors(pe(0,1,0),pe(A*I.n.x,I.n.y,0)),D.add(P),E(P,A);let nt=new dn("BEARING SEAT","mech");nt.add(a.black,cn(.064,-.016,0,32,.003)),D.add(nt.done(u)),w(D,y,{name:"BEARING",layer:"mech",role:"mech",part:"bearing",count:12,dir:[A,.3,0],dist:.3,group:"bearings"}),A>0&&ct.push({c:I.p.clone().addScaledVector(I.n,-.01),r:.07,kind:"bearing"})}{let P=Y(Z(-.243,.78),-.243,-.004),D=Y(Z(-.243,.97),-.243,-.004),nt=pe(A*P.p.x,P.p.y,-.243),G=pe(A*D.p.x,D.p.y,-.243).clone().sub(nt),Q=G.length(),ft=T("SMALL PISTON",nt.toArray());ft.quaternion.setFromUnitVectors(pe(0,1,0),G.normalize());let rt=new dn("SMALL PISTON","mech"),dt=.014,ht=.55*Q,Ft=.6*Q;rt.add(a.graphite,un([[0,0],[dt-.003,0],[dt,.004],[dt,ht-.004],[dt-.004,ht],[0,ht]],18)),rt.add(a.glow,sn(dt-.001,dt+.0028,ht*.35-.003,ht*.35+.003,18)),rt.add(a.glow,sn(dt-.001,dt+.0028,ht*.7-.003,ht*.7+.003,18)),rt.add(a.black,cn(.022,-.012,0,16,.002));let ie=rt.node("rod");rt.add(a.chrome,cn(.0055,0,Ft,10),null,ie),rt.add(a.black,cn(.016,Ft-.01,Ft+.004,14,.002),null,ie),ft.add(rt.done(u)),w(ft,y,{name:"SMALL PISTON",layer:"mech",role:"mech",part:"piston",count:3,dir:[A,.2,0],dist:.28,group:"pistons"}),S.push({obj:ie,ax:pe(0,1,0),travel:.03,rest:pe(0,Q-Ft,0),ph:A>0?0:2}),ie.position.y=Q-Ft,A>0&&wt(pe(P.p.x,P.p.y,-.243),pe(D.p.x,D.p.y,-.243),.028,"act",3)}}let kt=(A,I,P=!1)=>{let D=new dn("HOSE","mech"),nt=new Pn(A,!1,"catmullrom",.5),j=nt.getLength(),G=Math.round(j/.013);D.add(P?a.hoseDark:a.hose,la(Cc(A,I,{ribs:G/j,depth:.12,seg:fi(G*3,24),radial:fi(12,6)})));for(let Q of[0,1]){let ft=nt.getPointAt(Q),rt=nt.getTangentAt(Q).multiplyScalar(Q===0?-1:1),dt=wi(rt.toArray());if(D.add(a.black,cn(I*1.2,-.02,.002,16,.002),mn(Ve(ft.x,ft.y,ft.z),dt)),D.add(a.chrome,cn(I*1.34,.002,.012,6),mn(Ve(ft.x,ft.y,ft.z),dt)),P){let ht=nt.getPointAt(Q===0?.08:.92),Ft=nt.getTangentAt(Q===0?.08:.92);D.add(a.glow,sn(I*1.08,I*1.2,-.004,.004,16),mn(Ve(ht.x,ht.y,ht.z),wi(Ft.toArray())))}}return D.done(u)},Pe=C.hoses||(()=>{let A=[],I=(nt,j,G)=>Y(nt,j,G).p,P=pe(q.fore[0]-.085,q.fore[1]-q.pivotDrop-.15,q.fore[2]+Math.abs(q.crankZ));A.push({r:.023,pts:[I(Z(.4,1.075),.4,.012),I(Z(.36,1.07),.34,.05),I(Z(.27,1.045),.27,.06),I(Z(.19,1.02),.205,.045),P.clone().add(pe(.04,.02,.03))]});let D=Et.clone().add(pe(0,-.02,-Ht*.82));return A.push({r:.019,dark:!0,pts:[D.clone().add(pe(.02,0,0)),I(Z(.1,.73),.1,.035),I(Z(.02,.69),-.02,.03),I(Z(-.08,.72),-.09,.016)]}),A.push({r:.02,dark:!0,pts:[pe(tt.frame+.012,gt.y+.01,gt.z+.05),I(Z(.62,1.05),.6,.03),I(Z(.6,.99),.6,.035),I(Z(.585,.95),.585,.02)]}),A})();for(let A of[1,-1])for(let I of Pe){let P=I.pts.map(D=>pe(A*D.x,D.y,D.z));w(kt(P,I.r,I.dark),y,{name:"HOSE",layer:"mech",role:"mech",part:"hose",count:I.dark?5:3,dir:[A,.5,0],dist:.35,group:"hoses"})}for(let A of Pe){let I=new Pn(A.pts);for(let P=0;P<=8;P++)ct.push({c:I.getPointAt(P/8),r:A.r+.012,kind:"hose"})}let oe=["gearPair","planetary","rotor","glowCoil"],et=(A,I)=>{for(let P=I;P<I+500;P++){let D=Pi(P*7919+17>>>0);if(oe[Math.floor(D()*oe.length)]===A)return P}return I},L=[],R=[],it=A=>{let I=J(A.z),P=.76;return A.y<bt(A.z)+.01&&Math.pow(Math.abs(A.x)/(I.a*P),H)+Math.pow(Math.abs(A.y-I.yc)/(I.b*P),H)<1||Math.abs(A.x)<tt.frame+.03&&Math.abs(A.y-gt.y)<O+.04&&Math.abs(A.z-gt.z)<Pt+.08},At=(A,I)=>ct.some(P=>P.c.distanceTo(A)<P.r+I);for(let A of C.fillR||[.085,.066,.052,.042]){let I=.5*A/.26;for(let P=B+.05+A;P<=z-.06-A+1e-6;P+=.5*A)for(let D=26*Ce;D<=128*Ce;D+=I){let{p:nt,n:j}=Y(D,P);if(nt.y<X(P)+.05)continue;let G=A,Q=Math.min(.1,G*1.15),ft=nt.clone().addScaledVector(j,-.25*Q);if(!(At(ft,G*.92)||!Vt(ft,G*.92))&&!R.some(rt=>rt.c.distanceTo(ft)<rt.r+G*.92+.004)){for(;Q>.035&&it(nt.clone().addScaledVector(j,-Q));)Q-=.01;Q<.035||(R.push({c:ft,r:G*.92}),L.push({th:D,zc:P,rw:G,depth:Q,p:nt.clone(),n:j}))}}}let vt=[];L.forEach((A,I)=>{for(let P of[1,-1]){let D=new Te;D.name="fill module",D.position.set(P*A.p.x,A.p.y,A.p.z),D.quaternion.setFromUnitVectors(pe(0,1,0),pe(P*A.n.x,A.n.y,A.n.z)),y.add(D);let nt=pe(P*A.n.x,A.n.y+.3,A.n.z).normalize().toArray(),j=oe[(I+(P>0?0:2))%oe.length],G=et(j,100+I*37+(P>0?0:500)),Q=Mm({M:d,glow:a.glow,glass:a.glaze,radius:A.rw,seed:G,depth:A.depth,density:1.15,detail:.85*ki});D.add(Q.group);for(let ft of Q.parts){ft.traverse(ht=>{ht.userData.role="mech",ht.isMesh&&(u.tris+=(ht.geometry.index?ht.geometry.index.count:ht.geometry.attributes.position.count)/3,u.glass.has(ht.material)&&u.clear.push(ht))});let rt=ft.userData.kind,dt=rt==="gearPair"||rt==="planetary"||rt==="spurGear"?"gear":rt==="piston"?"piston":rt==="hose"?"fillHose":rt==="bearing"?"bearing":null;dt&&ft.traverse(ht=>{ht.userData.part=dt}),_.push({obj:ft,name:rt==="cluster"?"SMALL PARTS":(rt||"PART").toUpperCase(),layer:"mech",role:"mech",part:dt,count:ft.userData.count||1,dir:pe(...nt),dist:.3,group:"fill",modelDir:!0});for(let ht of ft.userData.spinners||[])M.push({obj:ht.obj,ax:pe(...ht.axis).normalize(),rate:ht.rate,rest:ht.obj.quaternion.clone()});for(let ht of ft.userData.slides||[])vt.push({obj:ht.obj,ax:pe(...ht.axis).normalize(),travel:ht.travel,rest:ht.obj.position.clone(),ph:vt.length*1.7})}Q.group.traverse(ft=>{ft.userData.role||(ft.userData.role="mech")})}}),S.push(...vt);let Wt=0;{let A=[],I=(P,D)=>At(P,D)||!Vt(P,D)||R.some(nt=>nt.c.distanceTo(P)<nt.r+D+.004)||A.some(nt=>nt.c.distanceTo(P)<nt.r+D+.004);for(let P of[.036,.028,.022])for(let D=B+.05+P;D<=z-.06-P+1e-6;D+=P)for(let nt=24*Ce;nt<=130*Ce;nt+=.9*P/.26){let{p:j,n:G}=Y(nt,D,-.004);if(j.y<X(D)+.04)continue;let Q=j.clone().addScaledVector(G,-.02);I(Q,P*1.05)||it(j.clone().addScaledVector(G,-.05))||A.push({c:Q,r:P*1.05,p:j,n:G,rl:P})}A.forEach((P,D)=>{for(let nt of[1,-1]){let j=g(oa(x,{r:P.rl,w:.6*P.rl,seed:70+D%2,detail:.8*ki,faces:1,screws:4}),"mech");E(j,.5*(D%2?1:-1));let G=T("LENS UNIT",[nt*P.p.x,P.p.y,P.p.z]);G.quaternion.setFromUnitVectors(pe(0,0,1),pe(nt*P.n.x,P.n.y,P.n.z)),G.position.addScaledVector(pe(nt*P.n.x,P.n.y,P.n.z),-.6*P.rl),G.add(j),w(G,y,{name:"LENS UNIT",layer:"mech",role:"mech",count:5,dir:[nt*P.n.x,P.n.y+.3,P.n.z],dist:.25,group:"lens-units"})}}),Wt=A.length}for(let A of[1,-1]){let I=new dn("LEDS","mech"),P=0;for(let D of Rt.slice(0,Nt.length)){let{m:nt}=_t(D);for(let j of[56,88])for(let G of[1,-1]){let[Q,ft,rt,dt]=W(j*Ce,D.E.a,D.E.b),ht=pe(A*(Q+rt*.004),D.E.yc+ft+dt*.004,D.z+G*(D.w/2+.008)).applyMatrix4(nt),Ft=pe(A*rt,dt,0);I.add(a.graphite,cn(.0075,-.006,.002,10),mn(Ve(ht.x,ht.y,ht.z),wi(Ft.toArray()))),I.add(a.glow,un([[.005,.001],[.0036,.0045],[0,.0055]],10),mn(Ve(ht.x,ht.y,ht.z),wi(Ft.toArray()))),P++}}w(I.done(u),y,{name:"LED DOTS",layer:"mech",role:"mech",count:P,dir:[A,.3,0],dist:.25,group:"leds"})}let zt=xu(c.r),St=c.collars.map(A=>A[0]),Tt=[...St.slice(1),c.cone[0]],re=A=>(c.rise+c.bend*A)*Ce,K=[],Ut=[];{let A=y,I=0;for(let P=0;P<=l;P++){let D=P<l?St[P]:c.cone[0],nt=P<l?Tt[P]:c.len,j=new Te;j.name=P<l?`abdomen ${P}`:"abdomen tail",P===0?j.position.copy(Zt):j.position.set(0,0,-(Tt[P-1]-St[P-1]));let G=re((D+nt)/2);j.rotation.x=G-I,Ut.push(G-I),I=G,A.add(j),A=j,K.push(j)}}let Ct=[],ue=[],Xt=kc;for(let A=0;A<l;A++){let I=K[A],P=St[A],D=Tt[A],nt=D-P,j=c.collars[A][1]-c.collars[A][0],G=zt(P+j/2),Q=zt((P+j+D)/2),ft=zt(D+.02);{let rt=new dn("ABDOMEN COLLAR","abdomen"),dt=j>.08,ht=Math.min(.014,j*(dt?.12:.25)),Ft=dt?j*.6:j,ie=dt?Math.min(j-.03,Ft+Math.max(.013,j*.075)):j,ge=.955*G;if(dt){rt.add(a.armorCollar,un([[.8*G,0],[.95*G,0],[1.02*G,ht*.45],[1.04*G,ht*1.1],[1.02*G,ht*1.9],[1*G,ht*2.6],[1.006*G,(ht*2.6+Ft)/2],[.995*G,Ft-ht*.7],[.955*G,Ft],[.8*G,Ft],[.8*G,0]],48),Xt(),rt.root,"collar"),rt.add(a.armorCollar,un([[.8*G,ie],[.92*G,ie],[ge,ie+ht*.5],[1.004*ge,(ie+j)/2],[ge,j-ht*.5],[.92*G,j],[.8*G,j],[.8*G,ie]],48),Xt(),rt.root,"collar"),rt.add(a.black,sn(.82*G,.935*G,Ft-.001,ie+.001,48),Xt()),rt.add(a.chrome,sn(.9*G,.94*G,(Ft+ie)/2-.0025,(Ft+ie)/2+.0025,48),Xt());let se=(ht*2.6+Ft)/2;for(let pt=0;pt<8;pt++){let jt=pt/8*ae+Math.PI/8,at=pe(Math.sin(jt),Math.cos(jt),0);rt.add(a.rivet,Vs(.0085,.0068),mn(Ve(at.x*1.006*G,at.y*1.006*G,-se),wi(at.toArray())))}}else rt.add(a.armorCollar,un([[.8*G,0],[.93*G,0],[.98*G,ht*.5],[G,ht*1.6],[1.01*G,j/2],[G,j-ht*1.6],[.98*G,j-ht*.5],[.93*G,j],[.8*G,j],[.8*G,0]],48),Xt(),rt.root,"collar");rt.add(a.chrome,sn(.78*G,.83*G,-.004,.001,36),Xt());for(let se=0;se<3;se++){let pt=se/3*ae+Math.PI/3;rt.add(a.graphite,Ni([[.018,.018,.012,.965*Q*Math.sin(pt),.965*Q*Math.cos(pt),-j-.004]]))}let he=T("ABDOMEN COLLAR");he.add(rt.done(u)),w(he,I,{name:A===0?"ROOT COLLAR":"ABDOMEN COLLAR",layer:"abdomen",role:"abdomen",count:13,dir:[0,1,0],dist:.3,group:"abdomen-collars"})}{let rt=j+.006,dt=nt-.01,ht=new dn("ABDOMEN FLANGES","abdomenGlass");ht.add(a.graphite,un([[.5*Q,rt-.006],[.9*Q,rt-.006],[.92*Q,rt-.002],[.92*Q,rt+.01],[.88*Q,rt+.014],[.5*Q,rt+.014]],40),Xt()),ht.add(a.graphite,un([[.5*Q,dt-.014],[.88*Q,dt-.014],[.92*Q,dt-.01],[.92*Q,dt+.004],[.89*Q,nt],[.5*Q,nt]],40),Xt()),ht.add(a.glow,sn(.915*Q,.93*Q,dt-.006,dt-.001,40),Xt()),ht.add(a.hull,cn(.5*Q,j-.01,nt,24),Xt());let Ft=Math.max(1,Math.round((dt-rt)/.12));for(let pt=1;pt<Ft;pt++){let jt=Qt(rt,dt,pt/Ft);ht.add(a.black,sn(.49*Q,.8*Q,jt-.009,jt+.009,32),Xt()),ht.add(a.chrome,sn(.78*Q,.83*Q,jt-.005,jt+.005,32),Xt())}let ie=T("ABDOMEN FLANGES");ie.add(ht.done(u)),w(ie,I,{name:"ABDOMEN CORE",layer:"abdomen",role:"abdomenGlass",count:3+Ft,dir:[0,1,0],dist:.22,group:"abdomen-flanges"});let ge=new dn("ABDOMEN GLASS","abdomenGlass"),he=.86*Q;ge.add(a.glazeDark,un([[he,rt+.01],[he,dt-.01]],40),Xt());for(let pt=0;pt<Ft;pt++){let jt=Qt(rt,dt,pt/Ft)+.012,at=Qt(rt,dt,(pt+1)/Ft)-.012,Kt=Math.max(2,Math.round((at-jt)/(.3*Q)));ge.add(h[A],oo(gu(.63*Q,jt,at,Kt,16,A*1.3+pt),.06*Q,Kt*16,7),Xt())}ge.add(a.glowHi,cn(.03*Q,rt+.008,dt-.008,6),mn(Xt(),Ve(.5*Q,0,0)));let se=T("ABDOMEN GLASS");se.add(ge.done(u)),w(se,I,{name:"ABDOMEN GLASS",layer:"abdomen",role:"abdomenGlass",part:"glass",count:2+Ft,dir:[0,1,.2],dist:.18,group:"abdomen-glass"})}for(let rt=0;rt<3;rt++){let dt=rt/3*ae+Math.PI/3,ht=pe(.965*Q*Math.sin(dt),.965*Q*Math.cos(dt),-j-.01),Ft=pe(.965*ft*Math.sin(dt),.965*ft*Math.cos(dt),.004),ie=nt-j-.014,ge=.55*ie,he=.62*ie,se=T("ABDOMEN STRUT",ht.toArray()),pt=new dn("ABDOMEN STRUT","abdomenGlass"),jt=pt.node("aim"),at=.042*Q;pt.add(a.graphite,un([[0,0],[at*.7,0],[at,.004],[at,ge-.003],[at*.6,ge],[0,ge]],10),null,jt);for(let V of[.3,.7])pt.add(a.glow,sn(at*.98,at*1.15,ge*V-.004,ge*V+.004,10),null,jt);let Kt=pt.node("rod",jt);pt.add(a.chrome,cn(at*.45,0,he,8),null,Kt),pt.add(a.chrome,cn(at*.85,he-.006,he,8,.001),null,Kt),se.add(pt.done(u)),w(se,I,{name:"ABDOMEN STRUT",layer:"abdomen",role:"abdomenGlass",count:2,dir:[Math.sin(dt),Math.cos(dt),0],dist:.2,group:"abdomen-struts"}),Ct.push({aim:jt,rod:Kt,bone:A,base:ht,endLocal:Ft,Lr:he})}ue.push({bone:I,s0:P,s1:D,r:G,collar:j})}let Yt=new ln;Yt.name="abdomenTip";let _e=[];{let A=K[l],I=c.cone[0],P=c.cone[1],D=P-I,nt=zt(I)*.98,j=Math.max(.035,zt(P)*.55),G=new dn("TAIL CONE","abdomen"),Q=[[.4*nt,0],[.93*nt,0],[.98*nt,.008],[nt,.022]];for(let se=1;se<=6;se++){let pt=se/6;Q.push([Qt(nt,j,Math.pow(pt,1.15)),Qt(.022,D-.01,pt)])}Q.push([j*.9,D],[.35*j,D]),G.add(a.armorCollar,un(Q,44),Xt(),G.root,"cone"),G.add(a.black,sn(.99*Qt(nt,j,.3),1.02*Qt(nt,j,.3),D*.3-.003,D*.3+.003,40),Xt());for(let se=0;se<4;se++){let pt=se/4*ae+Math.PI/4,jt=Qt(nt,j,.55),at=pe(Math.sin(pt),Math.cos(pt),(nt-j)/D).normalize();G.add(a.rivet,Vs(.0062,.005),mn(Ve(jt*Math.sin(pt),jt*Math.cos(pt),-D*.55),wi(at.toArray())))}let ft=T("TAIL CONE");ft.add(G.done(u)),w(ft,A,{name:"TAIL CONE",layer:"abdomen",role:"abdomen",count:5,dir:[0,.4,-1],dist:.3,group:"abdomen-tail"});let rt=Math.max(D+.04,(c.clasp??P)-I);{let se=new dn("TAIL SOCKET","abdomen"),pt=.9*j,jt=.72*j;se.add(a.graphite,un([[.3*j,D-.004],[pt,D-.004],[pt,D+.012],[Qt(pt,jt,.5)*1.04,Qt(D,rt,.5)],[jt,rt-.016],[.86*jt,rt],[.3*j,rt]],32),Xt());let at=Math.max(2,Math.round((rt-D)/.035));for(let V=1;V<at;V++){let st=Qt(D+.02,rt-.024,V/at),lt=Qt(pt,jt,(st-D)/(rt-D))*1.035;se.add(a.black,sn(lt*.97,lt*1.03,st-.004,st+.004,28),Xt())}se.add(a.glow,sn(.4*j,.62*j,D,D+.003,24),Xt()),se.add(a.glow,sn(jt*.98,jt*1.06,rt-.012,rt-.006,24),Xt());for(let V=0;V<4;V++){let st=V/4*ae;se.add(a.rivet,Vs(.0052,.0042),mn(Ve(pt*1.01*Math.sin(st),pt*1.01*Math.cos(st),-(D+.007)),wi([Math.sin(st),Math.cos(st),0])))}let Kt=T("TAIL SOCKET");Kt.add(se.done(u)),w(Kt,A,{name:"TAIL SOCKET",layer:"abdomen",role:"abdomen",count:3+at,dir:[0,.3,-1],dist:.32,group:"abdomen-tail"})}let dt=new dn("CLASPERS","abdomen"),ht=-rt+.004,Ft=(se,pt,jt,at)=>{let Kt=pe(Math.sin(se),Math.cos(se),0),V=pe(Math.cos(se),-Math.sin(se),0),st=Kt.clone().multiplyScalar(.5*j).add(pe(0,0,ht)),lt=fi(16,8),Mt=[],mt=[];for(let Dt=0;Dt<=lt;Dt++){let ne=Dt/lt,te=jt*ne+.6*jt*ne*ne,ee=st.clone().addScaledVector(pe(0,0,-1),pt*ne).addScaledVector(Kt,pt*Math.sin(te)*.55);mt.push(ee)}for(let Dt=0;Dt<=lt;Dt++){let ne=Dt/lt,te=mt[Dt],ee=mt[Math.min(lt,Dt+1)].clone().sub(mt[Math.max(0,Dt-1)]).normalize(),xe=Kt.clone().sub(ee.clone().multiplyScalar(Kt.dot(ee))).normalize(),Ie=new k().crossVectors(xe,ee).normalize(),Oe=at*(1-Math.pow(ne,1.4))+.0015,Fe=.0055*(1-.6*ne)+.0012,Xe=.25*Oe,Ue=.75*Oe,ye=[[Xe,0],[.5*Xe,Fe],[-.5*Ue,.6*Fe],[-Ue,0],[-.5*Ue,-.6*Fe],[.5*Xe,-Fe]];Mt.push({o:te,e1:xe,e2:Ie,prof:ye})}dt.add(a.claw,vu(Mt,40),null,dt.node("blade"),"clasper");let It=[];for(let Dt=0;Dt<=lt-1;Dt++){let ne=Dt/lt,te=at*(1-Math.pow(ne,1.4))+.0015;It.push(mt[Dt].clone().addScaledVector(Kt,-(.75*te*.9)))}return dt.add(a.glow,oo(It,.0028,40,5)),dt.add(a.armor,un([[at*.85,-.004],[at*1.15,0],[at*1.2,.022],[at*.95,.034]],16),mn(Ve(st.x,st.y,st.z),wi([0,0,-1]))),_e.push({ang:se,len:pt,tip:mt[lt].clone()}),mt[lt]},ie=c.blades||[[0,.29,.18,.022],[2.2,.27,.22,.02],[-2.2,.27,.22,.02]],ge=ie.map(([se,pt,jt,at])=>Ft(se,pt,jt,at));for(let se of[1,-1]){let pt=pe(se*.82*Qt(nt,j,.85),0,-D*.9),jt=[0,.33,.66,1].map(at=>pt.clone().add(pe(se*(.03*at+.03*at*at),-.035*at*at,-.075*at)));dt.add(a.claw,la(au(jt,.011,.0015,fi(16,8),fi(8,5))),null,dt.root,"hook"),dt.add(a.graphite,cn(.014,-.006,.006,12),mn(Ve(pt.x,pt.y,pt.z),wi([se,0,0])))}let he=T("CLASPERS");he.add(dt.done(u)),w(he,A,{name:"CLASPERS",layer:"abdomen",role:"abdomen",count:ie.length+2+ie.length,dir:[0,.2,-1],dist:.35,group:"abdomen-tail"}),Yt.position.set(0,0,-(c.len-c.cone[0])),A.add(Yt)}let Re=t.leg,xt=Re.r,de=Re.femur,Ae=Re.tibia,qt=Re.tarsus[0],Be=Re.tarsus[1],fn=Re.claw,zn=fn/(Math.PI/2),Yn=Re.koff,Vi=(A,I,P,D,nt,j,G)=>{let Q=Math.hypot(G[0],G[1]),ft=G[0]/Q,rt=I*G[1]/Q,dt=he=>{let se=Qt(P,D,he),pt=nt(se)+j*Math.sin(Math.PI*he);return pe(ft*pt,se,rt*pt)},ht=[];for(let he=0;he<=16;he++)ht.push(dt(he/16));A.add(a.hose,oo(ht,.0042,48,6));let Ft=new Pn(ht),ie=Ft.getLength(),ge=Math.floor(ie*.62/.017);for(let he=0;he<=ge;he++){let se=.19+.62*he/Math.max(1,ge),pt=Ft.getPointAt(se),jt=Ft.getTangentAt(se);A.add(he%3===1?a.glow:a.cyanMetal,sn(.0047,.0078,-.0034,.0034,10),mn(Ve(pt.x,pt.y,pt.z),wi(jt.toArray())))}for(let he of[0,1]){let se=dt(he);A.add(a.legMetal,Ni([[.012,.012,.012,se.x*.96,se.y,se.z*.96]]))}},Ui=[],xr=[],Ps=[],ai=["F","M","H"];for(let A=0;A<3;A++)for(let I of[1,-1]){let P=(I>0?"L":"R")+ai[A],D=pe(...b(t.hips[ai[A]],I)),nt=t.feet[P],j=pe(nt[0],0,nt[1]),G=Ui.length,Q=new Te;Q.name=`leg ${P}`,Q.position.copy(D),y.add(Q);let ft=new Te;ft.name="femur",Q.add(ft);let rt=new Te;rt.name="tibia",rt.position.set(0,de,I*Yn),ft.add(rt);let dt=new Te;dt.name="tarsus 1",dt.position.y=Ae,rt.add(dt);let ht=new Te;ht.name="tarsus 2",ht.position.y=qt,dt.add(ht);let Ft=new Te;Ft.name="claws",Ft.position.y=Be,ht.add(Ft);let ie=new ln;ie.name=`foot ${P}`,ie.position.set(zn,zn,0),Ft.add(ie);let ge=40,he=[0,.4,1];{let pt=g(oa(p,{r:.95*xt,w:.72*xt,seed:ge,detail:.8*ki,faces:2,screws:4}),"leg","joint");E(pt,.7);let jt=T("HIP JOINT");jt.add(pt),w(jt,Q,{name:"HIP JOINT",layer:"legs",role:"leg",part:"joint",count:5,dir:[1,-.5,0],dist:.25,group:"leg-joints"});let at=new dn("HIP SOCKET","leg"),Kt=.075;at.add(a.legMetal,cn(.72*xt,0,Kt,16,.003),Ve(D.x,D.y,D.z)),at.add(a.glow,sn(.72*xt,.8*xt,Kt*.45-.003,Kt*.45+.003,16),Ve(D.x,D.y,D.z)),at.add(a.chrome,sn(.7*xt,.86*xt,Kt-.012,Kt-.004,16),Ve(D.x,D.y,D.z)),w(at.done(u),y,{name:"HIP SOCKET",layer:"legs",role:"leg",count:3,dir:[I,-1,0],dist:.2,group:"leg-joints"})}{let pt=xt,jt=.9*xt,at=It=>Qt(pt,jt,It/de),Kt=new dn("FEMUR","leg");Kt.add(a.legMetal,cn(.42*xt,.02,de-.02,12)),Kt.add(a.legMetal,Ni([[.5*xt,de-.1,.9*xt,.25*xt,de/2+.01,0]]));let V=g(Dc(f,{len:.05,r:.86*xt,n:2,seed:ge+5,detail:.8*ki,lit:0}),"leg");V.position.y=.022;for(let It of[de-.026])Kt.add(a.chrome,sn(.42*xt,.68*xt,It-.006,It+.006,16));let st=new dn("FEMUR PLATES","leg");for(let[It,Dt]of[[.08,.195],[.235,de-.035]]){if(st.add(a.armorLeg,ca(It,Dt,at(It),at(Dt),{ha:1.55,th:.0085,n:16,bulge:.05})),Dt-It>.08){let ne=(It+Dt)/2;st.add(a.black,ca(ne-.004,ne+.004,at(ne)*1.05+.0025,at(ne)*1.05+.0025,{ha:1.59,th:.0045,n:16,bulge:0,crown:0,endLen:.003}))}for(let ne of[.22,.78]){let te=Qt(It,Dt,ne);for(let ee of[Math.PI-.5,Math.PI+.5])st.add(a.rivet,Vs(.005,.004),mn(Ve(at(te)*1.02*Math.cos(ee),te,-at(te)*1.02*Math.sin(ee)),wi([Math.cos(ee),0,-Math.sin(ee)])))}}let lt=.215;Kt.add(a.glaze,un([[.82*xt,lt-.02],[.82*xt,lt+.02]],18)),Kt.add(a.glow,cn(.56*xt,lt-.015,lt+.015,14));for(let It of[lt-.023,lt+.023])Kt.add(a.chrome,sn(.6*xt,.86*xt,It-.004,It+.004,18));{let Dt=de-.075,ne=gu(1.24*xt,.085,Dt,1.25,24,.6).map(te=>pe(...te));Kt.add(a.hose,la(Cc(ne,.0042,{ribs:150,depth:.16,seg:fi(220,80),radial:fi(7,5)})));for(let te of[ne[0],ne[ne.length-1]]){let ee=pe(te.x,0,te.z).normalize();Kt.add(a.legMetal,Ni([[.011,.012,.011,te.x-ee.x*.004,te.y,te.z-ee.z*.004]]))}}Vi(Kt,I,.035,de-.025,It=>1.15*xt,.85*xt,[.8,-.6]),Kt.add(a.glow,cn(.004,0,.003,8),mn(Ve(-.7*xt,.14,.7*xt),wi([-.7,0,.7])));let Mt=T("FEMUR");Mt.add(V),Mt.add(Kt.done(u)),w(Mt,ft,{name:"FEMUR",layer:"legs",role:"leg",part:"femur",count:7,dir:he,dist:.3,group:"leg-femurs"});let mt=T("FEMUR PLATES");mt.add(st.done(u)),w(mt,ft,{name:"FEMUR PLATES",layer:"legs",role:"leg",count:10,dir:[-1,.5,0],dist:.35,group:"leg-plates"})}{let pt=[.62*xt,.07],jt=[.55*xt,.062],at=.5*de,Kt=.62*de,V=T("LEG ACTUATOR",[pt[0],pt[1],0]),st=new dn("LEG ACTUATOR","leg"),lt=st.node("aim"),Mt=.3*xt;st.add(a.legMetal,un([[0,-.006],[Mt*.8,-.006],[Mt,-.002],[Mt,at-.004],[Mt*.7,at],[0,at]],12),null,lt),st.add(a.glow,sn(Mt*.98,Mt*1.14,at*.7-.004,at*.7+.004,12),null,lt),st.add(a.chrome,sn(Mt*.98,Mt*1.1,at*.2-.003,at*.2+.003,12),null,lt);let mt=st.node("rod",lt);st.add(a.chrome,cn(Mt*.45,0,Kt,8),null,mt),st.add(a.chrome,cn(Mt*.8,Kt-.006,Kt+.002,10,.001),null,mt),V.add(st.done(u)),w(V,ft,{name:"LEG ACTUATOR",layer:"legs",role:"leg",part:"legPiston",count:3,dir:[1,-.4,0],dist:.32,group:"leg-actuators"}),Ps.push({aim:lt,rod:mt,base:pt,endT:jt,Lr:Kt,tibia:rt,LF:de})}{let pt=g(oa(p,{r:1*xt,w:.62*Yn,seed:ge+1,detail:.8*ki,faces:2,screws:4}),"leg","joint");E(pt,.7),pt.position.z=-I*Yn*.5;let jt=T("KNEE JOINT");jt.add(pt);let at=new dn("KNEE LUG","leg");at.add(a.legMetal,Ni([[.016,.028,.014,.55*xt,.05,-I*Yn]])),at.add(a.chrome,cn(.0035,-.012,.012,8),mn(Ve(.55*xt,.062,-I*Yn),Qi())),jt.add(at.done(u)),w(jt,rt,{name:"KNEE JOINT",layer:"legs",role:"leg",part:"joint",count:6,dir:he,dist:.3,group:"leg-joints"})}{let pt=.85*xt,jt=.72*xt,at=mt=>Qt(pt,jt,mt/Ae),Kt=new dn("TIBIA","leg");Kt.add(a.legMetal,cn(.36*xt,.02,Ae-.015,12)),Kt.add(a.legMetal,Ni([[.42*xt,Ae-.1,.8*xt,.22*xt,Ae*.52,0]]));let V=new dn("TIBIA PLATES","leg");for(let[mt,It]of[[.045,.165],[.205,Ae-.03]]){if(V.add(a.armorLeg,ca(mt,It,at(mt),at(It),{ha:1.5,th:.0075,n:16,bulge:.05})),It-mt>.08){let Dt=(mt+It)/2;V.add(a.black,ca(Dt-.004,Dt+.004,at(Dt)*1.05+.0025,at(Dt)*1.05+.0025,{ha:1.54,th:.0045,n:16,bulge:0,crown:0,endLen:.003}))}for(let Dt of[.25,.75]){let ne=Qt(mt,It,Dt);V.add(a.rivet,Vs(.0045,.0036),mn(Ve(-at(ne)*1.02,ne,0),wi([-1,0,0])))}}let st=.185;Kt.add(a.glaze,un([[.72*xt,st-.02],[.72*xt,st+.02]],16)),Kt.add(a.glow,oo(gu(.46*xt,st-.015,st+.015,2.5,12),.0042,30,5));for(let mt of[st-.023,st+.023])Kt.add(a.chrome,sn(.5*xt,.76*xt,mt-.004,mt+.004,16));Vi(Kt,I,.03,Ae-.04,mt=>1.1*at(mt),.7*xt,[-.6,.8]);for(let mt of[.28,.45,.68,.84]){let It=mt*Ae,Dt=at(It)*.75;Kt.add(a.claw,la(au([[Dt,It,0],[Dt+.016,It+.011,0],[Dt+.027,It+.027,0]],.005,8e-4,10,6)))}let lt=T("TIBIA");lt.add(Kt.done(u)),w(lt,rt,{name:"TIBIA",layer:"legs",role:"leg",part:"tibia",count:8,dir:he,dist:.35,group:"leg-tibias"});let Mt=T("TIBIA PLATES");Mt.add(V.done(u)),w(Mt,rt,{name:"TIBIA PLATES",layer:"legs",role:"leg",count:6,dir:[-1,.5,0],dist:.4,group:"leg-plates"})}{let pt=g(oa(p,{r:.8*xt,w:.56*xt,seed:ge+2,detail:.75*ki,faces:2,screws:3}),"leg","joint");E(pt,.7);let jt=T("ANKLE JOINT");jt.add(pt),w(jt,dt,{name:"ANKLE JOINT",layer:"legs",role:"leg",part:"joint",count:4,dir:he,dist:.35,group:"leg-joints"})}{let pt=.66*xt,jt=.56*xt,at=st=>Qt(pt,jt,st/qt),Kt=new dn("TARSUS","leg");Kt.add(a.legMetal,cn(.32*xt,.015,qt-.01,10));for(let st of[.155,qt-.028])Kt.add(a.legMetal,sn(.3*xt,.6*xt,st-.008,st+.008,14)),Kt.add(a.glow,sn(.6*xt,.66*xt,st-.003,st+.003,14));for(let[st,lt]of[[.035,.12],[.19,qt-.06]])Kt.add(a.armorLeg,ca(st,lt,at(st),at(lt),{ha:1.6,th:.0065,n:12,bulge:.04,endLen:.012})),Kt.add(a.rivet,Vs(.0048,.0038),mn(Ve(-at((st+lt)/2)*1.02,(st+lt)/2,0),wi([-1,0,0])));for(let[st,lt]of[[.12,.145],[qt-.06,qt-.036]])Kt.add(a.legMetal,cn(.56*xt,st+.003,lt-.003,14,.002));let V=T("TARSUS");V.add(Kt.done(u)),w(V,dt,{name:"TARSUS 1",layer:"legs",role:"leg",part:"tarsus",count:5,dir:he,dist:.4,group:"leg-tarsi"})}{let pt=g(oa(p,{r:.64*xt,w:.46*xt,seed:ge+3,detail:.7*ki,faces:2,screws:3}),"leg","joint");E(pt,.7);let jt=T("TARSAL JOINT");jt.add(pt);let at=2,Kt=(Be-.03)/at;for(let st=0;st<at;st++){let lt=Qt(.52,.44,st/Math.max(1,at-1))*xt,Mt=g(Dc(f,{len:Kt-.006,r:lt,n:3,seed:ge+4+st,detail:.75*ki,lit:1}),"leg");Mt.position.y=.022+st*Kt,jt.add(Mt)}let V=new dn("TARSUS 2","leg");V.add(a.armorLeg,ca(.026,.022+Kt-.008,.56*xt,.54*xt,{ha:1.5,th:.006,n:8,endLen:.01})),V.add(a.legMetal,cn(.3*xt,0,Be,10)),jt.add(V.done(u)),w(jt,ht,{name:"TARSUS 2",layer:"legs",role:"leg",part:"tarsus",count:1+at+1,dir:he,dist:.42,group:"leg-tarsi"})}{let pt=new dn("CLAWS","claw");pt.add(a.chrome,un([[.3*xt,-.006],[.56*xt,-.004],[.58*xt,.012],[.46*xt,.02]],14));for(let at of[.0135,-.0135]){let Kt=[];for(let V=0;V<=9;V++){let st=V/9*(Math.PI/2);Kt.push(pe(zn-zn*Math.cos(st),zn*Math.sin(st)+.004*Math.sin(2*st),at*(1-.35*V/9)))}Kt[0].y=.006,pt.add(a.claw,la(au(Kt,.5*xt,.0012,fi(30,12),fi(10,6))),null,pt.node("hook"),"claw")}let jt=T("CLAWS");jt.add(pt.done(u)),w(jt,Ft,{name:"CLAW PAIR",layer:"claws",role:"claw",count:3,dir:[.3,1,0],dist:.35,group:"claws"})}let se={key:P,s:I,pair:A,idx:G,hip:D,rest:j,root:Q,femur:ft,tibia:rt,tarsus:[dt,ht],claw:Ft,foot:ie,br:Re.pose[P][0],d1:Re.pose[P][1]*Ce,d2:Re.pose[P][2]*Ce,claws:2,lengths:{femur:de,tibia:Ae,tarsus:qt+Be,tarsusParts:[qt,Be],claw:fn},tuck:(()=>{let pt=t.tuck.thf[A]*Ce,jt=pt+t.tuck.knee[A]*Ce,at=jt+t.tuck.d1[A]*Ce;return{yaw:I*t.tuck.yaw[A]*Ce,thf:pt,tht:jt,a1:at,a2:at+t.tuck.d2[A]*Ce}})()};Ui.push(se),xr.push(ie)}let Is=(A,I)=>{let P=Ae+qt*Math.cos(A)+(Be+zn)*Math.cos(A+I)+zn*Math.sin(A+I),D=qt*Math.sin(A)+(Be+zn)*Math.sin(A+I)-zn*Math.cos(A+I);return{Lw:Math.hypot(P,D),dl:Math.atan2(D,P)}};for(let A of Ui)Object.assign(A,Is(A.d1,A.d2));for(let A of Ui){let I=A.claw;I.updateWorldMatrix(!0,!0);let P=I.matrixWorld.clone().invert(),D=new k;A.supportPoints=[],I.traverse(nt=>{if(!nt.isMesh)return;let j=nt.geometry.attributes.position,G=P.clone().multiply(nt.matrixWorld);for(let Q=0;Q<j.count;Q++)D.fromBufferAttribute(j,Q).applyMatrix4(G),A.supportPoints.push(D.clone())})}let ns=new fe;function mo(A,I){ns.identity();for(let nt of[A.root,A.femur,A.tibia,...A.tarsus,A.claw])nt.updateMatrix(),ns.multiply(nt.matrix);let P=ns.elements,D=1/0;for(let nt of A.supportPoints)D=Math.min(D,P[1]*nt.x+P[5]*nt.y+P[9]*nt.z+P[13]);return I-D}let Ks=(A,I,P)=>{let D=A.rest.x-A.hip.x,nt=A.rest.z-A.hip.z,j=Math.hypot(D,nt),G=A.s*Yn,Q=Math.sqrt(Math.max(1e-6,j*j-G*G)),ft=I-A.hip.y;P.yaw=Math.atan2(D,nt)+Math.asin(De(G/j,-1,1));let rt=A.Lw,dt=Math.hypot(Q,ft),ht=Q,Ft=ft,ie=de+rt-1e-4,ge=Math.abs(de-rt)+1e-4;dt>ie&&(ht*=ie/dt,Ft*=ie/dt,dt=ie),dt<ge&&(ht*=ge/dt,Ft*=ge/dt,dt=ge);let he=De((de*de+dt*dt-rt*rt)/(2*de*dt),-1,1);P.thf=Math.atan2(Ft,ht)+A.br*Math.acos(he);let se=de*Math.cos(P.thf),pt=de*Math.sin(P.thf);return P.tht=Math.atan2(Ft-pt,ht-se)-A.dl,P.a1=P.tht+A.d1,P.a2=P.a1+A.d2,P};for(let A of Ui)A.standing=Ks(A,0,{yaw:0,thf:0,tht:0,a1:0,a2:0});let Vr=(A,I,P)=>{let D=I-A;for(;D>Math.PI;)D-=ae;for(;D<-Math.PI;)D+=ae;return A+D*P},Fi=(A,I,P,D,nt,j)=>{A.root.rotation.y=I-Math.PI/2,A.femur.rotation.z=P-Math.PI/2,A.tibia.rotation.z=D-P,A.tarsus[0].rotation.z=nt-D,A.tarsus[1].rotation.z=j-nt},Bi=new ln;Bi.name="neck",Bi.position.copy(Ot),y.add(Bi);let is={glow:a.glow.emissiveIntensity,glowHi:a.glowHi.emissiveIntensity,hose:a.hose.emissiveIntensity,glaze:a.glaze.emissiveIntensity,glazeDark:a.glazeDark.emissiveIntensity,glazeLit:a.glazeLit.emissiveIntensity},js=2.5,kn={yaw:0,thf:0,tht:0,a1:0,a2:0},gs=K.length,bi=(A={})=>{let I=A.t??0,P=De(A.power??1),D=De(A.flap??0),nt=De(A.perch??1),j=De(A.flight??1-nt),G=De(A.glow??.5),Q=A.spin??I,ft=De(A.legsDown??Math.max(nt,1-j)),rt=De(A.sway??1);a.glow.emissiveIntensity=P*is.glow*(.9+.15*G),a.glowHi.emissiveIntensity=P*is.glowHi*(.85+.25*G),a.coil.emissiveIntensity=js*P*(.9+.3*G*(.5+.5*Math.sin(ae*1.3*I))),a.heart.emissiveIntensity=js*P*(.85+.35*G*(.5+.5*Math.sin(ae*.9*I+1))),a.hose.emissiveIntensity=is.hose*(.6+.4*P),a.glaze.emissiveIntensity=is.glaze*(.3+.7*P),a.glazeDark.emissiveIntensity=is.glazeDark*(.3+.7*P),a.glazeLit.emissiveIntensity=is.glazeLit*P*(.85+.3*G*(.5+.5*Math.sin(ae*.9*I+1)));for(let at=0;at<l;at++){let Kt=ae*(.55*I-.16*at),V=Math.pow(Math.max(0,Math.sin(Kt)),4);h[at].emissiveIntensity=2*P*(.8+.12*G+.45*G*V)}let dt=De((nt-.8)/.2),ht=dt>0&&dt<1?-t.dip*Math.sin(Math.PI*dt)*Math.sqrt(1-dt)*1.5:0,Ft=.003*P*Math.sin(ae*.35*I)*y0(.8,1,nt)*(1-j),ie=A.beat??ae*q.hz*I,ge=.005*j*D*Math.sin(ie+.6);y.position.y=ht+Ft+ge;for(let at=0;at<4;at++){let Kt=be[at],V=Kt.userData.drive,st=ie+(V.wing==="hind"?ae*q.lead:0),lt=Ce*((1-nt)*q.flightDihedral+(q.dihedral&&q.dihedral[V.wing]||0))+D*V.amp*Math.sin(st);V.flap=D,V.phase=st,V.angle=lt,Kt.userData.hinge.rotation.z=lt,Kt.userData.crank.rotation.z=lt}for(let at of me){let Kt=at.eyeY(at.frame.userData.drive.angle),V=Kt[0]-at.base[0],st=Kt[1]-at.base[1];at.aim.rotation.z=Math.atan2(-V,st),at.rod.position.y=Math.hypot(V,st)-at.Lr}for(let at of M)at.obj.quaternion.copy(at.rest).multiply(yw.setFromAxisAngle(at.ax,at.rate*Q));for(let at of S)at.obj.position.copy(at.rest).addScaledVector(at.ax,at.travel*(.5+.5*Math.sin(Q*4+at.ph))*P);let he=rt*(1-.7*j);for(let at=0;at<gs;at++){let Kt=at/(gs-1),V=K[at];V.rotation.x=Ut[at]-(at===0?2.5*Ce*j:0)+he*Ce*(.22+.5*Kt)*(.6*Math.sin(ae*.16*I-1.3*Kt)+.4*Math.sin(ae*.27*I+.7-2.1*Kt)),V.rotation.y=he*Ce*(.3+.6*Kt)*(.7*Math.sin(ae*.12*I-1.6*Kt+.4)+.3*Math.sin(ae*.31*I-2.4*Kt))}for(let at of Ct){let Kt=K[at.bone+1];Kt.updateMatrix(),Am.copy(at.endLocal).applyMatrix4(Kt.matrix),M0.copy(Am).sub(at.base);let V=M0.length();at.aim.quaternion.setFromUnitVectors(Rm,M0.multiplyScalar(1/V)),at.rod.position.y=V-at.Lr}let se=y0(.6,.8,nt),pt=y0(0,1,ft),jt=-y.position.y;for(let at=0;at<Ui.length;at++){let Kt=Ui[at],V=Kt.standing,st=Kt.tuck,lt=Vr(st.yaw,V.yaw,pt),Mt=Qt(st.thf,V.thf,pt),mt=Qt(st.tht,V.tht,pt),It=Qt(st.a1,V.a1,pt),Dt=Qt(st.a2,V.a2,pt);if(se>0){let ne=jt;for(let te=0;te<3;te++)Ks(Kt,ne,kn),Fi(Kt,kn.yaw,kn.thf,kn.tht,kn.a1,kn.a2),ne+=mo(Kt,jt);lt=Vr(lt,kn.yaw,se),Mt=Qt(Mt,kn.thf,se),mt=Qt(mt,kn.tht,se),It=Qt(It,kn.a1,se),Dt=Qt(Dt,kn.a2,se)}Fi(Kt,lt,Mt,mt,It,Dt)}for(let at of Ps){let Kt=at.tibia.rotation.z,V=Math.cos(Kt),st=Math.sin(Kt),lt=at.endT[0]*V-at.endT[1]*st-at.base[0],Mt=at.LF+at.endT[0]*st+at.endT[1]*V-at.base[1];at.aim.rotation.z=Math.atan2(-lt,Mt),at.rod.position.y=Math.hypot(lt,Mt)-at.Lr}};bi({t:0}),m.updateMatrixWorld(!0);{let A=new He;for(let I of _)I.modelDir||I.dir.applyQuaternion(I.obj.parent.getWorldQuaternion(A)),I.dir=I.dir.normalize().toArray(),delete I.modelDir}{let A=[a.armorBand,a.armorCollar,a.glazeDark,a.armorLeg,a.legMetal];if(i.env)for(let I of A)I.envMap=i.env;else{for(let P of A)P.userData.adoptEnv=!0;let I=(P,D,nt,j,G)=>{G.userData.adoptEnv&&!G.envMap&&D.environment&&(G.envMap=D.environment,G.needsUpdate=!0)};m.traverse(P=>{P.isMesh&&A.includes(P.material)&&(P.onBeforeRender=I)})}}let ss=new ln;ss.name="thorax",ss.position.set(0,(F(.18)+X(.18))/2,.18),y.add(ss);let vr={neck:Bi,wingRoots:be,reactor:$,heart:$t,abdomenTip:Yt,feet:xr,thorax:ss,abdRoot:K[0],abdTip:Yt};for(let A of Ui)A.name=A.key,A.knee=A.tibia,A.group=A.root,A.joints=[A.root,A.tibia,A.tarsus[0],A.tarsus[1],A.claw,A.foot];let N=()=>[...K.map(A=>A.getWorldPosition(new k)),Yt.getWorldPosition(new k)];return{group:m,body:y,parts:_,pose:bi,anchors:vr,clear:u.clear,tris:Math.round(u.tris),materials:{...a,abCoil:h},lit:[...u.lit,a.glazeLit].filter(A=>!h.includes(A)),legs:Ui,abdomen:{root:K[0],tip:Yt,group:K[0],curve:N,bones:K,segs:ue,claspers:_e,length:c.len,struts:Ct.length},sizes:{femur:de,tibia:Ae,tarsus:qt+Be,tarsusParts:[qt,Be],claw:fn,legTotal:de+Ae+qt+Be+fn},layout:{bands:Nt.map(A=>({name:A.name,z:A.z,w:A.w})),windows:L.length,lens:Wt,hoses:Pe.length*2,disc:{c:Et.toArray(),R:Ht,n:Lt.toArray()}},opts:t}}var Gc=new k;function fs(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Gc.copy(t),Gc[n]=0,Gc.normalize();let l=.5*o/(o+a),h=1-Gc.angleTo(i)/c;return Math.sign(Gc[e])===1?h*l:a/(o+a)+l+l*(1-h)}var ua=class i extends Zi{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,h=new k(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,f=u.length/6,x=new k,g=.5/o;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:x.set(1,0,0),p[y+0]=fs(x,l,"z","y",r,n),p[y+1]=1-fs(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[y+0]=1-fs(x,l,"z","y",r,n),p[y+1]=1-fs(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[y+0]=1-fs(x,l,"x","z",r,t),p[y+1]=fs(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[y+0]=1-fs(x,l,"x","z",r,t),p[y+1]=1-fs(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[y+0]=1-fs(x,l,"x","y",r,t),p[y+1]=1-fs(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[y+0]=fs(x,l,"x","y",r,t),p[y+1]=1-fs(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Mw=i=>{let t=0;for(let e=0,n=i.length-1;e<i.length;n=e++)t+=(i[n][0]-i[e][0])*(i[n][1]+i[e][1]);return t},Nm=i=>Mw(i)>0?i:i.slice().reverse();function _u(i,t){let e=[],n=0;for(let c=0;c<i.length;c++){let l=i[c],h=i[(c+1)%i.length],u=Math.hypot(h[0]-l[0],h[1]-l[1]);e.push(u),n+=u}let s=Math.max(8,Math.round(n/t)),r=[],o=0,a=0;for(let c=0;c<s;c++){let l=c/s*n;for(;o<i.length-1&&a+e[o]<l;)a+=e[o],o++;let h=e[o]>0?(l-a)/e[o]:0,u=i[o],d=i[(o+1)%i.length];r.push([Qt(u[0],d[0],h),Qt(u[1],d[1],h)])}return r}function Um(i,t){let n=new Pn(i.map(([s,r])=>new k(s,0,r)),!0,"centripetal").getSpacedPoints(Math.max(64,i.length*24)).slice(0,-1).map(s=>[s.x,s.z]);return _u(n,t)}function ww(i,t,e,n){let s=new Pn(i.map(([u,d])=>new k(u,0,d)),!1,"centripetal"),r=Math.max(24,Math.round(s.getLength()/n)),o=typeof t=="function"?t:()=>t,a=[],c=[];for(let u=0;u<=r;u++){let d=u/r,p=s.getPointAt(d),f=s.getTangentAt(d),x=o(d);if(e==="round"){let g=Math.min(1,Math.min(d,1-d)/.08);x*=Math.sqrt(Math.max(0,g*(2-g)))}a.push([p.x-f.z*x,p.z+f.x*x]),c.push([p.x+f.z*x,p.z-f.x*x])}let l=[...a,...c.reverse()],h=[];for(let u of l)(!h.length||Math.hypot(u[0]-h[h.length-1][0],u[1]-h[h.length-1][1])>1e-5)&&h.push(u);return _u(h,n)}function Fm(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[c,l]=i[r];a>e!=l>e&&t<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}var Vc={d:0,gx:0,gz:0};function fr(i,t,e){let n=1/0,s=0,r=0;for(let a of i)for(let c=0,l=a.length-1;c<a.length;l=c++){let h=a[l][0],u=a[l][1],d=a[c][0]-h,p=a[c][1]-u,f=d*d+p*p,x=f>0?De(((t-h)*d+(e-u)*p)/f):0,g=h+x*d,m=u+x*p,y=(t-g)*(t-g)+(e-m)*(e-m);y<n&&(n=y,s=g,r=m)}let o=Math.sqrt(n);return Vc.d=o,Vc.gx=o>1e-9?(t-s)/o:0,Vc.gz=o>1e-9?(e-r)/o:0,Vc}function Bm(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let[d,p]of i)t=Math.min(t,d),e=Math.min(e,p),n=Math.max(n,d),s=Math.max(s,p);let r=(t+n)/2,o=(e+s)/2,a=Math.max(n-t,s-e)*20+1,c=i.concat([[r-a,o-a],[r+a,o-a],[r,o+a]]),l=i.length,h=(d,p,f)=>{let[x,g]=c[d],[m,y]=c[p],[_,M]=c[f],S=2*(x*(y-M)+m*(M-g)+_*(g-y));if(Math.abs(S)<1e-14)return{a:d,b:p,c:f,x:0,z:0,r2:1/0};let w=x*x+g*g,v=m*m+y*y,E=_*_+M*M,T=(w*(y-M)+v*(M-g)+E*(g-y))/S,b=(w*(_-m)+v*(x-_)+E*(m-x))/S;return{a:d,b:p,c:f,x:T,z:b,r2:(x-T)**2+(g-b)**2}},u=[h(l,l+1,l+2)];for(let d=0;d<l;d++){let[p,f]=c[d],x=[],g=new Map;for(let m of u)if((p-m.x)**2+(f-m.z)**2<m.r2*(1-1e-12))for(let[y,_]of[[m.a,m.b],[m.b,m.c],[m.c,m.a]]){let M=y<_?`${y},${_}`:`${_},${y}`,S=g.get(M);S?S.n++:g.set(M,{p:y,q:_,n:1})}else x.push(m);for(let m of g.values())m.n===1&&x.push(h(m.p,m.q,d));u=x}return u.filter(d=>d.a<l&&d.b<l&&d.c<l).map(d=>[d.a,d.b,d.c])}var bw=new Fn({color:"#2f6f78",roughness:.35,metalness:.6}),Sw=new Fn({color:"#1b2426",roughness:.55,metalness:.3}),Ew=new k(0,1,0);function S0(i,t={}){let e={lift:.035,thick:.05,edge:.35,bevel:.032,crown:.018,crownW:.09,res:.034,step:.016,seed:1,smooth:!0,ends:"point",holes:[],rivets:{},...t},n=e.H||(()=>0),s=typeof e.lift=="function"?e.lift:()=>e.lift,r;e.skeleton?r=ww(e.skeleton,e.hw??.06,e.ends,e.step):r=e.smooth?Um(e.outline,e.step):_u(e.outline,e.step),r=Nm(r);let o=(e.holes||[]).map(O=>Nm(e.smooth?Um(O,e.step):_u(O,e.step)).reverse()),a=[r,...o],c=(O,$)=>Fm(r,O,$)&&!o.some(ot=>Fm(ot,O,$)),l=e.edge,h=e.bevel,u=O=>{let $=Math.min(1,Math.max(0,O)/h);return l+(1-l)*Math.sqrt(Math.max(0,1-(1-$)*(1-$)))},d=O=>{let $=Math.min(1,Math.max(.03,O/h));return $>=1?0:(1-l)*(1-$)/Math.sqrt(1-(1-$)*(1-$))/h},p=e.crownW,f=O=>{let $=De(O/p);return e.crown*$*$*(3-2*$)},x=O=>{let $=De(O/p);return $<=0||$>=1?0:e.crown*6*$*(1-$)/p},g=(O,$)=>n(O,$)+s(O,$),m=(O,$)=>g(O,$)+e.thick*u(fr(a,O,$).d)+f(Vc.d),y=.004,_=(O,$)=>[(g(O+y,$)-g(O-y,$))/(2*y),(g(O,$+y)-g(O,$-y))/(2*y)],M=(O,$,ot)=>{let Et=fr(a,O,$),Lt=e.thick*d(Et.d)+x(Et.d),[Ht,$t]=_(O,$);return ot.set(-(Ht+Lt*Et.gx),1,-($t+Lt*Et.gz)).normalize()},S=Pi(e.seed*7717+3),w=[],v=[];for(let O of a){let $=[];for(let ot of O)$.push(w.length),w.push(ot);v.push($)}let E=w.length;for(let O of a)for(let $=0;$<O.length;$++){let ot=O[($+O.length-1)%O.length],Et=O[($+1)%O.length],Lt=Et[0]-ot[0],Ht=Et[1]-ot[1],$t=Math.hypot(Lt,Ht)||1;Lt/=$t,Ht/=$t;let le=-Ht,q=Lt;for(let be of[.45,1]){let Gt=O[$][0]+le*h*be,me=O[$][1]+q*h*be;c(Gt,me)&&fr(a,Gt,me).d>h*be*.82&&w.push([Gt,me])}}let T=1/0,b=1/0,C=-1/0,F=-1/0;for(let[O,$]of r)T=Math.min(T,O),b=Math.min(b,$),C=Math.max(C,O),F=Math.max(F,$);let X=e.res;for(let O=0,$=b+X/2;$<F;$+=X*.866,O++)for(let ot=T+(O%2?X/2:0);ot<C;ot+=X){let Et=ot+(S()-.5)*X*.3,Lt=$+(S()-.5)*X*.3;c(Et,Lt)&&fr(a,Et,Lt).d>h*1.35&&w.push([Et,Lt])}let U=O=>{let[$,ot,Et]=O.map(Ht=>w[Ht]);return[[($[0]+ot[0]+Et[0])/3,($[1]+ot[1]+Et[1])/3],[($[0]+ot[0])/2,($[1]+ot[1])/2],[(ot[0]+Et[0])/2,(ot[1]+Et[1])/2],[(Et[0]+$[0])/2,(Et[1]+$[1])/2]].every(([Ht,$t])=>c(Ht,$t)||fr(a,Ht,$t).d<1e-6)},H=O=>{let[$,ot,Et]=O.map(Lt=>w[Lt]);return(ot[1]-$[1])*(Et[0]-$[0])-(ot[0]-$[0])*(Et[1]-$[1])>0?O:[O[0],O[2],O[1]]},z=Bm(w).filter(U).map(H),B=w.slice(0,E).concat(w.slice(E).filter(([O,$])=>fr(a,O,$).d>h*1.2)),J=Bm(B).filter(O=>{let[$,ot,Et]=O.map($t=>B[$t]),Lt=($[0]+ot[0]+Et[0])/3,Ht=($[1]+ot[1]+Et[1])/3;return c(Lt,Ht)}),W=[],Y=[],Z=[],ct=new k,wt=w.map(([O,$])=>m(O,$)),tt=w.map(([O,$])=>M(O,$,new k)),bt=e.edgeShade??1,Ot=w.map(([O,$])=>Qt(bt,1,De(fr(a,O,$).d/h)));for(let O of z)for(let $ of O)W.push(w[$][0],wt[$],w[$][1]),Y.push(tt[$].x,tt[$].y,tt[$].z),Z.push(Ot[$],Ot[$],Ot[$]);for(let O of v)for(let $=0;$<O.length;$++){let ot=O[$],Et=O[($+1)%O.length],[Lt,Ht]=w[ot],[$t,le]=w[Et],q=$t-Lt,be=le-Ht,Gt=Math.hypot(q,be)||1;q/=Gt,be/=Gt;let me=be,kt=-q,Pe=wt[ot],oe=wt[Et],et=g(Lt,Ht),L=g($t,le),R=[[Lt,et,Ht],[$t,L,le],[$t,oe,le],[Lt,Pe,Ht]];for(let it of[0,1,2,0,2,3])W.push(...R[it]),Y.push(me,.12,kt),Z.push(bt,bt,bt)}for(let O of J){let $=[O[0],O[2],O[1]];for(let ot of $){let[Et,Lt]=B[ot],[Ht,$t]=_(Et,Lt);ct.set(Ht,-1,$t).normalize(),W.push(Et,g(Et,Lt),Lt),Y.push(ct.x,ct.y,ct.z),Z.push(bt,bt,bt)}}((O,$)=>{for(let ot=0;ot<O.length;ot+=9){let Et=O[ot],Lt=O[ot+1],Ht=O[ot+2],$t=O[ot+3]-Et,le=O[ot+4]-Lt,q=O[ot+5]-Ht,be=O[ot+6]-Et,Gt=O[ot+7]-Lt,me=O[ot+8]-Ht,kt=le*me-q*Gt,Pe=q*be-$t*me,oe=$t*Gt-le*be,et=$[ot]+$[ot+3]+$[ot+6],L=$[ot+1]+$[ot+4]+$[ot+7],R=$[ot+2]+$[ot+5]+$[ot+8];if(kt*et+Pe*L+oe*R<0)for(let it=0;it<3;it++){let At=O[ot+3+it];O[ot+3+it]=O[ot+6+it],O[ot+6+it]=At;let vt=$[ot+3+it];$[ot+3+it]=$[ot+6+it],$[ot+6+it]=vt}}})(W,Y);let Nt=new Ge;Nt.setAttribute("position",new we(W,3)),Nt.setAttribute("normal",new we(Y,3)),Nt.setAttribute("color",new we(Z,3)),Nt.computeBoundingBox(),Nt.computeBoundingSphere();let _t=null,yt=0;if(e.rivets!==!1){let O={inset:.03,step:.075,r:.011,h:.012,holes:!0,...e.rivets||{}},$=new ar([[0,-.004],[O.r,-.004],[O.r,O.h*.55],[O.r*.62,O.h*.92],[0,O.h]].map(([Lt,Ht])=>new Bt(Lt,Ht)),7),ot=[],Et=new He;(O.holes?a:[r]).forEach(Lt=>{let Ht=0;for(let le=0;le<Lt.length;le++)Ht+=Math.hypot(Lt[(le+1)%Lt.length][0]-Lt[le][0],Lt[(le+1)%Lt.length][1]-Lt[le][1]);let $t=Math.floor(Ht/O.step);for(let le=0;le<$t;le++){let q=Math.floor(le/$t*Lt.length),be=Lt[(q+Lt.length-1)%Lt.length],Gt=Lt[(q+1)%Lt.length],me=Gt[0]-be[0],kt=Gt[1]-be[1],Pe=Math.hypot(me,kt)||1,oe=Lt[q][0]-kt/Pe*O.inset,et=Lt[q][1]+me/Pe*O.inset;if(!c(oe,et)||fr(a,oe,et).d<O.inset*.86)continue;M(oe,et,ct);let L=$.clone().applyQuaternion(Et.setFromUnitVectors(Ew,ct)).translate(oe,m(oe,et),et);ot.push(L),yt++}}),ot.length&&(_t=si(ot,!1))}let ut=null;if(e.seams!==!1){let O={inset:.058,width:.008,cross:.36,...e.seams||{}},$=[],ot=[],Et=Ht=>{for(let $t=0;$t<Ht.length-1;$t++){let[le,q]=Ht[$t],[be,Gt]=Ht[$t+1],me=be-le,kt=Gt-q,Pe=Math.hypot(me,kt)||1;me/=Pe,kt/=Pe;let oe=-kt*O.width*.5,et=me*O.width*.5,L=[[le-oe,q-et],[le+oe,q+et],[be+oe,Gt+et],[be-oe,Gt-et]],R=L.map(([it,At])=>m(it,At)+.0016);for(let it of[0,1,2,0,2,3])$.push(L[it][0],R[it],L[it][1]),M(L[it][0],L[it][1],ct),ot.push(ct.x,ct.y,ct.z)}},Lt=Ht=>{let $t=[];for(let le of Ht)c(le[0],le[1])&&fr(a,le[0],le[1]).d>O.inset*.8?$t.push(le):($t.length>2&&Et($t),$t=[]);$t.length>2&&Et($t)};if(a.forEach(Ht=>{let $t=[];for(let le=0;le<=Ht.length;le++){let q=le%Ht.length,be=Ht[(q+Ht.length-1)%Ht.length],Gt=Ht[(q+1)%Ht.length],me=Gt[0]-be[0],kt=Gt[1]-be[1],Pe=Math.hypot(me,kt)||1;$t.push([Ht[q][0]-kt/Pe*O.inset,Ht[q][1]+me/Pe*O.inset])}Lt($t)}),O.cross>0){let Ht=C-T>F-b,[$t,le]=Ht?[T,C]:[b,F],[q,be]=Ht?[b,F]:[T,C],Gt=Math.floor((le-$t)/O.cross);for(let me=1;me<=Gt;me++){let kt=$t+(le-$t)*me/(Gt+1),Pe=[];for(let oe=0;oe<=60;oe++){let et=Qt(q,be,oe/60);Pe.push(Ht?[kt,et]:[et,kt])}Lt(Pe)}}$.length&&(ut=new Ge,ut.setAttribute("position",new we($,3)),ut.setAttribute("normal",new we(ot,3)))}let Rt=new hn(Nt,i);if(Rt.castShadow=!0,Rt.receiveShadow=!0,ut){let O=new hn(ut,e.seams?.mat||Sw);O.name="seams",Rt.add(O)}let Vt=_t?new hn(_t,e.rivets?.mat||bw):null;Vt&&(Vt.receiveShadow=!0);let gt=0;for(let O of z){let[$,ot,Et]=O.map(Lt=>w[Lt]);gt+=Math.abs((ot[0]-$[0])*(Et[1]-$[1])-(Et[0]-$[0])*(ot[1]-$[1]))/2}let Pt=W.length/9+(_t?(_t.index?_t.index.count:_t.attributes.position.count)/3:0)+(ut?ut.attributes.position.count/3:0);return{mesh:Rt,rivets:Vt,geo:Nt,rivetGeo:_t,tris:Pt,rivetCount:yt,area:gt,outline:r,holes:o,top:m,name:e.name}}var Je={armor:"#ECEDED",armorLight:"#F7FAFA",armorShadow:"#B1B5B5",graphite:"#171F1F",deepBlack:"#060808",metal:"#394A4B",cyan:"#26CFE0",cyanDark:"#1395AB",cyanGlass:"#7FE2EB",cyanGlow:"#8CF7FF"},Tw={head:{c:[0,1.08,.97],size:[.5,.45,.4],pivot:[0,1.1,.66]},eye:{c:[.123,1.098,.958],R:.133,n:[.1,.38,.92],lattice:.96,cells:17,slide:.95,fan:1,screws:6,mid:.004},face:{c:[0,1.18,1.13],w:.15,h:.22,tilt:-16,bulge:1,lobe:.024},brow:{a0:50,a1:140,r:1.3,z:.08,hw:.3,lean:.55,thick:.085,back:.45},capsule:{crest:[[.965,1.298],[.92,1.31],[.86,1.316],[.8,1.314],[.74,1.305],[.69,1.288],[.65,1.264],[.625,1.24]],crestHw:.03,crestGap:.016,temple:[[[.1,1.245,.8],[.165,1.207,.795],[.213,1.12,.8],[.226,1.04,.814],[.212,.975,.835]]],templeHw:.024,flange:{a0:200,a1:288,r:1.44}},antenna:{socket:[.032,1.274,1.165],len:.45,r:.0082,bands:[.19,.28,.35,.43,.52,.62,.71,.8],bandW:.03,tip:.15,el0:70,turn:72,out:12,ball:.012},mouth:{tip:[.035,.87,1.11],len:.1,open:.5},detail:1},A0=[[-.6335,-.1082],[-.356,.0733]],Jt=(i=0,t=0,e=0)=>new k(i,t,e),da=Jt(0,1,0),Wc=Jt(0,0,1),co=(i,t,e)=>{let n=De((e-i)/(t-i));return n*n*(3-2*n)},Om=i=>i&&typeof i=="object"&&!Array.isArray(i)&&!i.isVector3&&!i.isColor;function Gm(i,t){let e={...i};for(let[n,s]of Object.entries(t||{}))e[n]=Om(s)&&Om(i[n])?Gm(i[n],s):s;return e}var Vn=(i,t=1)=>new Se(i).multiplyScalar(t),Or=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function ps(i){let t=i.filter(Boolean).map(e=>{let n=e.index?e.toNonIndexed():e;for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);return n.attributes.normal||n.computeVertexNormals(),n});return t.length?si(t,!1):new Ge}function Mu(i,t=48,e=0,n=ae){let s=new ar(i.map(([r,o])=>new Bt(Math.max(0,r),o)),t,e,n);return s.rotateX(Math.PI/2),s}function Xc(i,t=16){return new ar(i.map(([e,n])=>new Bt(Math.max(0,e),n)),t)}function wu(i,t,e,n=96,s=32){let r=new Xn(i,n,s,0,ae,0,e);return r.rotateX(Math.PI/2),r.translate(0,0,t),r}function Aw(i=.0085,t=.007,e=8){let n=Xc([[0,-.003],[i,-.003],[i,t*.45],[i*.7,t*.86],[i*.3,t],[0,t]],e);return n.deleteAttribute("uv"),n}var Rw=new He;function Hi(i,t){return ps(t.map(({p:e,n,spin:s=0})=>{let r=i.clone();return s&&r.rotateY(s),r.applyQuaternion(Rw.setFromUnitVectors(da,n.clone().normalize())),r.translate(e.x,e.y,e.z),r}))}function Cw(i,t,e){if(typeof document>"u")return null;let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ha(n);return s.colorSpace=hi,s}var Pw=i=>{let t=0;return i.traverse(e=>{if(!e.isMesh||!e.geometry)return;let n=e.geometry;t+=n.index?n.index.count/3:n.attributes.position.count/3}),Math.round(t)};function zm(i,t,{seg:e=40,radial:n=14,ell:s=1,up:r=da}={}){let o=new Pn(i,!1,"centripetal"),a=[],c=[];for(let y=0;y<=e;y++)a.push(o.getPointAt(y/e)),c.push(o.getTangentAt(y/e));let l=[],h=[],u=r.clone().addScaledVector(c[0],-r.dot(c[0]));u.lengthSq()<1e-6&&(u=Jt(1,0,0).addScaledVector(c[0],-c[0].x)),u.normalize();for(let y=0;y<=e;y++){if(y>0){let _=new He().setFromUnitVectors(c[y-1],c[y]);u=l[y-1].clone().applyQuaternion(_),u.addScaledVector(c[y],-u.dot(c[y])).normalize()}l.push(u.clone()),h.push(Jt().crossVectors(c[y],u).normalize())}let d=[],p=[],f=[];for(let y=0;y<=e;y++){let _=y/e,M=typeof t=="function"?t(_):t,S=typeof s=="function"?s(_):s;for(let w=0;w<=n;w++){let v=w/n*ae,E=Math.cos(v),T=Math.sin(v);d.push(a[y].x+M*(h[y].x*E+l[y].x*T*S),a[y].y+M*(h[y].y*E+l[y].y*T*S),a[y].z+M*(h[y].z*E+l[y].z*T*S));let b=h[y].x*E*S+l[y].x*T,C=h[y].y*E*S+l[y].y*T,F=h[y].z*E*S+l[y].z*T,X=Math.hypot(b,C,F)||1;p.push(b/X,C/X,F/X)}}let x=n+1;for(let y=0;y<e;y++)for(let _=0;_<n;_++){let M=y*x+_,S=M+1,w=M+x,v=w+1;f.push(M,w,S,S,w,v)}let g=(y,_)=>{let M=d.length/3;d.push(a[y].x,a[y].y,a[y].z);let S=c[y].clone().multiplyScalar(_?-1:1);p.push(S.x,S.y,S.z);for(let w=0;w<n;w++){let v=y*x+w,E=v+1;_?f.push(M,E,v):f.push(M,v,E)}};g(0,!0),g(e,!1);let m=new Ge;return m.setAttribute("position",new we(d,3)),m.setAttribute("normal",new we(p,3)),m.setIndex(f),Vm(m,a)}function Vm(i,t){let e=i.index?i.toNonIndexed():i,n=e.attributes.position.array,s=e.attributes.normal?e.attributes.normal.array:null,r=e.attributes.color?e.attributes.color.array:null,o=Jt(),a=Jt(),c=Jt(),l=Jt(),h=Jt(),u=Jt();for(let d=0;d<n.length;d+=9){o.fromArray(n,d),a.fromArray(n,d+3),c.fromArray(n,d+6),l.subVectors(a,o).cross(u.subVectors(c,o)),h.copy(o).add(a).add(c).multiplyScalar(1/3);let p=1/0,f=0;for(let g=0;g<t.length;g++){let m=t[g].distanceToSquared(h);m<p&&(p=m,f=g)}let x=h.clone().sub(t[f]);if(x.lengthSq()<1e-10&&s&&x.set(s[d]+s[d+3]+s[d+6],s[d+1]+s[d+4]+s[d+7],s[d+2]+s[d+5]+s[d+8]),l.dot(x)<0)for(let g=0;g<3;g++){let m=n[d+3+g];if(n[d+3+g]=n[d+6+g],n[d+6+g]=m,s){let y=s[d+3+g];s[d+3+g]=s[d+6+g],s[d+6+g]=y}if(r){let y=r[d+3+g];r[d+3+g]=r[d+6+g],r[d+6+g]=y}}}return e}var Iw=[[-1,-1],[-1,.25],[-.97,.68],[-.88,.93],[-.72,1],[.72,1],[.88,.93],[.97,.68],[1,.25],[1,-1]];function E0(i,{hw:t=.03,ht:e=.03,back:n=.03,out:s=()=>da,prof:r=Iw,nv:o=64,ends:a=.06,shade:c=1}={}){let l=new Pn(i,!1,"centripetal"),h=typeof t=="function"?t:()=>t,u=r.length,d=[],p=[],f=[],x=[];for(let y=0;y<=o;y++){let _=y/o,M=l.getPointAt(_),S=l.getTangentAt(_),w=s(_,M).clone(),v=Jt().crossVectors(S,w).normalize();w=Jt().crossVectors(v,S).normalize();let E=Math.min(1,Math.min(_,1-_)/a),T=Math.sqrt(Math.max(.0025,E*(2-E))),b=h(_)*T,C=e*Math.max(.35,T);x.push(M);for(let[F,X]of r){let U=M.clone().addScaledVector(v,F*b).addScaledVector(w,X>=0?X*C:X*n);d.push(U.x,U.y,U.z);let H=Math.abs(F)>.8||X<0?c:1;p.push(H,H,H)}}for(let y=0;y<o;y++)for(let _=0;_<u-1;_++){let M=y*u+_,S=y*u+_+1,w=(y+1)*u+_+1,v=(y+1)*u+_;f.push(M,S,w,M,w,v)}for(let y of[0,o]){let _=d.length/3,M=0,S=0,w=0;for(let v=0;v<u;v++)M+=d[(y*u+v)*3],S+=d[(y*u+v)*3+1],w+=d[(y*u+v)*3+2];d.push(M/u,S/u,w/u),p.push(c,c,c);for(let v=0;v<u-1;v++)y===0?f.push(_,y*u+v+1,y*u+v):f.push(_,y*u+v,y*u+v+1)}let g=new Ge;g.setAttribute("position",new we(d,3)),g.setAttribute("color",new we(p,3)),g.setIndex(f),g.computeVertexNormals();let m=Vm(g,x);return m.computeVertexNormals(),{geo:m,curve:l}}function Lw(i,t,e=1){let n={uTime:{value:0},uLight:{value:1},uSpark:{value:0},uOpen:{value:0},uOut:{value:e},uScale:{value:i},uSeed:{value:new Bt(t*3.17,t*1.31)},uCy:{value:Vn(Je.cyan)},uCd:{value:Vn(Je.cyanDark)},uCg:{value:Vn(Je.cyanGlow)}},s=new pn({uniforms:n,vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,side:wn});return s.userData.u=n,s}function Dw(i){let t={uTime:{value:0},uLight:{value:1},uSpark:{value:0},uR:{value:i},uCy:{value:Vn(Je.cyan)},uCd:{value:Vn(Je.cyanDark)},uCg:{value:Vn(Je.cyanGlow)}},e=new pn({uniforms:t,vertexShader:`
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
      }`});return e.userData.u=t,e}function Nw(){let i={uLight:{value:1},uSpark:{value:0},uCy:{value:Vn(Je.cyan)},uCg:{value:Vn(Je.cyanGlow)}},t=new pn({uniforms:i,vertexShader:`varying vec3 vN; varying vec3 vV;
      void main() { vec4 mv = modelViewMatrix * vec4( position, 1.0 ); vN = normalize( normalMatrix * normal ); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float uLight, uSpark; uniform vec3 uCy, uCg; varying vec3 vN; varying vec3 vV;
      void main() {
        float f = clamp( dot( normalize( vN ), normalize( vV ) ), 0.0, 1.0 );
        vec3 c = mix( uCy, mix( uCg, vec3( 1.0 ), 0.3 ), smoothstep( 0.2, 0.75, f ) ) * uLight;
        c += uCg * ( 1.6 + 1.2 * uSpark ) * smoothstep( 0.86, 0.97, f ) * uLight;
        gl_FragColor = vec4( c, 1.0 );
      }`});return t.userData.u=i,t}function T0(i=1,t=1.3){let e={uK:{value:i},uCrest:{value:t},uCd:{value:Vn(Je.cyanDark)},uCy:{value:Vn(Je.cyan)},uCg:{value:Vn(Je.cyanGlow)}},n=new Fn({color:Je.deepBlack,emissive:Je.cyan,emissiveIntensity:1,roughness:.4,metalness:0});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uK, uCrest;
uniform vec3 uCd, uCy, uCg;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	{
		float fc = saturate( dot( normal, normalize( vViewPosition ) ) );
		vec3 e = mix( uCd, uCy, smoothstep( 0.05, 0.5, fc ) );
		e = mix( e, mix( uCy, uCg, 0.45 ), smoothstep( 0.6, 0.95, fc ) );
		totalEmissiveRadiance = e * uK + uCg * uCrest * uK * smoothstep( 0.9, 0.99, fc );
	}`)},n.customProgramCacheKey=()=>"dfh-lit-1",n.userData.u=e,n}function km(i,t,e,n=.3,s=[0,0,0]){let r={uC:{value:Vn(Je.cyan)},uK:{value:n},uR:{value:Jt(i,t,e)},uN:{value:Jt(...s)}},o=new pn({uniforms:r,vertexShader:"varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:`uniform vec3 uC, uR, uN; uniform float uK; varying vec2 vP;
      void main() {
        float r = length( vP );
        float k = r < uR.y ? smoothstep( uR.x, uR.y, r ) : 1.0 - smoothstep( uR.y, uR.z, r );
        if ( uN.z > 0.0 ) {
          float fw = max( fwidth( r ), 1e-6 );
          k *= ( 1.0 - 0.9 * ( 1.0 - smoothstep( uN.z - fw, uN.z + fw, abs( r - uN.x ) ) ) ) * ( 1.0 - 0.9 * ( 1.0 - smoothstep( uN.z - fw, uN.z + fw, abs( r - uN.y ) ) ) );
        }
        gl_FragColor = vec4( uC * uK * k, 1.0 );
      }`,transparent:!0,depthWrite:!1,blending:lr,side:wn});return o.userData.u=r,o}function Hm(){let i={uLvl:{value:.6},uCd:{value:Vn(Je.cyanDark)},uCy:{value:Vn(Je.cyan)},uCg:{value:Vn(Je.cyanGlow)}},t=new Bn({color:Je.graphite,emissive:Je.cyan,emissiveIntensity:1,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.08});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLvl;
uniform vec3 uCd, uCy, uCg;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	{
		float fc = saturate( dot( normal, normalize( vViewPosition ) ) );
		vec3 e = mix( uCd, uCy, smoothstep( 0.0, 0.45, fc ) );
		e = mix( e, mix( uCy, uCg, 0.35 ), smoothstep( 0.55, 0.95, fc ) * smoothstep( 0.5, 1.0, uLvl ) );
		totalEmissiveRadiance = e * min( uLvl, 1.0 ) + uCg * 2.4 * max( 0.0, uLvl - 0.9 ) * pow( fc, 6.0 );
	}`)},t.customProgramCacheKey=()=>"dfh-band-1",t.userData.u=i,t}function Uw(i){let t={uGl:{value:[new xn(0,0,1,0),new xn(0,0,1,0),new xn(0,0,1,0)]},uGw:{value:Jt(.0035,.002,.03)},uGlCol:{value:Vn(Je.armorLight)},uWin:{value:new xn(-1.5,.5,.8,1.08)},uWinK:{value:.85},uSp:{value:0},uSpC:{value:Vn(Je.cyan)},uRimC:{value:Vn(Je.cyanGlass)},uBody:{value:Vn(Je.cyan)}},e=new Bn({color:Je.cyanGlass,roughness:.08,metalness:0,transparent:!0,opacity:.006,depthWrite:!1,clearcoat:1,clearcoatRoughness:.03,specularIntensity:.7,envMap:i||null,envMapIntensity:1});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
	}`)},e.customProgramCacheKey=()=>"dfh-dome-1",e.userData.u=t,e}function Wm(i={},t={}){let e=Gm(Tw,t),n=e.eye,s=e.face,r=e.antenna,o=e.mouth,a=e.brow,c=e.head,l=e.capsule,h=n.R,u=e.detail,d=(V,st=6)=>Math.max(st,Math.round(V*u)),p=i.darkEnv||i.M&&(i.M.lens?.envMap||i.M.black?.envMap)||null,f=Jt(...n.c),x=Jt(...c.pivot),g=(V,st,lt,Mt={})=>new Fn({color:V,roughness:st,metalness:lt,...Mt}),m=i.armor||new Bn({color:Je.armor,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.1}),y=i.plate||new Bn({color:Je.armor,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.42,envMap:i.env||null}),_=y.clone();_.vertexColors=!0;let M=i.rivetMat||g(Je.metal,.3,.85),S=g(Je.graphite,.3,.85),w=g(Je.deepBlack,.3,.85),v=g(Je.metal,.3,.85),E=g(Je.armorShadow,.3,.85),T=g(Je.armorShadow,.3,.85),b=g(Je.deepBlack,.3,.85),C=g(Je.deepBlack,.3,.85,{side:wn}),F=new Bn({color:Je.graphite,roughness:.3,metalness:.85,clearcoat:.7,clearcoatRoughness:.12}),X=new Bn({color:Je.deepBlack,roughness:.25,metalness:.85,clearcoat:1,clearcoatRoughness:.05,envMap:p,envMapIntensity:1.3}),U=g(Je.deepBlack,.5,0,{emissive:Je.cyan,emissiveIntensity:2}),H=g(Je.deepBlack,.5,0,{emissive:Je.cyanDark,emissiveIntensity:1}),z=new zi({color:Vn(Je.cyanGlow)}),B=T0(1,.9),J=[],W=[],Y=[],Z=[],ct=T0(1.15,1.3),wt=T0(.6,.6),tt=km(.58*h,.75*h,.87*h,1,[.665*h,.835*h,.014*h]),bt=km(-1,0,.24*h,1),Ot=new Te;Ot.name="dragonfly head";let Zt=[],Nt=[],_t=(V,st,lt=!0,Mt=!0)=>{let mt=new hn(V,st);return mt.castShadow=lt,mt.receiveShadow=Mt,mt},yt=(V,st)=>V.traverse(lt=>{lt.userData.role=st}),ut=(V,st,lt,Mt,mt,It,Dt=Ot)=>{V.parent!==Dt&&Dt.add(V),V.name=st,yt(V,Mt),lt==="mandibles"&&V.traverse(te=>{te.userData.part="mandible"});let ne=It.clone().normalize();return Zt.push({obj:V,name:st,layer:lt,role:Mt,count:mt,dir:ne.toArray().map(te=>+te.toFixed(4))}),V},Rt=Aw(.0045,.0034,9),Vt=new Xn(.0017,8,6).translate(0,.0034,0),gt=V=>+V.toFixed(4),Pt=h*n.lattice,O=[],$=[],ot=Cw(128,128,(V,st)=>{let lt=st/2,Mt=V.createRadialGradient(lt,lt,0,lt,lt,lt);Mt.addColorStop(0,"rgba(225,255,255,1)"),Mt.addColorStop(.08,"rgba(160,248,255,0.95)"),Mt.addColorStop(.24,"rgba(56,214,232,0.42)"),Mt.addColorStop(1,"rgba(38,207,224,0)"),V.fillStyle=Mt,V.fillRect(0,0,st,st);let mt=(It,Dt,ne,te)=>{V.save(),V.translate(lt,lt),V.rotate(It);let ee=V.createLinearGradient(0,0,Dt,0);ee.addColorStop(0,`rgba(196,250,255,${te})`),ee.addColorStop(.35,`rgba(56,222,238,${te*.72})`),ee.addColorStop(1,"rgba(38,207,224,0)"),V.fillStyle=ee,V.beginPath(),V.moveTo(0,-ne),V.lineTo(Dt,0),V.lineTo(0,ne),V.closePath(),V.fill(),V.restore()};for(let It=0;It<4;It++)mt(It*Math.PI/2,lt*.98,3,1);for(let It=0;It<4;It++)mt(Math.PI/4+It*Math.PI/2,lt*.5,2,.75)}),Et=(V,st)=>Mu(V.map(([lt,Mt])=>[lt*h,Mt*h]),st),Lt=(V,st,lt,Mt)=>{let mt=V.map(([te,ee])=>[te*h,ee*h]),It=Mu(mt,Mt,st+Math.PI/2,lt-st).toNonIndexed(),Dt=[],ne=xi.triangulateShape(mt.map(([te,ee])=>new Bt(te,ee)),[]);for(let[te,ee]of[[st,!0],[lt,!1]]){let xe=[],Ie=Math.cos(te),Oe=Math.sin(te);for(let Qe of ne){let Nn=ee?[Qe[0],Qe[2],Qe[1]]:Qe;for(let bn of Nn)xe.push(mt[bn][0]*Ie,mt[bn][0]*Oe,mt[bn][1])}let Fe=new Ge;Fe.setAttribute("position",new we(xe,3)),Fe.computeVertexNormals();let Xe=Fe.attributes.normal.getX(0),Ue=Fe.attributes.normal.getY(0),ye=-Oe*(ee?-1:1),_n=Ie*(ee?-1:1);if(Xe*ye+Ue*_n<0){let Qe=Fe.attributes.position.array;for(let Nn=0;Nn<Qe.length;Nn+=9)for(let bn=0;bn<3;bn++){let Qn=Qe[Nn+3+bn];Qe[Nn+3+bn]=Qe[Nn+6+bn],Qe[Nn+6+bn]=Qn}Fe.computeVertexNormals()}Dt.push(Fe)}return ps([It,...Dt])},Ht=[[1.003,-.3],[1.075,-.3],[1.075,-.05],[1.06,-.036],[1.02,-.036],[1.006,-.045],[1.003,-.06],[1.003,-.3]],$t=[[1.07,-.3],[1.2,-.3],[1.205,-.08],[1.196,-.045],[1.175,-.028],[1.14,-.02],[1.1,-.022],[1.08,-.03],[1.072,-.045],[1.07,-.3]],le=wu(.995*h,0,Math.acos(.03),d(96),d(24)).rotateX(Math.PI),q=(()=>{let V=.036*h,st=.03*h,lt=Xc([[0,-.002],[V,-.002],[V,st*.42],[V*.82,st*.8],[V*.45,st],[0,st]],14);return lt.deleteAttribute("uv"),lt})(),be=new or(.016*h,.016*h,.01*h,6).translate(0,.031*h,0),Gt=new or(.014*h,.014*h,.16*h,10).translate(0,-.08*h,0),me=.088,kt=.712,Pe=.65,oe=Math.asin(Pe/kt),et=wu(kt*h,me*h,oe,d(96),d(28)),L=me+kt*Math.cos(oe),R=Et([[0,.235],[.5,.24],[.6,.29],[Pe,L-.004],[Pe-.004,L+.002]],d(96)),it=new Xn(.07*h,28,18).translate(0,0,(me+kt)*h+.01*h),At=(()=>{let V=[];for(let st=0;st<6;st++){let lt=st/6*ae+.26;V.push(new Xn(.02*h,8,6).translate(Math.cos(lt)*.6*h,Math.sin(lt)*.6*h,(L-.02)*h))}return ps(V)})(),vt=new Wa(.24*h,48).translate(0,0,(me+kt)*h+.004*h),Wt=Et([[.7,.02],[.88,.02],[.88,.06],[.865,.07],[.715,.07],[.7,.06],[.7,.02]],d(128)),zt=(()=>{let V=[];for(let st=0;st<40;st++){let lt=new Zi(.012*h,.05*h,.008*h).translate(0,.8*h,.074*h);lt.rotateZ(st/40*ae),V.push(lt)}return ps(V)})(),St=Et([[.668,.1],[.832,.1],[.832,.17],[.817,.17],[.817,.13],[.683,.13],[.683,.17],[.668,.17],[.668,.1]],d(128)),Tt=(()=>{let V=[],st=9*Ce;for(let lt=0;lt<4;lt++){let Mt=new Bs(.75*h,.056*h,d(14),d(56),ae/4-st);Mt.rotateZ(lt*ae/4+st/2+.4),Mt.translate(0,0,.186*h),V.push(Mt)}return ps(V)})(),re=new Qa(.55*h,.95*h,d(96),1).translate(0,0,.19*h),K=.645,Ut=Et([[.485,K],[.525,K],[.525,K+.014],[.485,K+.014],[.485,K]],d(96)),Ct=(()=>{let V=[],st=7*Ce;for(let lt=0;lt<6;lt++){let Mt=new Bs(.505*h,.011*h,d(10),d(24),ae/6-st);Mt.rotateZ(lt*ae/6+st/2),Mt.translate(0,0,(K+.026)*h),V.push(Mt)}return ps(V)})(),ue=wu(Pt,0,Math.PI/2,d(128),d(48)),Xt=wu(h,0,Math.PI/2,d(128),d(48)),Yt={screws:{w:[0,.16]},screwsOut:{w:[.1,.3],d:.6,out:1.25,tumble:1.6},slide:{w:[.2,.38],d:n.slide,down:38*Ce},dome:{w:[.3,.92],d:3.6,tw:.2,spin:-.25},lattice:{w:[.33,.88],d:2.7,tw:-.2,spin:.45},ringC:{w:[.36,.84],d:1.95,tw:0,spin:1.7},ringB:{w:[.39,.8],d:1.4,tw:0,spin:-1.25},ringA:{w:[.42,.76],d:.95,tw:0,spin:.75},core:{w:[.45,.72],d:.55,tw:0,spin:-.9}};for(let V of["dome","lattice","ringC","ringB","ringA","core"])Yt[V].d*=n.fan;let _e=["dome","lattice","ringC","ringB","ringA","core"],Re=Jt(...n.n).normalize();for(let V of[1,-1]){let st=V>0?"L":"R",lt=Jt(V*f.x,f.y,f.z),Mt=Jt(V*Re.x,Re.y,Re.z).normalize(),mt=da.clone().addScaledVector(Mt,-da.dot(Mt)).normalize(),It=Jt().crossVectors(mt,Mt).normalize(),Dt=new Te;Dt.name=`eye frame ${st}`,Dt.position.copy(lt),Dt.quaternion.setFromRotationMatrix(new fe().makeBasis(It,mt,Mt)),Dt.userData.lensR=h,Ot.add(Dt);let ne=Jt(-V,0,0).addScaledVector(Mt,V*Mt.x).normalize(),te=Jt().crossVectors(ne,Mt).multiplyScalar(V).normalize(),ee=(Ne,Ye,Sn)=>lt.clone().addScaledVector(ne,Math.cos(Ne*Ce)*Ye).addScaledVector(te,Math.sin(Ne*Ce)*Ye).addScaledVector(Mt,Sn),xe=Ne=>{let Ye=ne.clone().multiplyScalar(Math.cos(Ne*Ce)).addScaledVector(te,Math.sin(Ne*Ce));return Math.atan2(Ye.dot(mt),Ye.dot(It))},Ie=xe(0),Oe=0;for(let Ne=0;Ne<Math.PI;Ne+=.002){let Ye=!0;for(let Sn of[1,-1]){let on=Ie+Sn*Ne,en=lt.x+1.21*h*(Math.cos(on)*It.x+Math.sin(on)*mt.x);V*en<n.mid&&(Ye=!1)}if(Ye){Oe=Ne;break}}let Fe=Ie+Oe,Xe=Ie+ae-Oe,Ue=()=>{let Ne=new Te,Ye=new Te;return Ne.add(Ye),Dt.add(Ne),{obj:Ne,mover:Ye}},ye={};ye.socket=Ue(),ye.socket.mover.add(_t(le,C,!1)),ut(ye.socket.obj,`EYE SOCKET ${st}`,"eyes","eye",1,Mt,Dt),ye.housing=Ue(),ye.housing.mover.add(_t(Lt($t,Fe,Xe,d(150)),y)),ye.housing.mover.add(_t(Lt(Ht,Fe,Xe,d(150)),E));{let Ne=l.flange.r,Ye=[[1.185,-.4],[1.27,-.42],[1.27,-.35],[1.2,-.31],[1.185,-.31],[1.185,-.4]],Sn=[[1.26,-.4],[Ne-.02,-.47],[Ne+.005,-.445],[Ne-.015,-.41],[1.28,-.33],[1.26,-.345],[1.26,-.4]],on=V>0?xe(l.flange.a1):xe(l.flange.a0),en=V>0?xe(l.flange.a0):xe(l.flange.a1);for(;en<on;)en+=ae;ye.housing.mover.add(_t(Lt(Ye,on-.06,en+.06,d(72)),S)),ye.housing.mover.add(_t(Lt(Sn,on,en,d(72)),y));let Si=(1.28+Ne-.015)/2,ci=(-.33-.41)/2,li=Jt(.08,0,.145).normalize(),Tn=[.2,.5,.8].map(Ln=>{let Hn=Qt(on,en,Ln);return{p:Jt(Math.cos(Hn)*Si*h,Math.sin(Hn)*Si*h,ci*h),n:Jt(Math.cos(Hn)*li.x,Math.sin(Hn)*li.x,li.z)}});ye.housing.mover.add(_t(Hi(Rt,Tn),M,!1)),ye.housing.mover.add(_t(Hi(Vt,Tn),U,!1,!1))}ut(ye.housing.obj,`EYE HOUSING ${st}`,"eyes","head",5,Mt,Dt),ye.screws=Ue();let _n=[];{let Ne=a.a1+26,Ye=300;for(let Sn=0;Sn<n.screws;Sn++){let on=xe(Qt(Ne,Ye,n.screws>1?Sn/(n.screws-1):.5)),en=new Te;en.position.set(Math.cos(on)*1.135*h,Math.sin(on)*1.135*h,-.02*h);let Si=new Te;Si.rotation.x=Math.PI/2,en.add(Si);let ci=new Te;Si.add(ci),ci.add(_t(q,v,!1)),ci.add(_t(be,w,!1)),ci.add(_t(Gt,T,!1)),ye.screws.mover.add(en),_n.push({g:en,spin:ci,z:en.position.z,x:en.position.x,y:en.position.y,cx:Math.cos(on),cy:Math.sin(on),tum:Si})}}ut(ye.screws.obj,`EYE SCREWS ${st}`,"eyes","head",_n.length,Mt,Dt),ye.core=Ue();let Qe=new Te;Qe.name=`eyeball ${st}`,ye.core.mover.add(Qe);let Nn=Dw(Pe*h);W.push(Nn);let bn=Nw();Y.push(bn),Qe.add(_t(et,Nn,!1)),Qe.add(_t(R,S)),Qe.add(_t(it,bn,!1,!1)),Qe.add(_t(At,z,!1,!1));let Qn=_t(vt,bt,!1,!1);Qn.renderOrder=5,Qe.add(Qn),Nt.push(Qn),ut(ye.core.obj,`EYE CORE ${st}`,"eyes","eye",8,Mt,Dt),ye.ringA=Ue(),ye.ringA.mover.add(_t(Wt,v)),ye.ringA.mover.add(_t(zt,H,!1,!1)),ut(ye.ringA.obj,`EYE RING A ${st}`,"eyes","eye",1,Mt,Dt),ye.ringB=Ue(),ye.ringB.mover.add(_t(St,S)),ye.ringB.mover.add(_t(Tt,ct,!1,!1));let Wi=_t(re,tt,!1,!1);Wi.renderOrder=5,ye.ringB.mover.add(Wi),Nt.push(Wi),ut(ye.ringB.obj,`EYE RING B ${st}`,"eyes","eye",5,Mt,Dt),ye.ringC=Ue(),ye.ringC.mover.add(_t(Ut,S)),ye.ringC.mover.add(_t(Ct,wt,!1,!1)),ut(ye.ringC.obj,`EYE RING C ${st}`,"eyes","eye",7,Mt,Dt),ye.lattice=Ue();let Le=Lw(n.cells,V>0?1:2.3,Jt(V,0,0).dot(It)>0?1:-1);J.push(Le);let Ze=_t(ue,Le,!1,!1);Ze.renderOrder=6,ye.lattice.mover.add(Ze),Nt.push(Ze),ut(ye.lattice.obj,`EYE LATTICE ${st}`,"eyes","eye",1,Mt,Dt),ye.dome=Ue();let Ee=Uw(p);Z.push(Ee);let ve=_t(Xt,Ee,!1,!1);ve.renderOrder=8,ye.dome.mover.add(ve);let qe=[];if(ot)for(let[Ne,Ye,Sn]of[[70,.5,1],[230,.42,.6]]){let on=new Ba(new Go({map:ot,color:16777215,transparent:!0,depthWrite:!1,opacity:0})),en=xe(Ne);on.position.set(Math.cos(en)*Ye*h,Math.sin(en)*Ye*h,Math.sqrt(1-Ye*Ye)*h+.004),on.scale.setScalar(.001),on.renderOrder=9,on.visible=!1,ye.dome.mover.add(on),Nt.push(on),qe.push({sp:on,k:Sn})}ut(ye.dome.obj,`EYE DOME ${st}`,"eyes","eye",1,Mt,Dt);let Mn=Jt(V*Math.cos(Yt.slide.down),-Math.sin(Yt.slide.down),0),vn=Jt(Mn.dot(It),Mn.dot(mt),Mn.dot(Mt)).normalize(),Rn=_e.map(Ne=>({key:Ne,mover:ye[Ne].mover,act:Yt[Ne]}));O.push({anchor:Dt,ball:Qe,n:Mt,s:V,er:h,c:lt,layers:ye,movers:Rn,screwList:_n,sparks:qe,slideDir:vn,latU:Le.userData.u,coreU:Nn.userData.u,beadU:bn.userData.u,domeU:Ee.userData.u,xv:It,yv:mt}),$.push({s:V,c:lt,n:Mt,xv:It,yv:mt,eIn:ne,eU:te,inPlane:ee,anchor:Dt})}let xt=V=>{let st=1/0;for(let lt of $){let Mt=V.x-lt.c.x,mt=V.y-lt.c.y,It=V.z-lt.c.z,Dt=Mt*lt.n.x+mt*lt.n.y+It*lt.n.z,ne=Math.sqrt(Math.max(0,Mt*Mt+mt*mt+It*It-Dt*Dt)),te=Math.hypot(ne,Dt)-h,ee=Math.max(1*h-ne,ne-1.21*h),xe=Math.max(-.3*h-Dt,Dt+.02*h),Ie=ee>0||xe>0?Math.hypot(Math.max(ee,0),Math.max(xe,0)):Math.max(ee,xe);st=Math.min(st,te,Ie)}return st},de=(V,st=1.03)=>{let lt=V.attributes.position,Mt=Jt(),mt=Jt(),It=Jt();for(let Dt=0;Dt<lt.count;Dt++){Mt.fromBufferAttribute(lt,Dt);for(let ne=0;ne<12;ne++){It.set(0,0,0);let te=!1;for(let ee of $){mt.copy(Mt).sub(ee.c);let xe=mt.length();xe<st*h&&(te=!0,It.addScaledVector(mt.normalize(),st*h-xe+1e-4));let Ie=Mt.clone().sub(ee.c).dot(ee.n),Oe=Mt.clone().sub(ee.c).addScaledVector(ee.n,-Ie),Fe=Oe.length();if(Fe>.95*h&&Fe<1.25*h&&Ie>-.34*h&&Ie<.1*h){te=!0;let Xe=1.25*h-Fe,Ue=Ie+.34*h;Xe<Ue?It.addScaledVector(Oe.normalize(),Xe+1e-4):It.addScaledVector(ee.n,-(Ue+1e-4))}}if(!te)break;Mt.add(It)}lt.setXYZ(Dt,Mt.x,Mt.y,Mt.z)}return V.computeVertexNormals(),V},Ae=s.tilt*Ce,qt=Jt(1,0,0),Be=Jt(0,Math.sin(Ae),Math.cos(Ae)),fn=Jt().crossVectors(qt,Be),zn=new He().setFromRotationMatrix(new fe().makeBasis(qt,Be,fn)),Yn=Jt(...s.c),Vi=(V,st)=>-s.bulge*(1.6*V*V+.7*st*st),Ui=(V,st,lt=0)=>Yn.clone().addScaledVector(qt,V).addScaledVector(Be,Vi(V,st)+lt).addScaledVector(fn,st),xr=Jt(...r.socket),Ps=[xr.clone().sub(Yn).dot(qt),xr.clone().sub(Yn).dot(fn)],ai=s.w/2,Is=-s.h/2,ns=s.h/2,mo=(()=>{let V=[],st=Ps[0],lt=Ps[1],Mt=new Pn([Jt(.002,0,lt-.004),Jt(st*.45,0,lt-s.lobe*.8),Jt(st,0,lt-s.lobe),Jt(st*1.55,0,lt-s.lobe*.7),Jt(ai*.97,0,Is+.008),Jt(ai,0,Is+.03)],!1,"centripetal");for(let It=0;It<=30;It++){let Dt=Mt.getPoint(It/30);V.push([Dt.x,Dt.z])}let mt=new Pn([Jt(ai,0,Is+.03),Jt(ai*.99,0,0),Jt(ai*.82,0,ns*.55),Jt(ai*.45,0,ns*.88),Jt(.006,0,ns)],!1,"centripetal");for(let It=1;It<=36;It++){let Dt=mt.getPoint(It/36);V.push([Math.max(.002,Dt.x),Dt.z])}for(let It=1;It<30;It++)V.push([.002,Qt(ns,lt-.004,It/30)]);return V})(),Ks=V=>{let st=[];for(let lt=0;lt<28;lt++){let Mt=lt/28*ae;st.push([V*Ps[0]+.0115*Math.cos(Mt),Ps[1]+.0135*Math.sin(Mt)])}return st},Vr=[[.056,-.07],[.062,-.012],[.044,.052]];for(let V of[1,-1]){let st=V>0?"L":"R",lt=mo.map(([te,ee])=>[V*te,ee]),Mt=S0(_,{outline:lt,smooth:!1,holes:[Ks(V)],H:Vi,lift:0,thick:.012,edge:.32,bevel:.006,crown:.0025,crownW:.025,res:.0085,step:.0035,rivets:!1,seams:!1,edgeShade:.8,seed:V>0?3:4}),mt=new Te;mt.position.copy(Yn),mt.quaternion.copy(zn),mt.add(Mt.mesh);let It=Vr.map(([te,ee])=>[V*te,ee]);V>0&&It.push([0,-.035],[0,.04]);let Dt=.0015,ne=It.map(([te,ee])=>{let xe=Mt.top(te,ee),Ie=-(Mt.top(te+Dt,ee)-Mt.top(te-Dt,ee))/(2*Dt),Oe=-(Mt.top(te,ee+Dt)-Mt.top(te,ee-Dt))/(2*Dt);return{p:Jt(te,Number.isFinite(xe)?xe:Vi(te,ee)+.012,ee),n:Jt(Number.isFinite(Ie)?Ie:0,1,Number.isFinite(Oe)?Oe:0).normalize()}});mt.add(_t(Hi(Rt,ne),M,!1)),mt.add(_t(Hi(Vt,ne),U,!1,!1)),ut(mt,`FACE PLATE ${st}`,"head","head",1+ne.length,Jt(V*.35,.25,1))}let Fi=Ui(0,ns,0);$.forEach(V=>{let st=[],lt=[];for(let Xe=0;Xe<=22;Xe++){let Ue=Qt(a.a0,a.a1,Xe/22);st.push(V.inPlane(Ue,a.r*h,a.z*h));let ye=V.eIn.clone().multiplyScalar(Math.cos(Ue*Ce)).addScaledVector(V.eU,Math.sin(Ue*Ce));lt.push(V.n.clone().multiplyScalar(1-a.lean).addScaledVector(ye,a.lean).normalize())}let mt=st[st.length-1],It=Jt(V.s*.15,-.1,-1).normalize(),Dt=Jt(V.s*.5,.86,0).normalize(),ne=8;for(let Xe=1;Xe<=ne;Xe++){let Ue=Xe/ne;st.push(mt.clone().addScaledVector(It,a.back*h*Ue)),lt.push(lt[22].clone().lerp(Dt,co(0,.7,Ue)).normalize())}let te=st.length-1,ee=Xe=>{let Ue=Xe*te,ye=Math.min(te-1,Math.floor(Ue));return lt[ye].clone().lerp(lt[ye+1],Ue-ye).normalize()},Ie=E0(st,{hw:Xe=>a.hw*h*(.6+.4*co(0,.3,Xe)),ht:a.thick*h,back:.03*h,out:ee,nv:90,ends:.05,shade:.8}),Oe=new Te;Oe.add(_t(Ie.geo,_));let Fe=[];for(let Xe of[.14,.36,.58,.8,.95]){let Ue=Ie.curve.getPointAt(Xe),ye=ee(Xe);Fe.push({p:Ue.addScaledVector(ye,a.thick*h*.98),n:ye})}Oe.add(_t(Hi(Rt,Fe),M,!1)),ut(Oe,`BROW ${V.s>0?"L":"R"}`,"head","head",1+Fe.length,Jt(V.s*.5,.85,.1))});{let st=(lt,Mt,mt,It,Dt,ne)=>It.map(te=>{let ee=lt.curve.getPointAt(te),xe=lt.curve.getTangentAt(te),Ie=Jt().crossVectors(xe,Mt(te,ee)).normalize();Ie.x*ne<0&&Ie.negate();let Oe=Jt().crossVectors(Ie,xe).normalize();return Oe.dot(Mt(te,ee))<0&&Oe.negate(),{p:ee.addScaledVector(Ie,Dt*mt).addScaledVector(Oe,.01078),n:Oe}});for(let lt of[1,-1]){let Mt=lt>0?"L":"R",mt=lt*(l.crestGap+l.crestHw),It=l.crest.map(([Oe,Fe])=>Jt(mt,Fe-.011,Oe)),Dt=()=>Jt(lt*.32,1,0).normalize(),ne=E0(It,{hw:l.crestHw,ht:.011,back:.006,out:Dt,nv:72,ends:.07,shade:.8}),te=new Te;te.add(_t(ne.geo,_));let ee=st(ne,Dt,l.crestHw,[.12,.31,.5,.69,.88],.6,lt);te.add(_t(Hi(Rt,ee),M,!1)),te.add(_t(Hi(Vt,ee),U,!1,!1)),ut(te,`CREST ${Mt}`,"head","head",1+ee.length,Jt(lt*.3,1,-.3));let xe=new Te,Ie=0;for(let Oe of l.temple){let Fe=Oe.map(([_n,Qe,Nn])=>Jt(lt*_n,Qe,Nn)),Xe=(_n,Qe)=>Jt(Qe.x,Qe.y-1.08,.12*(Qe.z-.9)).normalize(),Ue=E0(Fe,{hw:l.templeHw,ht:.011,back:.006,out:Xe,nv:48,ends:.12,shade:.8});xe.add(_t(Ue.geo,_));let ye=st(Ue,Xe,l.templeHw,[.25,.75],0,lt);xe.add(_t(Hi(Rt,ye),M,!1)),xe.add(_t(Hi(Vt,ye),U,!1,!1)),Ie+=ye.length}ut(xe,`TEMPLE PLATE ${Mt}`,"head","head",l.temple.length+Ie,Jt(lt,.2,-.4))}}{let V=new Te,st=Jt(...c.c),lt=c.size,Mt=new Xn(1,40,28).scale(lt[0]*.44,lt[1]*.36,lt[2]*.36).translate(0,st.y+0,st.z-.17),mt=new Xn(1,32,20).scale(lt[0]*.2,lt[1]*.12,lt[2]*.4).translate(0,f.y+h*.95,st.z-.03),It=new Xn(1,24,18).scale(.045,.09,.03).translate(0,Yn.y-.01,Yn.z-.075),Dt=new ua(.1,.1,.07,3,.02).translate(0,Fi.y-.112,Fi.z-.055),ne=new Xn(1,32,20).scale(l.crestGap+l.crestHw*1.9,.07,.19).translate(0,1.236,.8);V.add(_t(ps([de(Mt),de(mt),de(It),de(Dt),de(ne)]),b));let te=[];for(let[ee,xe,Ie]of[[.024,-.052,.3],[-.024,-.052,-.3],[.052,-.094,1.2],[-.052,-.094,-1.2],[0,-.12,0],[.03,-.142,.9],[-.03,-.142,-.9]])te.push(new Zi(.011,.0024,.002).rotateZ(Ie).translate(ee,Fi.y+xe,Fi.z-.008));V.add(_t(ps(te),U,!1,!1)),ut(V,"HEAD CORE","head","head",1,Jt(0,1,-.3))}{let V=Ui(0,Is,0),st=Jt(0,V.y-.012,V.z-.11),lt=Jt(0,.96,.28).normalize(),Mt=Jt(1,0,0),mt=Jt().crossVectors(Mt,lt),It=new He().setFromRotationMatrix(new fe().makeBasis(Mt,lt,mt)),te=S0(S,{outline:[[-.05,-.07],[-.025,-.08],[.025,-.08],[.05,-.07],[.062,0],[.05,.07],[0,.085],[-.05,.07],[-.062,0]],H:(Ue,ye)=>-1.6*Ue*Ue-.8*ye*ye,lift:0,thick:.009,edge:.4,bevel:.005,crown:.0015,crownW:.03,res:.012,step:.005,rivets:!1,seams:!1}),ee=new Te;ee.position.copy(st),ee.quaternion.copy(It),ee.add(te.mesh);let xe=-.04,Ie=te.top(0,xe);ee.add(_t(new ua(.056,.011,.034,2,.004).translate(0,Ie+.003,xe),w));let Oe=[],Fe=[];for(let[Ue,ye,_n]of[[0,-.05,.0072],[-.016,-.032,.0058],[.016,-.032,.0058]]){let Qe=Ie+.008;Oe.push(new Xn(_n,16,10,0,ae,0,Math.PI/2).translate(Ue,Qe,ye)),Fe.push(new Bs(_n*1.12,_n*.22,6,20).rotateX(Math.PI/2).translate(Ue,Qe+4e-4,ye))}ee.add(_t(ps(Oe),B,!1,!1)),ee.add(_t(ps(Fe),T,!1));let Xe=[];for(let Ue=0;Ue<7;Ue++){let ye=(Ue-3)*.011,_n=.04;Xe.push(new Xn(.0028,8,6).translate(ye,te.top(ye,_n)+8e-4,_n))}ee.add(_t(ps(Xe),z,!1,!1)),ut(ee,"VERTEX DECK","head","head",11,Jt(0,1,-.15))}{let V=new Te;V.position.copy(x);let st=.1;V.add(_t(new Xn(st,40,28),S));let lt=.04,Mt=c.c[2]-c.size[2]/2-x.z+.03,mt=.104;V.add(_t(Mu([[0,lt],[mt*.92,lt],[mt,lt+.01],[mt,Mt-.01],[mt*.92,Mt],[0,Mt]],48),S)),V.add(_t(Mu([[mt+.001,Qt(lt,Mt,.45)],[mt+.008,Qt(lt,Mt,.5)],[mt+.008,Qt(lt,Mt,.75)],[mt+.001,Qt(lt,Mt,.8)]],64),y));let It=[];for(let Dt=0;Dt<8;Dt++){let ne=Dt/8*ae+.2;It.push(new Xn(.0045,8,6).translate(Math.sin(ne)*(mt+.001),Math.cos(ne)*(mt+.001),Qt(lt,Mt,.25)))}V.add(_t(ps(It),z,!1,!1)),ut(V,"NECK","head","head",9,Jt(0,.3,-1))}let Bi=(V,st,lt,Mt,mt=3)=>new ua(V,st,lt,mt,Mt),is=(V,st,lt,Mt)=>{let mt=V.attributes.position;for(let It=0;It<mt.count;It++){let Dt=mt.getY(It);mt.setX(It,mt.getX(It)*(1-st*De((lt-Dt)/(lt-Mt))))}return V.computeVertexNormals(),V},js=(V,st,lt,Mt,mt,It,Dt,ne,te=.18)=>{let ee=new Te;ee.position.copy(Mt),ee.rotation.set(It[0],It[1],It[2]),ee.add(_t(is(Bi(mt[0],mt[1],mt[2],Math.min(...mt)*.3),te,mt[1]*.5,-mt[1]*.5),y));let xe=Dt.map(([Ie,Oe])=>({p:Jt(Ie,Oe,mt[2]*.5),n:Wc}));return ee.add(_t(Hi(Rt,xe),M,!1)),ee.add(_t(Hi(Vt,xe),U,!1,!1)),ut(ee,V,st,lt,1+Dt.length,ne),ee},kn=Jt(...o.tip),gs=Jt(kn.x+.015,kn.y+.082,kn.z-.01),bi=Jt(gs.x-.005,gs.y+.048,gs.z-.006);js("CLYPEUS","head","head",Jt(0,Fi.y-.014,Fi.z-.01),[.06,.022,.028],[-.25,0,0],[[-.017,0],[.017,0]],Jt(0,.1,1),.3),js("LABRUM","head","head",Jt(0,Fi.y-.047,Fi.z-.004),[.044,.034,.032],[-.12,0,0],[[0,.005]],Jt(0,-.2,1),.22);for(let V of[1,-1])js(`MAXILLA ${V>0?"L":"R"}`,"mandibles","head",Jt(V*(bi.x+.043),bi.y-.015,bi.z-.016),[.038,.042,.036],[-.1,V*.42,V*.16],[[V*.004,.008]],Jt(V*.8,.1,.6),.12);let ss=[],vr=[];for(let V of[1,-1]){let st=V>0?"L":"R",lt=Jt(V*bi.x,bi.y,bi.z),Mt=new Te,mt=new Te;mt.position.copy(lt),Mt.add(mt);let It=is(Bi(.036,.05,.034,.011),.26,.012,-.025).rotateZ(V*.14).translate(V*.002,-.024,.004);mt.add(_t(It,y));let Dt=[{p:Jt(V*.006,-.016,.0185),n:Wc},{p:Jt(V*.001,-.034,.0185),n:Wc}];mt.add(_t(Hi(Rt,Dt),M,!1)),mt.add(_t(Hi(Vt,Dt),U,!1,!1)),mt.add(_t(new or(.0065,.0065,.042,14).rotateX(Math.PI/2).translate(0,0,0),w)),mt.add(_t(new or(.005,.005,.003,14).rotateX(Math.PI/2).translate(0,0,.0215),T,!1));let ne=Jt(V*kn.x,kn.y,kn.z).sub(lt),te=Jt(V*gs.x,gs.y,gs.z).sub(lt),ee=te.clone().add(Jt(V*.003,-.03,.006)),xe=Jt(Qt(ee.x,ne.x,.55),Qt(ee.y,ne.y,.55),Qt(ee.z,ne.z,.55)+.006),Ie=zm([te,ee,xe,ne],Xe=>.0115*Math.pow(1-Xe,.75)+3e-4,{seg:36,radial:16,ell:Xe=>1.35-.25*Xe,up:Jt(V,0,0)}),Oe=_t(Ie,X);Oe.name="claw",mt.add(Oe),mt.add(_t(new Bs(.011,.003,8,20).rotateX(Math.PI/2).translate(te.x,te.y+.003,te.z),S,!1));let Fe=new ln;Fe.name=`mandible tip ${st}`,Fe.position.copy(ne),mt.add(Fe),vr.push(Fe),ut(Mt,`MANDIBLE ${st}`,"mandibles","head",5,Jt(V*.6,-.6,.55)),ss.push({s:V,hingeG:mt,clawM:Oe})}let N;{let V=new Te,st=new Te;st.position.set(0,bi.y-.008,bi.z+.004),V.add(st);for(let lt of[1,-1]){st.add(_t(is(Bi(.02,.032,.022,.006),.22,.016,-.016).translate(lt*.0115,-.016,0),y));let Mt=[{p:Jt(lt*.0115,-.013,.0112),n:Wc}];st.add(_t(Hi(Rt,Mt),M,!1));let mt=[Jt(lt*.011,-.03,.003),Jt(lt*.01,-.044,.007),Jt(lt*.005,-.057,.012)];st.add(_t(zm(mt,It=>.005*Math.pow(1-It,.8)+2e-4,{seg:18,radial:10,ell:1.2,up:Jt(1,0,0)}),X))}ut(V,"LABIUM","mandibles","head",4,Jt(0,-1,.4)),N=st}let A=[];{let V=r.len,st=r.bandW,lt=1-r.tip,Mt=[{u0:0,u1:r.bands[0]-st/2,band:!1}];for(let xe=0;xe<r.bands.length;xe++)Mt.push({u0:r.bands[xe]-st/2,u1:xe+1<r.bands.length?r.bands[xe+1]-st/2:lt,band:!0});let mt=xe=>r.r*Qt(1.12,.82,Math.pow(xe,.9)),It=xe=>Math.pow(Math.sin(Math.PI*De(xe*.92+.04)),.8),Dt=xe=>co(.18,.62,xe)*(1-.35*co(.75,1,xe)),ne=xe=>{let Ie=0;for(let Oe=0;Oe<200;Oe++)Ie+=xe((Oe+.5)/200)/200;return Ie},te=ne(It),ee=ne(Dt);for(let xe of[1,-1]){let Ie=xe>0?"L":"R",Oe=Jt(xe*r.socket[0],r.socket[1],r.socket[2]),Fe=Jt(0,Math.sin(r.el0*Ce),Math.cos(r.el0*Ce)).normalize(),Xe=Jt(1,0,0),Ue=Jt().crossVectors(Xe,Fe).normalize(),ye=new He().setFromRotationMatrix(new fe().makeBasis(Xe,Fe,Ue)),_n=new Te;_n.name=`antenna ${Ie}`,Ot.add(_n);let Qe=new Te,Nn=new Te,bn=new Te;_n.add(Qe,Nn,bn);let Qn=new Te;Qn.position.copy(Oe),Qn.add(_t(new Xn(r.ball,20,14),F)),Qn.add(_t(new Bs(r.ball*1.08,r.ball*.2,8,24).applyQuaternion(new He().setFromUnitVectors(Wc,Be)),S,!1)),Qe.add(Qn);let Wi=[];Mt.forEach((Rn,Ne)=>{let Ye=(Rn.u1-Rn.u0)*V,Sn=new Te,on=mt(Rn.u0),en=0,Si=null,ci=null;if(Rn.band){let Hn=st*V,Oi=Hm(),Ei=_t(Xc([[0,0],[on*.9,0],[on*.92,.0015],[on*.92,Hn-.0015],[on*.9,Hn],[0,Hn]],d(16,8)),Oi,!1);Ei.userData.part="band",Sn.add(Ei),Si=Oi.userData.u,ci=Oi,en=Hn}let li=Ye-en,Tn=Ne===0?on*1.15:on,Ln=_t(Xc([[0,en],[Tn*.84,en],[Tn*.98,en+li*.12],[Tn*1.02,en+li*.42],[Tn*.95,en+li*.48],[Tn*.95,en+li*.54],[Tn*1.02,en+li*.6],[Tn*.98,en+li*.88],[Tn*.84,en+li],[0,en+li]],d(16,8)),F);Ln.userData.part="seg",Sn.add(Ln),(Ne===0?Qe:Ne<=4?Nn:bn).add(Sn),Wi.push({g:Sn,l:Ye,r:on,u:Si,m:ci,um:(Rn.u0+Rn.u1)/2,uS:Rn.u0})});let Le=new Te,Ze=Hm(),Ee=r.tip*V,ve=mt(lt),qe=_t(Xc([[0,0],[ve*.9,0],[ve*.86,Ee*.25],[ve*.62,Ee*.6],[ve*.28,Ee*.88],[0,Ee]],d(16,8)),Ze,!1);qe.userData.part="tip",Le.add(qe),Le.add(_t(new Bs(ve*.9,ve*.2,6,16).rotateX(Math.PI/2).translate(0,Ee*.3,0),F,!1)),bn.add(Le);let Mn=new ln;Mn.name=`antenna tip ${Ie}`,Mn.position.set(0,Ee,0),Le.add(Mn);let vn=new ln;vn.name=`antenna root ${Ie}`,Qn.add(vn),ut(Qe,`ANTENNA BASE ${Ie}`,"antennae","antenna",2,Fe.clone().add(Jt(xe*.3,.2,0)),_n),ut(Nn,`ANTENNA ARC A ${Ie}`,"antennae","antenna",8,Jt(xe*.4,1,.4),_n),ut(bn,`ANTENNA ARC B ${Ie}`,"antennae","antenna",9,Jt(xe*.6,.6,1),_n),A.push({s:xe,root:Oe,q0:ye,segs:Wi,tipG:Le,tipU:Ze.userData.u,tipM:Ze,tipAnchor:Mn,rootAnchor:vn,antG:_n,Ln:V,wDown:It,wOut:Dt,nDown:te,nOut:ee})}}let I=new ln;I.name="head pivot",I.position.copy(x),Ot.add(I);let P=new ln;P.name="mouth",P.position.set(0,bi.y-.04,bi.z+.02),Ot.add(P);let D=new ln;D.name="head centre",D.position.fromArray(c.c),Ot.add(D);let nt={eyeL:O[0].anchor,eyeR:O[1].anchor,antennaL:A[0].tipAnchor,antennaR:A[1].tipAnchor,antTipL:A[0].tipAnchor,antTipR:A[1].tipAnchor,antennaRootL:A[0].rootAnchor,antennaRootR:A[1].rootAnchor,antL:A[0].rootAnchor,antR:A[1].rootAnchor,neck:I,head:I,centre:D,mouth:P,mandL:vr[0],mandR:vr[1]},j=Jt(),G=A.map(V=>({name:V.s>0?"L":"R",root:V.rootAnchor,tip:V.tipAnchor,group:V.antG,curve:()=>{let st=[V.rootAnchor.getWorldPosition(Jt())];for(let lt of V.segs)st.push(lt.g.getWorldPosition(Jt()));return st.push(V.tipG.getWorldPosition(Jt())),st.push(V.tipAnchor.getWorldPosition(j).clone()),st}})),Q=new He,ft=new He,rt=Jt(),dt=Jt(),ht=Jt(),Ft=Jt(1,0,0),ie=Jt(0,0,1),ge={eb:[0,0],flicker:0,burst:0},he=[0,0],se={tr:0,tw:0},pt=(V,st,lt=se)=>{let Mt=De((st-V.w[0])/(V.w[1]-V.w[0]));return lt.tw=Ci(Mt/.15),lt.tr=Ci((Mt-.15)/.85),lt},jt=(V,st)=>Ci((st-V[0])/(V[1]-V[0])),at=({t:V=0,power:st=1,eyeLight:lt=.9,sparkle:Mt=0,flicker:mt=.5,eyeBreakdown:It=0,look:Dt=null,mandible:ne=0,sway:te=1,burst:ee=0,antennaAim:xe=null}={})=>{let Ie=De(st);Array.isArray(It)?(he[0]=De(It[0]||0),he[1]=De(It[1]||0)):(he[0]=De(It||0),he[1]=he[0]),ge.eb[0]=he[0],ge.eb[1]=he[1];let Oe=Math.max(he[0],he[1]),Fe=De(lt)*Ie;for(let Ee=0;Ee<O.length;Ee++){let ve=O[Ee],qe=he[Ee],Mn=co(0,.12,qe),vn=Math.max(De(Mt),.75*Mn)*Ie,Rn=Yt.slide.d*h*jt(Yt.slide.w,qe);for(let Tn=0;Tn<ve.movers.length;Tn++){let Ln=ve.movers[Tn];pt(Ln.act,qe);let Hn=Ln.act.d*h*se.tr;Ln.mover.position.set(ve.slideDir.x*Rn,ve.slideDir.y*Rn,ve.slideDir.z*Rn+Hn),Ln.mover.rotation.z=Ln.act.tw*se.tw+Ln.act.spin*se.tr}{let Tn=jt(Yt.screws.w,qe),Ln=jt(Yt.screwsOut.w,qe),Hn=Yt.screwsOut;for(let Oi=0;Oi<ve.screwList.length;Oi++){let Ei=ve.screwList[Oi];Ei.g.position.set(Ei.x+Ei.cx*Hn.out*h*Ln,Ei.y+Ei.cy*Hn.out*h*Ln,Ei.z+.07*h*Tn+Hn.d*h*Ln),Ei.spin.rotation.y=-3*ae*Tn,Ei.tum.rotation.set(Math.PI/2+Hn.tumble*Ln*(Oi%2?1:-1),0,.6*Hn.tumble*Ln)}}let Ne=1+.25*Mn;ve.latU.uTime.value=V+Ee*.73,ve.latU.uLight.value=Fe*Ne,ve.latU.uSpark.value=vn,ve.latU.uOpen.value=jt([Yt.lattice.w[0],Yt.lattice.w[0]+.25],qe),ve.coreU.uTime.value=V+Ee*1.1,ve.coreU.uLight.value=Fe*Ne,ve.coreU.uSpark.value=vn,ve.beadU.uLight.value=Fe*(1+.15*vn),ve.beadU.uSpark.value=vn;let Ye=0,Sn=0;Dt&&Dt.isVector3?(dt.copy(Dt).sub(ve.c),ht.copy(dt).applyQuaternion(Q.copy(ve.anchor.quaternion).invert()).normalize(),Ye=Math.atan2(ht.x,ht.z),Sn=Math.atan2(ht.y,Math.hypot(ht.x,ht.z))):Dt&&(Ye=(Dt[0]??Dt.x??0)*ve.s,Sn=Dt[1]??Dt.y??0),ve.ball.rotation.set(-De(Sn,-.16,.16),De(Ye,-.16,.16),0);let on=ve.domeU;on.uSp.value=vn*.8,on.uWinK.value=.78*(.55+.45*Ie);let en=on.uGl.value,Si=V*.5+Ee*1.7,ci=Si%2.6/2.6;dt.set(-.5+1*ci,.45-.2*ci,1).normalize(),en[0].set(dt.x,dt.y,dt.z,.75*Math.sin(Math.PI*ci)*(.4+.6*Fe));let li=(Si*.7+.9)%3.1/3.1;dt.set(.5-1*li,-.36+.12*li,1).normalize(),en[1].set(dt.x,dt.y,dt.z,.55*Math.sin(Math.PI*li)*(.4+.6*Fe)),dt.set(-.42*ve.s,.5,1).normalize(),en[2].set(dt.x,dt.y,dt.z,(.5+.3*vn)*(.5+.5*Ie));for(let Tn=0;Tn<ve.sparks.length;Tn++){let Ln=ve.sparks[Tn],Hn=.72+.28*Math.sin(V*(21+4*Tn)+Ee*2+Tn),Oi=vn*Ln.k*Hn;Ln.sp.material.opacity=Math.min(1,1.4*Oi),Ln.sp.material.rotation=.4*Math.sin(V*1.7+Ee+Tn),Ln.sp.scale.setScalar(Math.max(.001,h*(.55+1*Oi))),Ln.sp.visible=Oi>.01}}let Xe=De(Mt);ct.userData.u.uK.value=1.15*Fe*(1+.2*Xe),wt.userData.u.uK.value=.6*Fe,tt.userData.u.uK.value=1*Fe*(1+.25*Xe),bt.userData.u.uK.value=1*Fe*(1+.25*Xe),B.userData.u.uK.value=.2+.8*Ie,U.emissiveIntensity=2*(.12+.88*Ie),H.emissiveIntensity=(.12+.88*Ie)*(1+.4*co(0,.2,Oe));let Ue=.15+.85*Ie;z.color.copy(Vn(Je.cyanGlow)).multiplyScalar(Ue);let ye=Math.max(De(mt),mt>0?.85*co(0,.15,Oe):0),_n=De(ye*2),Qe=Math.max(De(ye*2-1),De(ee));ge.flicker=ye,ge.burst=Qe;let Nn=Ie>.02&&Ie<.98,bn=De(te),Qn=0,Wi=Math.floor(V*3.3);for(let Ee=Wi-1;Ee<=Wi;Ee++){let ve=V-(Ee+.35*Or(Ee,3.1))/3.3;ve>=0&&(Qn=Math.max(Qn,(.45+.55*Or(Ee,7.7))*Math.exp(-ve/.075)))}let Le=(.56+.44*Qn)*(Or(Math.floor(V*4.1),11.3)<.16?.62:1);for(let Ee=0;Ee<A.length;Ee++){let ve=A[Ee],qe=ve.s>0?0:1;Q.copy(ve.q0);let Mn=xe?xe.L?Ee===0?xe.L:xe.R:xe[Ee]:null;Mn&&(Q.premultiply(ft.setFromAxisAngle(Ft,Mn[1]||0)),Q.premultiply(ft.setFromAxisAngle(da,Mn[0]||0))),ft.setFromAxisAngle(Ft,.035*bn*Math.sin(V*.9+qe*1.3)),Q.multiply(ft),ft.setFromAxisAngle(ie,.03*bn*Math.sin(V*.7+qe*2.1)),Q.multiply(ft),rt.copy(ve.root);let vn=ve.segs.length;for(let Ne=0;Ne<vn;Ne++){let Ye=ve.segs[Ne];Ye.g.position.copy(rt),Ye.g.quaternion.copy(Q),dt.set(0,Ye.l,0).applyQuaternion(Q),rt.add(dt);let Sn=Ye.um,on=Ye.l/ve.Ln,en=r.turn*Ce*on*ve.wDown(Sn)/ve.nDown+.03*bn*(.3+Sn)*Math.sin(V*1.6-Ne*.55+qe*.9),Si=-ve.s*r.out*Ce*on*ve.wOut(Sn)/ve.nOut+.022*bn*(.3+Sn)*Math.sin(V*1.15-Ne*.45+qe*2.3+1);if(ft.setFromAxisAngle(Ft,en),Q.multiply(ft),ft.setFromAxisAngle(ie,Si),Q.multiply(ft),!Ye.u)continue;let ci=Math.floor(V*8+Or(Ne,qe)*5),Tn=Or(Ne+qe*37,ci)>.82?Math.pow(1-(V*8+Or(Ne,qe)*5-ci),2):0,Ln=Math.pow(.5+.5*Math.sin(V*6.2-Ne*1.1+qe*1.3),4),Hn=Math.pow(.5+.5*Math.sin(V*3.7-Ne*.6+2.1+qe),6),Oi=.5+.12*Math.sin(V*1.1+Ne*.37),Ei=_n*Le*(Oi+.32*Ln+.2*Hn+.55*Tn);if(Qe>0){let Pg=Math.sin(V*38+Ne*.9+qe)>0?1:.35,Ig=Or(Ne*1.7+qe*11,Math.floor(V*22))>.55?1:0,Lg=Math.pow(.5+.5*Math.sin(V*14-Ne*1.4+qe),3);Ei+=Qe*(.3+.35*Lg+.45*Ig*Pg)}Nn&&Or(Math.floor(V*30),Ne*.13+qe)<.45*(1-Ie)&&(Ei*=.12),Ye.u.uLvl.value=Math.min(1.6,Ei*Ie),Ye.m.emissiveIntensity=Ye.u.uLvl.value}ve.tipG.position.copy(rt),ve.tipG.quaternion.copy(Q);let Rn=.75+.25*Math.sin(V*5.3+qe);ve.tipU.uLvl.value=Math.min(1.6,Ie*(_n*Le*(.75+.25*Rn)+Qe*.7)),ve.tipM.emissiveIntensity=ve.tipU.uLvl.value}let Ze=Ci(De(ne));for(let Ee=0;Ee<ss.length;Ee++)ss[Ee].hingeG.rotation.set(0,0,ss[Ee].s*o.open*Ze);N.rotation.x=.22*Ze};if(at(),Ot.updateMatrixWorld(!0),!i.env&&!i.plate){for(let st of[y,_])st.userData.adoptEnv=!0;let V=(st,lt,Mt,mt,It)=>{It.userData.adoptEnv&&!It.envMap&&lt.environment&&(It.envMap=lt.environment,It.needsUpdate=!0)};Ot.traverse(st=>{st.isMesh&&(st.material===y||st.material===_)&&(st.onBeforeRender=V)})}let Kt=()=>{let V={};Ot.updateMatrixWorld(!0);let st=new fe,lt=(Le,Ze=1)=>{let Ee=[];return st.copy(Ot.matrixWorld).invert(),Le.updateMatrixWorld(!0),Le.traverse(ve=>{if(!ve.isMesh)return;let qe=ve.geometry.attributes.position,Mn=st.clone().multiply(ve.matrixWorld);for(let vn=0;vn<qe.count;vn+=Ze)Ee.push(Jt().fromBufferAttribute(qe,vn).applyMatrix4(Mn))}),Ee};at({t:0});let Mt={},mt={};for(let Le of Zt){if(Le.layer==="eyes")continue;let Ze=1/0,Ee=1/0;for(let ve of lt(Le.obj,1)){Ze=Math.min(Ze,xt(ve));for(let qe of $)Ee=Math.min(Ee,ve.distanceTo(qe.c)-.97*h)}mt[Le.name]=gt(Ze),Ee<0&&(Mt[Le.name]=gt(Ee))}V.partsToEyes=mt,V.insideBall=Mt;let It=1/0;for(let Le=0;Le<12;Le+=.1){at({t:Le,sway:1,flicker:.5});for(let Ze of A)for(let Ee=1;Ee<Ze.segs.length;Ee++){let ve=Ze.segs[Ee];rt.set(0,ve.l/2,0).applyQuaternion(ve.g.quaternion).add(ve.g.position),It=Math.min(It,xt(rt)-ve.r)}}V.antennaToEyes=gt(It);let Dt=O[0],ne=[],te=[];for(let Le of Zt)if(Le.layer!=="eyes")for(let Ze of lt(Le.obj,2))Ze.x>-.01&&(ne.push(Ze),te.push(Le.name));let ee=.02,xe=new Map,Ie=(Le,Ze,Ee)=>`${Math.floor(Le/ee)},${Math.floor(Ze/ee)},${Math.floor(Ee/ee)}`;ne.forEach((Le,Ze)=>{let Ee=Ie(Le.x,Le.y,Le.z);xe.has(Ee)||xe.set(Ee,[]),xe.get(Ee).push(Ze)});let Oe=ee,Fe="none within 0.02",Xe=new fe;for(let Le=0;Le<=1.0001;Le+=.01){at({t:0,eyeBreakdown:[Le,0]}),Dt.anchor.updateMatrixWorld(!0);for(let Ze of[..._e,"screws"]){let Ee=lt(Dt.layers[Ze].mover,2);for(let ve of Ee){let qe=Math.floor(ve.x/ee),Mn=Math.floor(ve.y/ee),vn=Math.floor(ve.z/ee);for(let Rn=-1;Rn<=1;Rn++)for(let Ne=-1;Ne<=1;Ne++)for(let Ye=-1;Ye<=1;Ye++){let Sn=xe.get(`${qe+Rn},${Mn+Ne},${vn+Ye}`);if(Sn)for(let on of Sn){let en=ve.distanceTo(ne[on]);en<Oe&&(Oe=en,Fe=`${Ze} u ${Le.toFixed(2)} near ${te[on]}`)}}}}}V.actToHead=gt(Oe),V.actToHeadAt=Fe,at({t:0,eyeBreakdown:0}),Xe.copy(Dt.anchor.matrixWorld).invert();let Ue={},ye=[..._e,"housing"];for(let Le of ye){let Ze=new Float64Array(70).fill(1/0),Ee=new Float64Array(70).fill(-1/0),ve=Dt.layers[Le].mover;ve.updateMatrixWorld(!0),ve.traverse(qe=>{if(!qe.isMesh||qe.material===tt||qe.material===bt)return;let Mn=qe.geometry.attributes.position,vn=Xe.clone().multiply(qe.matrixWorld);for(let Rn=0;Rn<Mn.count;Rn++){let Ne=Jt().fromBufferAttribute(Mn,Rn).applyMatrix4(vn),Ye=Math.min(69,Math.floor(Math.hypot(Ne.x,Ne.y)/h/.02));Ze[Ye]=Math.min(Ze[Ye],Ne.z/h),Ee[Ye]=Math.max(Ee[Ye],Ne.z/h)}}),Ue[Le]={lo:Ze,hi:Ee}}let _n=1/0,Qe="";for(let Le=0;Le<=1.0001;Le+=.01){let Ze={housing:0};for(let Ee of _e)Ze[Ee]=Yt[Ee].d*pt(Yt[Ee],Le,{}).tr;for(let Ee=0;Ee<ye.length;Ee++)for(let ve=Ee+1;ve<ye.length;ve++){let qe=ye[Ee],Mn=ye[ve];if(!(qe==="dome"&&Mn==="lattice")&&!(Mn==="housing"&&jt(Yt.slide.w,Le)>.02))for(let vn=0;vn<70;vn++){if(!Number.isFinite(Ue[qe].lo[vn])||!Number.isFinite(Ue[Mn].hi[vn]))continue;let Rn=(Ue[qe].lo[vn]+Ze[qe]-(Ue[Mn].hi[vn]+Ze[Mn]))*h;Rn<_n&&(_n=Rn,Qe=`${qe}/${Mn} u ${Le.toFixed(2)} r ${(vn*.02).toFixed(2)}R`)}}}V.layersGap=gt(_n),V.layersWorst=Qe;let Nn=1/0;for(let Le of _e)for(let Ze=0;Ze<70;Ze++)Number.isFinite(Ue[Le].lo[Ze])&&Ze*.02>.95&&(Nn=Math.min(Nn,Ue[Le].lo[Ze]));let bn=-1/0;for(let Le=0;Le<70;Le++)Number.isFinite(Ue.housing.hi[Le])&&(bn=Math.max(bn,Ue.housing.hi[Le]));V.slideOverHousing=gt((Nn-bn)*h),at({t:0,mandible:0});let Qn=ss.map(Le=>lt(Le.clawM,2)),Wi=1/0;for(let Le of Qn[0])for(let Ze of Qn[1])Wi=Math.min(Wi,Le.distanceTo(Ze));return V.clawGap=gt(Wi),at({t:0}),V};return{group:Ot,parts:Zt,pose:at,anchors:nt,eyes:O,antennae:G,clear:Nt,tris:Pw(Ot),opts:e,audit:Kt,state:ge,materials:{armor:m,plate:y,plateV:_,rivetMat:M,graphite:S,deep:w,metal:v,chrome:T,coreMat:b,clawMat:X,beadDark:F,glowLDR:U,ringLit:ct,ringLitC:wt,ringGlow:tt,lattices:J,coreFaces:W,beads:Y,domes:Z},lit:[U,H,B,...Y],geo:{R:h,RL:Pt,face:Yn.clone(),pivot:x.clone()}}}var Fw={armor:"#ECEDED",armorLight:"#F7FAFA",armorShadow:"#B1B5B5",graphite:"#171F1F",deepBlack:"#060808",metal:"#394A4B",cyan:"#26CFE0",cyanDark:"#1395AB",cyanGlass:"#7FE2EB",cyanGlow:"#8CF7FF"},ho=1,Hr=(i,t=4)=>Math.max(t,Math.round(i*ho)),Bw=i=>i*i*(3-2*i),Yc=(i,t,e)=>Bw(De((e-i)/(t-i)));var fa=i=>typeof i[0]=="string"?i[1]:i[0],Ow={fore:{length:1.4,plan:{s:[.075,.1,.15,.2,.25,.3,.35,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.9,.95],lead:[.041,.0526,.0702,.0842,.0993,.1083,.1178,.1268,.1318,.1369,.1399,.1434,.1444,.1414,.1369,.1273,.1158,.0973,.0682],trail:[.04,.0471,.0607,.0897,.0993,.1113,.1223,.1283,.1343,.1379,.1374,.1429,.1514,.1489,.1464,.1334,.1218,.1033,.0762]},nodes:{N0:[.16,0],N1:[.285,-.004],N2:[.403,.056],N3:[.493,.129],N4:[.518,.04],N5:[.721,.113],N6:[.618,-.117],N7:[.674,0],N8:["te",.915,.012]},spar:[[.044,.036],[.1,.05],[.2,.082],[.3,.103],[.4,.12],[.493,.129],[.6,.126],[.721,.113]],radialTip:[.985,-.022],thin:[[[.735,0],[.8,.045],[.86,.11]],[[.42,.015],[.43,-.045]],[[.57,.048],[.585,-.085]],[[.45,-.07],[.46,-.14]],[[.54,-.093],[.55,-.15]],[[.25,.09],[.255,0]],[[.6,.126],[.63,.063]],[[.8,-.02],[.82,-.08]]],fine:[.98,-.01,.2,.17],membrane:{lineVar:[.3,1.04],fineK:.55}},hind:{length:1.344,plan:{s:[.075,.1,.15,.2,.25,.3,.35,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.9,.95],lead:[.072,.0945,.118,.1274,.1324,.1339,.1316,.126,.1193,.1125,.1125,.1125,.1116,.1098,.1062,.1008,.0923,.081,.0639],trail:[.088,.1155,.1442,.1558,.1618,.1637,.1609,.154,.1458,.1375,.1375,.1375,.1364,.1342,.1298,.1232,.1128,.099,.0781]},nodes:{N0:[.188,0],N1:[.32,-.002],N2:[.455,.042],N3:[.545,.1],N4:[.566,.021],N5:[.754,.083],N6:[.643,-.106],N7:[.722,-.004],N8:["te",.93,.012]},spar:[[.05,.03],[.12,.1],[.2,.122],[.3,.129],[.4,.121],[.545,.1],[.65,.094],[.754,.083]],radialTip:[.985,-.018],thin:[[[.74,-.002],[.81,.035],[.88,.085]],[[.45,.01],[.46,-.045]],[[.6,.03],[.615,-.08]],[[.47,-.07],[.48,-.125]],[[.56,-.088],[.57,-.135]],[[.27,.065],[.275,0]],[[.65,.092],[.68,.045]],[[.82,-.02],[.84,-.075]]],fine:[.98,-.008,.2,.14],membrane:{lineVar:[.3,1.07],fineK:.7}}},Xm={side:1,seed:1,detail:1,chord:null,chordScale:1,rootF:.075,capFrom:.95,cell:.028,tipCell:.008,hz:13,lead:.25,phase0:0,amp:38,feather:22,featherBias:12,sweepAmp:7,hingeScale:1,flightDihedral:5,flightSweep:0,flightIncidence:2,perchDihedral:0,quiver:1,rods:{spar:[.0084,.006],main:[.0077,.0056],brace:[.0064,.0056],cross:[.0053,.0052],lower:[.0066,.0054],radial:[.0054,.0043]},thinR:.0021,tieR:.0029,nodeR:.0143,rimR:[.006,.0043],thick:.0024};function zw(i){let t=i.wing==="hind"||i.fore===!1||i.hind===!0?"hind":"fore",e=Ow[t],n={...Xm,...e,...i};return n.which=t,n.fore=t==="fore",n.side=n.side<0?-1:1,n.length=i.length??e.length,n.plan=i.plan||e.plan,n.nodes={...e.nodes,...i.nodes||{}},n.thin=i.thin||e.thin,n.spar=i.spar||e.spar,n.radialTip=i.radialTip||e.radialTip,n.fine=i.fine||e.fine,n.rods={...Xm.rods,...i.rods||{}},n.spread={sweep:0,dihedral:0,incidence:0,...i.spread||{}},n.blur={shutter:.15,gain:1,...i.blur||{}},n.explode={layers:1,hinge:1,screws:1.2,up:1,back:1,order:[0,1],...i.explode||{}},n.colors={...Fw,...i.colors||{}},n.membrane={...e.membrane||{},...i.membrane||{}},n}function og(i,t=30){let n=(i.index?i.toNonIndexed():i).attributes.position.array,s=n.length/3,r=s/3,o=new Float64Array(r*3),a=new Float64Array(r*3);for(let f=0;f<r;f++){let x=f*9,g=n[x+3],m=n[x+4],y=n[x+5],_=n[x+6]-g,M=n[x+7]-m,S=n[x+8]-y,w=n[x]-g,v=n[x+1]-m,E=n[x+2]-y,T=M*E-S*v,b=S*w-_*E,C=_*v-M*w,F=Math.hypot(T,b,C);o[f*3]=T,o[f*3+1]=b,o[f*3+2]=C,F>0&&(a[f*3]=T/F,a[f*3+1]=b/F,a[f*3+2]=C/F)}let c=1e5,l=new Map,h=new Array(s);for(let f=0;f<s;f++){let x=`${Math.round(n[f*3]*c)},${Math.round(n[f*3+1]*c)},${Math.round(n[f*3+2]*c)}`;h[f]=x;let g=l.get(x);g?g.push(f/3|0):l.set(x,[f/3|0])}let u=Math.cos(t*Ce),d=new Float32Array(s*3);for(let f=0;f<s;f++){let x=f/3|0,g=a[x*3],m=a[x*3+1],y=a[x*3+2],_=0,M=0,S=0;for(let v of l.get(h[f]))g*a[v*3]+m*a[v*3+1]+y*a[v*3+2]>=u&&(_+=o[v*3],M+=o[v*3+1],S+=o[v*3+2]);let w=Math.hypot(_,M,S)||1;d[f*3]=_/w,d[f*3+1]=M/w,d[f*3+2]=S/w}let p=new Ge;return p.setAttribute("position",new An(new Float32Array(n),3)),p.setAttribute("normal",new An(d,3)),p}function qm(i,t,e,n){let s=e[0]-t[0],r=e[1]-t[1],o=e[2]-t[2],a=n[0]-t[0],c=n[1]-t[1],l=n[2]-t[2],h=r*l-o*c,u=o*a-s*l,d=s*c-r*a;h*h+u*u+d*d<1e-20||i.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2])}var kw=(i,t,e,n,s)=>{qm(i,t,e,n),qm(i,t,n,s)};function Hw(i,t){let e=new Ge;return e.setAttribute("position",new we(i,3)),og(e,t)}function tn(i,t=16,e=30,n=6){let s=Hr(t,n),r=[],o=c=>i.map(([l,h])=>[l*Math.cos(c),h,-l*Math.sin(c)]),a=o(0);for(let c=0;c<s;c++){let l=o((c+1)%s*(ae/s));for(let h=0;h<i.length-1;h++)kw(r,a[h],l[h],l[h+1],a[h+1]);a=l}return Hw(r,Math.max(e,360/s+5))}var bu=(i,t,e,n)=>[tn(i,t,e,n),tn(i.map(([s,r])=>[s,-r]).reverse(),t,e,n)];function Gw(i){for(let t of Object.keys(i.attributes)){let e=i.attributes[t],n=e.itemSize,s=e.array;for(let r=0;r<e.count;r+=3)for(let o=0;o<n;o++){let a=(r+1)*n+o,c=(r+2)*n+o,l=s[a];s[a]=s[c],s[c]=l}e.needsUpdate=!0}return i}function Vw(i){for(let t of["position","normal","aTan"]){let e=i.attributes[t];if(e){for(let n=0;n<e.count;n++)e.array[n*3]=-e.array[n*3];e.needsUpdate=!0}}return Gw(i)}function Ww(i){let t=i.index?i.toNonIndexed():i;t.attributes.normal||t.computeVertexNormals();let e=new Ge;return e.setAttribute("position",t.attributes.position),e.setAttribute("normal",t.attributes.normal),e}var Xw=i=>i.length===1?i[0]:si(i,!1);function Su(i){let t=Object.keys(i).filter(n=>i[n].length),e=t.map(n=>Xw(i[n].map(Ww)));return{geo:t.length===1?e[0]:si(e,!0),keys:t}}var I0=i=>(i.index?i.index.count:i.attributes.position.count)/3,Jn=(i,t,e)=>new fe().makeTranslation(i,t,e),gr=i=>new fe().makeRotationX(i),Ym=i=>new fe().makeRotationY(i),qw=i=>new fe().makeRotationZ(i),Gi=(...i)=>i.reduce((t,e)=>t.multiply(e),new fe),pr=()=>qw(-Math.PI/2),Ws=()=>gr(Math.PI/2),yn=(i,t)=>i.applyMatrix4(t);function mr(i,t,e=0,n=8){let s=new Ar(i,{depth:Math.max(1e-4,t-2*e),bevelEnabled:e>0,bevelThickness:e,bevelSize:e*.9,bevelSegments:e>0?2:0,curveSegments:Hr(n,3)});return s.translate(0,0,-(t-2*e)/2),og(s,34)}function R0(i,t,e,n,s){let r=new Ri;return r.moveTo(i+s,t),r.lineTo(e-s,t),r.absarc(e-s,t+s,s,-Math.PI/2,0,!1),r.lineTo(e,n-s),r.absarc(e-s,n-s,s,0,Math.PI/2,!1),r.lineTo(i+s,n),r.absarc(i+s,n-s,s,Math.PI/2,Math.PI,!1),r.lineTo(i,t+s),r.absarc(i+s,t+s,s,Math.PI,1.5*Math.PI,!1),r}var qc=(i,t,e)=>{let n=new as;return n.absarc(i,t,e,0,ae,!0),n};function Yw(i,t,e){let n=new Ri;return n.moveTo(i,-e),n.lineTo(t,-e),n.absarc(t,0,e,-Math.PI/2,Math.PI/2,!1),n.lineTo(i,e),n.absarc(i,0,e,Math.PI/2,1.5*Math.PI,!1),n}function Zm(i,t,{a0:e=0,a1:n=ae,ri:s=0,hub:r=0}={}){let o=n-e>=ae-1e-6,a=i+t,c=i-1.25*t,l=t/i,h=Math.max(1,Math.round((n-e)/(Math.PI*l))),u=(n-e)/h,d=[];for(let f=0;f<h;f++){let x=e+f*u;d.push([c,x],[c,x+.18*u],[a,x+.32*u],[a,x+.62*u],[c,x+.78*u])}o||d.push([c,n]);let p=new Ri;if(d.forEach(([f,x],g)=>{let m=f*Math.cos(x),y=f*Math.sin(x);g===0?p.moveTo(m,y):p.lineTo(m,y)}),!o)for(let x=0;x<=10;x++){let g=n-x/10*(n-e);p.lineTo(s*Math.cos(g),s*Math.sin(g))}return p.closePath(),r>0&&p.holes.push(qc(0,0,r)),p}function C0(i,t){return[tn([[i*1.25,0],[i*1.25,t*.18],[i*1.02,t*.24]],12,40),tn([[i,t*.2],[i,t*.82],[i*.82,t],[0,t*1.06]],6,40,6)]}var Zw=(i,t)=>tn([[i,0],[i*.96,t*.45],[i*.7,t*.88],[0,t]],10,50),Gr=class{constructor(t){this.pts=t,this.cum=[0];for(let e=1;e<t.length;e++)this.cum.push(this.cum[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.L=this.cum[this.cum.length-1]}at(t){let e=this.cum;t=De(t,0,this.L);let n=0,s=e.length-1;for(;s-n>1;){let c=n+s>>1;e[c]<=t?n=c:s=c}let r=e[s]>e[n]?(t-e[n])/(e[s]-e[n]):0,o=this.pts[n],a=this.pts[s];return[Qt(o[0],a[0],r),Qt(o[1],a[1],r)]}atF(t){return this.at(t*this.L)}tan(t){let e=Math.min(.001,this.L*.001),n=this.at(Math.max(0,t-e)),s=this.at(Math.min(this.L,t+e)),r=Math.hypot(s[0]-n[0],s[1]-n[1])||1;return[(s[0]-n[0])/r,(s[1]-n[1])/r]}project(t){let e=1/0,n=0;for(let s=1;s<this.pts.length;s++){let r=this.pts[s-1],o=this.pts[s],a=o[0]-r[0],c=o[1]-r[1],l=a*a+c*c||1e-12,h=De(((t[0]-r[0])*a+(t[1]-r[1])*c)/l),u=Math.hypot(r[0]+h*a-t[0],r[1]+h*c-t[1]);u<e&&(e=u,n=this.cum[s-1]+h*(this.cum[s]-this.cum[s-1]))}return{s:n,d:e}}};function pa(i,t,e,n,{s0:s=0,s1:r=i.L,caps:o=!0,attr:a=null,at:c=null,y:l=0,tangent:h=!1}={}){let u=r-s,d=c?c.length-1:Math.max(2,Math.ceil(u/n)),p=[],f=[];for(let S=0;S<=d;S++){let w=c?c[S]:s+S/d*u,[v,E]=i.at(w),[T,b]=i.tan(w),[C,F]=t(w),X=[];for(let U=0;U<e;U++){let H=U/e*ae,z=Math.cos(H),B=Math.sin(H),J=z/C*b,W=B/F,Y=-(z/C)*T,Z=Math.hypot(J,W,Y);X.push([v+C*z*b,l+F*B,E-C*z*T,J/Z,W/Z,Y/Z])}p.push({r:X,c:[v,l,E],t:[T,0,b]}),a&&f.push(a(w))}let x=[],g=[],m=[],y=[],_=(S,w,v)=>{x.push(S[0],S[1],S[2]),g.push(S[3],S[4],S[5]),a&&m.push(w),h&&y.push(p[v].t[0],0,p[v].t[2])};for(let S=0;S<d;S++){let w=p[S].r,v=p[S+1].r;for(let E=0;E<e;E++){let T=(E+1)%e;_(w[E],f[S],S),_(w[T],f[S],S),_(v[T],f[S+1],S+1),_(w[E],f[S],S),_(v[T],f[S+1],S+1),_(v[E],f[S+1],S+1)}}if(o)for(let[S,w]of[[0,-1],[d,1]]){let{r:v,c:E,t:T}=p[S],b=[E[0],E[1],E[2],T[0]*w,0,T[2]*w];for(let C=0;C<e;C++){let F=(C+1)%e,X=v[C],U=v[F],H=[X[0],X[1],X[2],b[3],b[4],b[5]],z=[U[0],U[1],U[2],b[3],b[4],b[5]];w<0?(_(b,f[S],S),_(z,f[S],S),_(H,f[S],S)):(_(b,f[S],S),_(H,f[S],S),_(z,f[S],S))}}let M=new Ge;return M.setAttribute("position",new we(x,3)),M.setAttribute("normal",new we(g,3)),a&&M.setAttribute("aGlow",new we(m,1)),h&&M.setAttribute("aTan",new we(y,3)),M}function ag(i,t,e,n,s,r){let o=De(t-e/2,0,i.L),a=De(t+e/2,0,i.L);return pa(i,()=>[n,s],r,e,{s0:o,s1:a,caps:!0})}function $m(i,t){let e=i.length,n=[];for(let r=0;r<e-1;r++)n.push((t[r+1]-t[r])/(i[r+1]-i[r]));let s=new Array(e);s[0]=n[0],s[e-1]=n[e-2];for(let r=1;r<e-1;r++)s[r]=n[r-1]*n[r]<=0?0:(n[r-1]+n[r])/2;for(let r=0;r<e-1;r++){if(n[r]===0){s[r]=0,s[r+1]=0;continue}let o=s[r]/n[r],a=s[r+1]/n[r],c=o*o+a*a;if(c>9){let l=3/Math.sqrt(c);s[r]=l*o*n[r],s[r+1]=l*a*n[r]}}return r=>{if(r<=i[0])return t[0];if(r>=i[e-1])return t[e-1];let o=0;for(;o<e-2&&r>i[o+1];)o++;let a=i[o+1]-i[o],c=(r-i[o])/a,l=c*c,h=l*c;return(2*h-3*l+1)*t[o]+(h-2*l+c)*a*s[o]+(-2*h+3*l)*t[o+1]+(h-l)*a*s[o+1]}}function $w(i){let t=i.length,e=t/1.6,n=i.plan,s=$m(n.s,n.lead),r=$m(n.s,n.trail),o=Math.max(...n.s.map((T,b)=>n.lead[b]+n.trail[b])),a=i.chord?i.chord/(o*t):i.chordScale,c=T=>T*t,l=T=>T*t*a,h=.0115*e,u=i.rootF,d=i.capFrom,p=[];for(let T=u;T<d-1e-6;T+=.005)p.push(T);p.push(d);let f=(T,b)=>(T(b+.001)-T(b-.001))/.002,x=.35*(s(d)-r(d)),g=(T,b,C)=>{let F=1-d,X=Math.abs(T-x),U=[1.5*F,1.5*F*b],H=[0,-C*1.5*X],z=[];for(let B=1;B<=40;B++){let J=B/40,W=J*J,Y=W*J,Z=2*Y-3*W+1,ct=Y-2*W+J,wt=-2*Y+3*W,tt=Y-W;z.push([c(Z*d+ct*U[0]+wt*1+tt*H[0]),l(Z*T+ct*U[1]+wt*x+tt*H[1])])}return z},m=(T,b)=>{let C=c(u),F=Math.abs(T)-h,X=.7*F,U=[];for(let H=0;H<=10;H++){let z=Math.PI-H/10*(Math.PI/2);U.push([C+X*Math.cos(z),b*(h+F*Math.sin(z))])}return U},y=[...m(l(s(u)),1),...p.slice(1).map(T=>[c(T),l(s(T))]),...g(s(d),f(s,d),1)],_=[...m(-l(r(u)),-1),...p.slice(1).map(T=>[c(T),-l(r(T))]),...g(-r(d),-f(r,d),-1)];y[y.length-1]=[c(1),l(x)],_[_.length-1]=[c(1),l(x)];let M=[...y,..._.slice(0,-1).reverse()],S=T=>T/t,w=(T,b)=>{if(b<=T[0][0]||b>=T[T.length-1][0])return null;let C=0,F=T.length-1;for(;F-C>1;){let H=C+F>>1;T[H][0]<=b?C=H:F=H}let X=T[C],U=T[F];return Qt(X[1],U[1],(b-X[0])/(U[0]-X[0]||1))};return{k:e,L:t,Lsil:t,kc:a,chordMax:o,S:c,C:l,cLE:T=>T<=d?l(s(Math.max(T,n.s[0]))):w(y,Math.min(c(T),c(1)-1e-6))??l(x),cTE:T=>T<=d?-l(r(Math.max(T,n.s[0]))):w(_,Math.min(c(T),c(1)-1e-6))??l(x),fOf:S,uOf:S,rStalk:h,upper:y,lower:_,poly:M,chainAt:w,vA:x,sApex:c(1),sRoot:c(u),sClose:y[0][0],rim:new Gr([...y,..._.slice(0,-1).reverse()])}}function lo(i,t){let e=i.pts,n=null;for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=Math.min(r[0],o[0]),c=Math.max(r[0],o[0]);if(t<a-1e-9||t>c+1e-9)continue;let l=c>a?(t-r[0])/(o[0]-r[0]):0;return Qt(r[1],o[1],l)}return n}function Kw(i,t=12){let e=[i[0].map((s,r)=>2*s-i[1][r]),...i,i[i.length-1].map((s,r)=>2*s-i[i.length-2][r])],n=[i[0]];for(let s=1;s<e.length-2;s++){let r=e[s-1],o=e[s],a=e[s+1],c=e[s+2],l=(p,f)=>Math.pow(Math.hypot(f[0]-p[0],f[1]-p[1]),.5)||1e-6,h=l(r,o),u=h+l(o,a),d=u+l(a,c);for(let p=1;p<=t;p++){let f=h+(u-h)*p/t,x=(S,w,v,E)=>S.map((T,b)=>((E-f)*T+(f-v)*w[b])/(E-v)),g=x(r,o,0,h),m=x(o,a,h,u),y=x(a,c,u,d),_=x(g,m,0,u),M=x(m,y,h,d);n.push(x(_,M,h,u))}}return n}function jw(i,t){let{S:e,C:n,cLE:s,cTE:r}=t,o=t.L,a=v=>v[0]==="le"?[e(v[1]),s(v[1])-n(v[2]??0)]:v[0]==="te"?[e(v[1]),r(v[1])+n(v[2]??0)]:[e(v[0]),n(v[1])],c={};for(let[v,E]of Object.entries(i.nodes))c[v]=a(E);let l=Kw(i.spar.map(a),10).map(([v,E])=>[v,Math.min(E,(s(t.fOf(v))??E)-.3*i.rimR[1]*o)]),h=new Gr(l),u=l[0],d=(v,E=[])=>{let T=[v[0]];for(let b=1;b<v.length;b++){let C=v[b-1],F=v[b],X=F[0]-C[0],U=F[1]-C[1],H=Math.hypot(X,U)||1e-9,z=(E[b-1]||0)*H,B=[(C[0]+F[0])/2-U/H*z,(C[1]+F[1])/2+X/H*z],J=Math.max(4,Math.ceil(H/(.006*o)));for(let W=1;W<=J;W++){let Y=W/J,Z=1-Y;T.push([Z*Z*C[0]+2*Z*Y*B[0]+Y*Y*F[0],Z*Z*C[1]+2*Z*Y*B[1]+Y*Y*F[1]])}}return new Gr(T)},p=v=>{let{s:E}=t.rim.project(v);return d([v,t.rim.at(E)])},f=i.rods,x=t.rim.at(t.rim.project(a(i.radialTip)).s),g=[{id:"spar",name:"LEADING EDGE SPAR",path:h,r:f.spar,cutTo:c.N3[0]},{id:"main",name:"MAIN VEIN",path:d([c.N0,c.N1,c.N4,c.N5],[0,.015,-.02]),r:f.main},{id:"brace",name:"BRACE",path:d([c.N1,c.N2,c.N3],[.01,-.01]),r:f.brace},{id:"cross",name:"CROSS LINK",path:d([c.N2,c.N4],[.03]),r:f.cross},{id:"lower",name:"LOWER VEIN",path:d([c.N0,c.N6],[-.04]),r:f.lower},{id:"radial",name:"RADIAL VEIN",path:d([c.N4,c.N7,x],[.02,.01]),r:f.radial},{id:"radial2",name:"TIP VEIN",path:d([c.N7,c.N8],[.025]),r:f.radial}];for(let v of g)v.rad=E=>Qt(v.r[0],v.r[1],Math.pow(De(E/v.path.L),.85))*o;let m=[p(c.N5),p(c.N6),p(c.N8)],y=[...g.map(v=>v.path),t.rim],_=v=>{let E=null;for(let T of y){let{s:b,d:C}=T.project(v);(!E||C<E.d)&&(E={d:C,p:T.at(b)})}return E&&E.d<.06*o?E.p:v},M=i.thin.map(v=>{let E=v.map(a);return E[0]=_(E[0]),E[E.length-1]=_(E[E.length-1]),d(E,E.map(()=>.012))}),S=i.nodeR*o,w=[...["N1","N2","N3","N4","N5","N6"].map(v=>({id:v,p:c[v],r:S})),{id:"N7",p:c.N7,r:.8*S},{id:"N8",p:c.N8,r:.72*S}];return{rods:g,ties:m,thin:M,nodes:w,N:c,yoke:u,sparPath:h,tip:x,k:t.k}}function cg(i,t,e,n,s,r){let o=s-e,a=r-n,c=o*o+a*a||1e-12,l=De(((i-e)*o+(t-n)*a)/c);return[Math.hypot(e+l*o-i,n+l*a-t),l]}function Jw(i,t,e){let n=t.Lsil,s=.0021*n,r=.03*n,o=t.sClose-r,a=t.sApex+r,c=1/0,l=-1/0;for(let yt of t.poly)c=Math.min(c,yt[1]),l=Math.max(l,yt[1]);c-=r,l+=r;let h=Math.ceil((a-o)/s)+1,u=Math.ceil((l-c)/s)+1,d=.035*n,p=Math.ceil((a-o)/d)+1,f=Math.ceil((l-c)/d)+1,x=[],g=(yt,ut,Rt,Vt,gt,Pt,O)=>x.push([yt,ut,Rt,Vt,gt,Pt,O]);for(let yt=0;yt<t.poly.length;yt++){let ut=t.poly[yt],Rt=t.poly[(yt+1)%t.poly.length];g(ut[0],ut[1],Rt[0],Rt[1],0,0,0)}let m=Math.max(1.3*s,i.tieR*n);for(let yt of e.rods){let ut=yt.path;for(let Rt=1;Rt<ut.pts.length;Rt++)yt.cutTo!==void 0&&ut.pts[Rt-1][0]>t.S(yt.cutTo)||g(ut.pts[Rt-1][0],ut.pts[Rt-1][1],ut.pts[Rt][0],ut.pts[Rt][1],yt.rad(ut.cum[Rt-1]),yt.rad(ut.cum[Rt]),1)}for(let yt of e.ties)for(let ut=1;ut<yt.pts.length;ut++)g(yt.pts[ut-1][0],yt.pts[ut-1][1],yt.pts[ut][0],yt.pts[ut][1],m,m,1);for(let yt of e.nodes)g(yt.p[0],yt.p[1],yt.p[0]+1e-6,yt.p[1],.95*yt.r,.95*yt.r,1);let y=e.N.N0;g(0,0,y[0],y[1],t.rStalk,t.rStalk,1),g(y[0]-.028*t.k,y[1],y[0]+.018*t.k,y[1],.022*t.k,.022*t.k,1);let _=new Array(p*f),M=.02*n;x.forEach((yt,ut)=>{var $;let Rt=Math.max(yt[4],yt[5])+M,Vt=Math.max(0,Math.floor((Math.min(yt[0],yt[2])-Rt-o)/d)),gt=Math.min(p-1,Math.floor((Math.max(yt[0],yt[2])+Rt-o)/d)),Pt=Math.max(0,Math.floor((Math.min(yt[1],yt[3])-Rt-c)/d)),O=Math.min(f-1,Math.floor((Math.max(yt[1],yt[3])+Rt-c)/d));for(let ot=Pt;ot<=O;ot++)for(let Et=Vt;Et<=gt;Et++)(_[$=ot*p+Et]??(_[$]=[])).push(ut)});let S=.95*i.rimR[1]*n,w=1,v=e.rods.find(yt=>yt.id==="spar"),E=t.S(v.cutTo),T=e.sparPath.pts[0][0],b=w*v.r[0]*n,C=M,F=new Float32Array(h*u),X=new Float32Array(h*u),U=new Float32Array(h*u);for(let yt=0;yt<u;yt++){let ut=c+yt*s;for(let Rt=0;Rt<h;Rt++){let Vt=o+Rt*s,gt=t.chainAt(t.upper,Vt),Pt=t.chainAt(t.lower,Vt),O=gt!==null&&Pt!==null&&ut<gt&&ut>Pt,$=_[Math.min(f-1,Math.floor((ut-c)/d))*p+Math.min(p-1,Math.floor((Vt-o)/d))],ot=C,Et=C;if($)for(let $t of $){let le=x[$t],[q,be]=cg(Vt,ut,le[0],le[1],le[2],le[3]);le[6]===0?ot=Math.min(ot,q):Et=Math.min(Et,q-w*Qt(le[4],le[5],be))}let Lt=O?ot:-ot;X[yt*h+Rt]=Lt,U[yt*h+Rt]=Et;let Ht=Math.min(Lt-S,Et);if(Vt<=E&&Vt>=T){let $t=lo(e.sparPath,Vt);$t!==null&&(Ht=Math.min(Ht,$t-b-ut))}F[yt*h+Rt]=Ht}}let H=nb(F,h,u,o,c,s).map(yt=>eb(jm(jm(yt)),28e-5*n)).filter(yt=>Math.abs(Km(yt))>6e-4*n*n),z=e.N,B=(...yt)=>[yt.reduce((ut,Rt)=>ut+Rt[0],0)/yt.length,yt.reduce((ut,Rt)=>ut+Rt[1],0)/yt.length],J=yt=>e.rods.find(ut=>ut.id===yt).path,W=(yt,ut,Rt)=>{let Vt=t.S(yt);return[Vt,(ut(Vt)+Rt(Vt))/2]},Y=(z.N0[0]+z.N1[0])/(2*t.L)+.02,Z=(z.N0[0]+z.N6[0])/(2*t.L),ct=.87,wt=[{id:"A",name:"PANEL ROOT LEADING",p:W(Y,()=>t.rStalk,yt=>lo(e.sparPath,yt))},{id:"E",name:"PANEL BRACE",p:B(z.N1,z.N2,z.N4)},{id:"B",name:"PANEL OUTER LEADING",p:B(z.N2,z.N3,z.N5,z.N4)},{id:"C",name:"PANEL MIDDLE",p:B(z.N1,z.N4,z.N7,z.N6)},{id:"D",name:"PANEL TRAILING",p:W(Z,yt=>t.cTE(t.fOf(yt)),yt=>lo(J("lower"),yt))},{id:"U",name:"PANEL TIP UPPER",p:W(ct,yt=>lo(J("radial"),yt),yt=>t.cLE(t.fOf(yt)))},{id:"L",name:"PANEL TIP LOWER",p:W(ct,yt=>lo(J("radial2"),yt)??t.cTE(t.fOf(yt)),yt=>lo(J("radial"),yt))},{id:"W",name:"PANEL LEADING WEDGE",p:W(fa(i.nodes.N5)-.02,yt=>lo(e.sparPath,yt)??t.cLE(t.fOf(yt)),yt=>t.cLE(t.fOf(yt)))}],tt=[];for(let yt of H){let ut=wt.find(gt=>tb(gt.p,yt)),Rt=Km(yt),Vt=Qw(yt);tt.push({id:ut?ut.id:`X${tt.length}`,name:ut?ut.name:`PANEL ${tt.length+1}`,loop:Rt>0?yt:yt.slice().reverse(),area:Math.abs(Rt)/2,centroid:Vt})}let bt=["A","E","B","W","D","C","U","L"];tt.sort((yt,ut)=>bt.indexOf(yt.id)+99*(bt.indexOf(yt.id)<0)-(bt.indexOf(ut.id)+99*(bt.indexOf(ut.id)<0)));let Ot=.06*n,Zt=new Uint8Array(h*u*2);for(let yt=0;yt<h*u;yt++)Zt[2*yt]=Math.round(255*De(X[yt]/Ot)),Zt[2*yt+1]=Math.round(255*De(U[yt]/Ot));let Nt=new Ms(Zt,h,u,zs,ii);Nt.magFilter=ei,Nt.minFilter=ei,Nt.unpackAlignment=1,Nt.needsUpdate=!0;let _t=new xn(o-s/2,c-s/2,1/(h*s),1/(u*s));return{panels:tt,tex:Nt,box:_t,dMax:Ot,grid:{nx:h,ny:u,dx:s}}}var Km=i=>{let t=0;for(let e=0,n=i.length-1;e<i.length;n=e++)t+=(i[n][0]-i[e][0])*(i[n][1]+i[e][1]);return t};function Qw(i){let t=0,e=0,n=0;for(let s=0,r=i.length-1;s<i.length;r=s++){let o=i[r][0]*i[s][1]-i[s][0]*i[r][1];t+=o,e+=(i[r][0]+i[s][0])*o,n+=(i[r][1]+i[s][1])*o}return t?[e/(3*t),n/(3*t)]:i[0]}function tb(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){let r=t[n],o=t[s];r[1]>i[1]!=o[1]>i[1]&&i[0]<(o[0]-r[0])*(i[1]-r[1])/(o[1]-r[1])+r[0]&&(e=!e)}return e}function jm(i){let t=[];for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t.push([.75*n[0]+.25*s[0],.75*n[1]+.25*s[1]],[.25*n[0]+.75*s[0],.25*n[1]+.75*s[1]])}return t}function eb(i,t){if(i.length<8)return i;let e=0,n=0;for(let a=1;a<i.length;a++){let c=Math.hypot(i[a][0]-i[0][0],i[a][1]-i[0][1]);c>e&&(e=c,n=a)}let s=a=>{let c=new Uint8Array(a.length);c[0]=c[a.length-1]=1;let l=[[0,a.length-1]];for(;l.length;){let[h,u]=l.pop(),d=0,p=-1;for(let f=h+1;f<u;f++){let[x]=cg(a[f][0],a[f][1],a[h][0],a[h][1],a[u][0],a[u][1]);x>d&&(d=x,p=f)}d>t&&(c[p]=1,l.push([h,p],[p,u]))}return a.filter((h,u)=>c[u])},r=s(i.slice(0,n+1)),o=s([...i.slice(n),i[0]]);return[...r.slice(0,-1),...o.slice(0,-1)]}function nb(i,t,e,n,s,r){let o=(g,m)=>m*t+g,a=(g,m)=>t*e+m*t+g,c=new Map,l=(g,m,y,_,M)=>{if(!c.has(g)){let S=i[y*t+m],w=i[M*t+_],v=S/(S-w);c.set(g,[n+(m+(_-m)*v)*r,s+(y+(M-y)*v)*r])}return g},h=[],u=[],d={1:[[3,0]],2:[[0,1]],3:[[3,1]],4:[[1,2]],6:[[0,2]],7:[[3,2]],8:[[2,3]],9:[[0,2]],11:[[1,2]],12:[[1,3]],13:[[0,1]],14:[[3,0]]};for(let g=0;g<e-1;g++)for(let m=0;m<t-1;m++){let y=i[g*t+m],_=i[g*t+m+1],M=i[(g+1)*t+m+1],S=i[(g+1)*t+m],w=(y>0?1:0)|(_>0?2:0)|(M>0?4:0)|(S>0?8:0);if(w===0||w===15)continue;let v=[()=>l(o(m,g),m,g,m+1,g),()=>l(a(m+1,g),m+1,g,m+1,g+1),()=>l(o(m,g+1),m,g+1,m+1,g+1),()=>l(a(m,g),m,g,m,g+1)],E=d[w];w===5&&(E=(y+_+M+S)/4>0?[[0,1],[2,3]]:[[3,0],[1,2]]),w===10&&(E=(y+_+M+S)/4>0?[[3,0],[1,2]]:[[0,1],[2,3]]);for(let[T,b]of E)h.push(v[T]()),u.push(v[b]())}let p=new Map;for(let g=0;g<h.length;g++)for(let m of[h[g],u[g]]){let y=p.get(m);y?y.push(g):p.set(m,[g])}let f=new Uint8Array(h.length),x=[];for(let g=0;g<h.length;g++){if(f[g])continue;let m=[],y=g,_=h[g],M=_;for(let S=0;S<h.length+2&&(f[y]=1,m.push(c.get(_)),_=h[y]===_?u[y]:h[y],_!==M);S++){let v=p.get(_).find(E=>!f[E]);if(v===void 0)break;y=v}m.length>6&&x.push(m)}return x}function ib(i,t,e,n){let s=i.map(([g,m])=>new Bt(g,m)),r=xi.triangulateShape(s,[]),o=[],a=[],c=[],l=[],h=(g,m,y,_,M,S,w)=>{o.push(g,m,y),a.push(_,M,S),c.push(g,y),l.push(e,n,w)},u=t/2;for(let[g,m,y]of r){let _=i[g],M=i[m],S=i[y],v=(M[1]-_[1])*(S[0]-_[0])-(M[0]-_[0])*(S[1]-_[1])>0?[_,M,S]:[_,S,M];for(let E of v)h(E[0],u,E[1],0,1,0,0);for(let E of[v[0],v[2],v[1]])h(E[0],-u,E[1],0,-1,0,0)}let d=i.length,p=[];for(let g=0;g<d;g++){let m=i[g],y=i[(g+1)%d],_=Math.hypot(y[0]-m[0],y[1]-m[1])||1;p.push([(y[1]-m[1])/_,-(y[0]-m[0])/_])}let f=i.map((g,m)=>{let y=p[(m-1+d)%d],_=p[m],M=y[0]+_[0],S=y[1]+_[1],w=Math.hypot(M,S)||1;return[M/w,S/w]});for(let g=0;g<d;g++){let m=(g+1)%d,y=i[g],_=i[m],M=[y[0],-u,y[1],f[g][0],0,f[g][1]],S=[y[0],u,y[1],f[g][0],0,f[g][1]],w=[_[0],-u,_[1],f[m][0],0,f[m][1]],v=[_[0],u,_[1],f[m][0],0,f[m][1]];for(let E of[M,v,w,M,S,v])h(E[0],E[1],E[2],E[3],E[4],E[5],1)}let x=new Ge;return x.setAttribute("position",new we(o,3)),x.setAttribute("normal",new we(a,3)),x.setAttribute("aWing",new we(c,2)),x.setAttribute("aMem",new we(l,3)),sb(x),x}function sb(i){let t=i.attributes.position.array,e=i.attributes.normal.array,n=i.attributes.aMem.array,s=(r,o,a)=>{for(let c=0;c<o;c++){let l=(a+1)*o+c,h=(a+2)*o+c,u=r[l];r[l]=r[h],r[h]=u}};for(let r=0;r<t.length/3;r+=3){if(n[r*3+2]<.5)continue;let o=r*3,a=t[o+3]-t[o],c=t[o+4]-t[o+1],l=t[o+5]-t[o+2],h=t[o+6]-t[o],u=t[o+7]-t[o+1],d=t[o+8]-t[o+2],p=c*d-l*u,f=a*u-c*h;if(p*e[o]+f*e[o+2]<0)for(let[x,g]of[["position",3],["normal",3],["aWing",2],["aMem",3]])s(i.attributes[x].array,g,r)}}function rb(i,t,e){let n=t.rim,s=t.Lsil,r=new Gr(t.upper).L,o=fa(i.nodes.N5),a=fa(i.nodes.N6),c=u=>{let[d]=n.at(u),p=t.uOf(d);return u<=r?Yc(o-.16,o+.01,p):Yc(a-.16,a+.01,p)},l=u=>{let d=c(u),p=Qt(i.rimR[1],i.rimR[0],d)*s,f=1-.18*Math.exp(-(((u-r)/(.03*s))**2));return[p*f,p*f]},h=[0];for(;h[h.length-1]<n.L;){let u=h[h.length-1],d=.3+.7*Yc(0,.08*s,Math.abs(u-r));h.push(Math.min(n.L,u+.0075*s/ho*d))}return pa(n,l,Hr(12,6),.01,{attr:c,at:h,tangent:!0})}function ob(i,t,e,n){let s=Hr(10,6),r=u=>{let d=e.rad(u);return[d,.86*d]},o=e.path.L,a={spar:[pa(e.path,r,s,.012/ho)],chrome:[],glow:[]},c=(u,d)=>{let p=e.path.at(u);return n.every(([f,x,g])=>Math.hypot(p[0]-f,p[1]-x)>g+d)},l=.011*t.Lsil,h=.17*t.Lsil;for(let u=.09*t.Lsil;u<o-.04*t.Lsil;u+=h){if(!c(u,.03*t.Lsil))continue;let[d,p]=r(u);a.chrome.push(ag(e.path,u,l,d*1.32,p*1.32,s))}return a}function ab(i,t,e,n){let r={graphite:[],chrome:[],black:[],glow:[]};r.graphite.push(tn([[e,-.5*n],[e,.5*n]],16,40)),r.graphite.push(...bu([[e,.5*n],[.93*e,.68*n]],16,30)),r.chrome.push(...bu([[.93*e,.68*n],[.86*e,.96*n],[.72*e,n],[.61*e,.8*n]],16,70)),r.black.push(...bu([[.61*e,.8*n],[.6*e,.68*n],[.44*e,.68*n]],16,30)),r.glow.push(...bu([[.44*e,.68*n],[.3*e,.78*n],[0,.82*n]],16,60));for(let o in r)r[o]=r[o].map(a=>a.translate(i,0,t));return r}function cb(i,t,e){let n=i.hingeScale,s=.012*n,r=.04*n,o=.052*n,a=.046*n,c=-.075*n,l=.0085*n,h=.01*n,u=a+.004*n+h/2,d=i.fore?1:-1,p=d*(u+h/2+.008*n),f=.042*n,x=.0036*n,g=.018*n,m=[-.125*n,-.105*n,0],y=[0,-.1*n,0],_=.17*n,M=.062*n,S=s-.054*n,w=[],v=T=>(w.push(T),T);{let T={graphite:[],armor:[],rivet:[]},b=u+h/2+.004*n;T.graphite.push(yn(mr(R0(-.155*n,-b,-.1*n,b,.008*n),.06*n,.004*n),Gi(Jn(0,-.045*n,0),gr(Math.PI/2))));for(let F of[1,-1]){let X=new Ri;X.moveTo(-.12*n,-.07*n),X.lineTo(-.02*n,-.024*n),X.absarc(0,0,.024*n,-Math.PI/2-.3,Math.PI/2,!1),X.lineTo(-.12*n,-.02*n),X.lineTo(-.12*n,-.07*n),X.holes.push(qc(0,0,l*1.05)),T.graphite.push(yn(mr(X,h,.0025*n,10),Jn(0,0,F*u)))}T.armor.push(yn(mr(R0(-.16*n,-(b+.004*n),-.095*n,b+.004*n,.014*n),.01*n,.003*n),Gi(Jn(0,-.01*n,0),gr(Math.PI/2))));for(let F of[1,-1])T.rivet.push(yn(Zw(.0045*n,.004*n),Jn(-.128*n,-.005*n,F*.042*n)));let C=new Ri;C.moveTo(-.15*n,-.074*n),C.lineTo(-.11*n,-.074*n),C.lineTo(m[0]+.014*n,m[1]),C.absarc(m[0],m[1],.014*n,0,-Math.PI,!0),C.lineTo(-.15*n,-.074*n),C.holes.push(qc(m[0],m[1],.004*n));for(let F of[1,-1])T.graphite.push(yn(mr(C,.006*n,.0015*n),Jn(0,0,F*.0145*n)));v({name:"HINGE FORK",body:"mount",geo:T,dir:[-1,-.3,0],dist:.5,bd:{id:"hinge",win:[.78,1],off:[.05*n,.12*n,d*.06*n],spin:[0,0,1,-.25]}})}{let T={chrome:[]},b=u+h/2+.011*n;T.chrome.push(yn(tn([[0,-b],[l,-b+.002*n],[l,b-.002*n],[0,b]],12,40),Ws()));for(let C of[1,-1]){let F=tn([[l*1.75,0],[l*1.75,.006*n],[l*1.2,.0075*n],[0,.0075*n]],6,40,6);T.chrome.push(yn(F,Gi(Jn(0,0,C*(u+h/2)),gr(C*Math.PI/2))))}v({name:"PIVOT PIN",body:"mount",geo:T,dir:[0,0,d],dist:.5,bd:{id:"hinge",win:[.62,.84],off:[0,.02*n,d*.45*n],spin:[0,0,1,Math.PI]}})}{let T={graphite:[],chrome:[]};T.graphite.push(mr(Zm(g,x,{hub:.003*n}),.007*n,7e-4*n)),T.chrome.push(yn(tn([[0,-.006*n],[.004*n,-.006*n],[.004*n,.012*n],[0,.012*n]],10,40),d>0?Gi(gr(Math.PI),Ws()):Ws())),v({name:"PINION",body:"mount",geo:T,at:[-(f+g),0,p],live:"pinion",dir:[0,0,d],dist:.5,bd:{id:"hinge",win:[.54,.8],off:[0,.3*n,d*.14*n],spin:[0,0,1,3]}})}{let T={metal:[],chrome:[],glow:[]},b=.011*n;T.metal.push(yn(tn([[0,.006*n],[b*.9,.006*n],[b,.01*n],[b,_-.006*n],[b*.8,_]],14,40),pr()));for(let C of[.05*n,.1*n])T.chrome.push(yn(tn([[b*1.01,C-.004*n],[b*1.12,C-.002*n],[b*1.12,C+.002*n],[b*1.01,C+.004*n]],14,40),pr()));T.glow.push(yn(tn([[b*1.005,_-.022*n],[b*1.07,_-.02*n],[b*1.07,_-.012*n],[b*1.005,_-.01*n]],14,40),pr())),T.chrome.push(yn(tn([[b*.8,_],[.0062*n,_+.002*n],[0,_+.002*n]],14,40),pr())),T.metal.push(yn(tn([[.004*n,-.007*n],[.011*n,-.007*n],[.011*n,.007*n],[.004*n,.007*n]],14,40),Ws())),T.chrome.push(yn(tn([[0,-.022*n],[.0038*n,-.022*n],[.0038*n,.022*n],[0,.022*n]],8,40),Ws())),v({name:"PISTON CYLINDER",body:"mount",geo:T,at:m,live:"cyl",dir:[-.4,-1,0],dist:.5,bd:{id:"hinge",win:[.74,.96],off:[-.02*n,.28*n,-d*.04*n],spin:[0,0,1,.5]}})}{let T={chrome:[],metal:[]},b=.005*n;T.chrome.push(yn(tn([[0,0],[b,0],[b,M-.006*n],[0,M-.006*n]],10,40),pr())),T.metal.push(yn(tn([[.0035*n,-.006*n],[.009*n,-.006*n],[.009*n,.006*n],[.0035*n,.006*n]],12,40),Gi(Jn(M,0,0),Ws()))),T.chrome.push(yn(tn([[0,-.012*n],[.0033*n,-.012*n],[.0033*n,.012*n],[0,.012*n]],8,40),Gi(Jn(M,0,0),Ws()))),v({name:"PISTON ROD",body:"mount",geo:T,at:m,live:"rod",dir:[.3,-1,0],dist:.5,bd:{id:"hinge",win:[.7,.9],off:[.06*n,.4*n,d*.06*n],spin:[0,0,1,-.4]}})}{let T={chrome:[]};for(let b of[1,-1])for(let[C,F]of[[-.1*n,-.05*n],[-.075*n,-.038*n]])for(let X of C0(.004*n,.004*n))T.chrome.push(yn(X,Gi(Jn(C,F,b*(u+h/2)),gr(b*Math.PI/2),Ym(.3))));v({name:"FORK SCREWS",body:"mount",geo:T,count:4,dir:[0,1,0],dist:.4,bd:{id:"screws",off:[0,.8*n,-.144*n],spin:[0,1,0,4*Math.PI]}})}{let T={graphite:[],chrome:[],glow:[]};T.graphite.push(tn([[.95*a,c],[a,c+.008*n],[a,-.004*n],[.97*a,0]],32,40)),T.chrome.push(tn([[a*1.002,-.03*n],[a*1.025,-.027*n],[a*1.025,-.017*n],[a*1.002,-.014*n]],32,40)),T.graphite.push(tn([[0,c],[.55*a,c],[.6*a,c-.003*n],[.8*a,c-.003*n],[.85*a,c],[.95*a,c]],32,40)),T.glow.push(tn([[.6*a,c-.0035*n],[.8*a,c-.0035*n]],32,30));for(let b of[1,-1])T.chrome.push(yn(tn([[.015*n,a*.85],[.015*n,a+.004*n],[l*1.05,a+.004*n]],16,40),b>0?Ws():Gi(gr(Math.PI),Ws())));T.chrome.push(yn(tn([[.017*n,a*.8],[.017*n,a+.008*n],[.0125*n,a+.01*n]],16,40),pr())),T.graphite.push(yn(tn([[.031*n,a*.7],[.031*n,a+.004*n],[.029*n,a+.006*n]],24,40),Gi(Jn(0,S,0),pr()))),v({name:"GIMBAL",body:"gimbal",geo:T,dir:[0,-1,0],dist:.4,bd:{id:"hinge",win:[.44,.7],off:[0,.55*n,0],spin:[1,0,0,.3]}})}{let T={chrome:[],glow:[],black:[]};T.chrome.push(tn([[.97*a,0],[o,.002*n],[o,s-.003*n],[o-.003*n,s],[r+.004*n,s],[r+.003*n,s-.002*n]],36,50)),T.black.push(tn([[r+.003*n,s-.002*n],[r,s-.003*n]],36,30)),T.glow.push(tn([[r,s-.003*n],[.62*r,s-.002*n]],36,30)),T.chrome.push(tn([[.62*r,s-.002*n],[.6*r,s+.002*n],[.52*r,s+.002*n],[.5*r,s]],36,40)),T.black.push(tn([[.5*r,s],[.32*r,s+.004*n],[.15*r,s+.0055*n]],36,60)),T.glow.push(tn([[.15*r,s+.0055*n],[0,s+.006*n]],24,60)),v({name:"GIMBAL CAP",body:"gimbal",geo:T,dir:[0,1,0],dist:.5,bd:{id:"hinge",win:[.36,.6],off:[0,.8*n,0],spin:[0,1,0,ae]}})}{let T={chrome:[],glow:[],black:[]},b=a+.006*n,C=F=>yn(F,Gi(Jn(b,S,0),pr()));T.chrome.push(C(tn([[.031*n,0],[.031*n,.002*n],[.027*n,.004*n]],28,50))),T.glow.push(C(tn([[.027*n,.004*n],[.016*n,.004*n]],28,30))),T.black.push(C(tn([[.016*n,.004*n],[.009*n,.006*n],[.004*n,.0065*n]],24,60))),T.glow.push(C(tn([[.004*n,.0065*n],[0,.0068*n]],16,60))),v({name:"SIDE RING",body:"gimbal",geo:T,dir:[1,0,0],dist:.4,bd:{id:"hinge",win:[.4,.64],off:[.2*n,-.04*n,0],spin:[1,0,0,ae]}})}{let T={chrome:[]},b=(o-.004*n+r+.004*n)/2;for(let C=0;C<6;C++){let F=C/6*ae+.26;for(let X of C0(.0028*n,.003*n))T.chrome.push(yn(X,Gi(Jn(b*Math.cos(F),s,-b*Math.sin(F)),Ym(F))))}v({name:"CAP SCREWS",body:"gimbal",geo:T,count:6,dir:[0,1,0],dist:.4,bd:{id:"screws",off:[0,1*n,0],spin:[0,1,0,4*Math.PI]}})}{let T={graphite:[],chrome:[]},b=Zm(f,x,{a0:Math.PI*.58,a1:Math.PI*1.42,ri:.026*n});T.chrome.push(yn(mr(b,.0065*n,7e-4*n),Jn(0,0,p)));let C=Yw(-.028*n,0,.011*n);C.holes.push(qc(0,0,l*1.05)),T.graphite.push(yn(mr(C,.005*n,.001*n),Jn(0,0,p-d*.0055*n))),v({name:"SECTOR GEAR",body:"gimbal",geo:T,dir:[0,0,d],dist:.5,bd:{id:"hinge",win:[.5,.76],off:[0,.42*n,d*.1*n],spin:[0,0,1,-1.2]}})}{let T={graphite:[],chrome:[]},b=new Ri,C=.011*n;b.moveTo(-C,c+.02*n),b.lineTo(C,c+.02*n),b.lineTo(C*.8,y[1]),b.absarc(0,y[1],C*.8,0,-Math.PI,!0),b.lineTo(-C,c+.02*n),b.holes.push(qc(0,y[1],.0035*n));for(let F of[1,-1])T.graphite.push(yn(mr(b,.004*n,.001*n),Jn(0,0,F*.0105*n)));T.chrome.push(yn(tn([[0,-.014*n],[.0033*n,-.014*n],[.0033*n,.014*n],[0,.014*n]],8,40),Gi(Jn(0,y[1],0),Ws()))),v({name:"LEVER",body:"gimbal",geo:T,dir:[0,-1,.3],dist:.4,bd:{id:"hinge",win:[.56,.78],off:[.02*n,.22*n,d*.2*n],spin:[1,0,0,.4]}})}let E=e.N.N0[0];{let T={chrome:[],graphite:[],glow:[]},b=t.rStalk,C=U=>yn(tn(U,16,40),pr());T.graphite.push(C([[0,a+.006*n],[b,a+.006*n],[b,E-.02*n]]));let F=[a+.03*n,a+.07*n,E-.05*n];for(let U of F)T.chrome.push(C([[b,U-.006*n],[b*1.25,U-.0045*n],[b*1.25,U+.0045*n],[b,U+.006*n]]));let X=(F[1]+F[2])/2;T.glow.push(C([[b,X-.004*n],[b*1.14,X-.003*n],[b*1.14,X+.003*n],[b,X+.004*n]])),v({name:"ARM",body:"pitch",geo:T,dir:[1,-.4,0],dist:.4,bd:{id:"hinge",win:[.64,.86],off:[.12*n,.1*n,0],spin:[1,0,0,1.2]}})}{let T={graphite:[],chrome:[],glow:[],black:[]},[b,C]=e.N.N0,F=R0(b-.03*n,-.021*n,b+.02*n,.021*n,.009*n);T.graphite.push(yn(mr(F,.03*n,.004*n),Gi(Jn(0,0,C),gr(Math.PI/2))));for(let U of[1,-1]){let H=U*.015*n,z=B=>yn(B,Gi(Jn(b-.006*n,H,C),gr(U>0?0:Math.PI)));T.chrome.push(z(tn([[.0135*n,0],[.0135*n,.002*n],[.012*n,.003*n]],20,50))),T.glow.push(z(tn([[.012*n,.003*n],[.0075*n,.003*n]],20,30))),T.black.push(z(tn([[.0075*n,.003*n],[.004*n,.0042*n],[.002*n,.0045*n]],20,50))),T.glow.push(z(tn([[.002*n,.0045*n],[0,.0047*n]],12,50)))}v({name:"ROOT CLAMP",body:"pitch",geo:T,dir:[0,1,0],dist:.4,bd:{id:"hinge",win:[.72,.94],off:[.14*n,.04*n,0],spin:[0,1,0,.6]}});let X={chrome:[]};for(let U of[-.012*n,.012*n])for(let H of C0(.0034*n,.0034*n))X.chrome.push(yn(H,Jn(b+.011*n,.015*n,C+U)));v({name:"CLAMP SCREWS",body:"pitch",geo:X,count:2,dir:[0,1,0],dist:.4,bd:{id:"screws",off:[0,.8*n,-.144*n],spin:[0,1,0,4*Math.PI]}})}{let T={graphite:[],chrome:[]},[b,C]=e.yoke,F=new Gr([[b,t.rStalk*.6],[b,C]]);T.graphite.push(pa(F,()=>[.0065*n,.0058*n],Hr(10,6),.01)),T.chrome.push(ag(F,F.L*.35,.007*n,.0085*n,.0076*n,Hr(10,6))),v({name:"YOKE",body:"pitch",geo:T,dir:[0,.6,1],dist:.4,bd:{id:"hinge",win:[.6,.82],off:[0,.14*n,d*.1*n],spin:[0,1,0,.5]}})}for(let T of w)T.layer="wingHinge";return{items:w,A:m,B0:y,cylLen:_,rodLen:M,Rg:f,Rp:g,zG:p,capH:s,rL:r,ySide:S}}var P0=new Map;function lb(i){let t=JSON.stringify([i.which,i.length,i.chord,i.chordScale,i.plan,i.nodes,i.spar,i.radialTip,i.fine,i.thin,i.rods,i.thinR,i.tieR,i.nodeR,i.rimR,i.thick,i.cell,i.tipCell,i.hingeScale,i.fore,i.detail,i.rootF,i.capFrom]);if(P0.has(t))return P0.get(t);ho=i.detail;let e=$w(i),n=jw(i,e),s=Jw(i,e,n),r=e.Lsil,o=e.k,a=[],c=r/1.4,l=1.76,h=M=>[0,.1*M*c*l,-.055*M*c*l],u=(M=0,S=0,w=0)=>[M*l,S*c*l,w*c*l],d=(()=>{let M=0,S=0,w=0;for(let v of s.panels)M+=v.area,S+=v.centroid[0]*v.area,w+=v.centroid[1]*v.area;return[S/M,w/M]})(),p=(M,S)=>{let w=(.04*r)**2;for(let v of M.loop)for(let E of S.loop)if((v[0]-E[0])**2+(v[1]-E[1])**2<w)return!0;return!1},f=[];s.panels.forEach((M,S)=>{let w=new Set;for(let v=0;v<S;v++)p(M,s.panels[v])&&w.add(f[v]);f[S]=[0,1,2].find(v=>!w.has(v))??S%3});let x=[0,.028,-.025];s.panels.forEach((M,S)=>{let w=ib(M.loop,i.thick*r,i.cell*r,i.tipCell*r),v=M.centroid[0]-d[0],E=M.centroid[1]-d[1],T=Math.hypot(v,E)||1;v/=T,E/=T;let b=(S%2?1:-1)*(.1+.04*(S%3));a.push({name:M.name,layer:"wings",role:"wing",body:"pitch",single:w,keys:["membrane"],panel:M.id,dir:[.35*v,1,.35*E],dist:.5,bd:{id:"membrane",off:u(Math.max(0,v)*.16*c,x[f[S]],E*.14),m:h(1),spin:[0,1,0,b],tilt:[E,0,-v,.08*(S%2?1:-1)]}})}),a.push({name:"RIM",layer:"wingRim",role:"wingRim",body:"pitch",single:rb(i,e,n),keys:["rim"],dir:[.4,1,0],dist:.6,bd:{id:"rim",off:u(.05*c),m:h(4),spin:[0,0,1,.05]}});let g=n.nodes.map(M=>[M.p[0],M.p[1],M.r]);n.rods.forEach((M,S)=>{let{geo:w,keys:v}=Su(ob(i,e,M,g)),E=M.path.at(M.path.L/2),T=[(E[0]-d[0])*.15,(E[1]-d[1])*.5];a.push({name:M.name,layer:"wingVeins",role:"wingVein",body:"pitch",geo:w,keys:v,rod:M.id,dir:[.15,1,0],dist:.55,bd:{id:"veins",off:u(T[0],.006*S,T[1]),m:h(2),spin:[0,1,0,.04*(S%2?1:-1)]}})});{let M={thin:[...n.thin.map(v=>pa(v,()=>[i.thinR*r,i.thinR*r*.9],Hr(6,4),.015*r/ho)),...n.ties.map(v=>pa(v,()=>[i.tieR*r,i.tieR*r*.9],Hr(8,5),.01*r/ho))]},{geo:S,keys:w}=Su(M);a.push({name:"CROSS VEINS",layer:"wingVeins",role:"wingVein",body:"pitch",geo:S,keys:w,count:n.thin.length+n.ties.length,dir:[.1,1,0],dist:.55,bd:{id:"veins",off:u(),m:h(2.5),spin:[0,1,0,.03]}})}{let M={graphite:[],chrome:[],black:[],glow:[]},S=1.75*i.rods.main[0]*r;for(let E of n.nodes){let T=ab(E.p[0],E.p[1],E.r,S*(E.r/(i.nodeR*r))**.5);for(let b in T)M[b].push(...T[b])}let{geo:w,keys:v}=Su(M);a.push({name:"JOINT NODES",layer:"wingVeins",role:"wingVein",part:"node",body:"pitch",geo:w,keys:v,count:n.nodes.length,dir:[0,1,0],dist:.6,bd:{id:"nodes",off:u(),m:h(3),spin:[0,1,0,0]}})}let m=cb(i,e,n);for(let M of m.items){let{geo:S,keys:w}=Su(M.geo);a.push({...M,role:"mech",geo:S,keys:w,at:M.live?M.at.slice():null})}for(let M of a){let S=M.single||M.geo,w=S.attributes.position,v=new Float32Array(w.count),E=M.at?M.at[0]:0;for(let b=0;b<w.count;b++)v[b]=(w.getX(b)+E)/i.length;S.setAttribute("aS",new An(v,1));let T;M.at?T=new k(...M.at):(S.computeBoundingBox(),T=S.boundingBox.getCenter(new k),S.translate(-T.x,-T.y,-T.z)),S.computeBoundingBox(),S.computeBoundingSphere(),M.home=T.toArray(),M.geo=S,M.tris=I0(S),M.count??(M.count=1)}let y=ub(i,e);ho=1;let _={F:e,V:n,PN:s,HG:m,items:a,blur:y,wingC:d};return P0.set(t,_),_}var kr=13,hb=[2,4,6,8,10,12];function ub(i,t){let e=t.Lsil,n=[],s=[],r=[],o=[],a=(M,S,w,v)=>{n.push(M[0],M[1],M[2]),s.push(S),r.push(w),o.push(v)},c=Math.max(1,Math.floor(t.poly.length/90)),l=t.poly.filter((M,S)=>S%c===0),h=xi.triangulateShape(l.map(([M,S])=>new Bt(M,S)),[]),u=fa(i.nodes.N5),d=fa(i.nodes.N6),p=[],f=new Gr(t.upper).L,x=64,g=t.rim.project([t.S(.42),t.cLE(.42)]).s,m=t.rim.project([t.S(.42),t.cTE(.42)]).s;for(let M=0;M<=x;M++){let S=Qt(g,m,M/x),w=t.rim.at(S),v=t.uOf(w[0]),E=S<=f?Yc(u-.2,u+.02,v):Yc(d-.2,d+.02,v);p.push({p:w,g:E,s:S})}let y=1.15*i.rimR[0]*e;for(let M of hb){for(let[S,w,v]of h)for(let E of[S,w,v])a([l[E][0],0,l[E][1]],M,0,1);for(let S=0;S<x;S++){let w=p[S],v=p[S+1],E=t.rim.tan(w.s),T=[E[1],-E[0]];for(let b=0;b<4;b++){let C=b/4*ae,F=(b+1)/4*ae,X=(J,W)=>[J[0]+T[0]*y*Math.cos(W),y*Math.sin(W),J[1]+T[1]*y*Math.cos(W)],U=X(w.p,C),H=X(w.p,F),z=X(v.p,F),B=X(v.p,C);for(let[J,W]of[[U,w.g],[H,w.g],[z,v.g],[U,w.g],[z,v.g],[B,v.g]])a(J,M,1,W)}}}for(let M=0;M<kr-1;M++)for(let S=0;S<x;S++){let w=p[S],v=p[S+1],E=[w.p[0],0,w.p[1]],T=[v.p[0],0,v.p[1]];a(E,M,2,w.g),a(T,M,2,v.g),a(T,M+1,2,v.g),a(E,M,2,w.g),a(T,M+1,2,v.g),a(E,M+1,2,w.g)}let _=new Ge;return _.setAttribute("position",new we(n,3)),_.setAttribute("normal",new we(new Float32Array(n.length).map((M,S)=>S%3===1?1:0),3)),_.setAttribute("aG",new we(s,1)),_.setAttribute("aK",new we(r,1)),_.setAttribute("aF",new we(o,1)),_.computeBoundingSphere(),_}var db=`
uniform float dwTime, dwPower, dwShimmer, dwBandQ, dwBandW;
float dwBandAt( float u, float w ) { float d = u - dwBandQ; float k = d > 0.0 ? 0.55 * w : 1.6 * w; return exp( - d * d / ( k * k ) ); }
`,fb=`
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
`,pb=`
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
`,mb=`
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
`,gb=`
	// the glass's own light (half of it stays at power off: the glass still reads as glass)
	float dwSelf = ( 0.5 + 0.5 * dwPower ) * ( vMem.z > 0.5 ? 0.0 : 1.0 );
	totalEmissiveRadiance += dwSparkC * ( dwLit + dwCoreK * dwCore ) + dwBleedC * dwLe + dwSelf * ( dwMemGlow * ( 1.0 - ( 1.0 - dwLineGlow ) * dwLine ) * ( 1.0 - dwMarg ) + dwMarginC * dwMarginK * dwMarg * ( 1.0 - dwLine ) );
`,xb=`
varying float vGlow;
varying float vS;
varying vec3 vTan;
uniform float dwRimFloor, dwRimBand;
uniform vec3 dwRimPale, dwRimEdge, dwRimOff;
uniform vec2 dwRimCoreW;
`,vb=`
	float dwG = mix( dwRimFloor, 1.0, vGlow ) * dwPower;
	diffuseColor.rgb = mix( dwRimOff, vec3( 0.0 ), clamp( dwG * 1.6, 0.0, 1.0 ) );
`,yb=`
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
`,_b=`
varying float vS;
uniform float dwGlowBand;
`,Mb=`
	totalEmissiveRadiance *= dwPower * ( 1.0 + dwShimmer * dwGlowBand * dwBandAt( vS, dwBandW ) );
`,wb=`
attribute float aG;
attribute float aK;
attribute float aF;
uniform mat4 dwG[ ${kr} ];
uniform float dwGA[ ${kr} ];
varying float vA;
varying float vK;
`;function bb(i,t,e){for(let c in e)i.uniforms[c]=e[c];let n="",s="";t==="membrane"&&(n=`attribute vec2 aWing;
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
`),t==="ghost"&&(n=wb,s=`	int dwI = int( aG + 0.5 );
	vA = dwGA[ dwI ];
	vK = aK;
`);let r=i.vertexShader.replace("#include <common>",`#include <common>
${n}`);r=r.replace(/void\s+main\(\)\s*\{/,c=>`${c}
${s}`),t==="ghost"&&(r=r.replace("#include <begin_vertex>",`vec3 transformed = ( dwG[ dwI ] * vec4( position, 1.0 ) ).xyz;
vA *= aK > 1.5 ? aF : ( aK > 0.5 ? mix( 0.35, 1.0, aF ) : 1.0 );`)),i.vertexShader=r;let o=db;t==="membrane"&&(o+=fb),t==="rim"&&(o+=xb),t==="glow"&&(o+=_b),t==="ghost"&&(o+=`varying float vA;
varying float vK;
uniform vec3 dwGhostFill, dwGhostRim, dwGhostTrail;
uniform vec3 dwGhostK;
`);let a=i.fragmentShader.replace("#include <common>",`#include <common>
${o}`);t==="membrane"?(a=a.replace("#include <color_fragment>",`#include <color_fragment>
${pb}`),a=a.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${mb}`),a=a.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${gb}`)):t==="rim"?(a=a.replace("#include <color_fragment>",`#include <color_fragment>
${vb}`),a=a.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${yb}`)):t==="glow"?a=a.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${Mb}`):t==="ghost"&&(a=a.replace("#include <color_fragment>",["#include <color_fragment>","	vec3 dwGc = vK > 1.5 ? dwGhostTrail : ( vK > 0.5 ? dwGhostRim : dwGhostFill );","	float dwGk = vK > 1.5 ? dwGhostK.z : ( vK > 0.5 ? dwGhostK.y : dwGhostK.x );","	diffuseColor = vec4( dwGc, clamp( vA * dwGk, 0.0, 0.95 ) );","	if ( diffuseColor.a < 0.004 ) discard;"].join(`
`))),i.fragmentShader=a}var En=(i,t=1)=>new Se(i).multiplyScalar(t);function Sb(i,t){let{F:e,PN:n}=t,s=i.colors,r=i.membrane,o=new Se(s.cyanGlass);return{dwTime:{value:0},dwPower:{value:1},dwShimmer:{value:1},dwBandQ:{value:9},dwBandW:{value:.1},dwJit:{value:.34},dwSeed:{value:(i.seed*37.17+(i.fore?0:13.1)+(i.side<0?5.3:0))%101},dwLineW:{value:r.lineW??.045},dwAlpha:{value:r.alpha??.5},dwLineA:{value:r.lineAlpha??.9},dwLineGlow:{value:r.lineGlow??.2},dwLinePx:{value:r.linePx??.9},dwLod:{value:new Bt(...r.lod??[.6,.85])},dwLineVar:{value:new Bt(...r.lineVar??[1,1])},dwFineK:{value:r.fineK??1},dwGrooveK:{value:r.grooveK??.86},dwGrooveA:{value:r.grooveA??.02},dwFill:{value:r.fill?new Se(r.fill):En(s.cyanGlass).lerp(En(s.metal),.55)},dwFillTip:{value:r.fillTip?new Se(r.fillTip):En(s.cyanGlass).lerp(En(s.metal),.6)},dwLineC:{value:(r.line?new Se(r.line):En(s.cyanDark).lerp(En(s.metal),.4)).multiplyScalar(r.lineK??.3)},dwBump:{value:r.bump??.12},dwCellVar:{value:r.cellVar??.1},dwMargin:{value:(r.margin??.012)*e.L},dwMarginA:{value:r.marginA??.9},dwMarginC:{value:r.marginColor?new Se(r.marginColor):En(s.cyanGlass).lerp(En(s.armorLight),.5)},dwMarginK:{value:r.marginK??.85},dwBleed:{value:(r.bleed??.006)*e.L},dwBleedC:{value:En(s.cyan,r.bleedGlow??.22)},dwBleedTint:{value:r.bleedTint?new Se(r.bleedTint):En(s.cyan)},dwBleedA:{value:r.bleedA??.45},dwMemGlow:{value:(r.glowTint?new Se(r.glowTint):En(s.cyan)).multiplyScalar(r.glow??.6)},dwFlashFrac:{value:.045},dwTrailFrac:{value:.3},dwDeep:{value:En(s.cyanDark,.45)},dwSparkC:{value:En(s.cyan,1.1)},dwCoreK:{value:4.5},dwWallC:{value:r.wallColor?new Se(r.wallColor):En(s.cyanGlass).lerp(En(s.cyan),.25)},dwWallA:{value:r.wallA??.6},dwBox:{value:n.box},dwDist:{value:n.tex},dwDistMax:{value:n.dMax},dwSpan:{value:new k(e.sRoot,1/(e.sApex-e.sRoot),(e.S(fa(i.nodes.N6))-e.sRoot)/(e.sApex-e.sRoot))},dwFine:{value:new xn(e.S(i.fine[0]),e.C(i.fine[1]),1/e.S(i.fine[2]),1/e.C(i.fine[3]))},dwRimPale:{value:En(s.cyanGlow).lerp(En(s.armorLight),.4).multiplyScalar(1.25)},dwRimCoreW:{value:new Bt(.95,.985)},dwRimEdge:{value:En(s.cyan).lerp(En(s.cyanGlow),.42)},dwRimOff:{value:En(s.cyanDark,.32)},dwRimFloor:{value:.75},dwRimBand:{value:.4},dwGlowBand:{value:1.6},dwG:{value:Array.from({length:kr},()=>new fe)},dwGA:{value:new Array(kr).fill(0)},dwGhostFill:{value:En(s.cyanGlass).lerp(En(s.cyan),.35)},dwGhostRim:{value:En(s.cyan).lerp(En(s.cyanGlow),.3)},dwGhostTrail:{value:En(s.cyan).lerp(En(s.cyanGlow),.2)},dwGhostK:{value:new k(.3,.8,.55)}}}var Jm=new WeakMap;function Eb(i,t,e){let{M:n}=i,s=(c,l)=>(c.onBeforeCompile=h=>bb(h,l,t),c.customProgramCacheKey=()=>`dfwing-1-${l}`,c),r=e.colors,o=Jm.get(n);o||(o={spar:new Bn({color:r.metal,metalness:.85,roughness:.3,clearcoat:.62,clearcoatRoughness:.14}),thin:new Bn({color:r.armorShadow,metalness:.85,roughness:.3,clearcoat:.3,clearcoatRoughness:.25}),metal:new Bn({color:r.metal,metalness:.85,roughness:.3,clearcoat:.5,clearcoatRoughness:.16}),graphite:new Bn({color:r.graphite,metalness:.85,roughness:.3,clearcoat:.45,clearcoatRoughness:.18})},o.spar.name="wing rod",Jm.set(n,o));let a={membrane:s(new Bn({color:r.cyanGlass,roughness:.08,metalness:0,transparent:!0,depthWrite:!1,side:ls,clearcoat:e.membrane.clearcoat??.15,clearcoatRoughness:.14,specularIntensity:e.membrane.specular??.2,forceSinglePass:!0}),"membrane"),rim:s(new Bn({color:r.deepBlack,roughness:.28,metalness:0,specularIntensity:.15,envMapIntensity:.25,clearcoat:.15,clearcoatRoughness:.1,emissive:r.cyan,emissiveIntensity:1}),"rim"),glow:s(new Fn({color:r.deepBlack,roughness:.4,emissive:En(r.cyan).lerp(En(r.cyanGlow),.3),emissiveIntensity:1}),"glow"),ghost:s(new zi({color:"#ffffff",transparent:!0,depthWrite:!1,side:wn,forceSinglePass:!0}),"ghost"),spar:o.spar,thin:o.thin,metal:o.metal,graphite:o.graphite,chrome:n.chrome,black:n.black,armor:i.armor||n.shell,rivet:i.rivetMat||n.chrome};return a.membrane.name="wing membrane",a.rim.name="wing rim",a.glow.name="wing glow",a.ghost.name="wing blur",a}var Xs=new He,Qm=new He,zr=new k,tg=new He,eg=new He,TT=new k,AT=new fe,ng=new k(1,0,0),Tb=new k(0,1,0),ig=new k(0,0,1),sg=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};function rg(i,t){let s=i+t*.71,r=Math.floor(s/2.3),o=0;for(let a of[r-1,r]){if(sg(a+t*17.3)>.7)continue;let c=s-a*2.3-sg(a*3.1+t)*(2.3-.42);c>0&&c<.42&&(o=Math.max(o,Math.sin(Math.PI*c/.42)**2))}return o}function lg(i,t={}){let e=zw(t),n=lb(e),{F:s,V:r,PN:o,HG:a}=n,c=Sb(e,n),l=Eb(i,c,e),h=e.side,u=`${e.fore?"fore":"hind"} wing ${h>0?"L":"R"}`,d=new Te;d.name=u;let p=new Te;p.name="wing pivot",p.position.set(0,-a.capH,0);let f=new Te;f.name="wing mount";let x=new Te;x.name="wing gimbal";let g=new Te;g.name="wing pitch",d.add(p),p.add(f,x),x.add(g);let m={mount:f,gimbal:x,pitch:g},y=[],_=[],M=[],S=[],w={},v=0;for(let O of n.items){let $=O.geo.clone();h<0&&Vw($);let ot=O.keys.length===1?l[O.keys[0]]:O.keys.map(Gt=>l[Gt]),Et=new hn($,ot);Et.name=O.name,Et.frustumCulled=!1;let Lt=O.keys[0]==="membrane";Et.castShadow=!Lt,Et.receiveShadow=!Lt,Lt&&(Et.renderOrder=2,M.push(Et)),Et.userData.role=O.role,Et.userData.tris=O.tris,O.part&&(Et.userData.part=O.part,Et.userData.count=O.count);let Ht=new Te;Ht.name=O.name,Ht.position.set(h*O.home[0],O.home[1],O.home[2]),Ht.userData.role=O.role;let $t=new Te;$t.name=`${O.name} (breakdown)`,Ht.add($t);let le=$t;if(O.live){let Gt=new Te;Gt.name=`${O.name} (live)`,$t.add(Gt),le=Gt,w[O.live]=Gt}le.add(Et),m[O.body].add(Ht),_.push(Et),v+=O.tris;let q=new k(h*O.dir[0],O.dir[1],O.dir[2]).normalize(),be={obj:Ht,name:O.name,layer:O.layer,role:O.role,count:O.count,dir:q.toArray(),dist:O.dist??.5,body:O.body,panel:O.panel,rod:O.rod};if(y.push(be),O.bd){let Gt=O.bd,me=Gt.spin||[0,1,0,0],kt=e.explode[Gt.id==="hinge"||Gt.id==="screws"?Gt.id:"layers"],Pe=new k(...Gt.m?Gt.off:[0,0,0]).multiplyScalar(kt),oe=new k(...Gt.m||Gt.off).multiplyScalar(kt);Gt.m&&(oe.y*=e.explode.up,oe.z*=e.explode.back),S.push({carrier:$t,id:Gt.id,win:Gt.win||null,body:O.body,offL:Pe,offM:oe,layer:!!Gt.m,axis:new k(me[0],me[1],me[2]).normalize(),ang:me[3],tilt:Gt.tilt?{axis:new k(Gt.tilt[0],Gt.tilt[1],Gt.tilt[2]).normalize(),ang:Gt.tilt[3]}:null})}}let E=n.blur.clone();if(h<0){let O=E.attributes.position;for(let $=0;$<O.count;$++)O.array[$*3]=-O.array[$*3]}let T=new hn(E,l.ghost);T.name="wing blur",T.frustumCulled=!1,T.renderOrder=3,T.castShadow=!1,T.receiveShadow=!1,T.userData.role="wingBlur",T.visible=!1,T.userData.show=!1,p.add(T),M.push(T);let b={screws:[0,.42],rim:[.06,.55],nodes:[.12,.6],veins:[.16,.66],membrane:[.26,.8],hinge:[.36,1]};{let[O,$]=e.explode.order;for(let ot of S){let Et=ot.win||b[ot.id];ot.win=[O+($-O)*Et[0],O+($-O)*Et[1]]}}let C=(O,$,ot)=>{let Et=new ln;return Et.name=O,Et.position.set(h*ot[0],ot[1],ot[2]),$.add(Et),Et},F=[s.sApex,0,0],X={pivot:C("wing pivot",p,[0,0,0]),cap:C("wing gimbal cap",x,[0,a.capH,0]),hinge:C("wing gimbal",x,[0,0,0]),root:C("wing root",g,[r.N.N0[0],0,r.N.N0[1]]),tip:C("wing tip",g,F),le:C("wing leading edge",g,[s.S(.5),0,s.cLE(.5)]),te:C("wing trailing edge",g,[s.S(.5),0,s.cTE(.5)]),center:C("wing centre",g,[n.wingC[0],0,n.wingC[1]]),nodes:Object.fromEntries(["N1","N2","N3","N4","N5","N6","N7","N8"].map(O=>[O,C(`wing node ${O}`,g,[r.N[O][0],0,r.N[O][1]])]))},U={t:0,flap:0,perch:1,power:1,breakdown:0,shimmer:1,quiver:1,spread:1},H=new He,z=new He,B=new He,J=new k(...a.A),W=new k(...a.B0),Y=new k,Z={th:0,sw:0,al:0},ct=e.phase0+(e.fore?0:ae*e.lead),wt=e.seed*1.37+(e.fore?0:.61)+(h<0?.29:0),tt=(O,$)=>h<0?O.set($.x,-$.y,-$.z,$.w):O.copy($),bt=(O,$,ot)=>{let Et=U.flap,Lt=U.perch,Ht=U.spread,$t=Qt(e.flightDihedral,Ht*e.spread.dihedral+e.perchDihedral,Lt)+Et*e.amp*Math.sin(O),le=Qt(e.flightSweep,Ht*e.spread.sweep,Lt)-Et*e.sweepAmp*Math.cos(O),q=Qt(e.flightIncidence,Ht*e.spread.incidence,Lt)+Et*(e.featherBias+e.feather*Math.cos(O)),be=Math.sin(ae*19*U.t+wt*5);return $.th=($t+ot*1.6*be)*Ce,$.sw=(le+ot*.8*Math.sin(ae*13*U.t+wt))*Ce,$.al=(q+ot*2.4*Math.sin(ae*19*U.t+1.3+wt*5))*Ce,$},Ot=(O,$)=>$.setFromAxisAngle(Tb,-O.sw).multiply(Qm.setFromAxisAngle(ig,O.th)),Zt=(O,$)=>$.setFromAxisAngle(ng,-O),Nt=(O,$)=>{Y.copy(W).applyQuaternion(O).sub(J);let ot=Y.length();Y.divideScalar(ot),B.setFromUnitVectors(ng,Y),tt(w.cyl.quaternion,B),tt(w.rod.quaternion,B);let Et=ot-a.rodLen;w.rod.position.set(h*Y.x*Et,Y.y*Et,Y.z*Et),B.setFromAxisAngle(ig,-$*(a.Rg/a.Rp)),tt(w.pinion.quaternion,B)},_t=(O={})=>{for(let Gt in U)O[Gt]!==void 0&&(U[Gt]=O[Gt]);let $=U.t,ot=ae*e.hz*$+ct,Et=U.perch*U.quiver*e.quiver*rg($,wt)*(1-U.breakdown);bt(ot,Z,Et),Ot(Z,H),tt(x.quaternion,H),tt(g.quaternion,Zt(Z.al,z)),Nt(H,Z.th);let Lt=U.flap,Ht=Lt>.02&&U.breakdown<.01;if(T.visible=Ht,T.userData.show=Ht,Ht){let Gt=e.blur.shutter*ae,me=c.dwGA.value;for(let kt=0;kt<kr;kt++){let Pe=ot-Gt*kt/(kr-1);bt(Pe,Z,Et),Ot(Z,Xs).multiply(Zt(Z.al,z)),h<0&&Xs.set(Xs.x,-Xs.y,-Xs.z,Xs.w),c.dwG.value[kt].makeRotationFromQuaternion(Xs);let oe=Lt*Math.abs(Math.cos(Pe)),et=kt/(kr-1);me[kt]=e.blur.gain*Math.pow(oe,.85)*Math.pow(1-.92*et,1.3)}}let $t=U.breakdown;tg.copy(H).invert(),eg.copy(H).multiply(z).invert();for(let Gt of S){let me=$t<=Gt.win[0]?0:$t>=Gt.win[1]?1:Ci(($t-Gt.win[0])/(Gt.win[1]-Gt.win[0])),kt=1-(1-me)*(1-me),Pe=me>0&&me<.12?-.004*Math.sin(Math.PI*me/.12):0,oe,et;if(Gt.layer){let R=Math.min(1,me/.6),it=Math.max(0,(me-.3)/.7);oe=1-(1-R)*(1-R),et=1-(1-it)*(1-it)}else oe=et=kt;zr.set(Gt.offM.x*oe,Gt.offM.y*oe,Gt.offM.z*et),Gt.body==="gimbal"?zr.applyQuaternion(tg):Gt.body==="pitch"&&zr.applyQuaternion(eg),zr.addScaledVector(Gt.offL,oe);let L=1+Pe/(zr.length()||1);Gt.carrier.position.set(h*zr.x*L,zr.y*L,zr.z*L),Xs.setFromAxisAngle(Gt.axis,Gt.ang*kt),Gt.tilt&&Xs.multiply(Qm.setFromAxisAngle(Gt.tilt.axis,Gt.tilt.ang*kt)),tt(Gt.carrier.quaternion,Xs)}c.dwTime.value=$,c.dwPower.value=U.power,c.dwShimmer.value=U.shimmer;let le=1.9,q=.75,be=(($+wt*.37)%le+le)%le;c.dwBandQ.value=be<q?-.3+1.6*be/q:9};_t({t:0,flap:0,perch:1,power:1,breakdown:0,shimmer:1});let yt=[{id:"wingHinge",label:"WING HINGES"},{id:"wingVeins",label:"WING VEINS"},{id:"wings",label:"WING MEMBRANES"},{id:"wingRim",label:"WING RIMS"}],ut=Object.entries(b).map(([O,$])=>({id:O,win:$,parts:S.filter(ot=>ot.id===O).map(ot=>ot.carrier.parent)})),Rt=O=>[h*O[0],O[1]],Vt={side:h,length:e.length,chord:s.chordMax*s.L*s.kc,kc:s.kc,outline:s.poly.map(Rt),apex:Rt([s.sApex,0]),rods:r.rods.map(O=>({id:O.id,name:O.name,pts:O.path.pts.map(Rt),r:O.r.map($=>$*s.Lsil)})),thin:r.thin.map(O=>O.pts.map(Rt)),nodes:r.nodes.map(O=>({id:O.id,p:Rt(O.p),r:O.r})),N:Object.fromEntries(Object.entries(r.N).map(([O,$])=>[O,Rt($)])),panels:o.panels.map(O=>({id:O.id,name:O.name,area:O.area,centroid:Rt(O.centroid),loop:O.loop.map(Rt)})),cell:e.cell*s.Lsil,tipCell:e.tipCell*s.Lsil},gt={tris:v+I0(E),parts:y.length,meshes:_.length+1,panels:o.panels.length,drawCalls:_.reduce((O,$)=>O+(Array.isArray($.material)?$.geometry.groups.length:1),0)+1,blurTris:I0(E)},Pt=O=>e.quiver*rg(O,wt);return{group:d,parts:y,pose:_t,anchors:X,clear:M,tris:gt.tris,layers:yt,breakdown:ut,meshes:_,blur:T,uniforms:c,materials:l,quiverEnv:Pt,layout:Vt,side:h,fore:e.fore,opts:e,stats:gt,state:U,bodies:m}}var uo=["mech","thorax","abdomen","legs","claws","head","eyes","mandibles","antennae","wingHinge","wingVeins","wings","wingRim"];var hg={armor:"#ECEDED",armorLight:"#F7FAFA",armorShadow:"#B1B5B5",graphite:"#171F1F",deepBlack:"#060808",metal:"#394A4B",cyan:"#26CFE0",cyanDark:"#1395AB",cyanGlass:"#7FE2EB",cyanGlow:"#8CF7FF"},ug={hz:13,lead:.25,amp:38,flightDihedral:5},Ab={LF:{sweep:19,dihedral:10,incidence:-20},RF:{sweep:-17,dihedral:-1,incidence:78},LH:{sweep:11.4,dihedral:25.3,incidence:-35.5},RH:{sweep:-10,dihedral:29,incidence:-28}},Rb=14.4,dg=new k(0,1,0);function fg(i,{floorY:t=-1,env:e=null}={}){let n=new Te;n.name="anax";let s=new su({reach:.85}),r=new ou({floorY:t,gap:.06,shelfGap:.16}),o=[],a=Pi(41),c=new Bn({color:hg.armor,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.1}),l=new Fn({color:hg.metal,roughness:.3,metalness:.85}),h={mech:[.35,1],thorax:[.05,.85],abdomen:[.1,.9],legs:[.1,.9],claws:[.15,.95],head:[.05,.85],eyes:[.15,.95],mandibles:[.2,.95],antennae:[.15,.9],wingHinge:[.25,1],wingVeins:[.1,.9],wings:[.02,.85],wingRim:[.05,.85]},u={mech:1,thorax:.4,abdomen:.3,legs:.5,claws:.8,head:.5,eyes:1.6,mandibles:.8,antennae:.6,wingHinge:1,wingVeins:.3,wings:.25,wingRim:.3},d=new He,p=(z,{dirModel:B=null,dirLocal:J=null,group:W})=>{let Y=z.obj;Y.parent.updateWorldMatrix(!0,!1);let Z;if(J)Z=new k(...J).normalize();else{let Zt=new k(...B||[0,1,0]).normalize();Y.parent.getWorldQuaternion(d).invert(),Z=Zt.applyQuaternion(d)}let[ct,wt]=h[z.layer]||[.1,.9],tt=u[z.layer]||.4,bt=new k().crossVectors(Z,Math.abs(Z.y)<.9?dg:new k(0,0,1)).normalize(),Ot=B||[0,1,0];r.add(Y,{layer:z.layer,from:Ot,dist:.35,group:W,name:z.name,count:z.count??1}),s.add(Y,{dir:Z.toArray(),dist:(z.dist??.6)*(.85+.3*a()),s:ct,f:wt,spin:{axis:bt.toArray(),ang:tt*(a()<.5?-1:1)},rate:Y.userData.rate||0,raxis:Y.userData.raxis||[0,1,0],layer:z.layer,name:z.name,count:z.count??1})},f=Dm({M:i,armor:c,rivetMat:l,env:e},{wing:ug});n.add(f.group),o.push(...f.clear);let x=["LF","RF","LH","RH"],g=f.anchors.wingRoots.map((z,B)=>{let J=x[B],W=J==="LF"||J==="LH",Y=J==="LF"?{layers:1.4,hinge:1.2,screws:1.2,order:[.45,1]}:{layers:1.4,hinge:1.2,screws:1.2,back:3.5,order:[0,.55]},Z=lg({M:i,armor:c,rivetMat:l},{side:z.userData.side,wing:z.userData.wing,...ug,spread:Ab[J],seed:3+B,...W?{explode:Y}:{}});return Z.group.name=`wing ${J}`,Z.group.position.copy(z.position),f.body.add(Z.group),o.push(...Z.clear),{w:Z,name:J,act:W}}),m=Wm({M:i,armor:c,rivetMat:l},{});f.body.add(m.group),o.push(...m.clear);let y=m.anchors.head.position.clone(),_=new He,M=new k,S=z=>{_.setFromAxisAngle(dg,z*Math.PI/180),m.group.quaternion.copy(_),m.group.position.copy(y).sub(M.copy(y).applyQuaternion(_))};f.pose({t:0,power:1,flap:0,perch:1,flight:0,glow:.5,spin:0,legsDown:1,sway:0}),g.forEach(({w:z})=>z.pose({t:0,flap:0,perch:1,power:1,breakdown:0,spread:1})),m.pose({t:0,sway:0}),S(0),n.updateMatrixWorld(!0),f.parts.forEach((z,B)=>p(z,{dirModel:z.dir,group:z.group||`body-${z.layer}-${B%6}`})),m.parts.forEach(z=>p(z,{dirModel:z.dir,group:`head-${z.layer}`})),g.forEach(({w:z,name:B})=>z.parts.forEach(J=>p(J,{dirLocal:J.dir,group:`${B}-${J.layer}`}))),s.freeze();let w=[[0,0],[0,0]],v=[0,0],E=({t:z=0,power:B=1,flap:J=0,perch:W=1,flight:Y=0,glow:Z=.5,spinT:ct=0,legsDown:wt=1,abdSway:tt=0,eyes:bt=.9,sparkle:Ot=0,flicker:Zt=.5,eyeBreakdown:Nt=0,wingBreakdown:_t=0,apart:yt=0}={})=>{let ut=1-yt;f.pose({t:z,power:B,flap:J,perch:W,flight:Y,glow:Z,spin:ct,legsDown:wt,sway:tt*ut}),g.forEach(({w:Vt,act:gt})=>Vt.pose({t:z,flap:J,perch:W,power:B,breakdown:gt?_t:0,shimmer:B*(.4+.6*J),spread:1}));let Rt=W*ut;for(let Vt=0;Vt<2;Vt++)w[Vt][0]=A0[Vt][0]*Rt,w[Vt][1]=A0[Vt][1]*Rt;return v[0]=.08*Math.sin(z*.7),v[1]=.05*Math.sin(z*.43),m.pose({t:z,power:B,eyeLight:bt,sparkle:Ot,flicker:Zt,eyeBreakdown:Nt,mandible:.15+.15*Math.sin(z*1.3),sway:ut,antennaAim:w,look:v}),S(Rb*Rt),{}};E({t:0});let T=m.anchors,b=f.anchors,C=g[0].w,F={head:T.head,eyeL:T.eyeL,eyeR:T.eyeR,antL:T.antL||T.antennaRootL,antR:T.antR||T.antennaRootR,antTipL:T.antTipL||T.antennaL,antTipR:T.antTipR||T.antennaR,antennaL:T.antennaL,antennaR:T.antennaR,mandL:T.mandL,mandR:T.mandR,thorax:b.thorax,abdRoot:b.abdRoot,abdTip:b.abdTip||b.abdomenTip,reactor:b.reactor,heart:b.heart,wing:C.anchors.center||C.anchors.tip||C.group,wingRoot:C.group},X=g.map(({w:z,name:B})=>({name:B,root:z.anchors.cap||z.group,tip:z.anchors.tip,group:z.group})),U=[...g.map(({w:z})=>z.group),...(f.legs||[]).map(z=>z.group).filter(z=>z&&z.isObject3D)],H=new Set([...f.lit||[],...m.lit||[]]);return g.forEach(({w:z})=>{z.materials&&z.materials.glow&&H.add(z.materials.glow)}),m.group.traverse(z=>{let B=z.isMesh&&z.material&&z.material.userData&&z.material.userData.u;B&&B.uLvl&&H.add(z.material)}),{root:n,body:f,head:m,wings:g,ex:s,fp:r,clear:o,pose:E,anchors:F,softSkip:U,glowMats:H,heroT:2.3,wingsContract:X,legs:f.legs,antennae:m.antennae,abdomen:f.abdomen}}var vg=24.5,Ys=vg/10,pg=Ys/4,Cb=[{t:Ys,act:"drop"},{t:2*Ys,act:"build"},{t:4*Ys+2*pg,act:"power"},{t:5*Ys,act:"flap"},{t:6*Ys,act:"eyes"},{t:7*Ys,act:"wings"},{t:8*Ys,act:"exploded"},{t:8*Ys+2*pg,act:"assemble"},{t:9*Ys,act:"hero"}];var As={windows:{mech:[0,.8],thorax:[.7,1.6],abdomen:[1.5,2.4],legs:[2.3,3],claws:[2.9,3.2],head:[3.1,3.6],eyes:[3.5,3.9],mandibles:[3.8,4],antennae:[3.9,4.2],wingHinge:[4.1,4.6],wingVeins:[4.5,5.1],wings:[5,5.6],wingRim:[5.5,5.85]},durs:{mech:.5,thorax:.5,abdomen:.45,legs:.42,claws:.3,head:.42,eyes:.4,mandibles:.3,antennae:.35,wingHinge:.4,wingVeins:.45,wings:.45,wingRim:.35},end:5.95,fall:.3,collapse:1.4,hold:.6,lead:.1},Pb=As.fall+As.collapse+As.hold,Ib={flap:{open:[.1,.6],close:[1.8,2.35]},eyes:{open:[.35,1],close:[1.6,2.25]},wings:{open:[.35,1],close:[1.6,2.25]},loop:{open:[.1,.6],close:[2,2.6]}},qs=1e6,L0={yaw:-6,pitch:0,roll:0},Eu=[0,1.7],Lb=new k(3.6,3.2,-5),Db=new k(-.55,.55,-.62).normalize(),Tu=i=>[25+1.5*i,23.5,Qt(7.4,7.8,Math.min(1,i/4)),0,1,-.7,0,0],mg=i=>i&&i.flat?[4,86,i.flat.dist,i.flat.x,i.flat.y,i.flat.z,50,-21]:Tu(0),gg=i=>{let t=nn(i,3.4,5.9);return[40+4*i,Qt(46,23.5,t),Qt(9,7.4,t),0,Qt(.6,1,t),-.7,0,0]},D0=(i,t,e)=>i.map((n,s)=>typeof n=="number"?Qt(n,t[s],e):n),xg={intro:i=>{let t=nn(i,0,2.2);return[Qt(48,25,t),Qt(30,23.5,t),Qt(10,7.4,t),0,1,-.7,0,0]},drop:(i,t)=>D0(Tu(i),mg(t),nn(i,.45,1.75)),build:(i,t)=>D0(mg(t),gg(i),nn(i,.2,1.9)),power:i=>D0(gg(As.end+i),Tu(i),nn(i,0,1.2)),flap:i=>[24+6*i,14,Qt(8.8,9.4,nn(i,0,2)),0,1.25,-.3,0,0],eyes:i=>[36+6*i,12,Qt(4.2,3.6,nn(i,0,1.4)),0,0,0,0,0,"head"],wings:i=>[22+3*i,50,Qt(5.6,5.2,nn(i,0,1.4)),0,.35,-.45,0,0,"wing"],loop:i=>[42+3*i,22,11,0,1.2,-.3,0,0],exploded:i=>[30+8*i,26,Qt(11,13.5,nn(i,0,1.6)),0,1,-.4,0,0],hero:Tu,hold:i=>[25+2*i,23.5,7.4,0,1,-.7,0,0]};function Nb(i,t){let e=.008333333333333333,n=[0];for(let s=1;s*e<=t+1;s++)n.push(n[s-1]+i((s-.5)*e)*e);return s=>{let r=Math.max(0,Math.min(n.length-2,s/e)),o=Math.floor(r);return n[o]+(n[o+1]-n[o])*(r-o)}}function Ub({script:i=Cb,duration:t=vg,manual:e=!1}={}){let n=[...i].sort((b,C)=>b.t-C.t),s=b=>n.filter(C=>C.act===b).map(C=>C.t),r=s("build").pop(),o=null;if(r!==void 0){let b=s("drop").filter(U=>U<=r).pop(),C=b??r,F=[C+As.fall,C+As.fall+As.collapse],X=b!==void 0?Math.max(r+As.lead,F[1]):r+Pb;o={t:C,press:r,a0:X,collapse:F,windows:Object.fromEntries(Object.entries(As.windows).map(([U,[H,z]])=>[U,[X+H,X+z]])),durs:As.durs,end:X+As.end}}let a=o?s("power").find(b=>b>=o.end)??o.end+.25:-qs,c=b=>!o||b<o.t?1:Math.max(1-nn(b,o.t,o.t+.5),nn(b,a,a+.7)),l=b=>!o||b<o.t?1:Math.max(1-nn(b,o.t,o.t+.35),nn(b,a+.3,a+1.4)),h=(b,C)=>{let F=Ib[b],X=0,U=b==="loop"?e?"hero":"-":b;for(let H of s(U))X=Math.max(X,nn(C,H+F.open[0],H+F.open[1])*(1-nn(C,H+F.close[0],H+F.close[1])));return X},u=[];for(let b of n){let C=u[u.length-1];b.act==="exploded"&&!(C&&C.A===qs)&&u.push({T:b.t,A:qs}),b.act==="assemble"&&C&&C.A===qs&&(C.A=b.t)}let d=b=>{let C=0;for(let{T:F,A:X}of u)C=Math.max(C,nn(b,F+.2,F+1.2)*(1-nn(b,X,X+.9)));return C},p=!e&&u.length===1&&u[0].A!==qs?Wp(u[0].T,u[0].A,200):Nb(b=>{let C=0;for(let{T:F,A:X}of u)C=Math.max(C,nn(b,F+.2,F+.8)*(1-nn(b,X+.2,X+1.5)));return 70*C},t),f=b=>Math.max(h("flap",b),h("eyes",b),h("wings",b),d(b),.4*h("loop",b)),x=Xp(b=>f(b)*c(b),t),g=e?qs:(s("hero")[0]??qs)+.35,m=e?-qs:Eu[1],y=b=>{let C=l(b),F=d(b),X=(1-Math.min(1,F*2.5))*C,U=e?1:Math.min(1,Math.max(0,(b-Eu[0])/(Eu[1]-Eu[0]))),H=1-Math.pow(1-U,3),z=Lb.clone().multiplyScalar(1-H),B=L0.yaw+p(b)+3*Math.sin((b-1.2)*.5)*X,J=L0.pitch-10*(1-H),W=L0.roll+8*(1-H)*Math.sin(b*2.2),Y=e?0:1-nn(b,m-.35,m+.1),Z=h("flap",b);z.y+=.42*Z*X,Y=Math.max(Y,Z);let ct=h("loop",b);if(ct>0&&(B+=60*ct*Math.sin(Math.PI*ct),z.y+=1.3*Math.sin(Math.PI*ct),z.x+=1*Math.sin(Math.PI*ct),Y=Math.max(Y,Math.min(1,2*Math.sin(Math.PI*ct)))),b>g){let wt=Math.max(0,b-g-.25);z.addScaledVector(Db,2.2*wt*wt+1.4*wt),B=Qt(B,B+35,nn(b,g,g+1.2)),J=Qt(J,-12,nn(b,g+.1,g+.9)),Y=Math.max(Y,nn(b,g-.1,g+.25))}return z.y+=.05*Math.sin(b*7.1)*Y*(1-F),{pos:z,yaw:B,pitch:J,roll:W,calm:X,flight:Y}},_=[{t:-1,key:e?"hold":"intro"}];n.forEach((b,C)=>{let F=n[C+1]?.t??qs;if(b.act==="drop")_.push({t:b.t,key:"drop"});else if(b.act==="build")!o||b.t!==o.press?_.push({t:b.t,key:e?"hold":"hero"}):o.t<b.t?_.push({t:b.t,key:"build"}):_.push({t:b.t,key:"drop"},{t:o.a0-.1,key:"build"}),e&&o&&b.t===o.press&&a<F&&_.push({t:a,key:"power"});else{let X=b.act==="assemble"?"exploded":b.act==="hero"?e?"loop":"hero":b.act;if(_.push({t:b.t,key:X}),e){let U={flap:2.4,eyes:2.4,wings:2.4,hero:2.8,assemble:1.2}[b.act];U&&b.t+U<F&&_.push({t:b.t+U,key:"hold"})}}}),_.sort((b,C)=>b.t-C.t);let M=b=>{let C=0;for(;C<_.length-1&&_[C+1].t<=b;)C++;return C},S=(b,C,F)=>xg[b.key](C-(b.t<0?0:b.t),F),w=(b,C)=>b&&xg[b.key](0,C)[8],v=(b,C,F={},X=0)=>{let U=M(b),H=S(_[U],b,F);if(_[U].key==="exploded"&&U>0&&_[U-1].key==="exploded")H=S(_[U-1],b,F);else if(U>0){let Y=nn(b,_[U].t,_[U].t+.85);if(Y<1){let Z=S(_[U-1],b,F),ct=((H[0]-Z[0])%360+540)%360-180,wt=H.map((tt,bt)=>typeof tt=="number"?Qt(Z[bt]??tt,tt,Y):tt);wt[0]=Z[0]+ct*Y,wt[2]+=1*Math.sin(Math.PI*Y),H=wt}}let z=_[U].key==="drop"||_[U].key==="build",B=(z?0:.85)-.6*nn(b,g+.4,g+1.6),J=[H[3]+C.pos.x*B,(z?H[4]:X+H[4])+C.pos.y*B,H[5]+C.pos.z*B],W=[_[U],_[U-1]].find(Y=>w(Y,F));if(W&&F[w(W,F)]){let Y=F[w(W,F)].map((ct,wt)=>ct+H[3+wt]),Z=W===_[U]?nn(b,_[U].t,_[U].t+.85):1-nn(b,_[U].t,_[U].t+.85);J=J.map((ct,wt)=>Qt(ct,Y[wt],Z))}return{az:H[0]*Ce,el:H[1]*Ce,dist:H[2],target:J,shift:[H[6],H[7]]}},E=b=>!o||b<o.t?null:b<o.collapse[0]?"down":b<o.collapse[1]?"drop":b<o.a0?"flat":b<o.end?"build":b<a?"check":b<a+.9?"power":null;return{duration:t,events:n,state:b=>{let C=y(b),F=d(b),X=M(b),U=u.find(({T:Z,A:ct})=>b>=Z&&b<ct+1),H=c(b),B=o&&(b>o.t&&b<o.t+.5||b>a&&b<a+.7)?.7+.3*Math.sin(b*60):1,J=!o||b<o.t?1:b<o.end?1-nn(b,o.t,o.t+.3):nn(b,a+.2,a+.5),W=h("eyes",b),Y=h("wings",b);return{t:b,body:C,apart:F,spinT:x(b),turn:(p(b)%360+360)%360,motor:(1+5*f(b))*H,life:C.calm,flight:C.flight,flap:C.flight*H*(1-Y),perch:1-C.flight,legsDown:1-.85*nn(C.flight,.25,.9),abdSway:C.calm*(1-C.flight)*(e?1:Math.min(1,nn(b,m+.8,m+1.6)+(o?nn(b,a+.6,a+1.2):0))),glow:H*B*(.75+.25*Math.sin(b*2.2)),eyes:.9*Math.min(H,J)*B,flicker:H*Math.min(1,.5+.5*Math.max(nn(b,a,a+.4)*(1-nn(b,a+1,a+2)),W)),sparkle:H*Math.max(nn(b,a+.2,a+.6)*(1-nn(b,a+1.2,a+2.2)),W),eyeBreakdown:W*(1-F),wingBreakdown:Y*(1-F),flapBeat:h("flap",b),power:H,view:_[X].key,going:b>g,torn:!!(U&&U.A===qs),reassembling:!!(U&&b>=U.A&&F>.02),build:E(b),snapfit:!!(o&&b>=o.press-.02&&b<a+.9),plan:o}},camAt:v,keys:_,plan:o,tPower:a,T_GO:g,T_LAND:m}}var Zc=Ub();function yg(i){let t=1/0;return i.traverse(e=>{if(!e.isMesh||e.userData.role==="wingBlur")return;let n=e.geometry.attributes.position.array,s=e.matrixWorld.elements,r=s[1],o=s[5],a=s[9],c=s[13];for(let l=0;l<n.length;l+=3)t=Math.min(t,n[l]*r+n[l+1]*o+n[l+2]*a+c)}),t}var Fb=new k,_g=new We;function Mg(i,t,e,n){let s=i.root;if(s.updateMatrixWorld(!0),t.build==="flat"||t.build==="drop"||t.build==="build")for(let o of i.fp.parts){let[a,c]=i.fp.phase(o,e);if(a==="home")continue;let l=o.obj,h=n+.002-yg(l),u=a==="floor"?1:a==="collapse"?c:1-c,d=a==="floor"?h:Math.max(0,h-.002*(1-u));Math.abs(d)<1e-10||(_g.setFromMatrix4(l.parent.matrixWorld).invert(),l.position.add(Fb.set(0,d,0).applyMatrix3(_g)),l.updateMatrixWorld(!0))}let r=0;return(t.apart>0||t.flight>0||t.eyeBreakdown>0||t.wingBreakdown>0)&&(r=Math.max(0,n-yg(s),.68*t.apart),r>1e-9&&(s.position.y+=r,s.updateMatrixWorld(!0))),r}var Au=class extends Sr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Zi;t.deleteAttribute("uv");let e=new Fn({side:Zn}),n=new Fn,s=new oc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new hn(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new za(t,n,6),a=new ln;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new hn(t,ma(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new hn(t,ma(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new hn(t,ma(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new hn(t,ma(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new hn(t,ma(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new hn(t,ma(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ma(i){return new ec({color:0,emissive:16777215,emissiveIntensity:i})}var Zs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var oi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Bb=new cr(-1,1,1,-1,0,1),N0=class extends Ge{constructor(){super(),this.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new we([0,2,0,0,2,0],2))}},Ob=new N0,ts=class{constructor(t){this._mesh=new hn(Ob,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Bb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ru=class extends oi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof pn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=di.clone(t.uniforms),this.material=new pn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ts(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var $c=class extends oi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Cu=class extends oi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Pu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Bt);this._width=n.width,this._height=n.height,e=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ru(Zs),this.copyPass.material.blending=ni,this.timer=new ac}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$c!==void 0&&(o instanceof $c?n=!0:o instanceof Cu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Iu=class extends oi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Se}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Kc={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Bt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new fe},cameraProjectionMatrixInverse:{value:new fe},cameraWorldMatrix:{value:new fe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new k(-1,-1,-1)},sceneBoxMax:{value:new k(1,1,1)}},vertexShader:`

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
		}`},jc={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Lu={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function wg(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=zb(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],c=2*Math.PI*a/n,l=new k(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Ms(s,t,t);return r.wrapS=Ns,r.wrapT=Ns,r.needsUpdate=!0,r}function zb(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var Jc={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:U0(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Bt},cameraProjectionMatrixInverse:{value:new fe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function U0(i,t,e){let n=kb(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function kb(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new k(Math.cos(r),Math.sin(r),o))}return n}var Du=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(c+l)*h,d=c-u,p=l-u,f=t-d,x=e-p,g,m;f>x?(g=1,m=0):(g=0,m=1);let y=f-g+h,_=x-m+h,M=f-1+2*h,S=x-1+2*h,w=c&255,v=l&255,E=this.perm[w+this.perm[v]]%12,T=this.perm[w+g+this.perm[v+m]]%12,b=this.perm[w+1+this.perm[v+1]]%12,C=.5-f*f-x*x;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[E],f,x));let F=.5-y*y-_*_;F<0?s=0:(F*=F,s=F*F*this._dot(this.grad3[T],y,_));let X=.5-M*M-S*S;return X<0?r=0:(X*=X,r=X*X*this._dot(this.grad3[b],M,S)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),u=Math.floor(e+l),d=Math.floor(n+l),p=1/6,f=(h+u+d)*p,x=h-f,g=u-f,m=d-f,y=t-x,_=e-g,M=n-m,S,w,v,E,T,b;y>=_?_>=M?(S=1,w=0,v=0,E=1,T=1,b=0):y>=M?(S=1,w=0,v=0,E=1,T=0,b=1):(S=0,w=0,v=1,E=1,T=0,b=1):_<M?(S=0,w=0,v=1,E=0,T=1,b=1):y<M?(S=0,w=1,v=0,E=0,T=1,b=1):(S=0,w=1,v=0,E=1,T=1,b=0);let C=y-S+p,F=_-w+p,X=M-v+p,U=y-E+2*p,H=_-T+2*p,z=M-b+2*p,B=y-1+3*p,J=_-1+3*p,W=M-1+3*p,Y=h&255,Z=u&255,ct=d&255,wt=this.perm[Y+this.perm[Z+this.perm[ct]]]%12,tt=this.perm[Y+S+this.perm[Z+w+this.perm[ct+v]]]%12,bt=this.perm[Y+E+this.perm[Z+T+this.perm[ct+b]]]%12,Ot=this.perm[Y+1+this.perm[Z+1+this.perm[ct+1]]]%12,Zt=.6-y*y-_*_-M*M;Zt<0?s=0:(Zt*=Zt,s=Zt*Zt*this._dot3(this.grad3[wt],y,_,M));let Nt=.6-C*C-F*F-X*X;Nt<0?r=0:(Nt*=Nt,r=Nt*Nt*this._dot3(this.grad3[tt],C,F,X));let _t=.6-U*U-H*H-z*z;_t<0?o=0:(_t*=_t,o=_t*_t*this._dot3(this.grad3[bt],U,H,z));let yt=.6-B*B-J*J-W*W;return yt<0?a=0:(yt*=yt,a=yt*yt*this._dot3(this.grad3[Ot],B,J,W)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,u,d,p,f,x=(t+e+n+s)*c,g=Math.floor(t+x),m=Math.floor(e+x),y=Math.floor(n+x),_=Math.floor(s+x),M=(g+m+y+_)*l,S=g-M,w=m-M,v=y-M,E=_-M,T=t-S,b=e-w,C=n-v,F=s-E,X=T>b?32:0,U=T>C?16:0,H=b>C?8:0,z=T>F?4:0,B=b>F?2:0,J=C>F?1:0,W=X+U+H+z+B+J,Y=o[W][0]>=3?1:0,Z=o[W][1]>=3?1:0,ct=o[W][2]>=3?1:0,wt=o[W][3]>=3?1:0,tt=o[W][0]>=2?1:0,bt=o[W][1]>=2?1:0,Ot=o[W][2]>=2?1:0,Zt=o[W][3]>=2?1:0,Nt=o[W][0]>=1?1:0,_t=o[W][1]>=1?1:0,yt=o[W][2]>=1?1:0,ut=o[W][3]>=1?1:0,Rt=T-Y+l,Vt=b-Z+l,gt=C-ct+l,Pt=F-wt+l,O=T-tt+2*l,$=b-bt+2*l,ot=C-Ot+2*l,Et=F-Zt+2*l,Lt=T-Nt+3*l,Ht=b-_t+3*l,$t=C-yt+3*l,le=F-ut+3*l,q=T-1+4*l,be=b-1+4*l,Gt=C-1+4*l,me=F-1+4*l,kt=g&255,Pe=m&255,oe=y&255,et=_&255,L=a[kt+a[Pe+a[oe+a[et]]]]%32,R=a[kt+Y+a[Pe+Z+a[oe+ct+a[et+wt]]]]%32,it=a[kt+tt+a[Pe+bt+a[oe+Ot+a[et+Zt]]]]%32,At=a[kt+Nt+a[Pe+_t+a[oe+yt+a[et+ut]]]]%32,vt=a[kt+1+a[Pe+1+a[oe+1+a[et+1]]]]%32,Wt=.6-T*T-b*b-C*C-F*F;Wt<0?h=0:(Wt*=Wt,h=Wt*Wt*this._dot4(r[L],T,b,C,F));let zt=.6-Rt*Rt-Vt*Vt-gt*gt-Pt*Pt;zt<0?u=0:(zt*=zt,u=zt*zt*this._dot4(r[R],Rt,Vt,gt,Pt));let St=.6-O*O-$*$-ot*ot-Et*Et;St<0?d=0:(St*=St,d=St*St*this._dot4(r[it],O,$,ot,Et));let Tt=.6-Lt*Lt-Ht*Ht-$t*$t-le*le;Tt<0?p=0:(Tt*=Tt,p=Tt*Tt*this._dot4(r[At],Lt,Ht,$t,le));let re=.6-q*q-be*be-Gt*Gt-me*me;return re<0?f=0:(re*=re,f=re*re*this._dot4(r[vt],q,be,Gt,me)),27*(h+u+d+p+f)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var Qc=class i extends oi{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=wg(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Cn(this.width,this.height,{type:On,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new pn({defines:Object.assign({},Kc.defines),uniforms:di.clone(Kc.uniforms),vertexShader:Kc.vertexShader,fragmentShader:Kc.fragmentShader,blending:ni,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new tc,this.normalMaterial.blending=ni,this.pdMaterial=new pn({defines:Object.assign({},Jc.defines),uniforms:di.clone(Jc.uniforms),vertexShader:Jc.vertexShader,fragmentShader:Jc.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new pn({defines:Object.assign({},jc.defines),uniforms:di.clone(jc.uniforms),vertexShader:jc.vertexShader,fragmentShader:jc.fragmentShader,blending:ni}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new pn({uniforms:di.clone(Zs.uniforms),vertexShader:Zs.vertexShader,fragmentShader:Zs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:hc,blendDst:Qr,blendEquation:hs,blendSrcAlpha:lc,blendDstAlpha:Qr,blendEquationAlpha:hs}),this.blendMaterial=new pn({uniforms:di.clone(Lu.uniforms),vertexShader:Lu.vertexShader,fragmentShader:Lu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:hh,blendSrc:hc,blendDst:Qr,blendEquation:hs,blendSrcAlpha:lc,blendDstAlpha:Qr,blendEquationAlpha:hs}),this._fsQuad=new ts(null),this._originalClearColor=new Se,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new ws;s.format=Ss,s.type=ur,this.normalRenderTarget=new Cn(this.width,this.height,{minFilter:Gn,magFilter:Gn,type:On,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=U0(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ni,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ni,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ni,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=ni,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ni,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Du,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}let r=new Ms(s,t,t,ji,ii);return r.wrapS=Ns,r.wrapT=Ns,r.needsUpdate=!0,r}};Qc.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var tl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Nu=class extends oi{constructor(){super(),this.isOutputPass=!0,this.uniforms=di.clone(tl.uniforms),this.material=new qo({name:tl.name,uniforms:this.uniforms,vertexShader:tl.vertexShader,fragmentShader:tl.fragmentShader}),this._fsQuad=new ts(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},an.getTransfer(this._outputColorSpace)===gn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===to&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var bg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var fo=class i extends oi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Bt(t.x,t.y):new Bt(256,256),this.clearColor=new Se(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(r,o,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Cn(r,o,{type:On,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Cn(r,o,{type:On,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=bg;this.highPassUniforms=di.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=di.clone(Zs.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:Zs.vertexShader,fragmentShader:Zs.fragmentShader,premultipliedAlpha:!0,blending:lr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Se,this._oldClearAlpha=1,this._basic=new zi,this._fsQuad=new ts(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Bt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new pn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Bt(.5,.5)},direction:{value:new Bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new pn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};fo.BlurDirectionX=new Bt(1,0);fo.BlurDirectionY=new Bt(0,1);var Sg={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:.001953125}},vertexShader:`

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

		}`};var Eg={name:"VerticalBlurShader",uniforms:{tDiffuse:{value:null},v:{value:.001953125}},vertexShader:`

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

		}`};var ga=1.25;je.tonemapping_pars_fragment=je.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    const float K = 0.8;
    vec3 u = clamp( ( color - K ) / ${(ga-.8).toFixed(4)}, 0.0, 1.0 );
    vec3 shoulder = K + ( 1.0 - K ) * ( 1.0 - ( 1.0 - u ) * ( 1.0 - u ) );
    return mix( color, shoulder, step( K, color ) );
  }`);var Fu=class extends oi{constructor(t){super(),this.fn=t,this.needsSwap=!1}render(){this.fn()}},F0=class extends oi{constructor(t,e,n,s){super(),this.scene=t,this.camera=e,this.needsSwap=!1,this.enabled=!1,this.mats=new Set,this.rt=new Cn(n,s,{type:On}),this.bloom=new fo(new Bt(n,s),.35,.35,.9),this.black=[ls,Zn,wn].map(r=>new zi({color:0,side:r})),this.none=new zi({colorWrite:!1,depthWrite:!1}),this.cache=new Map,this.bg=new Se(0,0,0),this.addMat=new pn({uniforms:{tDiffuse:{value:null},uK:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float uK; varying vec2 vUv; void main() { gl_FragColor = vec4( texture2D( tDiffuse, vUv ).rgb * uK, 1.0 ); }",blending:lr,depthTest:!1,depthWrite:!1,transparent:!0}),this.quad=new ts(this.addMat)}get strength(){return this.bloom.strength}set strength(t){this.bloom.strength=t}get radius(){return this.bloom.radius}set radius(t){this.bloom.radius=t}get threshold(){return this.bloom.threshold}set threshold(t){this.bloom.threshold=t}setSize(t,e){this.rt.setSize(t,e),this.bloom.setSize(t,e)}blackOf(t){if(!t.isShaderMaterial&&t.onBeforeCompile===Yi.prototype.onBeforeCompile)return this.black[t.side]||this.black[0];let e=this.cache.get(t);if(e)return e;let n=`
  gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
}`;e=t.clone(),t.isShaderMaterial&&(e.uniforms=t.uniforms,e.fragmentShader=t.fragmentShader.replace(/}\s*$/,n));let s=t.onBeforeCompile;e.onBeforeCompile=(o,a)=>{s&&s.call(t,o,a),o.fragmentShader=o.fragmentShader.replace(/}\s*$/,n)};let r=t.customProgramCacheKey?t.customProgramCacheKey.bind(t):null;return e.customProgramCacheKey=()=>`glow-black-${r?r():""}`,Object.assign(e,{transparent:!1,opacity:1,blending:Lr,depthWrite:!0}),e.needsUpdate=!0,this.cache.set(t,e),e}render(t,e,n){if(!this.mats.size)return;let s=[],r=[];this.scene.traverseVisible(u=>{if(u.isLight||!u.material)return;let d=Array.isArray(u.material)?u.material:[u.material],p=d.some(x=>this.mats.has(x));if(!u.isMesh){p||r.push(u);return}if(p&&d.every(x=>this.mats.has(x)))return;if(!p&&d.every(x=>x.transparent||x.colorWrite===!1)){r.push(u);return}s.push([u,u.material]);let f=d.map(x=>this.mats.has(x)?x:x.transparent?this.none:this.blackOf(x));u.material=Array.isArray(u.material)?f:f[0]});for(let u of r)u.visible=!1;let o=this.scene.background,a=t.shadowMap.autoUpdate,c=t.getClearColor(new Se),l=t.getClearAlpha();this.scene.background=this.bg,t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(this.scene,this.camera),this.scene.background=o,t.shadowMap.autoUpdate=a,t.setClearColor(c,l);for(let u of r)u.visible=!0;for(let[u,d]of s)u.material=d;this.bloom.render(t,null,this.rt,0,!1),this.addMat.uniforms.tDiffuse.value=this.bloom.renderTargetsHorizontal[0].texture;let h=t.autoClear;t.autoClear=!1,t.setRenderTarget(n),this.quad.render(t),t.autoClear=h}},Uu={draft:{samples:0,ao:!1,shadow:1024,contact:256,bloom:!0},high:{samples:4,ao:!0,shadow:2048,contact:512,bloom:!0},ultra:{samples:8,ao:!0,shadow:4096,contact:1024,bloom:!0}};function Tg({canvas:i,width:t=1600,height:e=900,floorY:n=-1.5,span:s=4.5,quality:r="high",softShadow:o=[3.4,3.2,3],keyDir:a=[-.42,.86,.48]}={}){let c=Uu[r]||Uu.high,l=new eu({canvas:i,antialias:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});l.toneMapping=to,l.toneMappingExposure=1,l.outputColorSpace=hi,l.shadowMap.enabled=!0,l.shadowMap.type=Jr;let h=new Sr,u=new Se().setRGB(ga,ga,ga,$r);h.background=u;let d=new ea(l);h.environment=d.fromScene(new Au,.04,.1,100,{size:128}).texture,h.environmentIntensity=.6;let p=(()=>{let ut=new Sr;ut.background=new Se("#030304");let Rt=(Vt,gt,Pt,O)=>{let $=new hn(new Rr(Vt,gt),new zi({color:new Se(1,1,1).multiplyScalar(O),side:wn}));$.position.copy(new k(...Pt).normalize().multiplyScalar(12)),$.lookAt(0,0,0),ut.add($)};return Rt(9,5,[-.3,1,.3],5),Rt(1.4,10,[-.9,.25,.4],6),Rt(3,2,[.5,.6,.7],8),d.fromScene(ut,.01,.1,100,{size:128}).texture})(),f=new gi(30,t/e,.05,200),x=new k(...a).normalize(),g=new jr("#ffffff",1.55);g.castShadow=!0,g.shadow.mapSize.set(c.shadow,c.shadow),g.shadow.radius=5,g.shadow.bias=-4e-4,g.shadow.normalBias=.015,Object.assign(g.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.5,far:40}),h.add(g,g.target);let m=new jr("#eef3ff",.4);m.position.set(5,1.5,3.5);let y=new jr("#ffffff",.9);y.position.set(2,3.5,-6),h.add(m,y,new ic("#ffffff","#dde2ea",.25));let _=c.contact,M=()=>{let ut=new Cn(_,_);return ut.texture.generateMipmaps=!1,ut},S=[M(),M()],w=[M(),M()],v=new cr(-s,s,s,-s,0,3);v.rotation.x=Math.PI/2;let E=new Yo;E.userData.darkness={value:1},E.onBeforeCompile=ut=>{ut.uniforms.darkness=E.userData.darkness,ut.fragmentShader=`uniform float darkness;
`+ut.fragmentShader.replace("gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );","gl_FragColor = vec4( vec3( 0.0 ), ( 1.0 - fragCoordZ ) * darkness );")},E.depthTest=!1,E.depthWrite=!1;let T=ut=>new pn({uniforms:di.clone(ut.uniforms),vertexShader:ut.vertexShader,fragmentShader:ut.fragmentShader,depthTest:!1}),b=T(Sg),C=T(Eg),F=new ts,X=([ut,Rt],Vt,gt)=>{for(let Pt=0;Pt<gt;Pt++)F.material=b,b.uniforms.tDiffuse.value=ut.texture,b.uniforms.h.value=Vt/_,l.setRenderTarget(Rt),F.render(l),F.material=C,C.uniforms.tDiffuse.value=Rt.texture,C.uniforms.v.value=Vt/_,l.setRenderTarget(ut),F.render(l)},U=new pn({uniforms:{tSoft:{value:S[0].texture},tNear:{value:w[0].texture},uCenter:{value:new Bt},uSpan:{value:s},uBG:{value:ga},uSoft:{value:.38},uNear:{value:.55},uMax:{value:1}},vertexShader:`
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
      }`}),H=new hn(new Rr(400,400).rotateX(-Math.PI/2),U);H.position.y=n,H.renderOrder=-10,H.userData.noAO=!0,h.add(H);let z=new Set,B=ut=>{let Rt=h.background,Vt=l.getClearColor(new Se),gt=l.getClearAlpha(),Pt=l.shadowMap.autoUpdate;h.background=null,H.visible=!1,l.shadowMap.autoUpdate=!1,l.setClearColor(0,0),h.overrideMaterial=E;for(let[O,$,ot,Et,Lt]of[[S,...o,!0],[w,.5,1.1,2,!1]]){let Ht=[];if(Lt)for(let $t of z)$t.visible&&($t.visible=!1,Ht.push($t));v.far=$,v.position.set(ut.x,n-.002,ut.z),v.updateProjectionMatrix(),v.updateMatrixWorld(),l.setRenderTarget(O[0]),l.clear(),l.render(h,v);for(let $t of Ht)$t.visible=!0;X(O,ot,Et)}h.overrideMaterial=null,l.setRenderTarget(null),l.setClearColor(Vt,gt),l.shadowMap.autoUpdate=Pt,H.visible=!0,h.background=Rt,U.uniforms.uCenter.value.set(ut.x,ut.z)},J=new Set([H]),W=ut=>{for(let Rt of J)Rt.visible=ut&&Rt.userData.show!==!1},Y=new Cn(t,e,{type:On,samples:c.samples}),Z=new Pu(l,Y);Z.addPass(new Iu(h,f));let ct=new Qc(h,f,t,e);ct.updateGtaoMaterial({radius:.2,distanceExponent:1.4,thickness:1.2,scale:1,samples:16,distanceFallOff:1,screenSpaceRadius:!1}),ct.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:16}),ct.blendIntensity=.95,ct.enabled=c.ao,Z.addPass(new Fu(()=>W(!1))),Z.addPass(ct),Z.addPass(new Fu(()=>W(!0)));let wt=new fo(new Bt(t,e),.55,.45,ga+.4);wt.enabled=c.bloom,Z.addPass(wt);let tt=new F0(h,f,t,e);Z.addPass(tt),Z.addPass(new Nu);let bt={w:t,h:e,pr:1},Ot=(ut,Rt=t,Vt=e)=>{t=Rt,e=Vt,bt.w=Rt,bt.h=Vt,bt.pr=ut,l.setPixelRatio(ut),l.setSize(t,e,!1),Z.setPixelRatio(ut),Z.setSize(t,e)};Ot(1);let Zt=new k,Nt=new k;return{renderer:l,scene:h,camera:f,composer:Z,gtao:ct,bloom:wt,glow:tt,key:g,floor:H,darkEnv:p,floorY:n,size:bt,softSkip:z,resize:Ot,frame:({az:ut=0,el:Rt=.2,dist:Vt=8,target:gt=[0,0,0],shift:Pt=[0,0],fov:O=30}={},$=null)=>{Zt.set(gt[0],gt[1],gt[2]),f.fov!==O&&(f.fov=O,f.updateProjectionMatrix()),f.position.set(Zt.x+Vt*Math.cos(Rt)*Math.sin(ut),Zt.y+Vt*Math.sin(Rt),Zt.z+Vt*Math.cos(Rt)*Math.cos(ut)),f.lookAt(Zt),f.setViewOffset(t,e,-Pt[0],-Pt[1],t,e),f.updateMatrixWorld(),Nt.copy($||Zt),g.target.position.copy(Nt),g.position.copy(Nt).addScaledVector(x,10),g.target.updateMatrixWorld(),g.updateMatrixWorld(),B(Nt),Z.render()},project:ut=>{let Rt=ut.clone().project(f);return Rt.z>1?null:[(Rt.x*.5+.5)*t,(-Rt.y*.5+.5)*e]},markClear:ut=>(J.add(ut),ut),setQuality:ut=>{let Rt=Uu[ut]||Uu.high;ct.enabled=Rt.ao;for(let Vt of[Z.renderTarget1,Z.renderTarget2])Vt.samples=Rt.samples,Vt.dispose()}}}var el=[["\u6574\u673A\u6982\u89C8","\u673A\u68B0\u873B\u8713","\u62D6\u52A8\u673A\u8EAB\uFF0C\u89C2\u5BDF\u56DB\u7247\u900F\u660E\u8584\u7FFC\u3001\u53CC\u4FA7\u590D\u773C\u4E0E\u5206\u8282\u957F\u5C3E\u7684\u8FDE\u63A5\u65B9\u5F0F\u3002","OVERVIEW"],["\u590D\u773C\u5206\u5C42","\u590D\u773C\u5206\u5C42","\u955C\u7247\u548C\u73AF\u5F62\u652F\u67B6\u6CBF\u89C6\u8F74\u5C55\u5F00\u3002\u8F6C\u5230\u4FA7\u9762\uFF0C\u53EF\u4EE5\u770B\u5230\u955C\u7247\u540E\u65B9\u7684\u53D1\u5149\u7ED3\u6784\u3002","OPTICS"],["\u7FFC\u7EC4\u7ED3\u6784","\u7FFC\u7EC4\u7ED3\u6784","\u524D\u540E\u7FFC\u9010\u5C42\u5C55\u5F00\uFF0C\u9732\u51FA\u7FFC\u819C\u4E0B\u7684\u652F\u6491\u7EC6\u8109\u3002\u987A\u7740\u7FFC\u8109\u5411\u5185\u770B\uFF0C\u627E\u5230\u7FFC\u6839\u7684\u94F0\u94FE\u3002","WING SYSTEM"],["\u632F\u7FC5\u60AC\u505C","\u632F\u7FC5\u60AC\u505C","\u56DB\u7FFC\u4EE5\u6BCF\u79D2 13 \u6B21\u7684\u8282\u594F\u632F\u52A8\u3002\u5207\u6362\u5230\u6162\u653E\uFF0C\u89C2\u5BDF\u524D\u540E\u7FFC\u4EA4\u9519\u62CD\u52A8\u548C\u8DB3\u90E8\u6536\u62E2\u3002","HOVER \xB7 1\xD7"],["\u6574\u673A\u62C6\u89E3","\u6574\u673A\u62C6\u89E3","\u62D6\u52A8\u4E0B\u65B9\u6ED1\u6746\uFF0C\u628A\u5916\u7532\u548C\u5185\u90E8\u673A\u6784\u9010\u6B65\u5206\u5F00\u3002\u6253\u5F00\u56FE\u5C42\uFF0C\u53EF\u5355\u72EC\u9690\u85CF\u4EFB\u4E00\u7EC4\u4EF6\u3002","EXPLODED VIEW"],["\u88C5\u914D\u8FC7\u7A0B","\u88C5\u914D\u8FC7\u7A0B","\u4ECE\u94FA\u5F00\u7684\u96F6\u4EF6\u5F00\u59CB\uFF0C\u5148\u88C5\u5185\u90E8\u673A\u6784\uFF0C\u518D\u63A5\u4E0A\u8179\u8282\u548C\u8DB3\u90E8\uFF0C\u6700\u540E\u6263\u5408\u56DB\u7FFC\u3002","ASSEMBLY"]],nl=["\u52A8\u529B\u673A\u6784","\u80F8\u90E8\u5916\u7532","\u8179\u90E8\u8282\u6BB5","\u516D\u8DB3","\u8DB3\u722A","\u5934\u90E8","\u590D\u773C","\u53E3\u5668","\u89E6\u89D2","\u7FFC\u6839\u94F0\u94FE","\u7FFC\u8109","\u7FFC\u819C","\u7FFC\u7F18"],Hb={pin:"M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13z M12 6.2a2.8 2.8 0 1 1-.1 0",layers:"M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5",full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",info:"M12 22a10 10 0 1 0 0-20 10 10 0 1 0 0 20 M12 11v5 M12 7.2v.4",play:"M5 3l15 9-15 9z",pause:"M5 4h4v16H5zM15 4h4v16h-4z",next:"M4 12h16m-7-7 7 7-7 7",prev:"M20 12H4m7 7-7-7 7-7",plus:"M5 12h14M12 5v14",minus:"M5 12h14",close:"M6 6l12 12M18 6 6 18",reset:"M4 4v6h6 M4 10a8.5 8.5 0 1 1 1 7",mouse:"M6 8a6 6 0 1 1 12 0v8a6 6 0 1 1-12 0z M12 6v4",rotate:"M6 8c-6 1-6 8 5 8h3m-3-3 3 3-3 3 M18 16c6-1 6-8-5-8H9m3-3L9 8l3 3",box:"M12 2l8 4-8 4-8-4z M3 10l7 4v8l-7-4z M21 10l-7 4v8l7-4z",build:"M4 8l8-5 8 5v8l-8 5-8-5z M4 8l8 5 8-5 M12 13v8 M8 5.5l8 5"},il=i=>'<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+Hb[i]+'"/></svg></i>';var ce=i=>document.getElementById(i),es=ce("scene"),ms=ce("stage"),Cs=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),po=Math.PI/180,Rs=i=>(i=Cs(i),i*i*(3-2*i)),qn=(i,t,e)=>i+(t-i)*e,Rg=i=>String(i).padStart(2,"0"),$s=(i,t,e)=>i.setAttribute("aria-"+t,String(e));document.querySelectorAll("[data-icon]").forEach(i=>i.innerHTML=il(i.dataset.icon));ce("help").onclick=()=>ce("about").showModal();ce("done").onclick=()=>ce("about").close();ce("about").onclick=i=>{i.target===ce("about")&&i.target.getBoundingClientRect().left>i.clientX&&ce("about").close()};function O0(i){document.body.toggleAttribute("data-focus",i),$s(ce("full"),"pressed",i),ce("full").title=i?"\u9000\u51FA\u5168\u5C4F (F)":"\u5168\u5C4F (F)",$s(ce("full"),"label",ce("full").title)}function Cg(){O0(!1),document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}ce("full").onclick=()=>{if(document.body.hasAttribute("data-focus")||document.fullscreenElement)return Cg();O0(!0),document.fullscreenEnabled&&document.documentElement.requestFullscreen().catch(()=>{})};document.addEventListener("fullscreenchange",()=>O0(!!document.fullscreenElement));document.addEventListener("keydown",i=>{i.key==="Escape"&&document.body.hasAttribute("data-focus")&&!ce("about").open&&Cg()});ce("steps").childElementCount||(ce("steps").innerHTML=el.map(([i],t)=>"<button><b>"+Rg(t+1)+"</b>"+i+il("next")+"</button>").join(""));var Bu=Array.from(ce("steps").children),Ag=matchMedia("(prefers-reduced-motion: reduce)"),B0=i=>i.getWorldPosition(new k);async function Gb(){let i=()=>new Promise(et=>requestAnimationFrame(()=>setTimeout(et,0)));performance.mark("ax-start");let t=Tg({canvas:es,width:ms.clientWidth,height:ms.clientHeight,floorY:-1,span:12,softShadow:[1.12,1.6,3],quality:"draft"});t.bloom.enabled=!1,t.glow.enabled=!1,t.scene.environmentIntensity=.3,t.key.intensity=1.05;for(let et of t.scene.children)et.isDirectionalLight&&et!==t.key&&Math.abs(et.intensity-.4)<.001&&(et.intensity=.55),et.isHemisphereLight&&(et.intensity=.45);let e=t.floor.material.uniforms;e.uSoft.value=6,e.uMax.value=.45,e.uNear.value*=.35,performance.mark("ax-studio"),await i();let n=Zp(Yp.cyan,{darkEnv:t.darkEnv}),s=fg(n,{floorY:-1,env:t.scene.environment});t.scene.add(s.root),s.clear.forEach(et=>t.markClear(et)),s.softSkip.forEach(et=>t.softSkip.add(et)),performance.mark("ax-geometry"),await i(),s.root.rotation.order="YXZ",s.root.updateMatrixWorld(!0),s.fp.freeze({root:s.root,layers:uo,center:[0,0],width:21});let r=s.fp.floorBox.getCenter(new k),o=s.fp.floorBox.getSize(new k),{collapse:a,windows:c,durs:l}=Zc.plan;s.fp.schedule({collapse:a,windows:c,durs:l}),performance.mark("ax-freeze");let h=new Map(s.ex.parts.map(et=>[et.obj,et])),u=s.anchors,d=[[u.eyeL,"\u590D\u773C",1,-1,1],[u.wing,"\u524D\u7FFC",2,1,1],[u.abdTip,"\u8179\u8282",4,1,-1]].map(([et,L,R,it,At])=>{let vt=document.createElement("button");return vt.className="pin",vt.innerHTML='<svg aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1"/></svg><b></b><span>'+L+"</span>",vt.onclick=()=>ot(R),ce("pins").append(vt),{b:vt,obj:et,dir:it,top:At}}),p=new Set,f=0,x=0,g=!1,m=1,y=0,_=0,M=0,S=0,w=!0,v=0,E=!0,T=null,b=null,C=0,F=0,X=!1,U=!1,H=[],z="",B=-1,J=["normal","slow","fly"],W=[],Y=[],Z=()=>z==="fly"?2.45:f===5?7.7:0,ct=(et,L)=>{et.textContent!==L&&(et.textContent=L)};function wt(){let et=U||!X?"\u7EE7\u7EED\u52A8\u4F5C":"\u6682\u505C\u52A8\u4F5C";ce("pauseMotion").title!==et&&(ce("pauseMotion").title=et,$s(ce("pauseMotion"),"label",et),ce("pauseMotion").innerHTML=il(U||!X?"play":"pause"))}function tt(et,L,R){let it=z==="slow"?.1:1;ct(ce("hz"),Number((et.flap*13*it).toFixed(1))+" Hz"),ct(ce("optics"),Math.round(100*Math.max(et.eyes,et.eyeBreakdown))+"%"),ct(ce("rpm"),Math.round(1400*et.motor)+" rpm"),ct(ce("battery"),Math.round(et.power*(97-.06*L))+"%");let At=-1;uo.forEach((Wt,zt)=>{let{placed:St,total:Tt}=R[Wt];St>0&&(At=zt);let re=St+"/"+Tt;if(Y[zt].textContent!==re){ct(Y[zt],re);let K=100*St/Tt+"%",Ut=W[zt];ct(Ut.lastChild,re),Ut.style.setProperty("--placed",K),Y[zt].parentNode.style.setProperty("--placed",K),Ut.classList.toggle("in",St===Tt)}}),f===5&&(At!==B&&(B>=0&&W[B].classList.remove("latest"),At>=0&&W[At].classList.add("latest"),B=At),ct(ce("currentLayer"),At<0?"\u5E73\u94FA \xB7 13 \u5C42":At===12&&R[uo[12]].placed===R[uo[12]].total?"13 \u5C42\u5168\u90E8\u5C31\u4F4D":nl[At]+"  "+Y[At].textContent));let vt=Z();vt&&(ce("timeline").value=Math.round(x*1e3),ce("timeline").style.setProperty("--pct",Cs(x/vt)*100+"%"),ct(ce("seconds"),Math.min(x,vt).toFixed(2)+" s")),ms.dataset.frame=L.toFixed(3),wt()}function bt(){for(let[et,L,R]of H){et.material=L;for(let it of R)it.dispose()}H.length&&Vt(),H=[],ce("pick").hidden=!0}function Ot(et){bt();let L=new Fn({color:16747061,emissive:16733952,emissiveIntensity:.68,roughness:.36,side:wn});for(let R of s.ex.parts)R.layer===et.layer&&R.obj.traverse(it=>{!it.isMesh||H.some(At=>At[0]===it)||(H.push([it,it.material,H.length?[]:[L]]),it.material=Array.isArray(it.material)?it.material.map(()=>L):L)});Vt()}function Zt(){let et=ms.clientWidth,L=ms.clientHeight;if(ce("pins").hidden=!E||f!==0||v>0||p.size>0||!!T,ce("pins").hidden)return;let R=[];for(let{b:it,obj:At,dir:vt,top:Wt}of d){let zt=t.project(B0(At));if(!zt||zt[0]<16||zt[0]>et-16||zt[1]<42||zt[1]>L-55){it.hidden=!0;continue}let[St,Tt]=zt,re=et<590?40:Cs(.085*et,66,120),K=L<470?32:Cs(.082*L,42,85),Ut=(At===u.wing?1.32:1)*re,Ct=St+Ut+54>et?-1:St-Ut<54?1:vt,ue=Tt-K<64?1:Tt+K+66>L?-1:Wt,Xt=Ut*Ct,Yt=Cs((At===u.wing?.57:1)*K*ue,(et<871&&L>410?102:68)-Tt,L-55-Tt),_e=St+Xt+Ct*23,Re=Tt+Yt;it.hidden=R.some(([xt,de,Ae,qt])=>Math.hypot(xt-St,de-Tt)<34||Math.abs(_e-Ae)<60&&Math.abs(Re-qt)<31||Math.hypot(_e-xt,Re-de)<39),!it.hidden&&(R.push([St,Tt,_e,Re]),it.style.left=St+"px",it.style.top=Tt+"px",it.classList.toggle("left",Ct<0),it.style.setProperty("--dx",Xt+"px"),it.style.setProperty("--dy",Yt+"px"),it.querySelector("path").setAttribute("d","M 0 0 L "+Xt*.62+" "+Yt+" H "+Xt))}}let Nt="";function _t(){let et=ms.clientWidth,L=ms.clientHeight;!et||!L||Nt===et+"x"+L||(Nt=et+"x"+L,t.resize(Math.min(2,Math.max(1.65,devicePixelRatio),Math.sqrt(27e5/(et*L))),et,L),Vt())}let yt=0;function ut(et){v=Cs(et);let L=Math.round(v*100);ce("amount").value=L,ce("degree").value=L+"%",ce("amount").style.setProperty("--pct",L+"%"),$s(ce("explode"),"pressed",L>0),ce("explode").querySelector("span").textContent=L>0?"\u5408\u62E2":"\u62C6\u89E3"}function Rt(){let et=ms.clientWidth,L=ms.clientHeight,R=et/L,it=Rs((x-.28)/1.28),At=z==="fly",vt=[2.3,16,18.37,At?Math.min(24.5,22.05+x):Math.min(13.6,12.25+x),2.3,Math.min(12.22,4.52+x)][f];f===4&&X&&ut(qn(yt,1,Rs(x/1.7))),f===0&&X&&ut(yt*(1-Rs(x/1.4)));let Wt=Zc.state(vt),zt=Wt.body;if(Wt.apart=v,f===1&&(Wt.eyeBreakdown=it,Wt.eyes=.9+.1*it,Wt.motor=1+5*it),f===2&&(Wt.wingBreakdown=it),f===3&&!At){let qt=z==="slow"?.1:1;Wt.t=12.25+x*qt,Wt.spinT=Zc.state(Math.min(13.6,Wt.t)).spinT+6*Math.max(0,Wt.t-13.6),x>1.35&&(zt.pos.y+=.037*Math.sin((x-1.35)*qt*5.8))}At&&(zt.yaw=qn(-6,zt.yaw-360,Rs(x/.83)));let St=At?Rs((vt-23.66)/.47)*3.6*Math.max(1,1.18/R):0;s.root.position.set(zt.pos.x,-1+zt.pos.y+St,zt.pos.z),s.root.rotation.set(zt.pitch*po,zt.yaw*po,zt.roll*po),s.root.updateMatrixWorld(!0),s.fp.restore();let Tt=s.ex.pose(Wt.apart,Wt.spinT);s.pose(Wt),s.root.updateMatrixWorld(!0);let re=s.fp.apply(vt);s.root.updateMatrixWorld(!0);let K=Mg(s,Wt,vt,-1);for(let qt of s.ex.parts)qt.obj.visible=!p.has(qt.layer);let Ut=f===5?re.placed:v>0?Tt.placed:s.ex.total;ce("count").firstElementChild.textContent=Ut.toLocaleString("en-US"),ce("count").lastElementChild.textContent=f===5||v>0?"\u4E2A\u5DF2\u5C31\u4F4D":"\u4E2A\u96F6\u4EF6",tt(Wt,vt,f===5?re.perLayer:Tt.perLayer);let Ct=Math.max(1,(R<1&&f===0?1.065:1.18)/R),ue={x:r.x,y:-1,z:r.z,dist:Math.max((o.z+.55)/.4,(o.x+.6)/(.45*R))},Xt=Zc.camAt(vt,zt,{head:B0(u.head).toArray(),wing:B0(u.wing).toArray(),flat:ue},-1),Yt=Xt.az/po,_e=Xt.el/po,Re=Xt.dist,xt=Xt.target;if(f===0||f===4)Yt=qn(R<1?28:41,47,v),_e=qn(R<1?29:23,24,v),Re=qn(7.8,10.7,v)*Ct,xt=[0,qn(-.19,.03,v),qn(-.88,-.67,v)];else if(f===1)Re=2.9*Math.max(1,1.07/R),xt[2]+=.17;else if(f===2)Re=7.18*Math.max(1,1.35/R),xt[1]+=.27,xt[2]-=.185;else if(f===3&&!At)Re=8.54*Ct,xt=[0,.31,-.59];else if(At){let qt=Rs(x/.87);Yt=qn(R<1?28:41,Yt,qt),_e=qn(23,_e,qt),Re=qn(7.8,Re,qt)*Ct*(1+(R<1?.25:.07)*Math.sin(qt*Math.PI)),xt=[qn(0,xt[0],qt),qn(-.19,xt[1],qt),qn(-.88,xt[2],qt)]}else if(f===5){let qt=Rs((vt-5.04)/1.41),Be=Rs((vt-6.55)/1.26),fn=Rs((vt-8.25)/2.55),zn=Rs((vt-10.77)/1.25),Yn=(6.23+2*Be-.43*fn)*Math.max(1,(.9+.36*Be)/R);Yt=qn(0,qn(40+4*(vt-4.9),41,zn),qt),_e=qn(89.75,qn(46,23.5,fn),qt);let Vi=ue.dist*(et>=750&&L>470?1.13:1);Re=Vi*Math.pow(Yn/Vi,qt),xt=[r.x*(1-qt),qn(-1,-.04-.11*fn,qt),qn(r.z,-.34-.54*Be,qt)]}xt[1]+=K;let de=f===5&&et>=750&&L>470?69:0,Ae=[Yt*po+y,Cs(_e*po+_,-1.47,1.567),Re/m,...xt,M+de,S];if(T){let qt=Rs((performance.now()-T.at)/560);qt>=1?T=null:Ae=Ae.map((Be,fn)=>qn(T.from[fn],Be,qt))}b=Ae,t.floor.visible=Ae[1]>=-.015,t.frame({az:Ae[0],el:Ae[1],dist:Ae[2],target:Ae.slice(3,6),shift:Ae.slice(6)},s.root.position),Zt()}function Vt(){w=!0,C||(C=requestAnimationFrame(gt))}function gt(et){C=0;let L=F?Cs((et-F)*.001,0,.24):0;F=et,!U&&(X||g)&&(x+=L),z==="fly"&&!U&&x>=2.45&&(ot(0,!1,!0),$()),g&&x>=[5,5,5,6,5,10][f]&&(f===5?Pt(!1):ot(f+1,!0)),(w||T||X&&!U)&&(Rt(),w=!1,X&&x>=[1.4,1.65,1.65,1/0,1.7,7.7][f]&&(X=!1,wt())),(T||g||X&&!U)&&!C&&(C=requestAnimationFrame(gt))}function Pt(et){g=et,ce("tour").innerHTML=il(et?"pause":"play")+"<span>"+(et?"\u6682\u505C\u5BFC\u89C8":"\u81EA\u52A8\u5BFC\u89C8")+"</span>",ce("tour").title=et?"\u6682\u505C\u5BFC\u89C8 (T)":"\u81EA\u52A8\u5BFC\u89C8 (T)",$s(ce("tour"),"label",ce("tour").title),$s(ce("tour"),"pressed",et),et&&(x=0,F=0,Vt())}function O(){bt(),g&&Pt(!1),T&&(T=null,Vt()),ce("pick").hidden=!0}function $(){y=_=M=S=0,m=1,ce("zoom").value="100%",Vt()}function ot(et,L=!1,R=!1,it="normal"){bt(),L||Pt(!1),ce("pick").hidden=!0,R||Ht(!1),et=(et+6)%6,z=et===3?it:"",!R&&b&&!Ag.matches&&et!==5&&z!=="fly"?T={from:b,at:performance.now()}:T=null;let At=f;f=et,x=0,F=0,U=!1,yt=v,X=!R&&(et!==0||v>0),et!==0&&et!==4&&ut(0),(L||et===5||et===3)&&$t(),R||$(),Ag.matches&&!L&&X&&[0,1,2,4].includes(et)&&(x=2),Bu.forEach((vt,Wt)=>{vt.classList.toggle("active",et===Wt),$s(vt,"current",et===Wt?"step":"false")}),At!==et&&ms.clientWidth<801&&(ce("steps").scrollLeft=Bu[et].offsetLeft-Bu[0].offsetLeft-10),ce("subject").textContent=el[et][1],ce("description").textContent=el[et][2],ce("en").textContent=el[et][3],z==="slow"&&(ce("en").textContent="HOVER \xB7 0.1\xD7",ce("subject").textContent="\u632F\u7FC5\u6162\u653E",ce("description").textContent="\u4EE5\u5341\u5206\u4E4B\u4E00\u901F\u5EA6\u64AD\u653E\u3002\u7559\u610F\u56DB\u7247\u7FC5\u8180\u5148\u540E\u62AC\u8D77\u548C\u4E0B\u538B\u7684\u65F6\u523B\u3002"),z==="fly"&&(ce("en").textContent="FLY",ce("subject").textContent="\u8F6C\u8EAB\u98DE\u79BB",ce("description").textContent="\u673A\u8EAB\u8F6C\u5411\u8FDC\u5904\uFF0C\u632F\u7FC5\u540E\u5347\u7A7A\u3002\u79BB\u5F00\u753B\u9762\u540E\u81EA\u52A8\u8FD4\u56DE\u6574\u673A\u6982\u89C8\u3002"),J.forEach(vt=>$s(ce(vt),"pressed",z===vt)),ce("ledger").hidden=et!==5,ce("timeBar").hidden=et!==5&&et!==3,ce("timeline").hidden=ce("seconds").hidden=!Z(),ce("timeline").max=Math.round(Z()*1e3),ms.dataset.mode=z||String(et),ce("num").textContent=ce("fig").textContent=Rg(et+1),Vt()}function Et(){g?(Pt(!1),U=!0,Vt()):(Pt(!0),ot(f===5?0:f,!0))}function Lt(){ot(v>.01?0:4)}function Ht(et){ce("palette").hidden=!et,$s(ce("layers"),"expanded",et)}function $t(){p.clear(),ce("panel").querySelectorAll("input").forEach(et=>et.checked=!0),Vt()}for(let[et,L]of uo.entries()){let R=document.createElement("label");R.innerHTML='<input type="checkbox" checked>'+nl[et]+"<small>"+s.ex.parts.filter(vt=>vt.layer===L).reduce((vt,Wt)=>vt+Wt.count,0)+"</small>",R.firstChild.onchange=vt=>{O(),vt.target.checked?p.delete(L):p.add(L),Vt()},ce("panel").append(R);let it=R.lastElementChild;it.textContent="",Y.push(it);let At=document.createElement("div");At.innerHTML="<span>"+nl[et]+"</span><b></b>",ce("assemblyRows").append(At),W.push(At)}J.forEach(et=>ce(et).onclick=()=>ot(3,!1,!1,et)),ce("pauseMotion").onclick=()=>{g&&Pt(!1),X?U=!U:(x=0,X=!0,U=!1),F=0,T=null,Vt(),wt()},ce("timeline").oninput=et=>{g&&Pt(!1),x=+et.target.value/1e3,X=x<Z(),F=0,U=!0,T=null,Vt()},document.addEventListener("visibilitychange",()=>{document.hidden||(F=0,Vt())}),ce("all").onclick=$t,ce("layers").onclick=()=>Ht(ce("palette").hidden),ce("close").onclick=()=>Ht(!1),ce("tags").onclick=()=>{E=!E,$s(ce("tags"),"pressed",E),Vt()},ce("explode").onclick=Lt,ce("rebuild").onclick=()=>ot(5),ce("tour").onclick=Et,ce("amount").oninput=et=>{let L=+et.target.value/100;ot(L===0?0:4,!1,!0),ut(L),Vt()},Bu.forEach((et,L)=>et.onclick=()=>ot(L)),ce("prev").onclick=()=>ot(f-1),ce("next").onclick=()=>ot(f+1);let le=new cc;function q(et,L){let R=es.getBoundingClientRect();le.setFromCamera({x:2*(et-R.left)/R.width-1,y:1-2*(L-R.top)/R.height},t.camera);for(let it of le.intersectObject(s.root,!0)){let At=null,vt=!1;for(let zt=it.object;zt;zt=zt.parent)zt.visible||(vt=!0),!At&&h.has(zt)&&(At=h.get(zt));if(!At||vt)continue;Ot(At);let Wt=uo.indexOf(At.layer);ce("pick").firstChild.textContent=nl[Wt]+"\u3000/\u3000"+s.ex.parts.filter(zt=>zt.layer===At.layer).reduce((zt,St)=>zt+St.count,0)+" \u4E2A\u96F6\u4EF6",ce("pick").hidden=!1;break}}ce("pick").lastElementChild.onclick=bt;let be=new Map,Gt=0,me=null,kt=()=>{let[et,L]=be.values();return Math.hypot(et.x-L.x,et.y-L.y)};function Pe(et){O(),m=Cs(m*et,.38,6),ce("zoom").value=Math.round(m*100)+"%",Vt()}function oe(et,L){y-=et*.006,_=Cs(_+L*.005,-2.7,1.35),Vt()}es.onpointerdown=et=>{O(),Ht(!1),es.setPointerCapture(et.pointerId),Gt=be.size?10:0,be.set(et.pointerId,{x:et.clientX,y:et.clientY})},es.onpointermove=et=>{let L=be.get(et.pointerId);if(!L)return;let R=be.size===2?kt():0,it=et.clientX-L.x,At=et.clientY-L.y;Gt+=Math.abs(it)+Math.abs(At),L.x=et.clientX,L.y=et.clientY,R>0?Pe(kt()/R):et.shiftKey||et.buttons===2?(M+=it,S+=At,Vt()):oe(it,At)},es.onlostpointercapture=es.onpointercancel=et=>be.delete(et.pointerId),es.onpointerup=et=>{be.size===1&&Gt<5&&(et.pointerType==="touch"&&me&&performance.now()-me.at<320&&Math.hypot(et.clientX-me.x,et.clientY-me.y)<28?(me=null,O(),$()):(q(et.clientX,et.clientY),me={at:performance.now(),x:et.clientX,y:et.clientY})),be.delete(et.pointerId)},es.oncontextmenu=et=>et.preventDefault(),es.onwheel=et=>{et.preventDefault(),Pe(Math.exp(-Cs(et.deltaY*(et.deltaMode?16:1),-220,220)*.00165))},es.ondblclick=ce("reset").onclick=()=>{O(),$()},ce("minus").onclick=()=>Pe(.8),ce("plus").onclick=()=>Pe(1.25),window.onkeydown=et=>{if(et.ctrlKey||et.altKey||et.metaKey||ce("about").open||et.target.tagName==="INPUT"&&et.key.startsWith("Arrow"))return;let L=et.key.toLowerCase();if(/^[1-6]$/.test(L))return ot(Number(L)-1);let R={r:"reset",t:"tour",e:"explode",a:"tags",l:"layers",f:"full","?":"help","+":"plus","=":"plus","-":"minus"}[L];R&&(et.preventDefault(),ce(R).click()),L==="escape"&&(Ht(!1),bt()),L.startsWith("arrow")&&(O(),et.preventDefault(),oe(L==="arrowleft"?20:L==="arrowright"?-20:0,L==="arrowup"?20:L==="arrowdown"?-20:0))},es.onwebglcontextlost=et=>{et.preventDefault(),ce("status").textContent="\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u6682\u505C\uFF0C\u6B63\u5728\u6062\u590D\u2026",ce("fallback").hidden=!1},es.onwebglcontextrestored=()=>location.reload(),new ResizeObserver(_t).observe(ms),performance.mark("ax-controls"),ot(0),_t(),Rt(),performance.mark("ax-rendered"),ce("fallback").hidden=!0,document.body.dataset.ready="true"}requestAnimationFrame(()=>requestAnimationFrame(async()=>{try{await Gb()}catch(i){console.error(i),ce("status").textContent="\u4E09\u7EF4\u6A21\u578B\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u652F\u6301\u5E76\u5237\u65B0"}}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
