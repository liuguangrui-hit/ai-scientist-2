var yh=0,qc=1,vh=2;var Rr=1,Mh=2,Vn=3,ni=0,Je=1,Ke=2,oi=0,Vi=1,Yc=2,$c=3,Zc=4,bh=5,Si=100,Sh=101,Eh=102,Th=103,wh=104,Ah=200,Rh=201,Ch=202,Ih=203,bo=204,So=205,Ph=206,Lh=207,Dh=208,Uh=209,Nh=210,Fh=211,Oh=212,Bh=213,zh=214,Yo=0,$o=1,Zo=2,Gi=3,Jo=4,Ko=5,jo=6,Qo=7,Jc=0,kh=1,Hh=2,ai=0,Vh=1,Gh=2,Wh=3,ta=4,Xh=5,qh=6,Yh=7;var Kc=300,Ki=301,ji=302,ea=303,na=304,Cr=306,Ts=1e3,bi=1001,Eo=1002,Mn=1003,$h=1004;var Ir=1005;var Dn=1006,ia=1007;var Ai=1008;var On=1009,jc=1010,Qc=1011,Ns=1012,sa=1013,Ri=1014,Gn=1015,Fs=1016,ra=1017,oa=1018,Os=1020,tl=35902,el=35899,nl=1021,il=1022,En=1023,ws=1026,Bs=1027,sl=1028,aa=1029,rl=1030,ca=1031;var la=1033,Pr=33776,Lr=33777,Dr=33778,Ur=33779,ha=35840,ua=35841,da=35842,fa=35843,pa=36196,ma=37492,ga=37496,xa=37808,_a=37809,ya=37810,va=37811,Ma=37812,ba=37813,Sa=37814,Ea=37815,Ta=37816,wa=37817,Aa=37818,Ra=37819,Ca=37820,Ia=37821,Pa=36492,La=36494,Da=36495,Ua=36283,Na=36284,Fa=36285,Oa=36286;var nr=2300,To=2301,vo=2302,Uc=2400,Nc=2401,Fc=2402;var Zh=3200,Jh=3201;var ol=0,Kh=1,ci="",Fe="srgb",Wi="srgb-linear",ir="linear",ue="srgb";var Hi=7680;var Oc=519,jh=512,Qh=513,tu=514,al=515,eu=516,nu=517,iu=518,su=519,Bc=35044,Ci=35048;var cl="300 es",Ln=2e3,sr=2001;var ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mo=Math.PI/180,wo=180/Math.PI;function Nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function bd(i,t){return(i%t+t)%t}function oc(i,t,e){return(1-e)*i+e*t}function Zs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(h!==x||c!==u||l!==f||d!==g){let m=1-a,p=c*u+l*f+d*g+h*x,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let R=Math.sqrt(b),A=Math.atan2(R,p*S);m=Math.sin(m*A)/R,a=Math.sin(a*A)/R}let _=a*S;if(c=c*m+u*_,l=l*m+f*_,d=d*m+g*_,h=h*m+x*_,m===1-a){let R=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=R,l*=R,d*=R,h*=R}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+d*h+c*f-l*u,t[e+1]=c*g+d*u+l*h-a*f,t[e+2]=l*g+d*f+a*u-c*h,t[e+3]=d*g-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"YZX":this._x=u*d*h+l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h-u*f*g;break;case"XZY":this._x=u*d*h-l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-s*a,this._w=o*d-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),d=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*d,this.y=n+c*d+a*l-r*h,this.z=s+c*h+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new N,Xl=new Un,$t=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],b=s[4],_=s[7],R=s[2],A=s[5],I=s[8];return r[0]=o*x+a*S+c*R,r[3]=o*m+a*b+c*A,r[6]=o*p+a*_+c*I,r[1]=l*x+d*S+h*R,r[4]=l*m+d*b+h*A,r[7]=l*p+d*_+h*I,r[2]=u*x+f*S+g*R,r[5]=u*m+f*b+g*A,r[8]=u*p+f*_+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-n*r*d+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*o-a*l,u=a*c-d*r,f=l*r-o*c,g=e*h+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*l-d*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(d*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cc.makeScale(t,e)),this}rotate(t){return this.premultiply(cc.makeRotation(-t)),this}translate(t,e){return this.premultiply(cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cc=new $t;function ll(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ru(){let i=rr("canvas");return i.style.display="block",i}var ql={};function As(i){i in ql||(ql[i]=!0,console.warn(i))}function ou(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yl=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$l=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sd(){let i={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return As("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return As("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wi]:{primaries:t,whitePoint:n,transfer:ir,toXYZ:Yl,fromXYZ:$l,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Yl,fromXYZ:$l,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var se=Sd();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,Ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=rr("canvas")),ds.width=t.width,ds.height=t.height;let s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ed=0,Rs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lc(s[o].image)):r.push(lc(s[o]))}else r=lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Td=0,hc=new N,nn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=Dn,o=Ai,a=En,c=On,l=i.DEFAULT_ANISOTROPY,d=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Nr(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Kc;nn.DEFAULT_ANISOTROPY=1;var Ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,_=(f+1)/2,R=(p+1)/2,A=(d+u)/4,I=(h+x)/4,D=(g+m)/4;return b>_&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=I/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=D/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=D/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-x)/S,this.z=(u-d)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ro=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new nn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},or=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),$r.subVectors(this.max,Js),fs.subVectors(t.a,Js),ps.subVectors(t.b,Js),ms.subVectors(t.c,Js),gi.subVectors(ps,fs),xi.subVectors(ms,ps),Oi.subVectors(fs,ms);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Oi.z,Oi.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Oi.z,0,-Oi.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Oi.y,Oi.x,0];return!uc(e,fs,ps,ms,$r)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,fs,ps,ms,$r))?!1:(Zr.crossVectors(gi,xi),e=[Zr.x,Zr.y,Zr.z],uc(e,fs,ps,ms,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zn=[new N,new N,new N,new N,new N,new N,new N,new N],Cn=new N,Yr=new Nn,fs=new N,ps=new N,ms=new N,gi=new N,xi=new N,Oi=new N,Js=new N,$r=new N,Zr=new N,Bi=new N;function uc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bi.fromArray(i,r);let a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),c=t.dot(Bi),l=e.dot(Bi),d=n.dot(Bi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var wd=new Nn,Ks=new N,dc=new N,Xi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(dc)),this.expandByPoint(Ks.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jn=new N,fc=new N,Jr=new N,_i=new N,pc=new N,Kr=new N,mc=new N,Cs=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fc.copy(t).add(e).multiplyScalar(.5),Jr.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(fc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Jr),a=_i.dot(this.direction),c=-_i.dot(Jr),l=_i.lengthSq(),d=Math.abs(1-o*o),h,u,f,g;if(d>0)if(h=o*c-a,u=o*a-c,g=r*d,h>=0)if(u>=-g)if(u<=g){let x=1/d;h*=x,u*=x,f=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fc).addScaledVector(Jr,u),f}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){pc.subVectors(e,t),Kr.subVectors(n,t),mc.crossVectors(pc,Kr);let o=this.direction.dot(mc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);let c=a*this.direction.dot(Kr.crossVectors(_i,Kr));if(c<0)return null;let l=a*this.direction.dot(pc.cross(_i));if(l<0||c+l>o)return null;let d=-a*_i.dot(mc);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class i{constructor(t,e,n,s,r,o,a,c,l,d,h,u,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,d,h,u,f,g,x,m)}set(t,e,n,s,r,o,a,c,l,d,h,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*d,f=o*h,g=a*d,x=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*d,f=c*h,g=l*d,x=l*h;e[0]=u+x*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=f*a-g,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*d,f=c*h,g=l*d,x=l*h;e[0]=u-x*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*d,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*d,f=o*h,g=a*d,x=a*h;e[0]=c*d,e[4]=g*l-f,e[8]=u*l+x,e[1]=c*h,e[5]=x*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*d,e[4]=x-u*h,e[8]=g*h+f,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+g,e[10]=u-x*h}else if(t.order==="XZY"){let u=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+x,e[5]=o*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*d,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ad,t,Rd)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),yi.crossVectors(n,ln),yi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),yi.crossVectors(n,ln)),yi.normalize(),jr.crossVectors(ln,yi),s[0]=yi.x,s[4]=jr.x,s[8]=ln.x,s[1]=yi.y,s[5]=jr.y,s[9]=ln.y,s[2]=yi.z,s[6]=jr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],b=n[7],_=n[11],R=n[15],A=s[0],I=s[4],D=s[8],y=s[12],v=s[1],L=s[5],O=s[9],k=s[13],G=s[2],q=s[6],W=s[10],it=s[14],V=s[3],lt=s[7],mt=s[11],Ct=s[15];return r[0]=o*A+a*v+c*G+l*V,r[4]=o*I+a*L+c*q+l*lt,r[8]=o*D+a*O+c*W+l*mt,r[12]=o*y+a*k+c*it+l*Ct,r[1]=d*A+h*v+u*G+f*V,r[5]=d*I+h*L+u*q+f*lt,r[9]=d*D+h*O+u*W+f*mt,r[13]=d*y+h*k+u*it+f*Ct,r[2]=g*A+x*v+m*G+p*V,r[6]=g*I+x*L+m*q+p*lt,r[10]=g*D+x*O+m*W+p*mt,r[14]=g*y+x*k+m*it+p*Ct,r[3]=S*A+b*v+_*G+R*V,r[7]=S*I+b*L+_*q+R*lt,r[11]=S*D+b*O+_*W+R*mt,r[15]=S*y+b*k+_*it+R*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*u+n*l*u+s*a*f-n*c*f)+x*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*d-r*c*d)+m*(+e*l*h-e*a*f-r*o*h+n*o*f+r*a*d-n*l*d)+p*(-s*a*d-e*c*h+e*a*u+s*o*h-n*o*u+n*c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=h*m*l-x*u*l+x*c*f-a*m*f-h*c*p+a*u*p,b=g*u*l-d*m*l-g*c*f+o*m*f+d*c*p-o*u*p,_=d*x*l-g*h*l+g*a*f-o*x*f-d*a*p+o*h*p,R=g*h*c-d*x*c-g*a*u+o*x*u+d*a*m-o*h*m,A=e*S+n*b+s*_+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=S*I,t[1]=(x*u*r-h*m*r-x*s*f+n*m*f+h*s*p-n*u*p)*I,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*I,t[3]=(h*c*r-a*u*r-h*s*l+n*u*l+a*s*f-n*c*f)*I,t[4]=b*I,t[5]=(d*m*r-g*u*r+g*s*f-e*m*f-d*s*p+e*u*p)*I,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*I,t[7]=(o*u*r-d*c*r+d*s*l-e*u*l-o*s*f+e*c*f)*I,t[8]=_*I,t[9]=(g*h*r-d*x*r-g*n*f+e*x*f+d*n*p-e*h*p)*I,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*I,t[11]=(d*a*r-o*h*r-d*n*l+e*h*l+o*n*f-e*a*f)*I,t[12]=R*I,t[13]=(d*x*s-g*h*s+g*n*u-e*x*u-d*n*m+e*h*m)*I,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*I,t[15]=(o*h*s-d*a*s+d*n*c-e*h*c-o*n*u+e*a*u)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,h=a+a,u=r*l,f=r*d,g=r*h,x=o*d,m=o*h,p=a*h,S=c*l,b=c*d,_=c*h,R=n.x,A=n.y,I=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+_)*R,s[2]=(g-b)*R,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(u+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+b)*I,s[9]=(m-S)*I,s[10]=(1-(u+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);let l=1/r,d=1/o,h=1/a;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=d,In.elements[5]*=d,In.elements[6]*=d,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,e.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ln,c=!1){let l=this.elements,d=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Ln)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===sr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,c=!1){let l=this.elements,d=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Ln)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===sr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gs=new N,In=new jt,Ad=new N(0,0,0),Rd=new N(1,1,1),yi=new N,jr=new N,ln=new N,Zl=new jt,Jl=new Un,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cd=0,Kl=new N,xs=new Un,Kn=new jt,Qr=new N,js=new N,Id=new N,Pd=new Un,jl=new N(1,0,0),Ql=new N(0,1,0),th=new N(0,0,1),eh={type:"added"},Ld={type:"removed"},_s={type:"childadded",child:null},gc={type:"childremoved",child:null},Ge=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new un,n=new Un,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new $t}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(jl,t)}rotateY(t){return this.rotateOnAxis(Ql,t)}rotateZ(t){return this.rotateOnAxis(th,t)}translateOnAxis(t,e){return Kl.copy(t).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jl,t)}translateY(t){return this.translateOnAxis(Ql,t)}translateZ(t){return this.translateOnAxis(th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(js,Qr,this.up):Kn.lookAt(Qr,js,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(Kn),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eh),_s.child=t,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ld),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eh),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new N(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new N,jn=new N,xc=new N,Qn=new N,ys=new N,vs=new N,nh=new N,_c=new N,yc=new N,vc=new N,Mc=new Ie,bc=new Ie,Sc=new Ie,ti=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),jn.subVectors(n,e),xc.subVectors(t,e);let o=Pn.dot(Pn),a=Pn.dot(jn),c=Pn.dot(xc),l=jn.dot(jn),d=jn.dot(xc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-a*d)*u,g=(o*d-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Mc.setScalar(0),bc.setScalar(0),Sc.setScalar(0),Mc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,n),Sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Mc,r.x),o.addScaledVector(bc,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),jn.subVectors(t,e),Pn.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Pn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ys.subVectors(s,n),vs.subVectors(r,n),_c.subVectors(t,n);let c=ys.dot(_c),l=vs.dot(_c);if(c<=0&&l<=0)return e.copy(n);yc.subVectors(t,s);let d=ys.dot(yc),h=vs.dot(yc);if(d>=0&&h<=d)return e.copy(s);let u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(ys,o);vc.subVectors(t,r);let f=ys.dot(vc),g=vs.dot(vc);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(vs,a);let m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return nh.subVectors(r,s),a=(h-d)/(h-d+(f-g)),e.copy(s).addScaledVector(nh,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(ys,o).addScaledVector(vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},to={h:0,s:0,l:0};function Ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=bd(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ec(o,r,t+1/3),this.g=Ec(o,r,t),this.b=Ec(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=au[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return se.workingToColorSpace(Xe.copy(this),t),Math.round(ee(Xe.r*255,0,255))*65536+Math.round(ee(Xe.g*255,0,255))*256+Math.round(ee(Xe.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Fe){se.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(to);let n=oc(vi.h,to.h,e),s=oc(vi.s,to.s,e),r=oc(vi.l,to.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Zt;Zt.NAMES=au;var Dd=0,si=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Vi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=So,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},dn=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new N,eo=new Yt,Ud=0,ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zs(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zs(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zs(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bc&&(t.usage=this.usage),t}};var ar=class extends ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cr=class extends ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nd=0,yn=new jt,Tc=new Ge,Ms=new N,hn=new Nn,Qs=new Nn,Ve=new N,xe=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ll(t)?cr:ar)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(hn.min,Qs.min),hn.expandByPoint(Ve),Ve.addVectors(hn.max,Qs.max),hn.expandByPoint(Ve)):(hn.expandByPoint(Qs.min),hn.expandByPoint(Qs.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Ve.fromBufferAttribute(a,l),c&&(Ms.fromBufferAttribute(t,l),Ve.add(Ms)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new N,c[D]=new N;let l=new N,d=new N,h=new N,u=new Yt,f=new Yt,g=new Yt,x=new N,m=new N;function p(D,y,v){l.fromBufferAttribute(n,D),d.fromBufferAttribute(n,y),h.fromBufferAttribute(n,v),u.fromBufferAttribute(r,D),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),d.sub(l),h.sub(l),f.sub(u),g.sub(u);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(L),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(L),a[D].add(x),a[y].add(x),a[v].add(x),c[D].add(m),c[y].add(m),c[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,y=S.length;D<y;++D){let v=S[D],L=v.start,O=v.count;for(let k=L,G=L+O;k<G;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let b=new N,_=new N,R=new N,A=new N;function I(D){R.fromBufferAttribute(s,D),A.copy(R);let y=a[D];b.copy(y),b.sub(R.multiplyScalar(R.dot(y))).normalize(),_.crossVectors(A,y);let L=_.dot(c[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,L)}for(let D=0,y=S.length;D<y;++D){let v=S[D],L=v.start,O=v.count;for(let k=L,G=L+O;k<G;k+=3)I(t.getX(k+0)),I(t.getX(k+1)),I(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,d=new N,h=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*d;for(let p=0;p<d;p++)u[g++]=l[f++]}return new ne(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,h=l.length;d<h;d++){let u=l[d],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],h=r[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=new jt,zi=new Cs,no=new Xi,sh=new N,io=new N,so=new N,ro=new N,wc=new N,oo=new N,rh=new N,ao=new N,Qt=class extends Ge{constructor(t=new xe,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){oo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],h=r[c];d!==0&&(wc.fromBufferAttribute(h,t),o?oo.addScaledVector(wc,d):oo.addScaledVector(wc.sub(e),d))}e.add(oo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(no.containsPoint(zi.origin)===!1&&(zi.intersectSphere(no,sh)===null||zi.origin.distanceToSquared(sh)>(t.far-t.near)**2))&&(ih.copy(r).invert(),zi.copy(t.ray).applyMatrix4(ih),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,R=b;_<R;_+=3){let A=a.getX(_),I=a.getX(_+1),D=a.getX(_+2);s=co(this,p,t,n,l,d,h,A,I,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=co(this,o,t,n,l,d,h,S,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,R=b;_<R;_+=3){let A=_,I=_+1,D=_+2;s=co(this,p,t,n,l,d,h,A,I,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=m,b=m+1,_=m+2;s=co(this,o,t,n,l,d,h,S,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Fd(i,t,e,n,s,r,o,a){let c;if(t.side===Je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ni,a),c===null)return null;ao.copy(a),ao.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ao);return l<e.near||l>e.far?null:{distance:l,point:ao.clone(),object:i}}function co(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,io),i.getVertexPosition(c,so),i.getVertexPosition(l,ro);let d=Fd(i,t,e,n,io,so,ro,rh);if(d){let h=new N;ti.getBarycoord(rh,io,so,ro,h),s&&(d.uv=ti.getInterpolatedAttribute(s,a,c,l,h,new Yt)),r&&(d.uv1=ti.getInterpolatedAttribute(r,a,c,l,h,new Yt)),o&&(d.normal=ti.getInterpolatedAttribute(o,a,c,l,h,new N),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new N,materialIndex:0};ti.getNormal(io,so,ro,u.normal),d.face=u,d.barycoord=h}return d}var sn=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],h=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(h,2));function g(x,m,p,S,b,_,R,A,I,D,y){let v=_/I,L=R/D,O=_/2,k=R/2,G=A/2,q=I+1,W=D+1,it=0,V=0,lt=new N;for(let mt=0;mt<W;mt++){let Ct=mt*L-k;for(let Kt=0;Kt<q;Kt++){let oe=Kt*v-O;lt[x]=oe*S,lt[m]=Ct*b,lt[p]=G,l.push(lt.x,lt.y,lt.z),lt[x]=0,lt[m]=0,lt[p]=A>0?1:-1,d.push(lt.x,lt.y,lt.z),h.push(Kt/I),h.push(1-mt/D),it+=1}}for(let mt=0;mt<D;mt++)for(let Ct=0;Ct<I;Ct++){let Kt=u+Ct+q*mt,oe=u+Ct+q*(mt+1),ae=u+(Ct+1)+q*(mt+1),Pt=u+(Ct+1)+q*mt;c.push(Kt,oe,Pt),c.push(oe,ae,Pt),V+=6}a.addGroup(f,V,y),f+=V,u+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Qi(i[e]);for(let s in n)t[s]=n[s]}return t}function Od(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var cu={clone:Qi,merge:Ye},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Od(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},lr=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new N,oh=new Yt,ah=new Yt,qe=class extends lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,oh,ah),e.subVectors(ah,oh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bs=-90,Ss=1,Io=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(bs,Ss,t,e);s.layers=this.layers,this.add(s);let r=new qe(bs,Ss,t,e);r.layers=this.layers,this.add(r);let o=new qe(bs,Ss,t,e);o.layers=this.layers,this.add(o);let a=new qe(bs,Ss,t,e);a.layers=this.layers,this.add(a);let c=new qe(bs,Ss,t,e);c.layers=this.layers,this.add(c);let l=new qe(bs,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},hr=class extends nn{constructor(t=[],e=Ki,n,s,r,o,a,c,l,d){super(t,e,n,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Po=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:oi});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=Dn),new Io(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ne=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},kd={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ur=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var dr=class extends ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ac=new N,Hd=new N,Vd=new $t,vn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ac.subVectors(n,e).cross(Hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vd.getNormalMatrix(t),s=this.coplanarPoint(Ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new Xi,Gd=new Yt(.5,.5),lo=new N,Ls=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],h=r[5],u=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],b=r[13],_=r[14],R=r[15];if(s[0].setComponents(l-o,f-d,p-g,R-S).normalize(),s[1].setComponents(l+o,f+d,p+g,R+S).normalize(),s[2].setComponents(l+a,f+h,p+x,R+b).normalize(),s[3].setComponents(l-a,f-h,p-x,R-b).normalize(),n)s[4].setComponents(c,u,m,_).normalize(),s[5].setComponents(l-c,f-u,p-m,R-_).normalize();else if(s[4].setComponents(l-c,f-u,p-m,R-_).normalize(),e===Ln)s[5].setComponents(l+c,f+u,p+m,R+_).normalize();else if(e===sr)s[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);let e=Gd.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lo.x=s.normal.x>0?t.max.x:t.min.x,lo.y=s.normal.y>0?t.max.y:t.min.y,lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bn=class extends si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Lo=new N,Do=new N,ch=new jt,tr=new Cs,ho=new Xi,Rc=new N,lh=new N,ri=class extends Ge{constructor(t=new xe,e=new bn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Lo.fromBufferAttribute(e,s-1),Do.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Lo.distanceTo(Do);t.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;ch.copy(s).invert(),tr.copy(t.ray).applyMatrix4(ch);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=d.getX(x),S=d.getX(x+1),b=uo(this,t,tr,c,p,S,x);b&&e.push(b)}if(this.isLineLoop){let x=d.getX(g-1),m=d.getX(f),p=uo(this,t,tr,c,x,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=uo(this,t,tr,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=uo(this,t,tr,c,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Lo.fromBufferAttribute(a,s),Do.fromBufferAttribute(a,r),e.distanceSqToSegment(Lo,Do,Rc,lh)>n)return;Rc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Rc);if(!(l<t.near||l>t.far))return{distance:l,point:lh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var hh=new N,uh=new N,qi=class extends ri{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)hh.fromBufferAttribute(e,s),uh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hh.distanceTo(uh);t.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fn=class extends nn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},fr=class extends nn{constructor(t,e,n=Ri,s,r,o,a=Mn,c=Mn,l,d=ws,h=1){if(d!==ws&&d!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pr=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Sn=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],u=[],f=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(f,2));function S(){let _=new N,R=new N,A=0,I=(e-t)/n;for(let D=0;D<=r;D++){let y=[],v=D/r,L=v*(e-t)+t;for(let O=0;O<=s;O++){let k=O/s,G=k*c+a,q=Math.sin(G),W=Math.cos(G);R.x=L*q,R.y=-v*n+m,R.z=L*W,h.push(R.x,R.y,R.z),_.set(q,I,W).normalize(),u.push(_.x,_.y,_.z),f.push(k,1-v),y.push(g++)}x.push(y)}for(let D=0;D<s;D++)for(let y=0;y<r;y++){let v=x[y][D],L=x[y+1][D],O=x[y+1][D+1],k=x[y][D+1];(t>0||y!==0)&&(d.push(v,L,k),A+=3),(e>0||y!==r-1)&&(d.push(L,O,k),A+=3)}l.addGroup(p,A,0),p+=A}function b(_){let R=g,A=new Yt,I=new N,D=0,y=_===!0?t:e,v=_===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*v,0),u.push(0,v,0),f.push(.5,.5),g++;let L=g;for(let O=0;O<=s;O++){let G=O/s*c+a,q=Math.cos(G),W=Math.sin(G);I.x=y*W,I.y=m*v,I.z=y*q,h.push(I.x,I.y,I.z),u.push(0,v,0),A.x=q*.5+.5,A.y=W*.5*v+.5,f.push(A.x,A.y),g++}for(let O=0;O<s;O++){let k=R+O,G=L+O;_===!0?d.push(G,G+1,k):d.push(G+1,G,k),D+=3}l.addGroup(p,D,_===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ds=class i extends Sn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fo=new N,po=new N,Cc=new N,mo=new ti,mr=class extends xe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Mo*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],d=["a","b","c"],h=new Array(3),u={},f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:p}=mo;if(x.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),mo.getNormal(Cc),h[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){let b=(S+1)%3,_=h[S],R=h[b],A=mo[d[S]],I=mo[d[b]],D=`${_}_${R}`,y=`${R}_${_}`;y in u&&u[y]?(Cc.dot(u[y].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(I.x,I.y,I.z)),u[y]=null):D in u||(u[D]={index0:l[S],index1:l[b],normal:Cc.clone()})}}for(let g in u)if(u[g]){let{index0:x,index1:m}=u[g];fo.fromBufferAttribute(a,x),po.fromBufferAttribute(a,m),f.push(fo.x,fo.y,fo.z),f.push(po.x,po.y,po.z)}this.setAttribute("position",new Ce(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Uo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let d=n[s],u=n[s+1]-d,f=(o-d)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Yt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new jt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function ul(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,d,h){let u=(o-r)/l-(a-r)/(l+d)+(a-o)/d,f=(a-o)/d-(c-o)/(d+h)+(c-a)/h;u*=d,f*=d,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var go=new N,Ic=new ul,Pc=new ul,Lc=new ul,Hn=class extends Uo{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%r]:(go.subVectors(s[0],s[1]).add(s[0]),l=go);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(go.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=go),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ic.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,g,x,m),Pc.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,g,x,m),Lc.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,g,x,m)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),Pc.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),Lc.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(Ic.calc(c),Pc.calc(c),Lc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=lu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Zd(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let d=-1/0,h=-1/0;for(let u=e;u<s;u+=e){let f=i[u],g=i[u+1];f<a&&(a=f),g<c&&(c=g),f>d&&(d=f),g>h&&(h=g)}l=Math.max(d-a,h-c),l=l!==0?32767/l:0}return gr(r,o,e,a,c,l,0),o}function lu(i,t,e,n,s){let r;if(s===af(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=dh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=dh(o/n|0,i[o],i[o+1],r);return r&&Us(r,r.next)&&(_r(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Us(e,e.next)||Re(e.prev,e,e.next)===0)){if(_r(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&tf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?qd(i,n,s,r):Xd(i)){t.push(c.i,i.i,l.i),_r(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Yd(Yi(i),t),gr(i,t,e,n,s,r,2)):o===2&&$d(i,t,e,n,s,r):gr(Yi(i),t,e,n,s,r,1);break}}}function Xd(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,d=Math.min(s,r,o),h=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=u&&g.y>=h&&g.y<=f&&er(s,a,r,c,o,l,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,d=s.y,h=r.y,u=o.y,f=Math.min(a,c,l),g=Math.min(d,h,u),x=Math.max(a,c,l),m=Math.max(d,h,u),p=zc(f,g,t,e,n),S=zc(x,m,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=p&&_&&_.z<=S;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&er(a,d,c,h,l,u,b.x,b.y)&&Re(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&er(a,d,c,h,l,u,_.x,_.y)&&Re(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&er(a,d,c,h,l,u,b.x,b.y)&&Re(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=S;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&er(a,d,c,h,l,u,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Yd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Us(n,s)&&uu(n,e,e.next,s)&&xr(n,s)&&xr(s,n)&&(t.push(n.i,e.i,s.i),_r(e),_r(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function $d(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sf(o,a)){let c=du(o,a);o=Yi(o,o.next),c=Yi(c,c.next),gr(o,t,e,n,s,r,0),gr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Zd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=lu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(nf(l))}s.sort(Jd);for(let r=0;r<s.length;r++)e=Kd(s[r],e);return e}function Jd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Kd(i,t){let e=jd(i,t);if(!e)return t;let n=du(e,i);return Yi(n,n.next),Yi(e,e.next)}function jd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Us(i,e))return e;do{if(Us(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,d=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&hu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);xr(e,i)&&(h<d||h===d&&(e.x>o.x||e.x===o.x&&Qd(o,e)))&&(o=e,d=h)}e=e.next}while(e!==a);return o}function Qd(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function tf(i,t,e,n){let s=i;do s.z===0&&(s.z=zc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ef(s)}function ef(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function zc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function nf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function er(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&hu(i,t,e,n,s,r,o,a)}function sf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!rf(i,t)&&(xr(i,t)&&xr(t,i)&&of(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||Us(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Us(i,t){return i.x===t.x&&i.y===t.y}function uu(i,t,e,n){let s=_o(Re(i,t,e)),r=_o(Re(i,t,n)),o=_o(Re(e,n,i)),a=_o(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&xo(i,e,t)||r===0&&xo(i,n,t)||o===0&&xo(e,i,n)||a===0&&xo(e,t,n))}function xo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _o(i){return i>0?1:i<0?-1:0}function rf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xr(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function of(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function du(i,t){let e=kc(i.i,i.x,i.y),n=kc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function dh(i,t,e,n){let s=kc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function af(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hc=class{static triangulate(t,e,n=2){return Wd(t,e,n)}},$i=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fh(t),ph(n,t);let o=t.length;e.forEach(fh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ph(n,e[c]);let a=Hc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function fh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ei=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<d;p++){let S=p*u-o;for(let b=0;b<l;b++){let _=b*h-r;g.push(_,-S,0),x.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let b=S+l*p,_=S+l*(p+1),R=S+1+l*(p+1),A=S+1+l*p;f.push(b,_,A),f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var yr=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,d=[],h=new N,u=new N,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],b=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let A=R/e;h.x=-t*Math.cos(s+A*r)*Math.sin(o+b*a),h.y=t*Math.cos(o+b*a),h.z=t*Math.sin(s+A*r)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),m.push(A+_,1-b),S.push(l++)}d.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let b=d[p][S+1],_=d[p][S],R=d[p+1][S],A=d[p+1][S+1];(p!==0||o>0)&&f.push(b,_,A),(p!==n-1||c<Math.PI)&&f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Oe=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var No=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fo=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,a=2*e-n;break;case Fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nc:o=t,c=2*n-e;break;case Fc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,S=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,b=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let R=0;R!==a;++R)r[R]=p*o[d+R]+S*o[l+R]+b*o[c+R]+_*o[h+R];return r}},Bo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*d;return r}},zo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yo(e,this.TimeBufferType),this.values=yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yo(t.times,Array),values:yo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case nr:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case vo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&cf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[u+g]||x!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=To;var Ti=class extends fn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=nr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="color";var Ho=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="number";var Vo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let d=l+a;l!==d;l+=4)Un.slerpFlat(r,0,o,l-a,o,l,c);return r}},vr=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends fn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=nr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fu=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},br=class extends Mr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Dc=new jt,mh=new N,gh=new N,Vc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(mh),gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gh),e.updateMatrixWorld(),Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Sr=class extends lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gc=class extends Vc{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends Mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Gc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Er=class extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qo=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var dl="\\[\\]\\.:\\/",lf=new RegExp("["+dl+"]","g"),fl="[^"+dl+"]",hf="[^"+dl.replace("\\.","")+"]",uf=/((?:WC+[\/:])*)/.source.replace("WC",fl),df=/(WCOD+)?/.source.replace("WCOD",hf),ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),mf=new RegExp("^"+uf+df+ff+pf+"$"),gf=["material","materials","bones","map"],Wc=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lf,"")}static parseTrackName(t){let e=mf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Wc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i_=new Float32Array(1);var xh=new jt,Tr=class{constructor(t,e,n=0,s=1/0){this.ray=new Cs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(t,e=!0,n=[]){return Xc(t,this,n,e),n.sort(_h),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Xc(t[s],this,n,e);return n.sort(_h),n}};function _h(i,t){return i.distance-t.distance}function Xc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Xc(r[o],t,e,!0)}}var wr=class extends qi{constructor(t=10,e=10,n=4473924,s=8947848){n=new Zt(n),s=new Zt(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let u=0,f=0,g=-a;u<=e;u++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let x=u===r?n:s;x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3}let d=new xe;d.setAttribute("position",new Ce(c,3)),d.setAttribute("color",new Ce(l,3));let h=new bn({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ar=class extends qi{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new xe;s.setAttribute("position",new Ce(e,3)),s.setAttribute("color",new Ce(n,3));let r=new bn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(t,e,n){let s=new Zt,r=this.geometry.attributes.color.array;return s.set(t),s.toArray(r,0),s.toArray(r,3),s.set(e),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function pl(i,t,e,n){let s=xf(n);switch(e){case nl:return i*t;case sl:return i*t/s.components*s.byteLength;case aa:return i*t/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case ca:return i*t*2/s.components*s.byteLength;case il:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case la:return i*t*4/s.components*s.byteLength;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:case fa:return Math.max(i,16)*Math.max(t,8)/4;case ha:case da:return Math.max(i,8)*Math.max(t,8)/2;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pa:case La:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ua:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xf(i){switch(i){case On:case jc:return{byteLength:1,components:1};case Ns:case Qc:case Fs:return{byteLength:2,components:1};case ra:case oa:return{byteLength:2,components:4};case Ri:case sa:case Gn:return{byteLength:4,components:1};case tl:case el:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ou(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vf(i){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){let g=h[u],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,h[u]=x)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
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
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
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
#endif`,If=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uf=`#ifdef USE_IRIDESCENCE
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
#endif`,Nf=`#ifdef USE_BUMPMAP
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wf=`#define PI 3.141592653589793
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
} // validated`,Xf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qf=`vec3 transformedNormal = objectNormal;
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
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,yp=`struct PhysicalMaterial {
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
}`,vp=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ip=`#if defined( USE_POINTS_UV )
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
#endif`,Pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mm=`uniform sampler2D t2D;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Am=`#if DEPTH_PACKING == 3200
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`#define DISTANCE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Hm=`#define NORMAL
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
}`,Vm=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define TOON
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
}`,Ym=`#define TOON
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
}`,$m=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Km=`uniform vec3 color;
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
}`,jm=`uniform float rotation;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Mf,alphahash_pars_fragment:bf,alphamap_fragment:Sf,alphamap_pars_fragment:Ef,alphatest_fragment:Tf,alphatest_pars_fragment:wf,aomap_fragment:Af,aomap_pars_fragment:Rf,batching_pars_vertex:Cf,batching_vertex:If,begin_vertex:Pf,beginnormal_vertex:Lf,bsdfs:Df,iridescence_fragment:Uf,bumpmap_pars_fragment:Nf,clipping_planes_fragment:Ff,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:Bf,clipping_planes_vertex:zf,color_fragment:kf,color_pars_fragment:Hf,color_pars_vertex:Vf,color_vertex:Gf,common:Wf,cube_uv_reflection_fragment:Xf,defaultnormal_vertex:qf,displacementmap_pars_vertex:Yf,displacementmap_vertex:$f,emissivemap_fragment:Zf,emissivemap_pars_fragment:Jf,colorspace_fragment:Kf,colorspace_pars_fragment:jf,envmap_fragment:Qf,envmap_common_pars_fragment:tp,envmap_pars_fragment:ep,envmap_pars_vertex:np,envmap_physical_pars_fragment:fp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:op,fog_pars_fragment:ap,gradientmap_pars_fragment:cp,lightmap_pars_fragment:lp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:dp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:xp,lights_physical_fragment:_p,lights_physical_pars_fragment:yp,lights_fragment_begin:vp,lights_fragment_maps:Mp,lights_fragment_end:bp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Tp,logdepthbuf_vertex:wp,map_fragment:Ap,map_pars_fragment:Rp,map_particle_fragment:Cp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Pp,metalnessmap_pars_fragment:Lp,morphinstance_vertex:Dp,morphcolor_vertex:Up,morphnormal_vertex:Np,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:Bp,normal_fragment_maps:zp,normal_pars_fragment:kp,normal_pars_vertex:Hp,normal_vertex:Vp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:$p,packing:Zp,premultiplied_alpha_fragment:Jp,project_vertex:Kp,dithering_fragment:jp,dithering_pars_fragment:Qp,roughnessmap_fragment:tm,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:om,skinning_pars_vertex:am,skinning_vertex:cm,skinnormal_vertex:lm,specularmap_fragment:hm,specularmap_pars_fragment:um,tonemapping_fragment:dm,tonemapping_pars_fragment:fm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:xm,uv_vertex:_m,worldpos_vertex:ym,background_vert:vm,background_frag:Mm,backgroundCube_vert:bm,backgroundCube_frag:Sm,cube_vert:Em,cube_frag:Tm,depth_vert:wm,depth_frag:Am,distanceRGBA_vert:Rm,distanceRGBA_frag:Cm,equirect_vert:Im,equirect_frag:Pm,linedashed_vert:Lm,linedashed_frag:Dm,meshbasic_vert:Um,meshbasic_frag:Nm,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:Bm,meshmatcap_frag:zm,meshnormal_vert:km,meshnormal_frag:Hm,meshphong_vert:Vm,meshphong_frag:Gm,meshphysical_vert:Wm,meshphysical_frag:Xm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:$m,points_frag:Zm,shadow_vert:Jm,shadow_frag:Km,sprite_vert:jm,sprite_frag:Qm},pt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Wn={basic:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ye([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ye([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ye([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ye([pt.points,pt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ye([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ye([pt.common,pt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ye([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ye([pt.sprite,pt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ye([pt.common,pt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ye([pt.lights,pt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Wn.physical={uniforms:Ye([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Ba={r:0,b:0,g:0},ts=new un,t0=new jt;function e0(i,t,e,n,s,r,o){let a=new Zt(0),c=r===!0?0:1,l,d,h=null,u=0,f=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1,R=g(b);R===null?p(a,c):R&&R.isColor&&(p(R,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let R=g(_);R&&(R.isCubeTexture||R.mapping===Cr)?(d===void 0&&(d=new Qt(new sn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Qi(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ts.copy(_.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(t0.makeRotationFromEuler(ts)),d.material.toneMapped=se.getTransfer(R.colorSpace)!==ue,(h!==R||u!==R.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=R,u=R.version,f=i.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Qt(new Ei(2,2),new rn({name:"BackgroundMaterial",uniforms:Qi(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=se.getTransfer(R.colorSpace)!==ue,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||u!==R.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=R,u=R.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(Ba,hl(i)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,_,o)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:x,addToRenderList:m,dispose:S}}function n0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(v,L,O,k,G){let q=!1,W=h(k,O,L);r!==W&&(r=W,l(r.object)),q=f(v,k,O,G),q&&g(v,k,O,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(v,L,O,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function d(v){return i.deleteVertexArray(v)}function h(v,L,O){let k=O.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let q=G[L.id];q===void 0&&(q={},G[L.id]=q);let W=q[k];return W===void 0&&(W=u(c()),q[k]=W),W}function u(v){let L=[],O=[],k=[];for(let G=0;G<e;G++)L[G]=0,O[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:k,object:v,attributes:{},index:null}}function f(v,L,O,k){let G=r.attributes,q=L.attributes,W=0,it=O.getAttributes();for(let V in it)if(it[V].location>=0){let mt=G[V],Ct=q[V];if(Ct===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(Ct=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(Ct=v.instanceColor)),mt===void 0||mt.attribute!==Ct||Ct&&mt.data!==Ct.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function g(v,L,O,k){let G={},q=L.attributes,W=0,it=O.getAttributes();for(let V in it)if(it[V].location>=0){let mt=q[V];mt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(mt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(mt=v.instanceColor));let Ct={};Ct.attribute=mt,mt&&mt.data&&(Ct.data=mt.data),G[V]=Ct,W++}r.attributes=G,r.attributesNum=W,r.index=k}function x(){let v=r.newAttributes;for(let L=0,O=v.length;L<O;L++)v[L]=0}function m(v){p(v,0)}function p(v,L){let O=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;O[v]=1,k[v]===0&&(i.enableVertexAttribArray(v),k[v]=1),G[v]!==L&&(i.vertexAttribDivisor(v,L),G[v]=L)}function S(){let v=r.newAttributes,L=r.enabledAttributes;for(let O=0,k=L.length;O<k;O++)L[O]!==v[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function b(v,L,O,k,G,q,W){W===!0?i.vertexAttribIPointer(v,L,O,G,q):i.vertexAttribPointer(v,L,O,k,G,q)}function _(v,L,O,k){x();let G=k.attributes,q=O.getAttributes(),W=L.defaultAttributeValues;for(let it in q){let V=q[it];if(V.location>=0){let lt=G[it];if(lt===void 0&&(it==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),it==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),lt!==void 0){let mt=lt.normalized,Ct=lt.itemSize,Kt=t.get(lt);if(Kt===void 0)continue;let oe=Kt.buffer,ae=Kt.type,Pt=Kt.bytesPerElement,j=ae===i.INT||ae===i.UNSIGNED_INT||lt.gpuType===sa;if(lt.isInterleavedBufferAttribute){let et=lt.data,At=et.stride,Gt=lt.offset;if(et.isInstancedInterleavedBuffer){for(let Lt=0;Lt<V.locationSize;Lt++)p(V.location+Lt,et.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Lt=0;Lt<V.locationSize;Lt++)m(V.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Lt=0;Lt<V.locationSize;Lt++)b(V.location+Lt,Ct/V.locationSize,ae,mt,At*Pt,(Gt+Ct/V.locationSize*Lt)*Pt,j)}else{if(lt.isInstancedBufferAttribute){for(let et=0;et<V.locationSize;et++)p(V.location+et,lt.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let et=0;et<V.locationSize;et++)m(V.location+et);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let et=0;et<V.locationSize;et++)b(V.location+et,Ct/V.locationSize,ae,mt,Ct*Pt,Ct/V.locationSize*et*Pt,j)}}else if(W!==void 0){let mt=W[it];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(V.location,mt);break;case 3:i.vertexAttrib3fv(V.location,mt);break;case 4:i.vertexAttrib4fv(V.location,mt);break;default:i.vertexAttrib1fv(V.location,mt)}}}}S()}function R(){D();for(let v in n){let L=n[v];for(let O in L){let k=L[O];for(let G in k)d(k[G].object),delete k[G];delete L[O]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let L=n[v.id];for(let O in L){let k=L[O];for(let G in k)d(k[G].object),delete k[G];delete L[O]}delete n[v.id]}function I(v){for(let L in n){let O=n[L];if(O[v.id]===void 0)continue;let k=O[v.id];for(let G in k)d(k[G].object),delete k[G];delete O[v.id]}}function D(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function i0(i,t,e){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function o(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,n,1)}function c(l,d,h,u){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let g=0;for(let x=0;x<h;x++)g+=d[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function s0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==En&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let D=I===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==On&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Gn&&!D)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function r0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?d(null):l();else{let S=r?0:n,b=S*4,_=p.clippingState||null;c.value=_,_=d(g,u,b,f);for(let R=0;R!==b;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==x;++b,_+=4)o.copy(h[b]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function o0(i){let t=new WeakMap;function e(o,a){return a===ea?o.mapping=Ki:a===na&&(o.mapping=ji),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ea||a===na)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Po(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ks=4,pu=[.125,.215,.35,.446,.526,.582],is=20,ml=new Sr,mu=new Zt,gl=null,xl=0,_l=0,yl=!1,ns=(1+Math.sqrt(5))/2,zs=1/ns,gu=[new N(-ns,zs,0),new N(ns,zs,0),new N(-zs,0,ns),new N(zs,0,ns),new N(0,ns,-zs),new N(0,ns,zs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],a0=new N,Ha=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=a0}=r;gl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gl,xl,_l),this._renderer.xr.enabled=yl,t.scissorTest=!1,za(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Fs,format:En,colorSpace:Wi,depthBuffer:!1},s=xu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c0(r)),this._blurMaterial=l0(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,ml)}_sceneToCubeUV(t,e,n,s,r){let c=new qe(90,1,e,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(mu),h.toneMapping=ai,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new dn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),m=new Qt(new sn,x),p=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(mu),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[b]));let R=this._cubeSize;za(s,_*R,b>2?R:0,R,R),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ki||t.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_u());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;za(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ml)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gu[(s-r-1)%gu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new Qt(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),x=r/g,m=isFinite(r)?1+Math.floor(d*x):is;m>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);let p=[],S=0;for(let I=0;I<is;++I){let D=I/x,y=Math.exp(-D*D/2);p.push(y),I===0?S+=y:I<m&&(S+=2*y)}for(let I=0;I<p.length;I++)p[I]=p[I]/S;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;let _=this._sizeLods[s],R=3*_*(s>b-ks?s-b+ks:0),A=4*(this._cubeSize-_);za(e,R,A,3*_,2*_),c.setRenderTarget(e),c.render(h,ml)}};function c0(i){let t=[],e=[],n=[],s=i,r=i-ks+1+pu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ks?c=pu[o-i+ks-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),b=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){let I=A%3*2/3-1,D=A>2?0:-1,y=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];S.set(y,x*g*A),b.set(u,m*g*A);let v=[A,A,A,A,A,A];_.set(v,p*g*A)}let R=new xe;R.setAttribute("position",new ne(S,x)),R.setAttribute("uv",new ne(b,m)),R.setAttribute("faceIndex",new ne(_,p)),t.push(R),s>ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xu(i,t,e){let n=new kn(i,t,e);return n.texture.mapping=Cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function za(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function l0(i,t,e){let n=new Float32Array(is),s=new N(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function _u(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function yu(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Cl(){return`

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
	`}function h0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ea||c===na,d=c===Ki||c===ji;if(l||d){let h=t.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ha(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new Ha(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function u0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&As("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function d0(i,t,e,n){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(h){let u=h.attributes;for(let f in u)t.update(u[f],i.ARRAY_BUFFER)}function l(h){let u=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let b=0,_=S.length;b<_;b+=3){let R=S[b+0],A=S[b+1],I=S[b+2];u.push(R,A,A,I,I,R)}}else if(g!==void 0){let S=g.array;x=g.version;for(let b=0,_=S.length/3-1;b<_;b+=3){let R=b+0,A=b+1,I=b+2;u.push(R,A,A,I,I,R)}}else return;let m=new(ll(u)?cr:ar)(u,1);m.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function d(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function f0(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function d(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(u,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function p0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m0(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(a);if(u===void 0||u.count!==h){let y=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*R*4*h),I=new or(A,_,R,h);I.type=Gn,I.needsUpdate=!0;let D=b*4;for(let v=0;v<h;v++){let L=m[v],O=p[v],k=S[v],G=_*R*4*v;for(let q=0;q<L.count;q++){let W=q*D;f===!0&&(s.fromBufferAttribute(L,q),A[G+W+0]=s.x,A[G+W+1]=s.y,A[G+W+2]=s.z,A[G+W+3]=0),g===!0&&(s.fromBufferAttribute(O,q),A[G+W+4]=s.x,A[G+W+5]=s.y,A[G+W+6]=s.z,A[G+W+7]=0),x===!0&&(s.fromBufferAttribute(k,q),A[G+W+8]=s.x,A[G+W+9]=s.y,A[G+W+10]=s.z,A[G+W+11]=k.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new Yt(_,R)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function g0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Bu=new nn,vu=new fr(1,1),zu=new or,ku=new Co,Hu=new hr,Mu=[],bu=[],Su=new Float32Array(16),Eu=new Float32Array(9),Tu=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ga(i,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function M0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Tu.set(n),i.uniformMatrix2fv(this.addr,!1,Tu),ze(e,n)}}function b0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Eu.set(n),i.uniformMatrix3fv(this.addr,!1,Eu),ze(e,n)}}function S0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Su.set(n),i.uniformMatrix4fv(this.addr,!1,Su),ze(e,n)}}function E0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function R0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function L0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vu.compareFunction=al,r=vu):r=Bu,e.setTexture2D(t||r,s)}function D0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ku,s)}function U0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hu,s)}function N0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zu,s)}function F0(i){switch(i){case 5126:return x0;case 35664:return _0;case 35665:return y0;case 35666:return v0;case 35674:return M0;case 35675:return b0;case 35676:return S0;case 5124:case 35670:return E0;case 35667:case 35671:return T0;case 35668:case 35672:return w0;case 35669:case 35673:return A0;case 5125:return R0;case 36294:return C0;case 36295:return I0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return N0}}function O0(i,t){i.uniform1fv(this.addr,t)}function B0(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function z0(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function k0(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function H0(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function V0(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function G0(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function W0(i,t){i.uniform1iv(this.addr,t)}function X0(i,t){i.uniform2iv(this.addr,t)}function q0(i,t){i.uniform3iv(this.addr,t)}function Y0(i,t){i.uniform4iv(this.addr,t)}function $0(i,t){i.uniform1uiv(this.addr,t)}function Z0(i,t){i.uniform2uiv(this.addr,t)}function J0(i,t){i.uniform3uiv(this.addr,t)}function K0(i,t){i.uniform4uiv(this.addr,t)}function j0(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bu,r[o])}function Q0(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ku,r[o])}function tg(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Hu,r[o])}function eg(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zu,r[o])}function ng(i){switch(i){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return H0;case 35675:return V0;case 35676:return G0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return $0;case 36294:return Z0;case 36295:return J0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}var Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F0(e.type)}},bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ng(e.type)}},Sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},vl=/(\w+)(\])?(\[|\.)?/g;function wu(i,t){i.seq.push(t),i.map[t.id]=t}function ig(i,t,e){let n=i.name,s=n.length;for(vl.lastIndex=0;;){let r=vl.exec(n),o=vl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){wu(e,l===void 0?new Ml(a,i,t):new bl(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Sl(a),wu(e,h)),e=h}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ig(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Au(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sg=37297,rg=0;function og(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ru=new $t;function ag(i){se._getMatrix(Ru,se.workingColorSpace,i);let t=`mat3( ${Ru.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case ir:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+og(i.getShaderSource(t),a)}else return r}function cg(i,t){let e=ag(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lg(i,t){let e;switch(t){case Vh:e="Linear";break;case Gh:e="Reinhard";break;case Wh:e="Cineon";break;case ta:e="ACESFilmic";break;case qh:e="AgX";break;case Yh:e="Neutral";break;case Xh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ka=new N;function hg(){se.getLuminanceCoefficients(ka);let i=ka.x.toFixed(4),t=ka.y.toFixed(4),e=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function dg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fr(i){return i!==""}function Iu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(i){return i.replace(pg,gg)}var mg=new Map;function gg(i,t){let e=te[t];if(e===void 0){let n=mg.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(i){return i.replace(xg,_g)}function _g(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Du(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function yg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rr?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function vg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case ji:t="ENVMAP_TYPE_CUBE";break;case Cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ji:t="ENVMAP_MODE_REFRACTION";break}return t}function bg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jc:t="ENVMAP_BLENDING_MULTIPLY";break;case kh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function Sg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Eg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=yg(e),l=vg(e),d=Mg(e),h=bg(e),u=Sg(e),f=ug(e),g=dg(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fr).join(`
`),p.length>0&&(p+=`
`)):(m=[Du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),p=[Du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?te.tonemapping_pars_fragment:"",e.toneMapping!==ai?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,cg("linearToOutputTexel",e.outputColorSpace),hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),o=El(o),o=Iu(o,e),o=Pu(o,e),a=El(a),a=Iu(a,e),a=Pu(a,e),o=Lu(o),a=Lu(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=S+m+o,_=S+p+a,R=Au(s,s.VERTEX_SHADER,b),A=Au(s,s.FRAGMENT_SHADER,_);s.attachShader(x,R),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(L){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(R)||"",G=s.getShaderInfoLog(A)||"",q=O.trim(),W=k.trim(),it=G.trim(),V=!0,lt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,A);else{let mt=Cu(s,R,"vertex"),Ct=Cu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+mt+`
`+Ct)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||it==="")&&(lt=!1);lt&&(L.diagnostics={runnable:V,programLog:q,vertexShader:{log:W,prefix:m},fragmentShader:{log:it,prefix:p}})}s.deleteShader(R),s.deleteShader(A),D=new Hs(s,x),y=fg(s,x)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,sg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}var Tg=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wl(t),e.set(t,n)),n}},wl=class{constructor(t){this.id=Tg++,this.code=t,this.usedTimes=0}};function wg(i,t,e,n,s,r,o){let a=new Is,c=new Tl,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,v,L,O,k){let G=O.fog,q=k.geometry,W=y.isMeshStandardMaterial?O.environment:null,it=(y.isMeshStandardMaterial?e:t).get(y.envMap||W),V=it&&it.mapping===Cr?it.image.height:null,lt=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ct=mt!==void 0?mt.length:0,Kt=0;q.morphAttributes.position!==void 0&&(Kt=1),q.morphAttributes.normal!==void 0&&(Kt=2),q.morphAttributes.color!==void 0&&(Kt=3);let oe,ae,Pt,j;if(lt){let ie=Wn[lt];oe=ie.vertexShader,ae=ie.fragmentShader}else oe=y.vertexShader,ae=y.fragmentShader,c.update(y),Pt=c.getVertexShaderID(y),j=c.getFragmentShaderID(y);let et=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Gt=k.isInstancedMesh===!0,Lt=k.isBatchedMesh===!0,Wt=!!y.map,Ee=!!y.matcap,U=!!it,_e=!!y.aoMap,Xt=!!y.lightMap,Ht=!!y.bumpMap,Rt=!!y.normalMap,de=!!y.displacementMap,bt=!!y.emissiveMap,Vt=!!y.metalnessMap,be=!!y.roughnessMap,Te=y.anisotropy>0,C=y.clearcoat>0,M=y.dispersion>0,H=y.iridescence>0,K=y.sheen>0,nt=y.transmission>0,J=Te&&!!y.anisotropyMap,Dt=C&&!!y.clearcoatMap,at=C&&!!y.clearcoatNormalMap,Et=C&&!!y.clearcoatRoughnessMap,yt=H&&!!y.iridescenceMap,st=H&&!!y.iridescenceThicknessMap,ft=K&&!!y.sheenColorMap,T=K&&!!y.sheenRoughnessMap,It=!!y.specularMap,dt=!!y.specularColorMap,Ot=!!y.specularIntensityMap,F=nt&&!!y.transmissionMap,ot=nt&&!!y.thicknessMap,ht=!!y.gradientMap,St=!!y.alphaMap,rt=y.alphaTest>0,Q=!!y.alphaHash,Tt=!!y.extensions,Bt=ai;y.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let fe={shaderID:lt,shaderType:y.type,shaderName:y.name,vertexShader:oe,fragmentShader:ae,defines:y.defines,customVertexShaderID:Pt,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&k._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&k.instanceColor!==null,instancingMorph:Gt&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Wi,alphaToCoverage:!!y.alphaToCoverage,map:Wt,matcap:Ee,envMap:U,envMapMode:U&&it.mapping,envMapCubeUVHeight:V,aoMap:_e,lightMap:Xt,bumpMap:Ht,normalMap:Rt,displacementMap:u&&de,emissiveMap:bt,normalMapObjectSpace:Rt&&y.normalMapType===Kh,normalMapTangentSpace:Rt&&y.normalMapType===ol,metalnessMap:Vt,roughnessMap:be,anisotropy:Te,anisotropyMap:J,clearcoat:C,clearcoatMap:Dt,clearcoatNormalMap:at,clearcoatRoughnessMap:Et,dispersion:M,iridescence:H,iridescenceMap:yt,iridescenceThicknessMap:st,sheen:K,sheenColorMap:ft,sheenRoughnessMap:T,specularMap:It,specularColorMap:dt,specularIntensityMap:Ot,transmission:nt,transmissionMap:F,thicknessMap:ot,gradientMap:ht,opaque:y.transparent===!1&&y.blending===Vi&&y.alphaToCoverage===!1,alphaMap:St,alphaTest:rt,alphaHash:Q,combine:y.combine,mapUv:Wt&&x(y.map.channel),aoMapUv:_e&&x(y.aoMap.channel),lightMapUv:Xt&&x(y.lightMap.channel),bumpMapUv:Ht&&x(y.bumpMap.channel),normalMapUv:Rt&&x(y.normalMap.channel),displacementMapUv:de&&x(y.displacementMap.channel),emissiveMapUv:bt&&x(y.emissiveMap.channel),metalnessMapUv:Vt&&x(y.metalnessMap.channel),roughnessMapUv:be&&x(y.roughnessMap.channel),anisotropyMapUv:J&&x(y.anisotropyMap.channel),clearcoatMapUv:Dt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:T&&x(y.sheenRoughnessMap.channel),specularMapUv:It&&x(y.specularMap.channel),specularColorMapUv:dt&&x(y.specularColorMap.channel),specularIntensityMapUv:Ot&&x(y.specularIntensityMap.channel),transmissionMapUv:F&&x(y.transmissionMap.channel),thicknessMapUv:ot&&x(y.thicknessMap.channel),alphaMapUv:St&&x(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Rt||Te),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Wt||St),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:At,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Kt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:Wt&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===ue,decodeVideoTextureEmissive:bt&&y.emissiveMap.isVideoTexture===!0&&se.getTransfer(y.emissiveMap.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ke,flipSided:y.side===Je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Tt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&y.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function p(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)v.push(L),v.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(S(v,y),b(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function S(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let v=g[y.type],L;if(v){let O=Wn[v];L=cu.clone(O.uniforms)}else L=y.uniforms;return L}function R(y,v){let L;for(let O=0,k=d.length;O<k;O++){let G=d[O];if(G.cacheKey===v){L=G,++L.usedTimes;break}}return L===void 0&&(L=new Eg(i,v,y,r),d.push(L)),L}function A(y){if(--y.usedTimes===0){let v=d.indexOf(y);d[v]=d[d.length-1],d.pop(),y.destroy()}}function I(y){c.remove(y)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:I,programs:d,dispose:D}}function Ag(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,u,f,g,x,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function a(h,u,f,g,x,m){let p=o(h,u,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(h,u,f,g,x,m){let p=o(h,u,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,u){e.length>1&&e.sort(h||Rg),n.length>1&&n.sort(u||Uu),s.length>1&&s.sort(u||Uu)}function d(){for(let h=t,u=i.length;h<u;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function Cg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Nu,i.set(n,[o])):s>=r.length?(o=new Nu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Zt};break;case"SpotLight":e={position:new N,direction:new N,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Pg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lg=0;function Dg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ug(i){let t=new Ig,e=Pg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new jt,o=new jt;function a(l){let d=0,h=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,b=0,_=0,R=0,A=0,I=0;l.sort(Dg);for(let y=0,v=l.length;y<v;y++){let L=l[y],O=L.color,k=L.intensity,G=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=O.r*k,h+=O.g*k,u+=O.b*k;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],k);I++}else if(L.isDirectionalLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let it=L.shadow,V=e.get(L);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=L.shadow.matrix,S++}n.directional[f]=W,f++}else if(L.isSpotLight){let W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(O).multiplyScalar(k),W.distance=G,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[x]=W;let it=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,it.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=it.matrix,L.castShadow){let V=e.get(L);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=q,_++}x++}else if(L.isRectAreaLight){let W=t.get(L);W.color.copy(O).multiplyScalar(k),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=W,m++}else if(L.isPointLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let it=L.shadow,V=e.get(L);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,V.shadowCameraNear=it.camera.near,V.shadowCameraFar=it.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=W,g++}else if(L.isHemisphereLight){let W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(k),W.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==S||D.numPointShadows!==b||D.numSpotShadows!==_||D.numSpotMaps!==R||D.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,D.directionalLength=f,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=S,D.numPointShadows=b,D.numSpotShadows=_,D.numSpotMaps=R,D.numLightProbes=I,n.version=Lg++)}function c(l,d){let h=0,u=0,f=0,g=0,x=0,m=d.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let b=l[p];if(b.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Fu(i){let t=new Ug(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ng(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fu(i),t.set(s,[a])):r>=o.length?(a=new Fu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Og=`uniform sampler2D shadow_pass;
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
}`;function Bg(i,t,e){let n=new Ls,s=new Yt,r=new Yt,o=new Ie,a=new No({depthPacking:Jh}),c=new Fo,l={},d=e.maxTextureSize,h={[ni]:Je,[Je]:ni,[Ke]:Ke},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Fg,fragmentShader:Og}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let p=this.type;this.render=function(A,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(oi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=p!==Vn&&this.type===Vn,G=p===Vn&&this.type!==Vn;for(let q=0,W=A.length;q<W;q++){let it=A[q],V=it.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let lt=V.getFrameExtents();if(s.multiply(lt),r.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/lt.x),s.x=r.x*lt.x,V.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/lt.y),s.y=r.y*lt.y,V.mapSize.y=r.y)),V.map===null||k===!0||G===!0){let Ct=this.type!==Vn?{minFilter:Mn,magFilter:Mn}:{};V.map!==null&&V.map.dispose(),V.map=new kn(s.x,s.y,Ct),V.map.texture.name=it.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let mt=V.getViewportCount();for(let Ct=0;Ct<mt;Ct++){let Kt=V.getViewport(Ct);o.set(r.x*Kt.x,r.y*Kt.y,r.x*Kt.z,r.y*Kt.w),O.viewport(o),V.updateMatrices(it,Ct),n=V.getFrustum(),_(I,D,V.camera,it,this.type)}V.isPointLightShadow!==!0&&this.type===Vn&&S(V,D),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,L)};function S(A,I){let D=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new kn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,D,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,D,f,x,null)}function b(A,I,D,y){let v=null,L=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)v=L;else if(v=D.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let O=v.uuid,k=I.uuid,G=l[O];G===void 0&&(G={},l[O]=G);let q=G[k];q===void 0&&(q=v.clone(),G[k]=q,I.addEventListener("dispose",R)),v=q}if(v.visible=I.visible,v.wireframe=I.wireframe,y===Vn?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:h[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=i.properties.get(v);O.light=D}return v}function _(A,I,D,y,v){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Vn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let k=t.update(A),G=A.material;if(Array.isArray(G)){let q=k.groups;for(let W=0,it=q.length;W<it;W++){let V=q[W],lt=G[V.materialIndex];if(lt&&lt.visible){let mt=b(A,lt,y,v);A.onBeforeShadow(i,A,I,D,k,mt,V),i.renderBufferDirect(D,null,k,mt,A,V),A.onAfterShadow(i,A,I,D,k,mt,V)}}}else if(G.visible){let q=b(A,G,y,v);A.onBeforeShadow(i,A,I,D,k,q,null),i.renderBufferDirect(D,null,k,q,A,null),A.onAfterShadow(i,A,I,D,k,q,null)}}let O=A.children;for(let k=0,G=O.length;k<G;k++)_(O[k],I,D,y,v)}function R(A){A.target.removeEventListener("dispose",R);for(let D in l){let y=l[D],v=A.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var zg={[Yo]:$o,[Zo]:jo,[Jo]:Qo,[Gi]:Ko,[$o]:Yo,[jo]:Zo,[Qo]:Jo,[Ko]:Gi};function kg(i,t){function e(){let F=!1,ot=new Ie,ht=null,St=new Ie(0,0,0,0);return{setMask:function(rt){ht!==rt&&!F&&(i.colorMask(rt,rt,rt,rt),ht=rt)},setLocked:function(rt){F=rt},setClear:function(rt,Q,Tt,Bt,fe){fe===!0&&(rt*=Bt,Q*=Bt,Tt*=Bt),ot.set(rt,Q,Tt,Bt),St.equals(ot)===!1&&(i.clearColor(rt,Q,Tt,Bt),St.copy(ot))},reset:function(){F=!1,ht=null,St.set(-1,0,0,0)}}}function n(){let F=!1,ot=!1,ht=null,St=null,rt=null;return{setReversed:function(Q){if(ot!==Q){let Tt=t.get("EXT_clip_control");Q?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),ot=Q;let Bt=rt;rt=null,this.setClear(Bt)}},getReversed:function(){return ot},setTest:function(Q){Q?et(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Q){ht!==Q&&!F&&(i.depthMask(Q),ht=Q)},setFunc:function(Q){if(ot&&(Q=zg[Q]),St!==Q){switch(Q){case Yo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case Gi:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Q}},setLocked:function(Q){F=Q},setClear:function(Q){rt!==Q&&(ot&&(Q=1-Q),i.clearDepth(Q),rt=Q)},reset:function(){F=!1,ht=null,St=null,rt=null,ot=!1}}}function s(){let F=!1,ot=null,ht=null,St=null,rt=null,Q=null,Tt=null,Bt=null,fe=null;return{setTest:function(ie){F||(ie?et(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(ie){ot!==ie&&!F&&(i.stencilMask(ie),ot=ie)},setFunc:function(ie,gn,Qe){(ht!==ie||St!==gn||rt!==Qe)&&(i.stencilFunc(ie,gn,Qe),ht=ie,St=gn,rt=Qe)},setOp:function(ie,gn,Qe){(Q!==ie||Tt!==gn||Bt!==Qe)&&(i.stencilOp(ie,gn,Qe),Q=ie,Tt=gn,Bt=Qe)},setLocked:function(ie){F=ie},setClear:function(ie){fe!==ie&&(i.clearStencil(ie),fe=ie)},reset:function(){F=!1,ot=null,ht=null,St=null,rt=null,Q=null,Tt=null,Bt=null,fe=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,d={},h={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,b=null,_=null,R=null,A=null,I=new Zt(0,0,0),D=0,y=!1,v=null,L=null,O=null,k=null,G=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,it=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=it>=1):V.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=it>=2);let lt=null,mt={},Ct=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),oe=new Ie().fromArray(Ct),ae=new Ie().fromArray(Kt);function Pt(F,ot,ht,St){let rt=new Uint8Array(4),Q=i.createTexture();i.bindTexture(F,Q),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<ht;Tt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(ot+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return Q}let j={};j[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(Gi),Ht(!1),Rt(qc),et(i.CULL_FACE),_e(oi);function et(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function At(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function Gt(F,ot){return h[F]!==ot?(i.bindFramebuffer(F,ot),h[F]=ot,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ot),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Lt(F,ot){let ht=f,St=!1;if(F){ht=u.get(ot),ht===void 0&&(ht=[],u.set(ot,ht));let rt=F.textures;if(ht.length!==rt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Tt=rt.length;Q<Tt;Q++)ht[Q]=i.COLOR_ATTACHMENT0+Q;ht.length=rt.length,St=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,St=!0);St&&i.drawBuffers(ht)}function Wt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let Ee={[Si]:i.FUNC_ADD,[Sh]:i.FUNC_SUBTRACT,[Eh]:i.FUNC_REVERSE_SUBTRACT};Ee[Th]=i.MIN,Ee[wh]=i.MAX;let U={[Ah]:i.ZERO,[Rh]:i.ONE,[Ch]:i.SRC_COLOR,[bo]:i.SRC_ALPHA,[Nh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ph]:i.DST_ALPHA,[Ih]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[Uh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[zh]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(F,ot,ht,St,rt,Q,Tt,Bt,fe,ie){if(F===oi){x===!0&&(At(i.BLEND),x=!1);return}if(x===!1&&(et(i.BLEND),x=!0),F!==bh){if(F!==m||ie!==y){if((p!==Si||_!==Si)&&(i.blendEquation(i.FUNC_ADD),p=Si,_=Si),ie)switch(F){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,b=null,R=null,A=null,I.set(0,0,0),D=0,m=F,y=ie}return}rt=rt||ot,Q=Q||ht,Tt=Tt||St,(ot!==p||rt!==_)&&(i.blendEquationSeparate(Ee[ot],Ee[rt]),p=ot,_=rt),(ht!==S||St!==b||Q!==R||Tt!==A)&&(i.blendFuncSeparate(U[ht],U[St],U[Q],U[Tt]),S=ht,b=St,R=Q,A=Tt),(Bt.equals(I)===!1||fe!==D)&&(i.blendColor(Bt.r,Bt.g,Bt.b,fe),I.copy(Bt),D=fe),m=F,y=!1}function Xt(F,ot){F.side===Ke?At(i.CULL_FACE):et(i.CULL_FACE);let ht=F.side===Je;ot&&(ht=!ht),Ht(ht),F.blending===Vi&&F.transparent===!1?_e(oi):_e(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let St=F.stencilWrite;a.setTest(St),St&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),bt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(F){v!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),v=F)}function Rt(F){F!==yh?(et(i.CULL_FACE),F!==L&&(F===qc?i.cullFace(i.BACK):F===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),L=F}function de(F){F!==O&&(W&&i.lineWidth(F),O=F)}function bt(F,ot,ht){F?(et(i.POLYGON_OFFSET_FILL),(k!==ot||G!==ht)&&(i.polygonOffset(ot,ht),k=ot,G=ht)):At(i.POLYGON_OFFSET_FILL)}function Vt(F){F?et(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function be(F){F===void 0&&(F=i.TEXTURE0+q-1),lt!==F&&(i.activeTexture(F),lt=F)}function Te(F,ot,ht){ht===void 0&&(lt===null?ht=i.TEXTURE0+q-1:ht=lt);let St=mt[ht];St===void 0&&(St={type:void 0,texture:void 0},mt[ht]=St),(St.type!==F||St.texture!==ot)&&(lt!==ht&&(i.activeTexture(ht),lt=ht),i.bindTexture(F,ot||j[F]),St.type=F,St.texture=ot)}function C(){let F=mt[lt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(F){oe.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),oe.copy(F))}function T(F){ae.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ae.copy(F))}function It(F,ot){let ht=l.get(ot);ht===void 0&&(ht=new WeakMap,l.set(ot,ht));let St=ht.get(F);St===void 0&&(St=i.getUniformBlockIndex(ot,F.name),ht.set(F,St))}function dt(F,ot){let St=l.get(ot).get(F);c.get(ot)!==St&&(i.uniformBlockBinding(ot,St,F.__bindingPointIndex),c.set(ot,St))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},lt=null,mt={},h={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,b=null,_=null,R=null,A=null,I=new Zt(0,0,0),D=0,y=!1,v=null,L=null,O=null,k=null,G=null,oe.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:At,bindFramebuffer:Gt,drawBuffers:Lt,useProgram:Wt,setBlending:_e,setMaterial:Xt,setFlipSided:Ht,setCullFace:Rt,setLineWidth:de,setPolygonOffset:bt,setScissorTest:Vt,activeTexture:be,bindTexture:Te,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:yt,texImage3D:st,updateUBOMapping:It,uniformBlockBinding:dt,texStorage2D:at,texStorage3D:Et,texSubImage2D:K,texSubImage3D:nt,compressedTexSubImage2D:J,compressedTexSubImage3D:Dt,scissor:ft,viewport:T,reset:Ot}}function Hg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Yt,d=new WeakMap,h,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return f?new OffscreenCanvas(C,M):rr("canvas")}function x(C,M,H){let K=1,nt=Te(C);if((nt.width>H||nt.height>H)&&(K=H/Math.max(nt.width,nt.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(K*nt.width),Dt=Math.floor(K*nt.height);h===void 0&&(h=g(J,Dt));let at=M?g(J,Dt):h;return at.width=J,at.height=Dt,at.getContext("2d").drawImage(C,0,0,J,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+Dt+")."),at}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,M,H,K,nt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=M;if(M===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),M===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){let Dt=nt?ir:se.getTransfer(K);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=Dt===ue?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(C,M){let H;return C?M===null||M===Ri||M===Os?H=i.DEPTH24_STENCIL8:M===Gn?H=i.DEPTH32F_STENCIL8:M===Ns&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ri||M===Os?H=i.DEPTH_COMPONENT24:M===Gn?H=i.DEPTH_COMPONENT32F:M===Ns&&(H=i.DEPTH_COMPONENT16),H}function R(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Mn&&C.minFilter!==Dn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function A(C){let M=C.target;M.removeEventListener("dispose",A),D(M),M.isVideoTexture&&d.delete(M)}function I(C){let M=C.target;M.removeEventListener("dispose",I),v(M)}function D(C){let M=n.get(C);if(M.__webglInit===void 0)return;let H=C.source,K=u.get(H);if(K){let nt=K[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(C),Object.keys(K).length===0&&u.delete(H)}n.remove(C)}function y(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let H=C.source,K=u.get(H);delete K[M.__cacheKey],o.memory.textures--}function v(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let nt=0;nt<M.__webglFramebuffer[K].length;nt++)i.deleteFramebuffer(M.__webglFramebuffer[K][nt]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=C.textures;for(let K=0,nt=H.length;K<nt;K++){let J=n.get(H[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(H[K])}n.remove(C)}let L=0;function O(){L=0}function k(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function G(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function q(C,M){let H=n.get(C);if(C.isVideoTexture&&Vt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,C,M);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function W(C,M){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){j(H,C,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function it(C,M){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){j(H,C,M);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function V(C,M){let H=n.get(C);if(C.version>0&&H.__version!==C.version){et(H,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}let lt={[Ts]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},mt={[Mn]:i.NEAREST,[$h]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[ia]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},Ct={[jh]:i.NEVER,[su]:i.ALWAYS,[Qh]:i.LESS,[al]:i.LEQUAL,[tu]:i.EQUAL,[iu]:i.GEQUAL,[eu]:i.GREATER,[nu]:i.NOTEQUAL};function Kt(C,M){if(M.type===Gn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Dn||M.magFilter===ia||M.magFilter===Ir||M.magFilter===Ai||M.minFilter===Dn||M.minFilter===ia||M.minFilter===Ir||M.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,lt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,lt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,lt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,mt[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,mt[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ct[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Mn||M.minFilter!==Ir&&M.minFilter!==Ai||M.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function oe(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",A));let K=M.source,nt=u.get(K);nt===void 0&&(nt={},u.set(K,nt));let J=G(M);if(J!==C.__cacheKey){nt[J]===void 0&&(nt[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),nt[J].usedTimes++;let Dt=nt[C.__cacheKey];Dt!==void 0&&(nt[C.__cacheKey].usedTimes--,Dt.usedTimes===0&&y(M)),C.__cacheKey=J,C.__webglTexture=nt[J].texture}return H}function ae(C,M,H){return Math.floor(Math.floor(C/H)/M)}function Pt(C,M,H,K){let J=C.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,K,M.data);else{J.sort((st,ft)=>st.start-ft.start);let Dt=0;for(let st=1;st<J.length;st++){let ft=J[Dt],T=J[st],It=ft.start+ft.count,dt=ae(T.start,M.width,4),Ot=ae(ft.start,M.width,4);T.start<=It+1&&dt===Ot&&ae(T.start+T.count-1,M.width,4)===dt?ft.count=Math.max(ft.count,T.start+T.count-ft.start):(++Dt,J[Dt]=T)}J.length=Dt+1;let at=i.getParameter(i.UNPACK_ROW_LENGTH),Et=i.getParameter(i.UNPACK_SKIP_PIXELS),yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let st=0,ft=J.length;st<ft;st++){let T=J[st],It=Math.floor(T.start/4),dt=Math.ceil(T.count/4),Ot=It%M.width,F=Math.floor(It/M.width),ot=dt,ht=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Ot,F,ot,ht,H,K,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function j(C,M,H){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);let nt=oe(C,M),J=M.source;e.bindTexture(K,C.__webglTexture,i.TEXTURE0+H);let Dt=n.get(J);if(J.version!==Dt.__version||nt===!0){e.activeTexture(i.TEXTURE0+H);let at=se.getPrimaries(se.workingColorSpace),Et=M.colorSpace===ci?null:se.getPrimaries(M.colorSpace),yt=M.colorSpace===ci||at===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let st=x(M.image,!1,s.maxTextureSize);st=be(M,st);let ft=r.convert(M.format,M.colorSpace),T=r.convert(M.type),It=b(M.internalFormat,ft,T,M.colorSpace,M.isVideoTexture);Kt(K,M);let dt,Ot=M.mipmaps,F=M.isVideoTexture!==!0,ot=Dt.__version===void 0||nt===!0,ht=J.dataReady,St=R(M,st);if(M.isDepthTexture)It=_(M.format===Bs,M.type),ot&&(F?e.texStorage2D(i.TEXTURE_2D,1,It,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,It,st.width,st.height,0,ft,T,null));else if(M.isDataTexture)if(Ot.length>0){F&&ot&&e.texStorage2D(i.TEXTURE_2D,St,It,Ot[0].width,Ot[0].height);for(let rt=0,Q=Ot.length;rt<Q;rt++)dt=Ot[rt],F?ht&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,dt.width,dt.height,ft,T,dt.data):e.texImage2D(i.TEXTURE_2D,rt,It,dt.width,dt.height,0,ft,T,dt.data);M.generateMipmaps=!1}else F?(ot&&e.texStorage2D(i.TEXTURE_2D,St,It,st.width,st.height),ht&&Pt(M,st,ft,T)):e.texImage2D(i.TEXTURE_2D,0,It,st.width,st.height,0,ft,T,st.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,It,Ot[0].width,Ot[0].height,st.depth);for(let rt=0,Q=Ot.length;rt<Q;rt++)if(dt=Ot[rt],M.format!==En)if(ft!==null)if(F){if(ht)if(M.layerUpdates.size>0){let Tt=pl(dt.width,dt.height,M.format,M.type);for(let Bt of M.layerUpdates){let fe=dt.data.subarray(Bt*Tt/dt.data.BYTES_PER_ELEMENT,(Bt+1)*Tt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Bt,dt.width,dt.height,1,ft,fe)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,dt.width,dt.height,st.depth,ft,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,It,dt.width,dt.height,st.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,dt.width,dt.height,st.depth,ft,T,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,It,dt.width,dt.height,st.depth,0,ft,T,dt.data)}else{F&&ot&&e.texStorage2D(i.TEXTURE_2D,St,It,Ot[0].width,Ot[0].height);for(let rt=0,Q=Ot.length;rt<Q;rt++)dt=Ot[rt],M.format!==En?ft!==null?F?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,dt.width,dt.height,ft,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,It,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ht&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,dt.width,dt.height,ft,T,dt.data):e.texImage2D(i.TEXTURE_2D,rt,It,dt.width,dt.height,0,ft,T,dt.data)}else if(M.isDataArrayTexture)if(F){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,It,st.width,st.height,st.depth),ht)if(M.layerUpdates.size>0){let rt=pl(st.width,st.height,M.format,M.type);for(let Q of M.layerUpdates){let Tt=st.data.subarray(Q*rt/st.data.BYTES_PER_ELEMENT,(Q+1)*rt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,ft,T,Tt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ft,T,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,st.width,st.height,st.depth,0,ft,T,st.data);else if(M.isData3DTexture)F?(ot&&e.texStorage3D(i.TEXTURE_3D,St,It,st.width,st.height,st.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ft,T,st.data)):e.texImage3D(i.TEXTURE_3D,0,It,st.width,st.height,st.depth,0,ft,T,st.data);else if(M.isFramebufferTexture){if(ot)if(F)e.texStorage2D(i.TEXTURE_2D,St,It,st.width,st.height);else{let rt=st.width,Q=st.height;for(let Tt=0;Tt<St;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,It,rt,Q,0,ft,T,null),rt>>=1,Q>>=1}}else if(Ot.length>0){if(F&&ot){let rt=Te(Ot[0]);e.texStorage2D(i.TEXTURE_2D,St,It,rt.width,rt.height)}for(let rt=0,Q=Ot.length;rt<Q;rt++)dt=Ot[rt],F?ht&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ft,T,dt):e.texImage2D(i.TEXTURE_2D,rt,It,ft,T,dt);M.generateMipmaps=!1}else if(F){if(ot){let rt=Te(st);e.texStorage2D(i.TEXTURE_2D,St,It,rt.width,rt.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,T,st)}else e.texImage2D(i.TEXTURE_2D,0,It,ft,T,st);m(M)&&p(K),Dt.__version=J.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function et(C,M,H){if(M.image.length!==6)return;let K=oe(C,M),nt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let J=n.get(nt);if(nt.version!==J.__version||K===!0){e.activeTexture(i.TEXTURE0+H);let Dt=se.getPrimaries(se.workingColorSpace),at=M.colorSpace===ci?null:se.getPrimaries(M.colorSpace),Et=M.colorSpace===ci||Dt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let yt=M.isCompressedTexture||M.image[0].isCompressedTexture,st=M.image[0]&&M.image[0].isDataTexture,ft=[];for(let Q=0;Q<6;Q++)!yt&&!st?ft[Q]=x(M.image[Q],!0,s.maxCubemapSize):ft[Q]=st?M.image[Q].image:M.image[Q],ft[Q]=be(M,ft[Q]);let T=ft[0],It=r.convert(M.format,M.colorSpace),dt=r.convert(M.type),Ot=b(M.internalFormat,It,dt,M.colorSpace),F=M.isVideoTexture!==!0,ot=J.__version===void 0||K===!0,ht=nt.dataReady,St=R(M,T);Kt(i.TEXTURE_CUBE_MAP,M);let rt;if(yt){F&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Ot,T.width,T.height);for(let Q=0;Q<6;Q++){rt=ft[Q].mipmaps;for(let Tt=0;Tt<rt.length;Tt++){let Bt=rt[Tt];M.format!==En?It!==null?F?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,0,0,Bt.width,Bt.height,It,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,Ot,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,0,0,Bt.width,Bt.height,It,dt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,Ot,Bt.width,Bt.height,0,It,dt,Bt.data)}}}else{if(rt=M.mipmaps,F&&ot){rt.length>0&&St++;let Q=Te(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Ot,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){F?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ft[Q].width,ft[Q].height,It,dt,ft[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ot,ft[Q].width,ft[Q].height,0,It,dt,ft[Q].data);for(let Tt=0;Tt<rt.length;Tt++){let fe=rt[Tt].image[Q].image;F?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,0,0,fe.width,fe.height,It,dt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,Ot,fe.width,fe.height,0,It,dt,fe.data)}}else{F?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,It,dt,ft[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ot,It,dt,ft[Q]);for(let Tt=0;Tt<rt.length;Tt++){let Bt=rt[Tt];F?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,0,0,It,dt,Bt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,Ot,It,dt,Bt.image[Q])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),J.__version=nt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function At(C,M,H,K,nt,J){let Dt=r.convert(H.format,H.colorSpace),at=r.convert(H.type),Et=b(H.internalFormat,Dt,at,H.colorSpace),yt=n.get(M),st=n.get(H);if(st.__renderTarget=M,!yt.__hasExternalTextures){let ft=Math.max(1,M.width>>J),T=Math.max(1,M.height>>J);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,Et,ft,T,M.depth,0,Dt,at,null):e.texImage2D(nt,J,Et,ft,T,0,Dt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),bt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,nt,st.__webglTexture,0,de(M)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,nt,st.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(C,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let K=M.depthTexture,nt=K&&K.isDepthTexture?K.type:null,J=_(M.stencilBuffer,nt),Dt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=de(M);bt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,J,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,C)}else{let K=M.textures;for(let nt=0;nt<K.length;nt++){let J=K[nt],Dt=r.convert(J.format,J.colorSpace),at=r.convert(J.type),Et=b(J.internalFormat,Dt,at,J.colorSpace),yt=de(M);H&&bt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,Et,M.width,M.height):bt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,Et,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Et,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let nt=K.__webglTexture,J=de(M);if(M.depthTexture.format===ws)bt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(M.depthTexture.format===Bs)bt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Wt(C){let M=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",nt)};K.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=K}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=C.texture.mipmaps;K&&K.length>0?Lt(M.__webglFramebuffer[0],C):Lt(M.__webglFramebuffer,C)}else if(H){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),Gt(M.__webglDepthbuffer[K],C,!1);else{let nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,J)}}else{let K=C.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Gt(M.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(C,M,H){let K=n.get(C);M!==void 0&&At(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Wt(C)}function U(C){let M=C.texture,H=n.get(C),K=n.get(M);C.addEventListener("dispose",I);let nt=C.textures,J=C.isWebGLCubeRenderTarget===!0,Dt=nt.length>1;if(Dt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[at]=[];for(let Et=0;Et<M.mipmaps.length;Et++)H.__webglFramebuffer[at][Et]=i.createFramebuffer()}else H.__webglFramebuffer[at]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let at=0;at<M.mipmaps.length;at++)H.__webglFramebuffer[at]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let at=0,Et=nt.length;at<Et;at++){let yt=n.get(nt[at]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&bt(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let at=0;at<nt.length;at++){let Et=nt[at];H.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[at]);let yt=r.convert(Et.format,Et.colorSpace),st=r.convert(Et.type),ft=b(Et.internalFormat,yt,st,Et.colorSpace,C.isXRRenderTarget===!0),T=de(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,T,ft,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,H.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,M);for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)At(H.__webglFramebuffer[at][Et],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et);else At(H.__webglFramebuffer[at],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let at=0,Et=nt.length;at<Et;at++){let yt=nt[at],st=n.get(yt),ft=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,st.__webglTexture),Kt(ft,yt),At(H.__webglFramebuffer,C,yt,i.COLOR_ATTACHMENT0+at,ft,0),m(yt)&&p(ft)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(at=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,K.__webglTexture),Kt(at,M),M.mipmaps&&M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)At(H.__webglFramebuffer[Et],C,M,i.COLOR_ATTACHMENT0,at,Et);else At(H.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,at,0);m(M)&&p(at),e.unbindTexture()}C.depthBuffer&&Wt(C)}function _e(C){let M=C.textures;for(let H=0,K=M.length;H<K;H++){let nt=M[H];if(m(nt)){let J=S(C),Dt=n.get(nt).__webglTexture;e.bindTexture(J,Dt),p(J),e.unbindTexture()}}}let Xt=[],Ht=[];function Rt(C){if(C.samples>0){if(bt(C)===!1){let M=C.textures,H=C.width,K=C.height,nt=i.COLOR_BUFFER_BIT,J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(C),at=M.length>1;if(at)for(let yt=0;yt<M.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Et=C.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let yt=0;yt<M.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[yt]);let st=n.get(M[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,nt,i.NEAREST),c===!0&&(Xt.length=0,Ht.length=0,Xt.push(i.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Xt.push(J),Ht.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let yt=0;yt<M.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[yt]);let st=n.get(M[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function bt(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Vt(C){let M=o.render.frame;d.get(C)!==M&&(d.set(C,M),C.update())}function be(C,M){let H=C.colorSpace,K=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Wi&&H!==ci&&(se.getTransfer(H)===ue?(K!==En||nt!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function Te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=it,this.setTextureCube=V,this.rebindTextures=Ee,this.setupRenderTarget=U,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=bt}function Vg(i,t){function e(n,s=ci){let r,o=se.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===el)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return i.BYTE;if(n===Qc)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===sa)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Fs)return i.HALF_FLOAT;if(n===nl)return i.ALPHA;if(n===il)return i.RGB;if(n===En)return i.RGBA;if(n===ws)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===aa)return i.RED_INTEGER;if(n===rl)return i.RG;if(n===ca)return i.RG_INTEGER;if(n===la)return i.RGBA_INTEGER;if(n===Pr||n===Lr||n===Dr||n===Ur)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ha||n===ua||n===da||n===fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pa||n===ma)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ga)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xa||n===_a||n===ya||n===va||n===Ma||n===ba||n===Sa||n===Ea||n===Ta||n===wa||n===Aa||n===Ra||n===Ca||n===Ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_a)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ma)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ea)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ta)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ra)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pa||n===La||n===Da)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pa)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ua||n===Na||n===Fa||n===Oa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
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

}`,Al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:Gg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rl=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Al,p={},S=e.getContextAttributes(),b=null,_=null,R=[],A=[],I=new Yt,D=null,y=new qe;y.viewport=new Ie;let v=new qe;v.viewport=new Ie;let L=[y,v],O=new qo,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let et=R[j];return et===void 0&&(et=new Ps,R[j]=et),et.getTargetRaySpace()},this.getControllerGrip=function(j){let et=R[j];return et===void 0&&(et=new Ps,R[j]=et),et.getGripSpace()},this.getHand=function(j){let et=R[j];return et===void 0&&(et=new Ps,R[j]=et),et.getHandSpace()};function q(j){let et=A.indexOf(j.inputSource);if(et===-1)return;let At=R[et];At!==void 0&&(At.update(j.inputSource,j.frame,l||o),At.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",it);for(let j=0;j<R.length;j++){let et=A[j];et!==null&&(A[j]=null,R[j].disconnect(et))}k=null,G=null,m.reset();for(let j in p)delete p[j];t.setRenderTarget(b),f=null,u=null,h=null,s=null,_=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",it),S.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Gt=null,Lt=null;S.depth&&(Lt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=S.stencil?Bs:ws,Gt=S.stencil?Os:Ri);let Wt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new kn(u.textureWidth,u.textureHeight,{format:En,type:On,depthTexture:new fr(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new kn(f.framebufferWidth,f.framebufferHeight,{format:En,type:On,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(j){for(let et=0;et<j.removed.length;et++){let At=j.removed[et],Gt=A.indexOf(At);Gt>=0&&(A[Gt]=null,R[Gt].disconnect(At))}for(let et=0;et<j.added.length;et++){let At=j.added[et],Gt=A.indexOf(At);if(Gt===-1){for(let Wt=0;Wt<R.length;Wt++)if(Wt>=A.length){A.push(At),Gt=Wt;break}else if(A[Wt]===null){A[Wt]=At,Gt=Wt;break}if(Gt===-1)break}let Lt=R[Gt];Lt&&Lt.connect(At)}}let V=new N,lt=new N;function mt(j,et,At){V.setFromMatrixPosition(et.matrixWorld),lt.setFromMatrixPosition(At.matrixWorld);let Gt=V.distanceTo(lt),Lt=et.projectionMatrix.elements,Wt=At.projectionMatrix.elements,Ee=Lt[14]/(Lt[10]-1),U=Lt[14]/(Lt[10]+1),_e=(Lt[9]+1)/Lt[5],Xt=(Lt[9]-1)/Lt[5],Ht=(Lt[8]-1)/Lt[0],Rt=(Wt[8]+1)/Wt[0],de=Ee*Ht,bt=Ee*Rt,Vt=Gt/(-Ht+Rt),be=Vt*-Ht;if(et.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(be),j.translateZ(Vt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Lt[10]===-1)j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Te=Ee+Vt,C=U+Vt,M=de-be,H=bt+(Gt-be),K=_e*U/C*Te,nt=Xt*U/C*Te;j.projectionMatrix.makePerspective(M,H,K,nt,Te,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Ct(j,et){et===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(et.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let et=j.near,At=j.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(At=m.depthFar)),O.near=v.near=y.near=et,O.far=v.far=y.far=At,(k!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,G=O.far),O.layers.mask=j.layers.mask|6,y.layers.mask=O.layers.mask&3,v.layers.mask=O.layers.mask&5;let Gt=j.parent,Lt=O.cameras;Ct(O,Gt);for(let Wt=0;Wt<Lt.length;Wt++)Ct(Lt[Wt],Gt);Lt.length===2?mt(O,y,v):O.projectionMatrix.copy(y.projectionMatrix),Kt(j,O,Gt)};function Kt(j,et,At){At===null?j.matrix.copy(et.matrixWorld):(j.matrix.copy(At.matrixWorld),j.matrix.invert(),j.matrix.multiply(et.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=wo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(j){return p[j]};let oe=null;function ae(j,et){if(d=et.getViewerPose(l||o),g=et,d!==null){let At=d.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Gt=!1;At.length!==O.cameras.length&&(O.cameras.length=0,Gt=!0);for(let U=0;U<At.length;U++){let _e=At[U],Xt=null;if(f!==null)Xt=f.getViewport(_e);else{let Rt=h.getViewSubImage(u,_e);Xt=Rt.viewport,U===0&&(t.setRenderTargetTextures(_,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(_))}let Ht=L[U];Ht===void 0&&(Ht=new qe,Ht.layers.enable(U),Ht.viewport=new Ie,L[U]=Ht),Ht.matrix.fromArray(_e.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(_e.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),U===0&&(O.matrix.copy(Ht.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Gt===!0&&O.cameras.push(Ht)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let U=h.getDepthInformation(At[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(Lt&&Lt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let U=0;U<At.length;U++){let _e=At[U].camera;if(_e){let Xt=p[_e];Xt||(Xt=new pr,p[_e]=Xt);let Ht=h.getCameraImage(_e);Xt.sourceTexture=Ht}}}}for(let At=0;At<R.length;At++){let Gt=A[At],Lt=R[At];Gt!==null&&Lt!==void 0&&Lt.update(Gt,et,l||o)}oe&&oe(j,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let Pt=new Ou;Pt.setAnimationLoop(ae),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}},es=new un,Xg=new jt;function qg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,hl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),b=S.envMap,_=S.envMapRotation;b&&(m.envMap.value=b,es.copy(_),es.x*=-1,es.y*=-1,es.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),m.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(es)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){let _=b.program;n.uniformBlockBinding(S,_)}function l(S,b){let _=s[S.id];_===void 0&&(g(S),_=d(S),s[S.id]=_,S.addEventListener("dispose",m));let R=b.program;n.updateUBOMapping(S,R);let A=t.render.frame;r[S.id]!==A&&(u(S),r[S.id]=A)}function d(S){let b=h();S.__bindingPointIndex=b;let _=i.createBuffer(),R=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let b=s[S.id],_=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,I=_.length;A<I;A++){let D=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,v=D.length;y<v;y++){let L=D[y];if(f(L,A,y,R)===!0){let O=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],G=0;for(let q=0;q<k.length;q++){let W=k[q],it=x(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,O+G,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,G),G+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,b,_,R){let A=S.value,I=b+"_"+_;if(R[I]===void 0)return typeof A=="number"||typeof A=="boolean"?R[I]=A:R[I]=A.clone(),!0;{let D=R[I];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return R[I]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(S){let b=S.uniforms,_=0,R=16;for(let I=0,D=b.length;I<D;I++){let y=Array.isArray(b[I])?b[I]:[b[I]];for(let v=0,L=y.length;v<L;v++){let O=y[v],k=Array.isArray(O.value)?O.value:[O.value];for(let G=0,q=k.length;G<q;G++){let W=k[G],it=x(W),V=_%R,lt=V%it.boundary,mt=V+lt;_+=lt,mt!==0&&R-mt<it.storage&&(_+=R-mt),O.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=it.storage}}}let A=_%R;return A>0&&(_+=R-A),S.__size=_,S.__cache={},this}function x(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){let b=S.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Va=class{constructor(t={}){let{canvas:e=ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1;this._outputColorSpace=Fe;let A=0,I=0,D=null,y=-1,v=null,L=new Ie,O=new Ie,k=null,G=new Zt(0),q=0,W=e.width,it=e.height,V=1,lt=null,mt=null,Ct=new Ie(0,0,W,it),Kt=new Ie(0,0,W,it),oe=!1,ae=new Ls,Pt=!1,j=!1,et=new jt,At=new N,Gt=new Ie,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function Ee(){return D===null?V:1}let U=n;function _e(E,B){return e.getContext(E,B)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",rt,!1),U===null){let B="webgl2";if(U=_e(B,E),U===null)throw _e(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Xt,Ht,Rt,de,bt,Vt,be,Te,C,M,H,K,nt,J,Dt,at,Et,yt,st,ft,T,It,dt,Ot;function F(){Xt=new u0(U),Xt.init(),It=new Vg(U,Xt),Ht=new s0(U,Xt,t,It),Rt=new kg(U,Xt),Ht.reversedDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),de=new p0(U),bt=new Ag,Vt=new Hg(U,Xt,Rt,bt,Ht,It,de),be=new o0(_),Te=new h0(_),C=new vf(U),dt=new n0(U,C),M=new d0(U,C,de,dt),H=new g0(U,M,C,de),st=new m0(U,Ht,Vt),at=new r0(bt),K=new wg(_,be,Te,Xt,Ht,dt,at),nt=new qg(_,bt),J=new Cg,Dt=new Ng(Xt),yt=new e0(_,be,Te,Rt,H,f,c),Et=new Bg(_,H,Ht),Ot=new Yg(U,de,Ht,Rt),ft=new i0(U,Xt,de),T=new f0(U,Xt,de),de.programs=K.programs,_.capabilities=Ht,_.extensions=Xt,_.properties=bt,_.renderLists=J,_.shadowMap=Et,_.state=Rt,_.info=de}F();let ot=new Rl(_,U);this.xr=ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=Xt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Xt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(W,it,!1))},this.getSize=function(E){return E.set(W,it)},this.setSize=function(E,B,X=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,it=B,e.width=Math.floor(E*V),e.height=Math.floor(B*V),X===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(W*V,it*V).floor()},this.setDrawingBufferSize=function(E,B,X){W=E,it=B,V=X,e.width=Math.floor(E*X),e.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(Ct)},this.setViewport=function(E,B,X,$){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,B,X,$),Rt.viewport(L.copy(Ct).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(Kt)},this.setScissor=function(E,B,X,$){E.isVector4?Kt.set(E.x,E.y,E.z,E.w):Kt.set(E,B,X,$),Rt.scissor(O.copy(Kt).multiplyScalar(V).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){Rt.setScissorTest(oe=E)},this.setOpaqueSort=function(E){lt=E},this.setTransparentSort=function(E){mt=E},this.getClearColor=function(E){return E.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,X=!0){let $=0;if(E){let z=!1;if(D!==null){let tt=D.texture.format;z=tt===la||tt===ca||tt===aa}if(z){let tt=D.texture.type,gt=tt===On||tt===Ri||tt===Ns||tt===Os||tt===ra||tt===oa,wt=yt.getClearColor(),_t=yt.getClearAlpha(),Ft=wt.r,kt=wt.g,xt=wt.b;gt?(g[0]=Ft,g[1]=kt,g[2]=xt,g[3]=_t,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Ft,x[1]=kt,x[2]=xt,x[3]=_t,U.clearBufferiv(U.COLOR,0,x))}else $|=U.COLOR_BUFFER_BIT}B&&($|=U.DEPTH_BUFFER_BIT),X&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),yt.dispose(),J.dispose(),Dt.dispose(),bt.dispose(),be.dispose(),Te.dispose(),H.dispose(),dt.dispose(),Ot.dispose(),K.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Qe),ot.removeEventListener("sessionend",Ys),Rn.stop()};function ht(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=de.autoReset,B=Et.enabled,X=Et.autoUpdate,$=Et.needsUpdate,z=Et.type;F(),de.autoReset=E,Et.enabled=B,Et.autoUpdate=X,Et.needsUpdate=$,Et.type=z}function rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){let B=E.target;B.removeEventListener("dispose",Q),Tt(B)}function Tt(E){Bt(E),bt.remove(E)}function Bt(E){let B=bt.get(E).programs;B!==void 0&&(B.forEach(function(X){K.releaseProgram(X)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,$,z,tt){B===null&&(B=Lt);let gt=z.isMesh&&z.matrixWorld.determinant()<0,wt=ec(E,B,X,$,z);Rt.setMaterial($,gt);let _t=X.index,Ft=1;if($.wireframe===!0){if(_t=M.getWireframeAttribute(X),_t===void 0)return;Ft=2}let kt=X.drawRange,xt=X.attributes.position,Jt=kt.start*Ft,re=(kt.start+kt.count)*Ft;tt!==null&&(Jt=Math.max(Jt,tt.start*Ft),re=Math.min(re,(tt.start+tt.count)*Ft)),_t!==null?(Jt=Math.max(Jt,0),re=Math.min(re,_t.count)):xt!=null&&(Jt=Math.max(Jt,0),re=Math.min(re,xt.count));let ye=re-Jt;if(ye<0||ye===1/0)return;dt.setup(z,$,wt,X,_t);let pe,w=ft;if(_t!==null&&(pe=C.get(_t),w=T,w.setIndex(pe)),z.isMesh)$.wireframe===!0?(Rt.setLineWidth($.wireframeLinewidth*Ee()),w.setMode(U.LINES)):w.setMode(U.TRIANGLES);else if(z.isLine){let P=$.linewidth;P===void 0&&(P=1),Rt.setLineWidth(P*Ee()),z.isLineSegments?w.setMode(U.LINES):z.isLineLoop?w.setMode(U.LINE_LOOP):w.setMode(U.LINE_STRIP)}else z.isPoints?w.setMode(U.POINTS):z.isSprite&&w.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)As("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),w.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))w.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let P=z._multiDrawStarts,Y=z._multiDrawCounts,Z=z._multiDrawCount,ct=_t?C.get(_t).bytesPerElement:1,vt=bt.get($).currentProgram.getUniforms();for(let Ut=0;Ut<Z;Ut++)vt.setValue(U,"_gl_DrawID",Ut),w.render(P[Ut]/ct,Y[Ut])}else if(z.isInstancedMesh)w.renderInstances(Jt,ye,z.count);else if(X.isInstancedBufferGeometry){let P=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Y=Math.min(X.instanceCount,P);w.renderInstances(Jt,ye,Y)}else w.render(Jt,ye)};function fe(E,B,X){E.transparent===!0&&E.side===Ke&&E.forceSinglePass===!1?(E.side=Je,E.needsUpdate=!0,Fi(E,B,X),E.side=ni,E.needsUpdate=!0,Fi(E,B,X),E.side=Ke):Fi(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),p=Dt.get(X),p.init(B),b.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==X&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let $=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let tt=z.material;if(tt)if(Array.isArray(tt))for(let gt=0;gt<tt.length;gt++){let wt=tt[gt];fe(wt,X,z),$.add(wt)}else fe(tt,X,z),$.add(tt)}),p=b.pop(),$},this.compileAsync=function(E,B,X=null){let $=this.compile(E,B,X);return new Promise(z=>{function tt(){if($.forEach(function(gt){bt.get(gt).currentProgram.isReady()&&$.delete(gt)}),$.size===0){z(E);return}setTimeout(tt,10)}Xt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ie=null;function gn(E){ie&&ie(E)}function Qe(){Rn.stop()}function Ys(){Rn.start()}let Rn=new Ou;Rn.setAnimationLoop(gn),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(E){ie=E,ot.setAnimationLoop(E),E===null?Rn.stop():Rn.start()},ot.addEventListener("sessionstart",Qe),ot.addEventListener("sessionend",Ys),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(B),B=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,B,D),p=Dt.get(E,b.length),p.init(B),b.push(p),et.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ae.setFromProjectionMatrix(et,Ln,B.reversedDepth),j=this.localClippingEnabled,Pt=at.init(this.clippingPlanes,j),m=J.get(E,S.length),m.init(),S.push(m),ot.enabled===!0&&ot.isPresenting===!0){let tt=_.xr.getDepthSensingMesh();tt!==null&&Ni(tt,B,-1/0,_.sortObjects)}Ni(E,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(lt,mt),Wt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Wt&&yt.addToRenderList(m,E),this.info.render.frame++,Pt===!0&&at.beginShadows();let X=p.state.shadowsArray;Et.render(X,E,B),Pt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){let tt=B.cameras;if(z.length>0)for(let gt=0,wt=tt.length;gt<wt;gt++){let _t=tt[gt];xn($,z,E,_t)}Wt&&yt.render(E);for(let gt=0,wt=tt.length;gt<wt;gt++){let _t=tt[gt];Bn(m,E,_t,_t.viewport)}}else z.length>0&&xn($,z,E,B),Wt&&yt.render(E),Bn(m,E,B);D!==null&&I===0&&(Vt.updateMultisampleRenderTarget(D),Vt.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(_,E,B),dt.resetDefaultState(),y=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],Pt===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ni(E,B,X,$){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ae.intersectsSprite(E)){$&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(et);let gt=H.update(E),wt=E.material;wt.visible&&m.push(E,gt,wt,X,Gt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ae.intersectsObject(E))){let gt=H.update(E),wt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Gt.copy(gt.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(et)),Array.isArray(wt)){let _t=gt.groups;for(let Ft=0,kt=_t.length;Ft<kt;Ft++){let xt=_t[Ft],Jt=wt[xt.materialIndex];Jt&&Jt.visible&&m.push(E,gt,Jt,X,Gt.z,xt)}}else wt.visible&&m.push(E,gt,wt,X,Gt.z,null)}}let tt=E.children;for(let gt=0,wt=tt.length;gt<wt;gt++)Ni(tt[gt],B,X,$)}function Bn(E,B,X,$){let z=E.opaque,tt=E.transmissive,gt=E.transparent;p.setupLightsView(X),Pt===!0&&at.setGlobalState(_.clippingPlanes,X),$&&Rt.viewport(L.copy($)),z.length>0&&zn(z,B,X),tt.length>0&&zn(tt,B,X),gt.length>0&&zn(gt,B,X),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function xn(E,B,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new kn(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Fs:On,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let tt=p.state.transmissionRenderTarget[$.id],gt=$.viewport||L;tt.setSize(gt.z*_.transmissionResolutionScale,gt.w*_.transmissionResolutionScale);let wt=_.getRenderTarget(),_t=_.getActiveCubeFace(),Ft=_.getActiveMipmapLevel();_.setRenderTarget(tt),_.getClearColor(G),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),Wt&&yt.render(X);let kt=_.toneMapping;_.toneMapping=ai;let xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Pt===!0&&at.setGlobalState(_.clippingPlanes,$),zn(E,X,$),Vt.updateMultisampleRenderTarget(tt),Vt.updateRenderTargetMipmap(tt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let re=0,ye=B.length;re<ye;re++){let pe=B[re],w=pe.object,P=pe.geometry,Y=pe.material,Z=pe.group;if(Y.side===Ke&&w.layers.test($.layers)){let ct=Y.side;Y.side=Je,Y.needsUpdate=!0,Wr(w,X,$,P,Y,Z),Y.side=ct,Y.needsUpdate=!0,Jt=!0}}Jt===!0&&(Vt.updateMultisampleRenderTarget(tt),Vt.updateRenderTargetMipmap(tt))}_.setRenderTarget(wt,_t,Ft),_.setClearColor(G,q),xt!==void 0&&($.viewport=xt),_.toneMapping=kt}function zn(E,B,X){let $=B.isScene===!0?B.overrideMaterial:null;for(let z=0,tt=E.length;z<tt;z++){let gt=E[z],wt=gt.object,_t=gt.geometry,Ft=gt.group,kt=gt.material;kt.allowOverride===!0&&$!==null&&(kt=$),wt.layers.test(X.layers)&&Wr(wt,B,X,_t,kt,Ft)}}function Wr(E,B,X,$,z,tt){E.onBeforeRender(_,B,X,$,z,tt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(_,B,X,$,E,tt),z.transparent===!0&&z.side===Ke&&z.forceSinglePass===!1?(z.side=Je,z.needsUpdate=!0,_.renderBufferDirect(X,B,$,z,E,tt),z.side=ni,z.needsUpdate=!0,_.renderBufferDirect(X,B,$,z,E,tt),z.side=Ke):_.renderBufferDirect(X,B,$,z,E,tt),E.onAfterRender(_,B,X,$,z,tt)}function Fi(E,B,X){B.isScene!==!0&&(B=Lt);let $=bt.get(E),z=p.state.lights,tt=p.state.shadowsArray,gt=z.state.version,wt=K.getParameters(E,z.state,tt,B,X),_t=K.getProgramCacheKey(wt),Ft=$.programs;$.environment=E.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(E.isMeshStandardMaterial?Te:be).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",Q),Ft=new Map,$.programs=Ft);let kt=Ft.get(_t);if(kt!==void 0){if($.currentProgram===kt&&$.lightsStateVersion===gt)return pi(E,wt),kt}else wt.uniforms=K.getUniforms(E),E.onBeforeCompile(wt,_),kt=K.acquireProgram(wt,_t),Ft.set(_t,kt),$.uniforms=wt.uniforms;let xt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(xt.clippingPlanes=at.uniform),pi(E,wt),$.needsLights=ls(E),$.lightsStateVersion=gt,$.needsLights&&(xt.ambientLightColor.value=z.state.ambient,xt.lightProbe.value=z.state.probe,xt.directionalLights.value=z.state.directional,xt.directionalLightShadows.value=z.state.directionalShadow,xt.spotLights.value=z.state.spot,xt.spotLightShadows.value=z.state.spotShadow,xt.rectAreaLights.value=z.state.rectArea,xt.ltc_1.value=z.state.rectAreaLTC1,xt.ltc_2.value=z.state.rectAreaLTC2,xt.pointLights.value=z.state.point,xt.pointLightShadows.value=z.state.pointShadow,xt.hemisphereLights.value=z.state.hemi,xt.directionalShadowMap.value=z.state.directionalShadowMap,xt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,xt.spotShadowMap.value=z.state.spotShadowMap,xt.spotLightMatrix.value=z.state.spotLightMatrix,xt.spotLightMap.value=z.state.spotLightMap,xt.pointShadowMap.value=z.state.pointShadowMap,xt.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=kt,$.uniformsList=null,kt}function fi(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Hs.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function pi(E,B){let X=bt.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function ec(E,B,X,$,z){B.isScene!==!0&&(B=Lt),Vt.resetTextureUnits();let tt=B.fog,gt=$.isMeshStandardMaterial?B.environment:null,wt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Wi,_t=($.isMeshStandardMaterial?Te:be).get($.envMap||gt),Ft=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,kt=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),xt=!!X.morphAttributes.position,Jt=!!X.morphAttributes.normal,re=!!X.morphAttributes.color,ye=ai;$.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ye=_.toneMapping);let pe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,w=pe!==void 0?pe.length:0,P=bt.get($),Y=p.state.lights;if(Pt===!0&&(j===!0||E!==v)){let he=E===v&&$.id===y;at.setState($,E,he)}let Z=!1;$.version===P.__version?(P.needsLights&&P.lightsStateVersion!==Y.state.version||P.outputColorSpace!==wt||z.isBatchedMesh&&P.batching===!1||!z.isBatchedMesh&&P.batching===!0||z.isBatchedMesh&&P.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&P.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&P.instancing===!1||!z.isInstancedMesh&&P.instancing===!0||z.isSkinnedMesh&&P.skinning===!1||!z.isSkinnedMesh&&P.skinning===!0||z.isInstancedMesh&&P.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&P.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&P.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&P.instancingMorph===!1&&z.morphTexture!==null||P.envMap!==_t||$.fog===!0&&P.fog!==tt||P.numClippingPlanes!==void 0&&(P.numClippingPlanes!==at.numPlanes||P.numIntersection!==at.numIntersection)||P.vertexAlphas!==Ft||P.vertexTangents!==kt||P.morphTargets!==xt||P.morphNormals!==Jt||P.morphColors!==re||P.toneMapping!==ye||P.morphTargetsCount!==w)&&(Z=!0):(Z=!0,P.__version=$.version);let ct=P.currentProgram;Z===!0&&(ct=Fi($,B,z));let vt=!1,Ut=!1,qt=!1,Mt=ct.getUniforms(),Nt=P.uniforms;if(Rt.useProgram(ct.program)&&(vt=!0,Ut=!0,qt=!0),$.id!==y&&(y=$.id,Ut=!0),vt||v!==E){Rt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Mt.setValue(U,"projectionMatrix",E.projectionMatrix),Mt.setValue(U,"viewMatrix",E.matrixWorldInverse);let me=Mt.map.cameraPosition;me!==void 0&&me.setValue(U,At.setFromMatrixPosition(E.matrixWorld)),Ht.logarithmicDepthBuffer&&Mt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Mt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,Ut=!0,qt=!0)}if(z.isSkinnedMesh){Mt.setOptional(U,z,"bindMatrix"),Mt.setOptional(U,z,"bindMatrixInverse");let he=z.skeleton;he&&(he.boneTexture===null&&he.computeBoneTexture(),Mt.setValue(U,"boneTexture",he.boneTexture,Vt))}z.isBatchedMesh&&(Mt.setOptional(U,z,"batchingTexture"),Mt.setValue(U,"batchingTexture",z._matricesTexture,Vt),Mt.setOptional(U,z,"batchingIdTexture"),Mt.setValue(U,"batchingIdTexture",z._indirectTexture,Vt),Mt.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&Mt.setValue(U,"batchingColorTexture",z._colorsTexture,Vt));let ge=X.morphAttributes;if((ge.position!==void 0||ge.normal!==void 0||ge.color!==void 0)&&st.update(z,X,ct),(Ut||P.receiveShadow!==z.receiveShadow)&&(P.receiveShadow=z.receiveShadow,Mt.setValue(U,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Nt.envMap.value=_t,Nt.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(Nt.envMapIntensity.value=B.environmentIntensity),Ut&&(Mt.setValue(U,"toneMappingExposure",_.toneMappingExposure),P.needsLights&&mi(Nt,qt),tt&&$.fog===!0&&nt.refreshFogUniforms(Nt,tt),nt.refreshMaterialUniforms(Nt,$,V,it,p.state.transmissionRenderTarget[E.id]),Hs.upload(U,fi(P),Nt,Vt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Hs.upload(U,fi(P),Nt,Vt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Mt.setValue(U,"center",z.center),Mt.setValue(U,"modelViewMatrix",z.modelViewMatrix),Mt.setValue(U,"normalMatrix",z.normalMatrix),Mt.setValue(U,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let he=$.uniformsGroups;for(let me=0,Ze=he.length;me<Ze;me++){let Ae=he[me];Ot.update(Ae,ct),Ot.bind(Ae,ct)}}return ct}function mi(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function ls(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,B,X){let $=bt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),bt.get(E.texture).__webglTexture=B,bt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:X,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let X=bt.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};let nc=U.createFramebuffer();this.setRenderTarget=function(E,B=0,X=0){D=E,A=B,I=X;let $=!0,z=null,tt=!1,gt=!1;if(E){let _t=bt.get(E);if(_t.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(_t.__webglFramebuffer===void 0)Vt.setupRenderTarget(E);else if(_t.__hasExternalTextures)Vt.rebindTextures(E,bt.get(E.texture).__webglTexture,bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let xt=E.depthTexture;if(_t.__boundDepthTexture!==xt){if(xt!==null&&bt.has(xt)&&(E.width!==xt.image.width||E.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(E)}}let Ft=E.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(gt=!0);let kt=bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(kt[B])?z=kt[B][X]:z=kt[B],tt=!0):E.samples>0&&Vt.useMultisampledRTT(E)===!1?z=bt.get(E).__webglMultisampledFramebuffer:Array.isArray(kt)?z=kt[X]:z=kt,L.copy(E.viewport),O.copy(E.scissor),k=E.scissorTest}else L.copy(Ct).multiplyScalar(V).floor(),O.copy(Kt).multiplyScalar(V).floor(),k=oe;if(X!==0&&(z=nc),Rt.bindFramebuffer(U.FRAMEBUFFER,z)&&$&&Rt.drawBuffers(E,z),Rt.viewport(L),Rt.scissor(O),Rt.setScissorTest(k),tt){let _t=bt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,X)}else if(gt){let _t=B;for(let Ft=0;Ft<E.textures.length;Ft++){let kt=bt.get(E.textures[Ft]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ft,kt.__webglTexture,X,_t)}}else if(E!==null&&X!==0){let _t=bt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_t.__webglTexture,X)}y=-1},this.readRenderTargetPixels=function(E,B,X,$,z,tt,gt,wt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(_t=_t[gt]),_t){Rt.bindFramebuffer(U.FRAMEBUFFER,_t);try{let Ft=E.textures[wt],kt=Ft.format,xt=Ft.type;if(!Ht.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-$&&X>=0&&X<=E.height-z&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+wt),U.readPixels(B,X,$,z,It.convert(kt),It.convert(xt),tt))}finally{let Ft=D!==null?bt.get(D).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,B,X,$,z,tt,gt,wt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(_t=_t[gt]),_t)if(B>=0&&B<=E.width-$&&X>=0&&X<=E.height-z){Rt.bindFramebuffer(U.FRAMEBUFFER,_t);let Ft=E.textures[wt],kt=Ft.format,xt=Ft.type;if(!Ht.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Jt),U.bufferData(U.PIXEL_PACK_BUFFER,tt.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+wt),U.readPixels(B,X,$,z,It.convert(kt),It.convert(xt),0);let re=D!==null?bt.get(D).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,re);let ye=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ou(U,ye,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Jt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,tt),U.deleteBuffer(Jt),U.deleteSync(ye),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,X=0){let $=Math.pow(2,-X),z=Math.floor(E.image.width*$),tt=Math.floor(E.image.height*$),gt=B!==null?B.x:0,wt=B!==null?B.y:0;Vt.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,gt,wt,z,tt),Rt.unbindTexture()};let hs=U.createFramebuffer(),ic=U.createFramebuffer();this.copyTextureToTexture=function(E,B,X=null,$=null,z=0,tt=null){tt===null&&(z!==0?(As("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=z,z=0):tt=0);let gt,wt,_t,Ft,kt,xt,Jt,re,ye,pe=E.isCompressedTexture?E.mipmaps[tt]:E.image;if(X!==null)gt=X.max.x-X.min.x,wt=X.max.y-X.min.y,_t=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,kt=X.min.y,xt=X.isBox3?X.min.z:0;else{let ge=Math.pow(2,-z);gt=Math.floor(pe.width*ge),wt=Math.floor(pe.height*ge),E.isDataArrayTexture?_t=pe.depth:E.isData3DTexture?_t=Math.floor(pe.depth*ge):_t=1,Ft=0,kt=0,xt=0}$!==null?(Jt=$.x,re=$.y,ye=$.z):(Jt=0,re=0,ye=0);let w=It.convert(B.format),P=It.convert(B.type),Y;B.isData3DTexture?(Vt.setTexture3D(B,0),Y=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Vt.setTexture2DArray(B,0),Y=U.TEXTURE_2D_ARRAY):(Vt.setTexture2D(B,0),Y=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let Z=U.getParameter(U.UNPACK_ROW_LENGTH),ct=U.getParameter(U.UNPACK_IMAGE_HEIGHT),vt=U.getParameter(U.UNPACK_SKIP_PIXELS),Ut=U.getParameter(U.UNPACK_SKIP_ROWS),qt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,pe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),U.pixelStorei(U.UNPACK_SKIP_ROWS,kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,xt);let Mt=E.isDataArrayTexture||E.isData3DTexture,Nt=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let ge=bt.get(E),he=bt.get(B),me=bt.get(ge.__renderTarget),Ze=bt.get(he.__renderTarget);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,me.__webglFramebuffer),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Ae=0;Ae<_t;Ae++)Mt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.get(E).__webglTexture,z,xt+Ae),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.get(B).__webglTexture,tt,ye+Ae)),U.blitFramebuffer(Ft,kt,gt,wt,Jt,re,gt,wt,U.DEPTH_BUFFER_BIT,U.NEAREST);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||bt.has(E)){let ge=bt.get(E),he=bt.get(B);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,hs),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ic);for(let me=0;me<_t;me++)Mt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ge.__webglTexture,z,xt+me):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge.__webglTexture,z),Nt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.__webglTexture,tt,ye+me):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,he.__webglTexture,tt),z!==0?U.blitFramebuffer(Ft,kt,gt,wt,Jt,re,gt,wt,U.COLOR_BUFFER_BIT,U.NEAREST):Nt?U.copyTexSubImage3D(Y,tt,Jt,re,ye+me,Ft,kt,gt,wt):U.copyTexSubImage2D(Y,tt,Jt,re,Ft,kt,gt,wt);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Nt?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Y,tt,Jt,re,ye,gt,wt,_t,w,P,pe.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Y,tt,Jt,re,ye,gt,wt,_t,w,pe.data):U.texSubImage3D(Y,tt,Jt,re,ye,gt,wt,_t,w,P,pe):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,tt,Jt,re,gt,wt,w,P,pe.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,tt,Jt,re,pe.width,pe.height,w,pe.data):U.texSubImage2D(U.TEXTURE_2D,tt,Jt,re,gt,wt,w,P,pe);U.pixelStorei(U.UNPACK_ROW_LENGTH,Z),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ct),U.pixelStorei(U.UNPACK_SKIP_PIXELS,vt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ut),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qt),tt===0&&B.generateMipmaps&&U.generateMipmap(Y),Rt.unbindTexture()},this.initRenderTarget=function(E){bt.get(E).__webglFramebuffer===void 0&&Vt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Vt.setTextureCube(E,0):E.isData3DTexture?Vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Vt.setTexture2DArray(E,0):Vt.setTexture2D(E,0),Rt.unbindTexture()},this.resetState=function(){A=0,I=0,D=null,Rt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var ke=(i,t,e)=>new N(i,t,e),zt=(i=0,t=0,e=0,n=0,s=0,r=0,o=1,a=o,c=o)=>new jt().compose(ke(i,t,e),new Un().setFromEuler(new un(n,s,r)),ke(o,a,c)),ss=Math.PI/180,Or=(i,t,e,n,s)=>i.i.push(t,e,n,t,n,s),li=()=>({p:[],n:[],i:[]});function pn(i,t,e,n=.006){let s=li(),r=i/2,o=t/2,a=e/2;n=Math.min(n,r*.49,o*.49,a*.49);let c=(h,u,f,g)=>((h>0)*4+(u>0)*2+(f>0))*3+g;for(let h of[-1,1])for(let u of[-1,1])for(let f of[-1,1])s.p.push(h*r,u*(o-n),f*(a-n)),s.n.push(h,0,0),s.p.push(h*(r-n),u*o,f*(a-n)),s.n.push(0,u,0),s.p.push(h*(r-n),u*(o-n),f*a),s.n.push(0,0,f);let l=(h,u,f)=>{let g=p=>ke(s.p[p*3],s.p[p*3+1],s.p[p*3+2]),x=ke(s.n[h*3]+s.n[u*3]+s.n[f*3],s.n[h*3+1]+s.n[u*3+1]+s.n[f*3+1],s.n[h*3+2]+s.n[u*3+2]+s.n[f*3+2]);g(u).sub(g(h)).cross(g(f).sub(g(h))).dot(x)<0?s.i.push(h,f,u):s.i.push(h,u,f)},d=(h,u,f,g)=>{l(h,u,f),l(h,f,g)};for(let h of[-1,1])d(c(h,-1,-1,0),c(h,1,-1,0),c(h,1,1,0),c(h,-1,1,0)),d(c(-1,h,-1,1),c(1,h,-1,1),c(1,h,1,1),c(-1,h,1,1)),d(c(-1,-1,h,2),c(1,-1,h,2),c(1,1,h,2),c(-1,1,h,2));if(n>1e-5)for(let h of[-1,1])for(let u of[-1,1]){d(c(h,u,-1,0),c(h,u,1,0),c(h,u,1,1),c(h,u,-1,1)),d(c(h,-1,u,0),c(h,1,u,0),c(h,1,u,2),c(h,-1,u,2)),d(c(-1,h,u,1),c(1,h,u,1),c(1,h,u,2),c(-1,h,u,2));for(let f of[-1,1])l(c(h,u,f,0),c(h,u,f,1),c(h,u,f,2))}return s}function on(i,t=32,e=40,n=0,s=Math.PI*2){let r=li(),o=i.length,a=[];for(let u=0;u<o-1;u++){let f=i[u+1][0]-i[u][0],g=i[u+1][1]-i[u][1],x=Math.hypot(f,g)||1;a.push([g/x,-f/x])}let c=Math.cos(e*ss),l=[];for(let u=0;u<o;u++){let f=a[u-1],g=a[u];if(f&&g&&f[0]*g[0]+f[1]*g[1]>c){let x=f[0]+g[0],m=f[1]+g[1],p=Math.hypot(x,m);l.push([u,x/p,m/p,3])}else f&&l.push([u,f[0],f[1],1]),g&&l.push([u,g[0],g[1],2])}let d=Math.abs(s-n-Math.PI*2)<1e-6,h=l.map(([u,f,g])=>{let x=r.p.length/3,[m,p]=i[u];for(let S=0;S<=t;S++){let b=n+(s-n)*S/t,_=Math.cos(b),R=Math.sin(b);r.p.push(m*_,p,m*R),r.n.push(f*_,g,f*R)}return x});for(let u=0;u<l.length-1;u++){if(l[u][0]===l[u+1][0])continue;let f=h[u],g=h[u+1],x=i[l[u][0]][0],m=i[l[u+1][0]][0];for(let p=0;p<t;p++)x>1e-6&&r.i.push(f+p,g+p,f+p+1),m>1e-6&&r.i.push(f+p+1,g+p,g+p+1)}return r}function we(i,t,e,n=24,s=.006){return s=Math.min(s,e*.3,i*.5,t*.5),on([[0,-e/2],[i-s,-e/2],[i,-e/2+s],[t,e/2-s],[t-s,e/2],[0,e/2]],n,30)}function Gu(i,t=20,e=12){let n=[];for(let s=0;s<=e;s++){let r=-Math.PI/2+Math.PI*s/e;n.push([Math.max(0,i*Math.cos(r)),i*Math.sin(r)])}return on(n,t,80)}var $g=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[(e+1)%i.length];t+=i[e][0]*n[1]-n[0]*i[e][1]}return t/2},Vu=i=>$g(i)<0?i.slice().reverse():i;function Il(i,t=6,e=0){let n=[],s=i.length;for(let r=0;r<s;r++){let o=i[r],a=i[(r+s-1)%s],c=i[(r+1)%s],l=o[2]??e;if(!l){n.push([o[0],o[1]]);continue}let d=[a[0]-o[0],a[1]-o[1]],h=[c[0]-o[0],c[1]-o[1]],u=Math.hypot(...d),f=Math.hypot(...h);d[0]/=u,d[1]/=u,h[0]/=f,h[1]/=f;let g=Math.max(-1,Math.min(1,d[0]*h[0]+d[1]*h[1])),x=Math.acos(g),m=l/Math.tan(x/2),p=Math.min(u,f)*.499;m>p&&(m=p,l=m*Math.tan(x/2));let S=[d[0]+h[0],d[1]+h[1]],b=Math.hypot(...S)||1,_=l/Math.sin(x/2),R=[o[0]+S[0]/b*_,o[1]+S[1]/b*_],A=[o[0]+d[0]*m,o[1]+d[1]*m],I=[o[0]+h[0]*m,o[1]+h[1]*m],D=Math.atan2(A[1]-R[1],A[0]-R[0]),v=Math.atan2(I[1]-R[1],I[0]-R[0])-D;for(;v>Math.PI;)v-=2*Math.PI;for(;v<-Math.PI;)v+=2*Math.PI;let L=Math.max(1,Math.ceil(t*Math.abs(v)/(Math.PI/2)));for(let O=0;O<=L;O++){let k=D+v*O/L;n.push([R[0]+l*Math.cos(k),R[1]+l*Math.sin(k)])}}return n}function Zg(i,t){let e=i.length,n=[];for(let s=0;s<e;s++){let r=i[(s+e-1)%e],o=i[s],a=i[(s+1)%e],c=[o[0]-r[0],o[1]-r[1]],l=[a[0]-o[0],a[1]-o[1]],d=Math.hypot(...c)||1,h=Math.hypot(...l)||1,u=[-c[1]/d,c[0]/d],f=[-l[1]/h,l[0]/h],g=[u[0]+f[0],u[1]+f[1]],x=g[0]*g[0]+g[1]*g[1],m=x>1e-6?Math.min(2/x,4):1;n.push([o[0]+g[0]*t*m,o[1]+g[1]*t*m])}return n}function Br(i,t,e,n=.005,s=[],r=35){let o=li(),a=Vu(i),c=s.map(g=>Vu(g).slice().reverse()),l=Math.cos(r*ss),d=g=>{let x=g.length,m=[];for(let _=0;_<x;_++){let R=g[(_+1)%x],A=R[0]-g[_][0],I=R[1]-g[_][1],D=Math.hypot(A,I)||1;m.push([I/D,-A/D])}let p=Zg(g,n),S=[];for(let _=0;_<x;_++){let R=m[(_+x-1)%x],A=m[_];if(R[0]*A[0]+R[1]*A[1]>l){let I=R[0]+A[0],D=R[1]+A[1],y=Math.hypot(I,D);S.push([[I/y,D/y],[I/y,D/y]])}else S.push([R,A])}let b=(_,R,A,I,D)=>(o.p.push(_[0],_[1],R),o.n.push(A,I,D),o.p.length/3-1);for(let _=0;_<x;_++){let R=(_+1)%x,A=S[_][1],I=S[R][0],D=b(g[_],t+n,A[0],A[1],0),y=b(g[R],t+n,I[0],I[1],0),v=b(g[R],e-n,I[0],I[1],0),L=b(g[_],e-n,A[0],A[1],0);if(Or(o,D,y,v,L),n>1e-5){let O=b(p[R],e,0,0,1),k=b(p[_],e,0,0,1);Or(o,L,v,O,k);let G=b(p[_],t,0,0,-1),q=b(p[R],t,0,0,-1);Or(o,G,q,y,D)}}return p},h=d(a),u=c.map(d),f=(g,x)=>{let m=o.p.length/3,p=h.map(b=>new Yt(b[0],b[1])),S=u.map(b=>b.map(_=>new Yt(_[0],_[1])));for(let b of[p,...S].flat())o.p.push(b.x,b.y,g),o.n.push(0,0,x);for(let b of $i.triangulateShape(p,S))x>0?o.i.push(m+b[0],m+b[1],m+b[2]):o.i.push(m+b[0],m+b[2],m+b[1])};return f(e,1),f(t,-1),o}function Pi(i,t,e=10,{smooth:n=!0,seg:s=null,cap:r=!0,closed:o=!1}={}){let a=li(),c=i.map(f=>f.isVector3?f.clone():ke(...f));n&&c.length>2&&(c=new Hn(c,o,"centripetal").getPoints(s??(c.length-1)*8),o&&c.pop());let l=c.length,d=c.map((f,g)=>(o?c[(g+1)%l].clone().sub(c[(g+l-1)%l]):c[Math.min(g+1,l-1)].clone().sub(c[Math.max(g-1,0)])).normalize()),h=Math.abs(d[0].y)<.9?ke(0,1,0):ke(1,0,0);h.sub(d[0].clone().multiplyScalar(h.dot(d[0]))).normalize();let u=typeof t=="function"?t:()=>t;for(let f=0;f<l;f++){if(f){let m=d[f-1].clone().cross(d[f]),p=m.length();p>1e-7&&h.applyAxisAngle(m.divideScalar(p),Math.atan2(p,d[f-1].dot(d[f]))),h.sub(d[f].clone().multiplyScalar(h.dot(d[f]))).normalize()}let g=d[f].clone().cross(h),x=u(f/(l-1));for(let m=0;m<e;m++){let p=2*Math.PI*m/e,S=h.clone().multiplyScalar(Math.cos(p)).addScaledVector(g,Math.sin(p));a.p.push(c[f].x+S.x*x,c[f].y+S.y*x,c[f].z+S.z*x),a.n.push(S.x,S.y,S.z)}}for(let f=0;f<(o?l:l-1);f++)for(let g=0;g<e;g++){let x=f*e+g,m=f*e+(g+1)%e,p=(f+1)%l*e+g,S=(f+1)%l*e+(g+1)%e;a.i.push(x,m,S,x,S,p)}if(r&&!o)for(let[f,g]of[[0,-1],[l-1,1]]){let x=a.p.length/3,m=d[f];a.p.push(c[f].x,c[f].y,c[f].z),a.n.push(m.x*g,m.y*g,m.z*g);for(let p=0;p<e;p++){let S=(f*e+p)*3;a.p.push(a.p[S],a.p[S+1],a.p[S+2]),a.n.push(m.x*g,m.y*g,m.z*g)}for(let p=0;p<e;p++){let S=x+1+p,b=x+1+(p+1)%e;g>0?a.i.push(x,S,b):a.i.push(x,b,S)}}return a}function rs(i,t,e,n){let s=li(),r=ke(...t).sub(ke(...i)).cross(ke(...n).sub(ke(...i))).normalize();for(let o of[i,t,e,n])s.p.push(...o),s.n.push(r.x,r.y,r.z);return Or(s,0,1,2,3),s}function Pl(i,t,e,n,s){let r=li(),o=ke(...i),a=ke(...t).sub(o),c=ke(...e).sub(o),l=a.clone().cross(c).normalize();for(let d=0;d<=s;d++)for(let h=0;h<=n;h++){let u=o.clone().addScaledVector(a,h/n).addScaledVector(c,d/s);r.p.push(u.x,u.y,u.z),r.n.push(l.x,l.y,l.z)}for(let d=0;d<s;d++)for(let h=0;h<n;h++){let u=d*(n+1)+h;Or(r,u,u+1,u+n+2,u+n+1)}return r}var Tn=class{constructor(){this.p=[],this.n=[],this.c=[],this.s=[],this.k=[],this.i=[],this.v=[],this.part=0,this.stack=[new jt]}get top(){return this.stack[this.stack.length-1]}push(t){return this.stack.push(this.top.clone().multiply(t)),this}pop(){return this.stack.pop(),this}at(t,e){return this.push(t),e(this),this.pop(),this}add(t,e,n){let s=n?this.top.clone().multiply(n):this.top,r=new $t().getNormalMatrix(s),o=s.determinant()<0,a=this.p.length/3,c=ke(0,0,0);for(let f=0;f<t.p.length;f+=3)c.set(t.p[f],t.p[f+1],t.p[f+2]).applyMatrix4(s),this.p.push(c.x,c.y,c.z),c.set(t.n[f],t.n[f+1],t.n[f+2]).applyMatrix3(r).normalize(),this.n.push(c.x,c.y,c.z);let l=e.c,d=Math.round(e.r*255),h=Math.round((e.m||0)*255),u=e.k||0;for(let f=0;f<t.p.length/3;f++)this.c.push(l>>16&255,l>>8&255,l&255),this.s.push(d,h,255,u),this.k.push(this.part);for(let f=0;f<t.i.length;f+=3)o?this.i.push(a+t.i[f],a+t.i[f+2],a+t.i[f+1]):this.i.push(a+t.i[f],a+t.i[f+1],a+t.i[f+2]);return this}bar(t,e,n,s,r,o=.006){let a=ke(...t),c=ke(...e),l=c.clone().sub(a),d=l.length();l.normalize();let h=Math.abs(l.y)>.95?ke(0,0,1):ke(0,1,0),u=h.clone().cross(l).normalize(),f=l.clone().cross(u),g=new jt().makeBasis(u,f,l);return g.setPosition(a.add(c).multiplyScalar(.5)),this.add(pn(n,s,d,o),r,g)}box(t,e,n,s,r,o,a,c=.006){return this.add(pn(e-t,s-n,o-r,c),a,zt((t+e)/2,(n+s)/2,(r+o)/2))}bake(t){if(t&&t.length===this.k.length*2){this.v=new Array(this.k.length);for(let e=0;e<this.k.length;e++)this.s[e*4+2]=t[e*2],this.v[e]=t[e*2+1]}else t&&console.warn("bake does not fit",t.length/2,this.k.length);return this}geometry(){let t=new xe;return t.setAttribute("position",new ne(new Float32Array(this.p),3)),t.setAttribute("normal",new ne(new Float32Array(this.n),3)),t.setAttribute("color",new ne(new Uint8Array(this.c),3,!0)),t.setAttribute("surf",new ne(new Uint8Array(this.s),4,!0)),t.setAttribute("part",new ne(new Uint8Array(this.k),1)),t.setAttribute("vis",new ne(this.v.length?new Uint8Array(this.v):new Uint8Array(this.k.length).fill(255),1,!0)),t.setIndex(new ne(new Uint32Array(this.i),1)),t}get tris(){return this.i.length/3}};var Jg={steel:{c:9607069,r:.46,m:0},steelD:{c:7896194,r:.5},steelL:{c:9409690,r:.42},black:{c:4671820,r:.42},rubber:{c:2500651,r:.5},blk2:{c:4474443,r:.45},board:{c:10592676,r:.7},cap:{c:5199450,r:.3,k:6},chrome:{c:12896203,r:.26,m:.9,k:8},roller:{c:11120049,r:.3,m:.75},bolt:{c:14277598,r:.22,m:.9},blue:{c:6130616,r:.4},white:{c:16513266,r:.55},cream:{c:16315886,r:.6},yel:{c:15968802,r:.4},label:{c:16772988,r:.6},slab:{c:15394526,r:.72},taupe:{c:14078150,r:.8,k:2},cut:{c:14013647,r:.9,k:3},pit:{c:9935517,r:.6},orange:{c:16738854,r:.6,k:1},panel:{c:16749893,r:.6,k:1},red:{c:16731720,r:.5},wline:{c:14999766,r:.8,k:1},liq:{c:10327691,r:.3},liqCut:{c:10065289,r:.8,k:3},brass:{c:14265411,r:.34,m:.35},ink:{c:3813149,r:.7},tick:{c:7302246,r:.9},dOff:{c:15263196,r:.5},dBlue:{c:3362988,r:.35},dWhite:{c:16053493,r:.4},drain:{c:2500650,r:.8}},ut=Jg,$e={slab:0,tank:1,anode:2,cabinet:3,oven1:4,oven2:5,conveyor:6,grate:7,fence:8,rail:9,arch:10,gantry:11,drums:12,plaque:13,box:14,cross:15},Kg={x0:-20.5,x1:15.5,z0:-4.046,z1:4.046,h:1.861},Yu={x0:-14.87,x1:-8.05,z0:-1.512,z1:1.515,y:-1.86},$u={x0:-11.5,x1:-7.63,z0:.06,z1:4.046},wn=-.285,Ll=.021,mn=(i,t,e,n=Ll)=>i.bar(t,e,n,n,ut.orange,0),an=(i,t,e,n,s,r,o=1,a=1)=>i.add(o*a>1?Pl(t,e,s,o,a):rs(t,e,n,s),r);function jg(i){i.part=$e.slab;let t=Kg,e=Yu,n=$u,s=-t.h,r=[[t.x0,t.z1],[n.x0,t.z1],[n.x0,e.z1],[e.x0,e.z1],[e.x0,e.z0],[e.x1,e.z0],[e.x1,n.z0],[n.x1,n.z0],[n.x1,t.z1],[t.x1,t.z1],[t.x1,t.z0],[t.x0,t.z0]].map(u=>new Yt(u[0],-u[1])),o=$i.triangulateShape(r,[]),a={p:[],n:[],i:[]};for(let u of r)a.p.push(u.x,0,-u.y),a.n.push(0,1,0);for(let u of o){let[f,g,x]=u;(r[g].x-r[f].x)*(r[x].y-r[f].y)-(r[x].x-r[f].x)*(r[g].y-r[f].y)>0?a.i.push(f,g,x):a.i.push(f,x,g)}i.add(a,{...ut.slab,k:5}),an(i,[t.x0,s,t.z1],[n.x0,s,t.z1],[n.x0,0,t.z1],[t.x0,0,t.z1],ut.taupe),an(i,[n.x1,s,t.z1],[t.x1,s,t.z1],[t.x1,0,t.z1],[n.x1,0,t.z1],ut.taupe),an(i,[t.x1,s,t.z1],[t.x1,s,t.z0],[t.x1,0,t.z0],[t.x1,0,t.z1],ut.taupe),an(i,[t.x0,s,t.z0],[t.x0,s,t.z1],[t.x0,0,t.z1],[t.x0,0,t.z0],ut.taupe),an(i,[t.x1,s,t.z0],[t.x0,s,t.z0],[t.x0,0,t.z0],[t.x1,0,t.z0],ut.taupe),an(i,[n.x0,e.y,t.z1],[n.x0,e.y,e.z1],[n.x0,0,e.z1],[n.x0,0,t.z1],ut.cut),an(i,[n.x1,e.y,n.z0],[n.x1,e.y,t.z1],[n.x1,0,t.z1],[n.x1,0,n.z0],ut.cut),an(i,[e.x1,e.y,n.z0],[n.x1,e.y,n.z0],[n.x1,0,n.z0],[e.x1,0,n.z0],ut.cut),an(i,[n.x0,e.y,t.z1],[n.x1,e.y,t.z1],[n.x1,e.y,n.z0],[n.x0,e.y,n.z0],ut.cut),an(i,[t.x0,s,t.z0],[t.x1,s,t.z0],[t.x1,s,t.z1],[t.x0,s,t.z1],ut.taupe),i.add(rs([n.x0,s,t.z1+.001],[n.x1,s,t.z1+.001],[n.x1,e.y,t.z1+.001],[n.x0,e.y,t.z1+.001]),ut.taupe),i.add(on([[.225,0],[.225,.012],[0,.012]],40),ut.drain,zt(-9.46,e.y,3.38)),an(i,[e.x0,e.y,e.z1],[e.x0,e.y,e.z0],[e.x0,0,e.z0],[e.x0,0,e.z1],ut.pit),an(i,[e.x0,e.y,e.z0],[e.x1,e.y,e.z0],[e.x1,0,e.z0],[e.x0,0,e.z0],ut.pit),an(i,[n.x0,e.y,e.z1],[e.x0,e.y,e.z1],[e.x0,0,e.z1],[n.x0,0,e.z1],ut.pit),an(i,[e.x1,e.y,e.z0],[e.x1,e.y,n.z0],[e.x1,0,n.z0],[e.x1,0,e.z0],ut.pit),i.add(rs([e.x0,e.y+.002,e.z1],[n.x0,e.y+.002,e.z1],[n.x0,e.y+.002,e.z0],[e.x0,e.y+.002,e.z0]),ut.cut),i.add(rs([n.x0,e.y+.002,e.z1],[e.x1,e.y+.002,e.z1],[e.x1,e.y+.002,e.z0],[n.x0,e.y+.002,e.z0]),ut.cut);let c=e.y,l=n.x0,d=n.x1,h=t.z1;mn(i,[l,0,e.z1],[l,0,h]),mn(i,[l,0,h],[l,c,h]),mn(i,[l,c,h],[d,c,h]),mn(i,[d,0,h],[d,c,h]),mn(i,[d,0,n.z0],[d,0,h]),mn(i,[l,0,h],[d,0,h]),mn(i,[l,c,e.z1],[l,c,h],Ll*.7),mn(i,[l,0,e.z1],[l,c,e.z1],Ll*.8),mn(i,[e.x1,0,n.z0],[d,0,n.z0]),mn(i,[e.x1,0,n.z0],[e.x1,wn,n.z0]);for(let u=-36;u<=63;u++){let f=-7.06+u*.2;if(f>t.x1-.1)break;if(f<d+.1)continue;let g=u%5===0;i.add(pn(g?.022:.018,.002,g?.15:.075,0),ut.tick,zt(f,.0012,3.8))}}function Qg(i){i.part=$e.tank;let t=Yu,e=$u;i.add(Pl([t.x0,wn,t.z1],[t.x1,wn,t.z1],[t.x0,wn,t.z0],48,20),ut.liq),i.add(rs([e.x0,t.y,t.z1],[t.x1,t.y,t.z1],[t.x1,wn,t.z1],[e.x0,wn,t.z1]),ut.liqCut),i.add(rs([t.x1,t.y,t.z1],[t.x1,t.y,e.z0],[t.x1,wn,e.z0],[t.x1,wn,t.z1]),ut.liqCut),i.bar([e.x0,wn,t.z1],[t.x1,wn,t.z1],.02,.02,ut.wline,0),i.bar([t.x1,wn,t.z1],[t.x1,wn,e.z0],.02,.02,ut.wline,0)}var tx=[0,1,2,3,4,5,6].map(i=>-14.395+.978*i);function ex(i){i.part=$e.anode;for(let t of tx)i.box(t-.105,t+.105,-1.45,.174,-1.385,-1.255,ut.black,.006),i.add(we(.052,.052,.09,22,.008),ut.red,zt(t,.216,-1.32)),i.add(Pi([[t,.25,-1.32],[t+.012,.345,-1.367],[t+.03,.425,-1.44],[t+.055,.465,-1.54],[t+.08,.468,-1.63],[t+.11,.42,-1.74],[t+.165,.29,-1.95],[t+.21,.15,-2.15],[t+.257,.022,-2.333]],.02,8,{seg:44}),ut.rubber)}function nx(i){i.part=$e.cabinet,i.box(-13.17,-10.02,0,.05,-3.1,-2.28,ut.black,.006),i.box(-12.49,-11.03,.05,1.235,-2.98,-2.466,ut.white,.012),i.box(-12.41,-11.8,.764,1.086,-2.47,-2.457,ut.label,0);for(let t=0;t<5;t++)i.box(-11.6,-11.12,.3+t*.07,.33+t*.07,-2.47,-2.458,ut.steelD,0)}function Wu(i,t,e,n){i.part=e,i.push(zt(t,0,0));let s=3.744,r=ut.white,o=.004,a=.522,c=.2,l=1.77,d=1.6,h=1.27;i.box(0,s,0,a,d,l,r,.004),i.box(0,c,0,a,h,d+.01,r,.004),i.box(s-c,s,0,a,h,d+.01,r,.004),i.box(.004,s-.004,.004,a-.004,l-.002,l+.0015,{c:15789541,r:.9,k:3},0);for(let[f,g]of[[[0,a,l],[s,a,l]],[[0,0,l],[0,a,l]],[[s,0,l],[s,a,l]]])mn(i,[f[0],f[1],f[2]+o],[g[0],g[1],g[2]+o],.022);for(let f=0;f<5;f++)for(let g of[-1,1])i.box(.316+f*.627,.79+f*.627,0,.03,g*.93-.155,g*.93+.155,ut.panel,0);let u=-1.756;i.box(0,s,0,2.9,u,-1.6,r,.004),i.box(.13,s-.13,.285,2.7,-1.605,-1.53,ut.board,.004);for(let f=0;f<5;f++)i.box(.316+f*.627,.79+f*.627,.64,2.45,-1.535,-1.518,ut.panel,0);for(let f of[0,1]){let g=f?s-.2:0,x=f?s:.2;i.box(g,x,0,2.9,u,-.98,r,.004),i.box(g,x,2.62,2.9,-.99,1.42,r,.004)}i.box(0,s,2.88,3.055,.2,l,r,.004),i.box(0,s,2.88,3.058,u,-.165,r,.004);for(let[f,g]of[[[0,3.055,l],[s,3.055,l]],[[0,2.88,l],[s,2.88,l]],[[0,2.55,l],[0,3.055,l]],[[s,2.55,l],[s,3.055,l]]])mn(i,[f[0],f[1],f[2]+o],[g[0],g[1],g[2]+o],.022);mn(i,[0,3.055,.2],[s,3.055,.2],.012);for(let f=0;f<4;f++)i.add(we(.122,.122,.47,32,.01),ut.chrome,zt(.665+f*.752,3.293,-1.67));i.box(.61,1.225,3.058,3.472,-2.05,-1.69,ut.black,.008),i.pop()}var ix={x0:-7.445,x1:15.4,top:.5,half:.62,pitch:.3627,r:.062,phase:.3539,y:.438};function sx(i){i.part=$e.conveyor;let t=ix;for(let n of[-1,1]){i.box(t.x0,t.x1,.226,.48,n>0?.676:-.74,n>0?.74:-.676,ut.steel,.004),i.box(t.x0,t.x1,.48,.498,n>0?.628:-.768,n>0?.768:-.628,ut.cap,.004);for(let s=-7.115;s<t.x1;s+=1.624)i.box(s-.055,s+.055,0,.23,n*.71-.052,n*.71+.052,ut.blk2,.006)}let e=we(t.r,t.r,2*.66,20,.004);for(let n=-30;n<60;n++){let s=t.phase+n*t.pitch;s>t.x0+.1&&s<t.x1-.05&&i.add(e,ut.roller,zt(s,t.y,0,Math.PI/2))}for(let n of[-6.53,4.785,9.985])i.box(n-.137,n+.137,.235,.395,.745,.91,ut.blue,.012)}var rx={x0:-3.066,x1:3.47,z0:-2.255,z1:2.164};function ox(i){i.part=$e.grate;let t=rx;i.box(t.x0,t.x1,-.004,.012,t.z0,t.z1,{c:5395803,r:.7,k:4},0);for(let e of[t.z0,t.z1])i.box(t.x0,t.x1,0,.06,e-.045,e+.045,ut.black,.008)}var ax={x:[-3.135,.2475,3.625],y:3.99,z0:-3.342,z1:1.289,s:.122};function cx(i){i.part=$e.fence;let t=ax,e=t.y-t.s/2,n=.04,s=.4;for(let r of t.x)i.bar([r,e,t.z0],[r,e,t.z1],t.s,t.s,ut.steel,.006),i.box(r-t.s/2,r+t.s/2,t.y-t.s,t.y,t.z1,t.z1+.004,ut.orange,0),i.box(r-t.s/2,r+t.s/2,0,t.y,t.z0-t.s/2,t.z0+t.s/2,ut.steel,.006);i.bar([t.x[0],e,t.z0],[t.x[2],e,t.z0],t.s,t.s,ut.steel,.006);for(let r of[2.803,1.618,s+.02])i.bar([t.x[0],r,t.z0],[t.x[2],r,t.z0],n,n,ut.steel,.004);for(let r=1;r<12;r++)if(r!==6){let o=t.x[0]+(t.x[2]-t.x[0])*r/12;i.bar([o,s,t.z0],[o,t.y-t.s,t.z0],n,n,ut.steel,.004)}for(let r of[t.x[0],t.x[2]])for(let o of[-2.62,-1.88])i.bar([r,s,o],[r,t.y-t.s,o],n,n,ut.steel,.004);i.box(-2.89,-1.97,2.95,3.59,t.z0-.38,t.z0-.1,ut.blue,.012),i.add(we(.05,.05,.05,18),ut.black,zt(-2.6,3.36,t.z0-.09,Math.PI/2))}function lx(i){i.part=$e.rail;let t=-3.22,e=3.86,n=3.36;for(let s of[-3.13,.26,3.65])i.box(s-.065,s+.065,0,.5,n-.065,n+.065,ut.steel,.008);i.box(t,e,.4,.49,n-.035,n+.035,ut.steelD,.006),i.box(t,e,.49,.545,n-.07,n+.07,ut.orange,0)}function hx(i){i.part=$e.arch;for(let t of[-3.31,3.745])i.bar([t,0,1.468],[t,2.69,1.468],.065,.065,ut.steelL,.008),i.bar([t,0,-1.49],[t,2.69,-1.49],.065,.065,ut.steelL,.008),i.bar([t,2.69,1.468+.065/2],[t,2.69,-1.49-.065/2],.065,.065,ut.steelL,.008)}var ux={x:[-15.63,-6.88,-3.295],z:1.91,top:3.35,h:.31};function dx(i){i.part=$e.gantry;let t=ux,e=t.top-t.h/2;for(let n of[-1,1]){i.box(-19.3,-3.2,t.top-t.h,t.top,n*t.z-.112,n*t.z+.112,ut.steel,.008),i.box(-19.3,-3.2,t.top,t.top+.03,n*t.z-.035,n*t.z+.035,ut.steelL,.004);for(let s of t.x)i.box(s-.1,s+.1,0,t.top-t.h,n*t.z-.1,n*t.z+.1,ut.steel,.01),i.box(s-.178,s+.178,0,.025,n*t.z-.178,n*t.z+.178,ut.blk2,.004);for(let s of[-19.82,-16]){i.box(s-.07,s+.07,0,t.top-t.h,n*1.57-.07,n*1.57+.07,ut.steel,.006),i.box(s-.1,s+.1,1.29,1.62,n*1.57-.1,n*1.57+.1,ut.blue,.006),i.box(s-.025,s+.025,.36,t.top-t.h,n*1.4-.025,n*1.4+.025,ut.steelL,.004);for(let r=0;r<7;r++)i.add(we(.022,.022,.07,10,.003),ut.black,zt(s,.47+r*.365,n*1.34,Math.PI/2))}}i.part=$e.cross,i.box(-3.25,-3.17,3.02,3.345,-2,2,ut.blue,.008)}var fx=[[9.25,-3.09,"dOff"],[10.018,-3.09,"dBlue"],[10.785,-3.09,"dBlue"],[11.553,-3.09,"dWhite"]];function px(i){i.part=$e.drums,fx.forEach(([t,e,n],s)=>{i.push(zt(t,0,e)),i.add(on([[0,0],[.3,0],[.31,.012],[.31,.3],[.314,.305],[.314,.32],[.31,.325],[.31,.87],[.314,.89],[.302,.905],[.282,.9],[.272,.88],[0,.88]],48,30),ut.chrome),i.add(on([[.3115,.33],[.3115,.665]],48),ut[n]),i.add(we(.246,.246,.066,40,.008),ut.black,zt(0,.913,0)),i.add(we(.047,.047,.29,18,.006),ut.black,zt(0,1.09,0));let r=-1.745-s*.245,o=[[0,1.2,0],[.168,2.701,1.599],[r-.138,.662,-.708],[r,.87,.38]],a=[];for(let c=0;c<=28;c++){let l=c/28,d=1-l,h=[d*d*d,3*l*d*d,3*l*l*d,l*l*l];a.push([0,1,2].map(u=>h.reduce((f,g,x)=>f+g*o[x][u],0)))}i.add(Pi(a,.022,10,{smooth:!1}),ut.rubber),i.pop()})}function mx(i){i.part=$e.box,i.box(10.6,11.5,0,.6,2,2.62,ut.white,.012),i.box(10.7,11.05,.18,.42,2.62,2.632,ut.label,0),i.part=$e.plaque;let t=1.895,e=.46;i.push(zt(-17.34,.015,3.765,43.3*ss)),i.box(0,t,-.03,0,-e,0,ut.brass,.006);for(let n of[.055,t-.055])for(let s of[.055,e-.055])i.add(we(.018,.018,.012,14,.003),ut.bolt,zt(n,.004,-s));qu(i,"PAINT 31 \xB7 1:20",t/2-.035,.213,.152,1.367,.021),qu(i,"CAR PAINT SHOP",t/2-.02,.071,.055,.716,.0105),i.pop();for(let n of[-16.95,-15.86])i.box(n-.055,n+.055,0,.09,3.2,3.3,ut.black,.004)}var Xn=(i,t,e,n,s,r,o=12)=>Array.from({length:o+1},(a,c)=>{let l=(s+(r-s)*c/o)*ss;return[i+e*Math.cos(l),t+n*Math.sin(l)]}),Xu={P:[.5,[[0,0],[0,1],[.26,1],...Xn(.26,.74,.22,.26,90,-90),[0,.48]]],A:[.72,[[0,0],[.36,1],[.72,0]],[[.12,.33],[.6,.33]]],I:[.02,[[.01,0],[.01,1]]],N:[.62,[[0,0],[0,1],[.62,0],[.62,1]]],T:[.56,[[0,1],[.56,1]],[[.28,1],[.28,0]]],3:[.46,[...Xn(.21,.75,.23,.25,150,-90,14),...Xn(.21,.26,.25,.26,90,-150,14)]],1:[.2,[[0,.82],[.2,1],[.2,0]]],2:[.5,[...Xn(.25,.74,.24,.26,165,-35,14),[0,0],[.52,0]]],0:[.52,Xn(.26,.5,.26,.5,0,360,26)],C:[.68,Xn(.42,.5,.42,.5,48,312,22)],R:[.5,[[0,0],[0,1],[.26,1],...Xn(.26,.74,.22,.26,90,-90),[0,.48]],[[.24,.48],[.5,0]]],S:[.46,[...Xn(.23,.75,.22,.25,40,270,14),...Xn(.23,.25,.23,.25,90,-140,14)]],H:[.6,[[0,0],[0,1]],[[.6,0],[.6,1]],[[0,.52],[.6,.52]]],O:[.86,Xn(.43,.5,.43,.5,0,360,28)],":":[.04,[[.02,.1],[.02,.16]],[[.02,.6],[.02,.66]]],"\xB7":[.06,[[.03,.47],[.03,.55]]]," ":[.18]};function qu(i,t,e,n,s,r,o){let c=-.17;for(let h of t)c+=Xu[h][0]+.17;let l=r/c,d=e-r/2;for(let h of t){let[u,...f]=Xu[h];for(let g of f)i.add(gx(g.map(([x,m])=>[d+x*l,-(n+m*s)]),o,.0015),ut.ink);d+=(u+.17)*l}}function gx(i,t,e){let n={p:[],n:[],i:[]},s=i.length,r=t/2,o=x=>{let m=i[Math.max(0,x)],p=i[Math.min(s-1,x+1)],S=Math.hypot(p[0]-m[0],p[1]-m[1])||1;return[(p[0]-m[0])/S,(p[1]-m[1])/S]};for(let x=0;x<s;x++){let m=o(Math.min(x,s-2)),p=x?o(x-1):m,S=m[0]+p[0],b=m[1]+p[1],_=Math.hypot(S,b)||1,R=Math.max(.45,_/2),A=-b/_*r/R,I=S/_*r/R,D=x===0?-r:x===s-1?r:0,y=m[0]*D,v=m[1]*D;if(n.p.push(i[x][0]+A+y,e,i[x][1]+I+v,i[x][0]-A+y,e,i[x][1]-I+v),n.n.push(0,1,0,0,1,0),x){let L=x*2;n.i.push(L-2,L,L-1,L-1,L,L+1)}}let[a,c,l]=n.i,d=n.p,h=d[c*3]-d[a*3],u=d[c*3+2]-d[a*3+2],f=d[l*3]-d[a*3],g=d[l*3+2]-d[a*3+2];if(u*f-h*g<0)for(let x=0;x<n.i.length;x+=3){let m=n.i[x];n.i[x]=n.i[x+1],n.i[x+1]=m}return n}function Zu(){let i=new Tn;return jg(i),Qg(i),ex(i),nx(i),Wu(i,-7.487,$e.oven1,!0),Wu(i,4.137,$e.oven2,!1),sx(i),ox(i),cx(i),lx(i),hx(i),dx(i),px(i),mx(i),i}var cn=(i,t,e)=>i+(t-i)*e,Li=(i,t,e)=>Math.max(t,Math.min(e,i)),hi=(i,t,e)=>{let n=Li((e-i)/(t-i),0,1);return n*n*(3-2*n)};function $a(i){let t=i.length,e=[],n=[];for(let s=0;s<t-1;s++)e.push((i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]));for(let s=0;s<t;s++)n.push(s===0?e[0]:s===t-1?e[t-2]:e[s-1]*e[s]<=0?0:2/(1/e[s-1]+1/e[s]));return s=>{if(s<=i[0][0])return i[0][1];if(s>=i[t-1][0])return i[t-1][1];let r=0;for(;s>i[r+1][0];)r++;let o=i[r+1][0]-i[r][0],a=(s-i[r][0])/o,c=1-a;return i[r][1]*(1+2*a)*c*c+n[r]*o*a*c*c+i[r+1][1]*a*a*(3-2*a)-n[r+1]*o*a*a*c}}function Qu(i,t,e){let n=new Hn(i.map(a=>new N(a[0],a[1],0)),e,"centripetal"),s=n.getLength(),r=Math.max(2,Math.round(s/t));n.arcLengthDivisions=r*6,n.updateArcLengths();let o=n.getSpacedPoints(r).map(a=>[a.x,a.y]);return e&&o.pop(),o}var xx=$a([[.8,.945],[.96,.972],[1.25,.986],[1.55,.988],[1.78,.976],[2,.944],[2.18,.908],[2.33,.866],[2.5,.8]]);function os(i,t){let e=xx(t);if(i>1.85){let n=(i-1.85)/.77;e-=.15*n*n*n}if(i<-1.9){let n=(-1.9-i)/.54;e-=.035*n*n+.1*Math.pow(Li((-2.3-i)/.15,0,1.2),2.2)}return e+=.012*hi(1.6,1.5,t)*hi(-.95,-1.35,i)*hi(1,1.35,t),e}var Ju=(i,t)=>{let n=(os(i+.004,t)-os(i-.004,t))/.008,s=(os(i,t+.004)-os(i,t-.004))/(2*.004),r=Math.hypot(n,s,1);return[-n/r,-s/r,1/r]},_x=[[-1.295,1.674],[-1.259,1.779],[-1.146,1.895],[-.943,2.055],[-.72,2.165],[-.539,2.207],[-.354,2.211],[-.2,2.195],[-.17,2.09],[-.212,1.891],[-.239,1.718],[-.243,1.482],[-.236,1.12],[-.262,1],[-.33,.963],[-.65,.963],[-.94,.966],[-1.015,1.02],[-1.045,1.1],[-1.116,1.261],[-1.213,1.492]],yx=[[.067,2.077],[.11,2.16],[.19,2.215],[.35,2.245],[.55,2.22],[.67,2.16],[.77,2.07],[.86,1.94],[.96,1.78],[1.036,1.64],[1.066,1.52],[1.045,1.3],[1,1.09],[.94,1.005],[.84,.986],[.5,.984],[.1,.982],[.03,1.02],[-.008,1.09],[-.034,1.28],[-.048,1.52],[-.015,1.78],[.03,1.95]],vx=[[-1.6,1.902],[-1.46,1.886],[-1.27,1.96],[-1.09,2.075],[-1.01,2.148],[-1.035,2.162],[-1.15,2.132],[-1.37,2.022]],Mx=[[-2.15,.93],[-2.13,1.085],[-2.08,1.18],[-2,1.27],[-1.9,1.335],[-1.76,1.375],[-1.615,1.34],[-1.51,1.23],[-1.44,1.06],[-1.385,.885]],bx=[[1.1,.868],[1.128,.98],[1.158,1.1],[1.21,1.216],[1.303,1.305],[1.436,1.36],[1.6,1.376],[1.741,1.353],[1.855,1.307],[1.93,1.25],[1.984,1.17],[2.021,1.08],[2.05,1],[2.085,.965]],Sx=[[2.085,.965],[2.2,.985],[2.3,1.018],[2.4,1.062],[2.49,1.125],[2.56,1.205],[2.6,1.3],[2.612,1.4],[2.6,1.49],[2.565,1.555],[2.49,1.59]],Ex=[[2.49,1.59],[2.36,1.63],[2.213,1.655],[2.05,1.675],[1.883,1.69],[1.65,1.71],[1.5,1.742]],Tx=[[1.5,1.742],[1.41,1.82],[1.317,1.9],[1.213,1.983],[1.11,2.067],[.98,2.185],[.9,2.262],[.84,2.3]],Ul=$a([[-2.44,1.783],[-2.25,1.775],[-2.05,1.785],[-1.84,1.85],[-1.64,1.96],[-1.4,2.105],[-1.18,2.215],[-.98,2.283],[-.78,2.312],[-.45,2.32],[0,2.322],[.4,2.32],[.66,2.313],[.84,2.3]]),wx=[[-2.44,1.783],[-2.432,1.66],[-2.418,1.5],[-2.413,1.34],[-2.39,1.18],[-2.325,1.035],[-2.24,.955],[-2.15,.93]],Ax=(i,t,e)=>Array.from({length:e},(n,s)=>[cn(i[0],t[0],s/e),cn(i[1],t[1],s/e)]);function Rx(i){let t=(n,s=i)=>Qu(n,s,!1).slice(0,-1),e=[];e.push(...t(wx),...t(Mx),...Ax([-1.385,.885],[1.1,.868],30),...t(bx),...t(Sx),...t(Ex),...t(Tx));for(let n=0;n<=60;n++){let s=cn(.84,-2.44,n/60);n<60&&e.push([s,Ul(s)])}return e}var Cx=i=>i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2,Ku=(i,t)=>Cx(i)*t<0?i.slice().reverse():i;function Ix(i,t){let e=i.length;return i.map((n,s)=>{let r=i[(s+e-1)%e],o=i[(s+1)%e],a=[n[0]-r[0],n[1]-r[1]],c=[o[0]-n[0],o[1]-n[1]],l=Math.hypot(...a)||1,d=Math.hypot(...c)||1,h=[-a[1]/l-c[1]/d,a[0]/l+c[0]/d],u=h[0]*h[0]+h[1]*h[1],f=u>1e-6?Math.min(2/u,1.6):1;return[n[0]+h[0]*t*f,n[1]+h[1]*t*f]})}function Px(i,t,e){let n=[];for(let h of i)for(let u of h)n.push(u[0]);let s=Math.min(...n),r=Math.max(...n);for(let h=Math.ceil(s/t)*t;h<r;h+=t)n.push(h);n.sort((h,u)=>h-u),n=n.filter((h,u)=>!u||h-n[u-1]>1e-7);let o=[];for(let h of i)h.forEach((u,f)=>{let g=h[(f+1)%h.length];Math.abs(u[0]-g[0])>1e-9&&o.push(u[0]<g[0]?[u,g]:[g,u])});o.sort((h,u)=>h[0][0]-u[0][0]);let a=[],c=[],l=new Map,d=(h,u)=>{let f=Math.round(h*1e5)*1e7+Math.round(u*1e5),g=l.get(f);return g===void 0&&(g=a.length,a.push([h,u]),l.set(f,g)),g};for(let h=0;h<n.length-1;h++){let u=n[h],f=n[h+1],g=(u+f)/2;if(f-u<1e-6)continue;let x=(p,S)=>cn(p[0][1],p[1][1],(S-p[0][0])/(p[1][0]-p[0][0])),m=o.filter(p=>p[0][0]<g&&p[1][0]>g).sort((p,S)=>x(p,g)-x(S,g));for(let p=0;p+1<m.length;p+=2){let S=m[p],b=m[p+1],_=[[u,x(S,u)],[f,x(S,f)],[f,x(b,f)],[u,x(b,u)]],R=Math.min(_[0][1],_[1][1]),A=Math.max(_[2][1],_[3][1]);for(let I=Math.floor(R/e);I*e<A;I++){let D=_;for(let[v,L]of[[1,I*e],[-1,-(I+1)*e]]){let O=[];D.forEach((k,G)=>{let q=D[(G+1)%D.length],W=k[1]*v-L,it=q[1]*v-L;if(W>=0&&O.push(k),W>=0!=it>=0){let V=W/(W-it);O.push([cn(k[0],q[0],V),cn(k[1],q[1],V)])}}),D=O}let y=D.map(v=>d(v[0],v[1])).filter((v,L,O)=>v!==O[(L+1)%O.length]);for(let v=1;v+1<y.length;v++)y[0]!==y[v]&&y[v]!==y[v+1]&&y[0]!==y[v+1]&&c.push(y[0],y[v],y[v+1])}}}return{pts:a,tri:c}}var ju=[[0,.07],[0,.016],[.004,.012],[.036,.012],[.043,.001],[.05,0],[.08,0]],Lx=[[0,.075],[0,.004],[.004,0],[.026,0],[.034,.007],[.06,.006],[.085,0],[.1,0]],Dx=[[0,.035],[0,.004],[.004,0],[.03,0]];function Ux(){let i=li(),t=Ku(Rx(.045),1),e=[[_x,ju,.045],[yx,ju,.045],[vx,Dx,.035]].map(([m,p,S])=>[Ku(Qu(m,S,!0),-1),p]),n=(m,p,S)=>(i.p.push(m[0],m[1],os(m[0],m[1])-p),i.n.push(...S),i.p.length/3-1),s=(m,p)=>{let S=m.length,b=[],_=p(0).length,R=m.map((A,I)=>{let D=m[(I+S-1)%S],y=m[(I+1)%S],v=y[0]-D[0],L=y[1]-D[1],O=Math.hypot(v,L)||1;return[-L/O,v/O]});for(let A=0;A<_;A++)b.push(Ix(m,1).map((I,D)=>{let y=p(D)[A][0],v=[(I[0]-m[D][0])*y,(I[1]-m[D][1])*y];return[m[D][0]+v[0],m[D][1]+v[1]]}));for(let A=0;A<_-1;A++){let I=[],D=[];for(let y=0;y<S;y++){let v=p(y),L=v[A+1][0]-v[A][0],O=v[A+1][1]-v[A][1],k=Math.hypot(L,O)||1,G=Ju(b[A][y][0],b[A][y][1]),q=k===1&&!L&&!O?[G[0]+R[y][0],G[1]+R[y][1],G[2]]:[G[0]*L/k+R[y][0]*O/k,G[1]*L/k+R[y][1]*O/k,G[2]*L/k],W=Math.hypot(...q)||1,it=q.map(V=>V/W);I.push(n(b[A][y],v[A][1],it)),D.push(n(b[A+1][y],v[A+1][1],it))}for(let y=0;y<S;y++){let v=(y+1)%S;i.i.push(I[y],I[v],D[v],I[y],D[v],D[y])}}return b[_-1]},r=Lx,o=[[0,.04],[0,.004],[.004,0],[.026,0],[.034,0],[.06,0],[.085,0],[.1,0]],a=o.map(([m,p])=>[m*.32,p]),c=m=>m[0]>-2.16&&m[0]<-1.38&&m[1]<1.385&&m[1]>.9||m[0]>1.1&&m[0]<2.09&&m[1]<1.385&&m[1]>.9,l=m=>m[1]>1.4||m[1]<.93&&m[0]>-1.4&&m[0]<1.12||m[0]>.8&&m[1]>1.6,d=m=>m[1]>Ul(m[0])-.004&&m[0]<.85,h=o.map(([m])=>[m*.32,0]),u=s(t,m=>{let p=t[m];return d(p)&&p[0]>-1.08?h:c(p)?r:l(p)?a:o}),f=e.map(([m,p])=>s(m,()=>p)),g=Px([u,...f],.07,.07),x=i.p.length/3;for(let m of g.pts)n(m,0,Ju(m[0],m[1]));for(let m of g.tri)i.i.push(x+m);return i}function ce(i,t=[0,1,0]){let e=li(),n=i.length,s=i[0].length,r=(c,l)=>i[c][l],o=0;for(let c=0;c<n;c++)for(let l=0;l<s;l++){let d=r(c,Math.max(l-1,0)),h=r(c,Math.min(l+1,s-1)),u=r(Math.max(c-1,0),l),f=r(Math.min(c+1,n-1),l),g=[h[0]-d[0],h[1]-d[1],h[2]-d[2]],x=[f[0]-u[0],f[1]-u[1],f[2]-u[2]],m=g[1]*x[2]-g[2]*x[1],p=g[2]*x[0]-g[0]*x[2],S=g[0]*x[1]-g[1]*x[0],b=Math.hypot(m,p,S)||1;e.p.push(...r(c,l)),e.n.push(m/b,p/b,S/b),o+=m*t[0]+p*t[1]+S*t[2]}let a=o<0;if(a)for(let c=0;c<e.n.length;c++)e.n[c]=-e.n[c];for(let c=0;c<n-1;c++)for(let l=0;l<s-1;l++){let d=c*s+l,h=d+1,u=d+s+1,f=d+s;a?e.i.push(d,u,h,d,f,u):e.i.push(d,h,u,d,u,f)}return e}var Me=(i,t,e)=>Array.from({length:e+1},(n,s)=>cn(i,t,s/e)),Wa=i=>-1.19+.26*Math.pow(Math.abs(i)/.84,2.4),Dl=i=>.885-.075*Math.pow(Math.abs(i)/.84,2.2),je=.605,qa=i=>-.865+.1*Math.pow(i/je,2),Ya=i=>.71-.1*Math.pow(i/je,2);function Xa(i,t){let e=Math.abs(t),n=Li((e-je)/.19,0,1.4),s=Li(t,-je,je),r=qa(s),o=Ya(s),a=2.362-.013*Math.min(1,e/je)**2-.029*n-.004*((Li(i,r,o)-0)/.85)**2;if(i<r){let c=(r-i)/.33;a-=(.085*c+.02*c*c)*(1-.45*Math.min(1,n))}if(i>o){let c=(i-o)/.175;a-=.046*c*(1-.55*Math.min(1,n))+.004*c*c}return a}function Nx(i){let e=Me(-je,je,28),n=[],s=(l,d)=>cn(qa(l),Ya(l),d);for(let l of Me(0,1,22))n.push(e.map(d=>{let h=s(d,l);return[h,Xa(h,d)+.004,d]}));i(ce(n));let r=(l,d)=>{let h=Xa(l,d),u=Math.max((Math.abs(d)-je)/.2,(qa(Li(d,-je,je))-l)/.3,(l-Ya(Li(d,-je,je)))/.2,0);return h-.008*Math.min(1,u*3)+.004*Math.max(0,1-u*5)};for(let l of[-1,1]){let d=[];for(let h of Me(-1,.86,26))d.push(Me(je,.795,5).map(u=>{let f=Li(h,Wa(u)-.02,Dl(u));return[f,r(f,u),u*l]}));i(ce(d))}let o=[],a=[];for(let l of e)o.push(Me(0,1,9).map(d=>{let h=cn(qa(l),Wa(l),d);return[h,r(h,l),l]})),a.push(Me(0,1,7).map(d=>{let h=cn(Ya(l),Dl(l),d);return[h,r(h,l),l]}));i(ce(o)),i(ce(a));for(let l of[-1,1]){let d=[],h=[];for(let u of Me(je,.8,4))d.push(Me(0,1,9).map(f=>{let g=cn(-1,Wa(u),f);return[g,r(g,u),u*l]}));i(ce(d))}for(let[l,d]of[[Wa,-1],[Dl,1]]){let h=Me(-.8,.8,32).map(u=>{let f=l(u),g=r(f,u);return[[f,g,u],[f+d*.006,g-.012,u],[f+d*.002,g-.055,u],[f-d*.05,g-.075,u],[f-d*.13,g-.07,u]]});i(ce(h,[d,.2,0]))}for(let l of[-1,1]){let d=u=>{let f=Xa(u,.8)-.01,g=hi(-.8,-.77,u)*hi(.63,.6,u),x=hi(-.6,-.57,u)*hi(.69,.66,u),m=.017;return[[.795,f],[.801,f+m*g],[.838,f+m*g-.0015],[.842,f-.007],[.848,f-.008],[.853,f-.008+(m-.001)*x],[.889,f-.016+m*x-.0015],[.894,f-.024]]};for(let u=0;u<7;u++){let f=[];for(let g of[...Me(-1,-.55,24),...Me(-.53,.55,14),...Me(.57,.84,20)]){let x=d(g);f.push([[g,x[u][1],x[u][0]*l],[g,x[u+1][1],x[u+1][0]*l]])}i(ce(f,[0,1,.3*l]))}let h=[];for(let u of Me(-1.08,.84,44)){let f=d(u)[7],g=Ul(u)-.03,x=os(u,g),m=[];for(let p of Me(0,1,5)){let S=p*Math.PI/2;m.push([u,cn(g,f[1],Math.cos(S)),cn(f[0],x,Math.sin(S))*l])}h.push(m)}i(ce(h,[0,.6,l]))}let c=[];for(let l of Me(-1.05,.8,14))c.push(Me(-.82,.82,14).map(d=>[l,Xa(l,d)-.05,d]));i(ce(c,[0,-1,0]))}function td(i,t){let e=(h,u)=>i(h,t,u),n=(h,u,f,g,x,m,p=.008)=>e(pn(u-h,g-f,m-x,p),zt((h+u)/2,(f+g)/2,(x+m)/2)),s=h=>{h(1),h(-1)},r=Ux();e(r),e(r,new jt().makeScale(1,1,-1)),Nx(e);let o=(h,u,f,g,x=.012)=>{let m=new N(...h),p=new N(...u),S=p.clone().sub(m),b=S.length();S.normalize();let _=Math.abs(S.y)>.9?new N(1,0,0):new N(0,1,0),R=_.clone().cross(S).normalize(),A=S.clone().cross(R),I=new jt().makeBasis(R,A,S);I.setPosition(m.add(p).multiplyScalar(.5)),e(pn(f,g,b,x),I)};s(h=>{let u=[[-1.42,.885],[-1.36,1.02],[1.06,1.02],[1.12,.87]];e(ce([[[-1.4,.885,.9*h],[1.12,.87,.9*h]],[[-1.4,.88,.8*h],[1.12,.865,.8*h]]],[0,-1,0])),e(ce([[[-1.4,.88,.8*h],[1.12,.865,.8*h]],[[-1.36,1.035,.8*h],[1.1,1.035,.8*h]]],[0,0,-h])),e(ce([[[-1.36,1.035,.8*h],[1.1,1.035,.8*h]],[[-1.36,1.035,.885*h],[1.1,1.035,.885*h]]])),e(ce([[[-1.36,1.035,.885*h],[1.1,1.035,.885*h]],[[-1.36,.985,.91*h],[1.1,.985,.91*h]]],[0,.3,h]))});let a=h=>.915+.0095*Math.sin((h+1.3)*Math.PI*2/.235),c=Me(-1.27,1.24,98);for(let[h,u]of[[-.8,-.31],[.31,.8]])e(ce(c.map(f=>[[f,a(f),h],[f,a(f),(h+u)/2],[f,a(f),u]]),[0,-1,0])),e(ce(Me(-1.27,1.24,14).map(f=>Me(h,u,4).map(g=>[f,.94,g])))),e(ce([[[-1.27,.94,h],[-1.27,.94,u]],[[-1.27,.9,h],[-1.27,.9,u]]],[-1,0,0]));let l=[[-.31,.94],[-.282,1],[-.235,1.065],[-.17,1.12],[-.09,1.15],[0,1.157],[.09,1.15],[.17,1.12],[.235,1.065],[.282,1],[.31,.94]],d=new Hn(l.map(h=>new N(0,h[1],h[0])),!1,"centripetal").getSpacedPoints(24);e(ce(Me(-1.18,1.26,20).map(h=>{let u=1+.25*hi(.7,1.25,h);return d.map(f=>[h,.94+(f.y-.94)*u,f.z])})));for(let h of[-.42,.18,.78])n(h-.035,h+.035,.925,.97,-.32,.32,.006);for(let h of[-.75,-.07,.56])s(u=>n(h-.13,h,.92,.998,u>0?.27:-.81,u>0?.81:-.27,.005));e(ce(Me(-1.04,-2.36,6).map(h=>Me(-.82,.82,6).map(u=>[h,1.335,u])))),e(ce([[[-1.04,1.335,-.82],[-1.04,1.335,.82]],[[-1.042,1.305,-.82],[-1.042,1.305,.82]],[[-1.1,1.3,-.82],[-1.1,1.3,.82]]],[1,0,0])),s(h=>{e(ce([[[-2.34,.95,.7*h],[-1.36,.95,.7*h]],[[-2.36,1.33,.74*h],[-1.1,1.33,.74*h]]],[0,0,h]))}),s(h=>e(ce([[[-2.36,1.335,.8*h],[-1.34,1.335,.8*h]],[[-2.36,1.75,.88*h],[-1.34,1.9,.88*h]]],[0,0,-h]))),e(ce([[[-1.94,1.765,-.9],[-1.94,1.765,.9]],[[-1.62,1.775,-.9],[-1.62,1.775,.9]]])),e(ce([[[-1.94,1.765,-.9],[-1.94,1.765,.9]],[[-1.95,1.7,-.9],[-1.95,1.7,.9]]],[-1,0,0])),e(ce([[[-1.62,1.775,-.9],[-1.62,1.775,.9]],[[-1.6,1.66,-.88],[-1.6,1.66,.88]],[[-1.34,1.335,-.82],[-1.34,1.335,.82]]],[1,0,0]));{let h=(u,f)=>{let g=cn(-2.325,-2.44,hi(1,1.7,u))+f,x=os(-2.4,u)-.06-f*.7,m=[];for(let p of Me(-1,1,30)){let S=Math.abs(p),b=Math.pow(Math.max(0,(S-.8)/.2),2.2);m.push([g-.035*(1-S*S)+.05*b,u,p*x+Math.sign(p)*.035*b])}return m};e(ce(Me(1,1.783,10).map(u=>h(u,0)),[-1,0,0])),e(ce([h(1.783,0),h(1.79,.02),h(1.785,.07),h(1.73,.075),h(1.7,.035)])),e(ce(Me(1.72,1.04,6).map(u=>h(u,.05)),[1,0,0]))}{let h=Me(-1,1,24),u=.955,f=m=>.045*(1-m*m),g=m=>[1.525+f(m),1.767+.012*(1-m*m),m*u],x=m=>[1.305+f(m),1.782+.012*(1-m*m),m*(u-.02)];e(ce([h.map(g),h.map(x)])),e(ce([h.map(m=>{let p=g(m);return[p[0]-.01,1.66,p[2]]}),h.map(g)],[1,0,0])),e(ce([h.map(x),h.map(m=>{let p=x(m);return[p[0]-.01,1.7,p[2]]})],[-1,0,0])),e(ce([h.map(m=>[1.27,.93,m*.8]),h.map(m=>[1.33,1.25,m*.86]),h.map(m=>[1.44,1.66,m*.93])],[1,0,0]))}s(h=>{e(on([[0,-.02],[.15,-.02],[.172,0],[.142,.412],[.136,.42],[.126,.422],[0,.422]],40,28),zt(1.655,1.289,.7*h)),o([1.5,1.735,.915*h],[1.93,1.69,.915*h],.075,.045),o([1.86,1.678,.862*h],[2.47,1.65,.8*h],.085,.05),o([1.28,1.1,.5*h],[2.44,1.16,.55*h],.11,.13,.02),n(2.42,2.5,1.14,1.66,h>0?.74:-.83,h>0?.83:-.74,.012)}),o([2.45,1.665,-.83],[2.45,1.665,.83],.085,.06),o([2.46,1.17,-.79],[2.46,1.17,.79],.12,.12,.03),n(2.43,2.48,1.2,1.66,-.055,.055,.01)}var Fx={front:2.915,rear:-3.01,L:2.755,w:.534,c:.811,top:3.64},as={c:2500909,r:.42},Gs={c:4880548,r:.4},Za={c:12172481,r:.3,m:.55};function ed(){let i=new Tn,t=new Tn,e=new Tn,n=new Tn,s=Fx;for(let[c,l]of[[s.front,1],[s.rear,-1]]){i.box(c-.143,c+.143,3.35,s.top,-2.1,2.1,Gs,.008),i.box(c-.21,c+.21,3.61,3.94,-.21,.21,as,.01),i.add(we(.15,.15,.085,36,.01),Za,zt(c,3.98,0)),i.add(we(.142,.142,.16,32,.012),as,zt(c,3.275,0)),i.add(we(.124,.124,1.42,32,.004),Gs,zt(c,2.61,0));for(let d of[-2,2])i.box(c+l*.15-.075,c+l*.15+.125*l+.075,3.352,3.495,d-.075,d+.07,as,.02);t.add(pn(.35,.42,.35,.008),as,zt(c,0,0)),t.add(we(.22,.22,.13,36,.02),as,zt(c-l*.235,0,0,0,0,Math.PI/2)),t.add(we(.08,.08,1.12,28,.003),Za,zt(c,.77,0)),t.add(we(.1,.1,.035,28,.006),as,zt(c,1.32,0)),e.add(we(.096,.096,1,28,.002),Za,zt(c,-.5,0))}for(let c of[-1.99,1.99])i.box(s.rear+.1,s.front-.1,3.485,3.61,c-.062,c+.062,Gs,.006);let r=.07,o=-s.c,a=r/2;for(let c of[-s.w,s.w]){n.box(-s.L-a,s.L+a,o-a,o+a,c-a,c+a,Gs,.006);for(let l of[-1.87,-.745,.745,1.87])n.box(l-.07,l+.07,o+a,o+a+.045,c-.05,c+.05,as,.006)}for(let c of[-1,1]){n.box(c*s.L-a,c*s.L+a,o-a,o+a,-s.w,s.w,Gs,.006);for(let l of[-s.w,s.w])n.bar([c*s.L,o,l],[c*(s.L-.02),-.06,l*.1],.06,.06,Gs,.006)}return{frame:i,drop:t,stage:e,cradle:n}}function Nl(){let i=new Tn,t={c:3816769,r:.45},e=[-1.871,-.809,.809,1.871];for(let n of[-.52,.52]){i.box(-2.58,2.58,.495,.567,n-.0575,n+.0575,t,.006);for(let s of[-1,1])i.bar([s*2.545,.53,n],[s*2.705,.583,n],.115,.072,t,.008)}for(let n of e){i.box(n-.0525,n+.0525,.567,.65,-.72,.72,t,.006);for(let s of[-.7,.7])i.box(n-.0525,n+.0525,.563,.837,s-.0525,s+.0525,t,.008),i.add(we(.044,.044,.072,20,.01),Za,zt(n,.87,s))}return i}var Le={x:[-1.808,.259,2.326],zn:2.47,zf:-2.39,d1:1.705,a1:.456,a2:1.457,a3:1.593,l5:.632,lt:.56},Ja=.036,An={c:16756244,r:.4};var Pe={c:3817026,r:.42},Di={c:1513498,r:.4},nd={c:3487804,r:.4},Ox={c:9475226,r:.5},Ol={c:16052974,r:.32},Fl={c:12172480,r:.24,m:.85},sd={c:14869735,r:.3,m:.4},rd={c:15964714,r:.4},Bx={c:10118416,r:.7},zr=(i,t,e,n=14,s=0,r=0)=>{let o=Math.acos((i-e)/t),a=[];for(let c=0;c<=n;c++){let l=-o+2*o*c/n;a.push([t+e*Math.cos(l),r+e*Math.sin(l)])}for(let c=0;c<=n*2;c++){let l=o+(2*Math.PI-2*o)*c/(n*2);a.push([i*Math.cos(l),s+i*Math.sin(l)])}return a},od=new jt().makeBasis(new N(0,0,1),new N(0,1,0),new N(-1,0,0)),cs=(i,t,e,n,s,r=.01)=>i.add(Br(t,-n,-e,r),s,od),qn=(i,t,e,n,s,r,o,a=32,c=.008,l=t)=>i.add(we(t,l,n-e,a,c),o,zt((e+n)/2,s,r,0,0,-Math.PI/2)),ui=(i,t,e,n,s,r,o=36,a=.006,c=0,l=0)=>i.add(we(t,e,s-n,o,a),r,zt(c,l,(n+s)/2,Math.PI/2)),id=(i,t,e,n,s,r,o=.012)=>{for(let a=0;a<t;a++){let c=(a+.5)/t*2*Math.PI;qn(i,o,n,n+.012,s+e*Math.sin(c),r+e*Math.cos(c),sd,8,.003)}};function zx(i){i.box(-.447,.447,0,.336,-.447,.447,Ox,.008),i.box(-.5,.5,.336,.363,-.5,.5,nd,.004),i.box(-.395,.395,.363,.392,-.395,.395,nd,.004);for(let e of[-.357,.357])for(let n of[-.357,.357])i.add(Gu(.024,14,8),sd,zt(e,.396,n,0,0,0,1,.6,1));let t=new jt().makeRotationX(-Math.PI/2);i.add(Br(Il([[-.3,-.3,.05],[.3,-.3,.05],[.3,.3,.05],[-.3,.3,.05]],4),.39,.652,.012),Pe,t),i.box(.27,.46,.6,.78,-.22,.02,Pe,.012);for(let e of[-.15,-.04])qn(i,.035,.46,.53,.69,e,Pe,14)}function kx(i){i.add(on([[.28,.652],[.33,.656],[.352,.675],[.37,.71],[.376,.755],[.366,.82],[.34,.88],[.322,.93],[.319,.96],[.323,.985],[.328,.989],[.332,1],[.35,1.06],[.367,1.12],[.374,1.18],[.366,1.235],[.335,1.274],[.27,1.287],[0,1.287]],56,50),An),i.add(on([[.3255,.98],[.3285,.992]],56),Bx);let t=[.456,1.705],e=.252,n=[[-.3,1.2],[.375,1.2],[.375,1.285]],s=(l,d,h)=>{let u=t[0]-l,f=t[1]-d,g=Math.hypot(u,f),x=Math.atan2(f,u)+h*Math.asin(e/g),m=Math.sqrt(g*g-e*e);return[l+m*Math.cos(x),d+m*Math.sin(x)]},r=s(.375,1.285,-1),o=s(-.3,1.515,1),a=Math.atan2(r[1]-t[1],r[0]-t[0]),c=Math.atan2(o[1]-t[1],o[0]-t[0]);for(let l=0;l<=20;l++){let d=a+(c-a)*l/20;n.push([t[0]+e*Math.cos(d),t[1]+e*Math.sin(d)])}n.push([-.3,1.515]),cs(i,n,-.27,.108,An,.012),qn(i,.176,-.285,-.265,t[1],t[0],Pe,40,.004),qn(i,.112,-.4,-.28,t[1],t[0]-.01,Pe,24,.025),qn(i,.06,-.44,-.39,t[1],t[0]-.01,Pe,6,.01),i.add(we(.122,.122,.43,28,.02),Pe,zt(.2,1.5,-.09)),i.add(we(.085,.085,.16,20,.02),Pe,zt(.2,1.78,-.09))}function Hx(i){let t=zr(.255,1.457,.245,16),e=.05,n=zr(.255-e,1.457,.245-e,16);cs(i,t,.11,.335-e,An,.006);let s={p:[],n:[],i:[]},r=t.length;for(let a=0;a<r;a++){let c=(a+1)%r,l=t[a],d=t[c],h=n[c],u=n[a],f=d[0]-l[0],g=d[1]-l[1],x=Math.hypot(f,g)||1,m=g/x*Math.SQRT1_2,p=-f/x*Math.SQRT1_2,S=s.p.length/3;for(let[b,_]of[[l,.335-e],[d,.335-e],[h,.335],[u,.335]])s.p.push(_,b[1],b[0]),s.n.push(Math.SQRT1_2,p,m);s.i.push(S,S+2,S+1,S,S+3,S+2)}i.add(s,An),cs(i,n,.3,.3352,An,5e-4),qn(i,.172,.333,.352,0,0,Pe,40,.004),id(i,8,.125,.352,0,0),qn(i,.137,.333,.35,0,1.457,Pe,36,.004),id(i,8,.1,.35,0,1.457,.01);let o=.326;i.add(Pi([[.2,.4,0],[.215,.5,.1],[.25,.55,.21],[.3,.5,.31],[o,.425,.44],[o,.413,.62],[o,.413,1],[o,.4,1.32],[o,.385,1.475]],.036,12,{seg:48}),Di);for(let a of[.398,.857,1.298])i.at(zt(.27,.3,a,0,0,-.5),c=>c.add(pn(.1,.23,.07,.01),Pe,zt(0,0,0))),ui(i,.056,.056,a-.036,a+.036,Pe,18,.01,o,.413)}function Vx(i){cs(i,zr(.236,.6,.112,12),-.188,.1,An,.012),cs(i,zr(.24,.6,.116,12),-.206,-.186,An,.006),cs(i,[[-.35,.155],[-.35,-.1],[-.12,-.17],[.1,-.15],[.1,.155]],-.19,.07,An,.008);for(let t of[-.127,.007])i.add(pn(.118,.15,.19,.03),Pe,zt(t,.035,-.44));qn(i,.05,.1,.33,.06,-.19,Pe,16),i.add(on([[0,.3],[.19,.3],[.186,.55],[.172,.74],[.137,1.166],[0,1.166]],44,30),An,zt(0,0,0,Math.PI/2)),ui(i,.131,.131,1.16,1.312,Pe,44,.004);for(let[t,e]of[[.665,.8],[1,1.105]])i.box(-.125,.125,.02,.152,t,e,Pe,.01);i.box(-.2085,-.2,-.072,.13,.441,.459,Pe,0),i.add(Br([[.682,.088],[.686,-.012],[.588,-.028],[.603,.022],[.498,.072]],.2065,.2075,0),Ol,od),i.add(Pi([[.25,.15,-.135],[.246,.235,-.07],[.22,.285,.04],[.15,.305,.2],[.07,.29,.4],[.01,.25,.6],[0,.21,.8],[0,.185,1.02]],Ja,12,{seg:48,cap:!0}),Di)}function Gx(i){ui(i,.127,.127,-.285,-.19,An,44,.01);let t=zr(.112,.152,.112,12).map(e=>[e[0]-.152,e[1]]);for(let e of[-1,1])cs(i,t,e>0?.074:-.142,e>0?.142:-.074,An,.014),qn(i,.077,e>0?.14:-.146,e>0?.146:-.14,0,0,Pe,40,.002)}function Wx(i){qn(i,.098,-.074,.074,0,0,An,32,.004),ui(i,.088,.088,0,.24,rd,36,.004)}function Xx(i){let t=Le.l5;ui(i,.1,.113,.222,.243,Fl,44,.003),ui(i,.113,.113,.24,.3,Fl,44,.004),ui(i,.125,.125,.298,.354,Pe,44,.008),ui(i,.113,.113,.352,.414,Fl,44,.006),ui(i,.091,.091,.41,t,Pe,36,.004);let e=(n,s,r,o,a,c=.004)=>i.add(we(s,n,o-r,48,c),a,zt(0,-(r+o)/2,t));e(.09,.09,-.1,.066,Pe,.005),e(.0921,.0921,.066,.372,Ol),e(.0948,.0943,.181,.22,Pe,.002),i.add(on([[0,-.3689],[.1165,-.3689],[.1204,-.3705],[.1217,-.3745],[.1217,-.416],[.1207,-.4205],[.1175,-.4238],[.06,-.4465],[0,-.4465]],64,20),Ol,zt(0,0,t)),i.box(.085,.103,-.205,-.09,t-.062,t+.02,rd,.004),i.add(Pi([[0,.15,.44],[-.05,.135,.5],[-.085,.07,.535],[-.085,0,t-.085],[-.075,-.08,t-.08],[-.095,-.195,t-.048]],.013,9,{seg:26}),Di),i.add(Pi([[0,.15,.44],[.01,.155,.51],[-.03,.13,.575],[-.08,.07,t-.02],[-.098,-.03,t-.02],[-.107,-.238,t+.012]],.013,9,{seg:26}),Di)}function qx(i){let t=i.p.length/3;i.add(on([[0,-.545],[.095,-.5535],[.1135,-.5605],[.1158,-.5596],[.1164,-.557],[.115,-.548],[.1056,-.531],[.0914,-.507],[.0745,-.478],[.0594,-.452],[.0545,-.443],[0,-.443]],72,26),{c:9539985,r:1,m:0,k:7});for(let e=t;e<i.p.length/3;e++)i.s[e*4]=Math.round(255*Math.max(0,Math.min(1,(-i.p[e*3+1]-.443)/.1175)));for(let e=0;e<6;e++)i.at(zt(0,0,0,0,e/3*Math.PI),n=>n.add(pn(.028,.025,.023,.002),Pe,zt(.0935,-.482,0,0,0,.62)))}function ad(){let i={};for(let[t,e]of Object.entries({base:zx,link1:kx,link2:Hx,link3:Vx,link4:Gx,link5:Wx,link6:Xx,bell:qx})){let n=new Tn;e(n),i[t]=n}return i}var Uv=new N(1,0,0),Nv=new N(0,0,1),Bl=i=>i<3?zt(Le.x[i],0,Le.zf):zt(Le.x[i-3],0,Le.zn,0,Math.PI);function cd(i,t,e={}){let[n,s,r,o,a,c,l=0]=t,d=Le;e.base=i,e.link1=i.clone().multiply(zt(0,0,0,0,n)),e.link2=e.link1.clone().multiply(zt(0,d.d1,d.a1,-s));let h=d.d1+d.a2*Math.sin(s),u=d.a1+d.a2*Math.cos(s);return e.link3=e.link1.clone().multiply(zt(0,h,u,-r)),e.link4=e.link3.clone().multiply(zt(0,0,d.a3,0,0,o)),e.link5=e.link4.clone().multiply(zt(0,0,0,a)),e.link6=e.link5.clone().multiply(zt(0,0,0,0,0,c)),e.bell=e.link6.clone().multiply(zt(0,0,d.l5,0,l)),e}function zl(i,t,e,n=null){let s=i.clone().invert(),r=t.clone().applyMatrix4(s),o=e.clone().transformDirection(s).normalize(),a=Le,c=r.clone().addScaledVector(o,-a.lt),l=n?n.clone().transformDirection(s):new N(0,0,1);l.addScaledVector(o,-l.dot(o)).normalize();let d=c.clone().addScaledVector(l,-a.l5),h=Math.atan2(d.x,d.z),u=Math.hypot(d.x,d.z)-a.a1,f=d.y-a.d1,g=Math.hypot(u,f),x=Math.min(g,a.a2+a.a3-.001),m=Math.atan2(f,u),p=(a.a2*a.a2+x*x-a.a3*a.a3)/(2*a.a2*x),S=m+Math.acos(Math.max(-1,Math.min(1,p))),b=a.a2*Math.sin(S),_=a.a2*Math.cos(S),R=Math.atan2(f-b,u-_),A=new jt().makeRotationY(h).multiply(new jt().makeRotationX(-R)),I=l.clone().applyMatrix4(A.clone().invert()),D=o.clone().applyMatrix4(A.clone().invert()),y=Math.acos(Math.max(-1,Math.min(1,I.z))),v=Math.atan2(I.x,-I.y);Math.abs(v)>Math.PI/2&&(v-=Math.sign(v)*Math.PI,y=-y),Math.abs(Math.sin(y))<1e-4&&(v=0);let L=new jt().makeRotationZ(v).multiply(new jt().makeRotationX(y)),O=D.applyMatrix4(L.invert()),k=Math.atan2(O.x,-O.y);return{q:[h,S,R,v,y,k],over:g-(a.a2+a.a3)}}var Ws={x:[-1.875,.287,2.49],y:2.935,z:.8,tilt:20.5*ss};function ja(i,t={p:new N,d:new N,a:new N}){let e=i<3?1:-1,n=i<3?Le.zf:Le.zn,s=Ws.x[i%3],r=s-Le.x[i%3],o=Math.hypot(r,Ws.z),a=r/o,c=e*Ws.z/o,l=Ws.tilt;return t.p.set(s,Ws.y,n+e*Ws.z),t.a.set(a,0,c),t.d.set(-a*Math.sin(l),-Math.cos(l),-c*Math.sin(l)),t}var Ka=class{constructor(t,e=6,n=26,s=10){this.n=e,this.seg=n,this.rad=s;let r=e*(n+1)*s,o=new xe,a=[];this.pos=new Float32Array(r*3),this.nor=new Float32Array(r*3);for(let d=0;d<e;d++)for(let h=0;h<n;h++)for(let u=0;u<s;u++){let f=d*(n+1)*s,g=f+h*s+u,x=f+h*s+(u+1)%s;a.push(g,x,x+s,g,x+s,g+s)}o.setAttribute("position",new ne(this.pos,3).setUsage(Ci)),o.setAttribute("normal",new ne(this.nor,3).setUsage(Ci)),o.setIndex(a);let c=new Uint8Array(r*3),l=new Uint8Array(r*4);for(let d=0;d<r;d++)c[d*3]=Di.c>>16,c[d*3+1]=Di.c>>8&255,c[d*3+2]=Di.c&255,l[d*4]=Di.r*255,l[d*4+2]=255;o.setAttribute("color",new ne(c,3,!0)),o.setAttribute("surf",new ne(l,4,!0)),o.setAttribute("vis",new ne(new Uint8Array(r).fill(120),1,!0)),this.mesh=new Qt(o,t),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.v=Array.from({length:10},()=>new N)}set(t,e,n,s=1.14){let r=this.v,{seg:o,rad:a,pos:c,nor:l}=this,d=r[5],h=r[6],u=r[7],f=r[8],g=Math.cos(s/2),x=Math.sin(s/2),m=(S,b,_)=>S.set(0,b*g-_*x,Le.a3+b*x+_*g).applyMatrix4(e);r[0].set(0,.19,1.02).applyMatrix4(e),m(r[1],.26,-.25),m(r[2],.37,0),m(r[3],.32,.235),r[4].set(0,.15,.45).applyMatrix4(n),f.set(1,0,0).transformDirection(e);let p=t*(o+1)*a*3;for(let S=0;S<=o;S++){let b=Math.min(3,Math.floor(S/o*4)),_=S/o*4-b,R=_*_,A=R*_,I=r[b],D=r[b+1],y=b?r[b-1]:I,v=b<3?r[b+2]:D,L=b?.5:1,O=b<3?.5:1;for(let k of["x","y","z"]){let G=(D[k]-y[k])*L,q=(v[k]-I[k])*O;d[k]=(2*A-3*R+1)*I[k]+(A-2*R+_)*G+(3*R-2*A)*D[k]+(A-R)*q,h[k]=(6*R-6*_)*(I[k]-D[k])+(3*R-4*_+1)*G+(3*R-2*_)*q}h.normalize(),f.addScaledVector(h,-f.dot(h)).normalize(),u.crossVectors(h,f);for(let k=0;k<a;k++){let G=2*Math.PI*k/a,q=Math.cos(G),W=Math.sin(G),it=f.x*q+u.x*W,V=f.y*q+u.y*W,lt=f.z*q+u.z*W;l[p]=it,l[p+1]=V,l[p+2]=lt,c[p]=d.x+it*Ja,c[p+1]=d.y+V*Ja,c[p+2]=d.z+lt*Ja,p+=3}}}done(){this.mesh.geometry.attributes.position.needsUpdate=this.mesh.geometry.attributes.normal.needsUpdate=!0}};var kl={front:{t0:533.775,T:7.21,e:.055,dt:[-.406,.362],rows:[[[1.173,1.894,1.32,.051,-.927],[2.76,1.848,1.102,-.263,-.838]],[[.977,1.767,1.368,-.021,-.948],[2.54,1.727,1.262,-.117,-.901]],[[1.064,1.578,1.504,.114,-.958],[2.741,1.626,1.052,-.58,-.764]],[[.996,1.579,1.381,.133,-.971],[2.526,1.496,1.037,-.567,-.683]]],phi:[[55,55,25,15,25,161,170,169,168,160,162,146,57,45,65,55,65,45,55,169,158,160,162,162,153,145,330,339,35,55,55],[163,163,165,173,185,185,350,355,2,9,17,51,152,161,158,171,175,155,168,56,27,19,25,18,352,357,178,172,165,155,155]]},mid:{t0:533.793,T:8.689,e:.028,rows:[[[-1.161,2.582,.796,-.021,-.1],[.822,2.612,.801,.019,-.126]],[[-1.151,2.605,.688,-.025,-.06],[.814,2.629,.676,.023,-.149]],[[-1.202,2.629,.494,.008,-.089],[.852,2.639,.553,-.005,-.078]],[[-1.119,2.69,.274,-.006,-.106],[.793,2.613,.404,.012,-.071]]]},rear:{t0:533.74,T:7.393,e:.088,dt:[.374,-.49],rows:[[[1.202,2.259,1.178,-.03,-.683],[2.725,2.242,.92,-.566,-.666]],[[1.014,2.138,1.204,.074,-.651],[2.429,2.158,1.107,-.175,-.766]],[[1.249,1.955,1.328,.073,-.828],[2.652,2.017,1.145,-.235,-.847]],[[1.102,1.792,1.417,.202,-1.01],[2.568,1.748,1.211,-.347,-.658]]],phi:[[331,331,331,318,274,229,185,166,170,165,218,252,297,327,343,359,8,19,2,330,236,195,234,181,165,173,195,35,36,35,35],[161,161,180,219,251,290,320,339,342,340,330,309,281,284,235,190,180,215,241,298,341,0,13,38,44,17,345,292,171,175,175]]}},Yx=[kl.rear,kl.mid,kl.front];var zv=new N,kv=new N,Hv=new N,Vv=new N;var ld=[[[282.87,528],[306,576.4]],[[311.4,528],[334,542.15],[336,543],[338,543.65],[340,544.25],[342,544.83],[344,545.4],[346,545.9],[348,546.27],[349,546.3],[472.5,546.9],[497,551.35],[522,576.35]],[[528,528],[582,582]]],hd=528;function Xs(i){let t=-1;for(let l=0;l<3;l++)i>=ld[l][0][0]&&(t=l);if(t<0)return{coat:-1,t:hd,on:!1};let e=ld[t],n=1;for(;n<e.length-1&&i>e[n][0];)n++;let[s,r]=e[n-1],[o,a]=e[n],c=r+(a-r)*Math.min(1,(i-s)/(o-s));return{coat:t,t:c,on:c>hd+.3&&c<575.4}}var ud=i=>{let t=Yx[i%3],e=t.dt?t.dt[i>2?1:0]:0,n=t.t0+e;return{from:n,to:n+t.T*t.rows.length,T:t.T}},Gv=[0,1,2,3,4,5].map(i=>{let t=ja(i);return{p:t.p.clone(),d:t.d.clone()}});var $x=[[322,0,.031,0],[328,-.007,.018,0],[332,-.034,-.012,-.004],[338,-.094,-.039,-.012],[341,-.076,-.041,-.0165],[344,-.037,-.031,-.021],[347,-.034,-.024,-.025],[350,-.046,-.023,-.026],[356,-.04,-.024,-.026],[456,-.045,-.018,-.026],[462,-.052,-.006,-.019],[466,-.034,.005,-.013],[470,.004,.022,-.006],[472.5,.03,.032,-.002],[474.2,.104,.039,0],[476,.089,.042,0],[479,.069,.05,0],[482,.025,.05,0],[486,-.018,.04,0],[492,0,.031,0]],Wv=[1,2,3].map(i=>$a($x.map(t=>[t[0],t[i]])));var kr=[[.0228,.004,-.1245,.0133,.0746,-.0148,0,.2679,.0227,-.0397,2.361,.3909],[.0751,.004,-.1079,.0253,.0672,-.0227,0,.2989,.0742,.1115,2.36,.429],[.1039,.004,-.0847,-.0023,.0966,.0132,0,.2861,.037,.2241,2.356,.5484],[.1141,.004,-.0721,.1519,-.0256,-.0988,0,.1407,.017,.1775,2.355,.5669],[.0818,.004,-.1037,.1114,-.03,-.1477,0,.1377,.0109,.0895,2.358,.4797],[.1325,.004,-.0333,.1777,-.026,-.0458,0,.16,.0038,.2511,2.335,.6806],[.1362,.004,-.0139,.1227,.0128,-.0124,0,.1916,9e-4,.2078,2.333,.6899],[.0771,.004,-.1067,.0594,.0258,-.0777,0,.162,.0146,-.0395,2.36,.4373],[-.1118,.004,.0174,-.1642,-.03,.0248,0,.2287,.0012,-.2951,2.324,.8306],[-.1126,.004,.0105,-.0564,.0401,.0058,0,.2227,-.0054,-.3502,2.335,.6763],[-.062,.004,.1007,-.1371,-.0772,.2028,0,.1051,.1608,-.1198,2.286,.9181],[-.0881,.004,.0749,-.0448,.0386,.0425,0,.1872,.0204,-.2782,2.317,.7777],[-.1127,.004,-.0087,-.131,-.0078,-.01,0,.1181,.0092,-.2991,2.335,.6751],[-.0315,.004,.1172,-.037,-.0061,.1319,0,.1599,.1015,-.1505,2.31,.8625],[.0105,.004,.125,.0093,-.0635,.2303,0,.1045,.1656,-.0235,2.244,.9172],[.028,.004,.124,.0339,-.0252,.1692,0,.1134,.0638,-.0445,2.313,.8946],[-.0884,.004,-.0744,-.1206,-.0217,-.0983,0,.1646,-.0021,-.3034,2.356,.533],[-.0869,.004,-.0764,-.1177,-.0209,-.1002,0,.1545,-4e-4,-.1797,2.335,.6797],[-.0854,.004,-.0783,-.1175,-.0224,-.1041,0,.1684,-.0047,-.2609,2.355,.5572],[.0581,.004,.1162,.0637,-.0056,.1302,0,.1356,.0196,-.0586,2.317,.7759],[.0661,.004,.1127,.0683,8e-4,.1171,0,.1307,.0043,-.1035,2.329,.7024],[.068,.004,.1118,.0708,-0,.1174,0,.1294,.0152,-.0769,2.327,.7169],[-.0751,.004,-.0896,-.1034,-.022,-.1188,0,.1638,.0013,-.0889,2.334,.7051],[.0801,.004,.1048,.0996,-.019,.1349,0,.0481,.0274,.0552,2.276,.8761],[.0844,.004,.1019,.0959,-.0088,.1181,0,.1319,.0175,.055,2.31,.8619],[.0841,.004,.1021,.1124,-.0274,.142,0,.1737,.0213,-.0521,2.326,.7194],[-.0657,.004,-.0979,-.0919,-.023,-.1309,0,.1709,-.0056,-.1006,2.341,.6546],[.09,.004,.0977,.1213,-.0282,.1369,0,.1514,.0056,.0028,2.319,.7703],[.0947,.004,.0937,.1197,-.0202,.1221,0,.1696,.0048,-.025,2.327,.7204],[-.0544,.004,-.1059,-.0759,-.022,-.1402,0,.1696,.0044,-.0734,2.351,.6294],[.1099,.004,.0777,.1191,-.0035,.085,0,.1645,-6e-4,.0015,2.328,.709],[-.048,.004,-.1096,-.0683,-.023,-.1466,0,.17,7e-4,-.1677,2.358,.4673],[.1199,.004,.0631,.1224,.0022,.0645,0,.1604,.001,.0578,2.323,.7406],[.1229,.004,.0577,.1242,.0031,.0584,0,.1689,.0127,.0218,2.333,.6861],[-.0297,.004,-.1178,-.0369,-.0099,-.1383,0,.1536,.0172,.0398,2.353,.6781],[.1262,.004,.0509,.1401,-.0058,.0571,0,.1618,.001,.1501,2.315,.7867],[.1294,.004,.0428,.111,.0166,.0361,0,.1524,.0062,.0844,2.335,.6805],[.1334,.004,.0296,.1312,.0054,.0291,0,.1589,-.0054,.2103,2.323,.8368],[.0013,.004,-.1245,-3e-4,-.0082,-.1435,0,.1383,.0188,.0336,2.355,.5718],[.1369,.004,.0055,.1312,.0076,.0053,0,.146,.0196,.0899,2.35,.6356],[-.0887,.004,-.074,-.1241,-.0241,-.0999,0,.1815,.0104,-.1802,2.326,.7159],[.0347,.004,.1229,.0405,-.0166,.1545,0,.157,.0211,-.1183,2.32,.761],[.1286,.004,.045,.1798,-.0312,.0648,0,.1577,.0132,.1103,2.341,.7377]];var Yn=(i,t,e)=>Math.max(t,Math.min(e,i)),dd=(i,t,e)=>{let n=Yn((e-i)/(t-i),0,1);return n*n*(3-2*n)},fd=(i,t,e)=>Yn((e-i)/(t-i),0,1);var Hr=(i=0,t=0,e=0)=>new N(i,t,e),qs=kr.length,Ui=30,Qa=96,pd=6,Zx=i=>{let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Hl={line:3106530,drop:3948422,primer:15921126,base:3817092,clear:15133947},md="uniform vec2 uRes; float pxAt(float z){ return 2. * z / (projectionMatrix[1][1] * uRes.y); }";function Jx(i){let t=qs*(Ui+1),e=new xe,n=[],s=new Float32Array(t*2),r=new Float32Array(t*2);for(let d=0;d<qs;d++)for(let h=0;h<=Ui;h++){let u=(d*(Ui+1)+h)*2;s[u]=-1,s[u+1]=1,r[u]=r[u+1]=h/Ui,h<Ui&&n.push(u,u+1,u+2,u+1,u+3,u+2)}let o=new ne(new Float32Array(t*6),3).setUsage(Ci),a=new ne(new Float32Array(t*6),3).setUsage(Ci);e.setAttribute("position",o),e.setAttribute("tan",a),e.setAttribute("side",new ne(s,1)),e.setAttribute("u",new ne(r,1)),e.setIndex(n);let c=new rn({transparent:!0,depthWrite:!1,uniforms:{uRes:i,uCut:{value:new Yt(0,1)},uC:{value:new Zt(Hl.line)},uW:{value:.00102},uA:{value:1}},vertexShader:`attribute vec3 tan; attribute float side, u; varying float vS, vU, vK; uniform float uW; ${md}
      void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); vec3 t = normalize((modelViewMatrix * vec4(tan, 0.)).xyz), n = normalize(cross(t, -p.xyz)); float px = pxAt(-p.z), w = max(uW, .8 * px); vK = (w + .8 * px) / px; vS = side * vK; vK = w / px; vU = u; p.xyz += n * side * (w + .8 * px); p.xyz *= .9985; gl_Position = projectionMatrix * p; }`,fragmentShader:`varying float vS, vU, vK; uniform vec2 uCut; uniform vec3 uC; uniform float uA; void main(){ if (vU < uCut.x || vU > uCut.y) discard; float a = clamp(vK - abs(vS) + .5, 0., 1.); gl_FragColor = vec4(uC, a * uA); if (a < .01) discard;
      #include <colorspace_fragment>
      }`}),l=new Qt(e,c);return l.frustumCulled=!1,l.renderOrder=4,l}function Kx(i,t){let e=new Er;e.setAttribute("position",new ne(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let n=(l,d)=>{let h=new dr(new Float32Array(i*d),d).setUsage(Ci);return e.setAttribute(l,h),h},s=n("pa",4),r=n("pb",3),o=n("ink",4),a=new rn({transparent:!0,depthWrite:!1,uniforms:{uRes:t},vertexShader:`attribute vec4 pa, ink; attribute vec3 pb; varying vec2 vP; varying vec3 vK; varying vec4 vC; ${md}
      void main(){ vec4 a = modelViewMatrix * vec4(pa.xyz, 1.), b = modelViewMatrix * vec4(pb, 1.); vec3 m = (a.xyz + b.xyz) * .5; float px = pxAt(-m.z), r = max(pa.w, .62 * px); vec2 d = b.xy - a.xy; float l = length(d) * .5; vec2 e = l > 1e-6 ? d / (2. * l) : vec2(1., 0.);
        vec2 q = vec2(position.x * (l + r + px), position.y * (r + px)); m.xy += e * q.x + vec2(-e.y, e.x) * q.y; m *= .998; vP = q / px; vK = vec3(l / px, r / px, 0.); vC = ink; vC.a *= min(1., pa.w / r) * mix(1., (2. * r) / (2. * r + 2. * l), .85); gl_Position = projectionMatrix * vec4(m, 1.); }`,fragmentShader:`varying vec2 vP; varying vec3 vK; varying vec4 vC; void main(){ vec2 q = vec2(max(abs(vP.x) - vK.x, 0.), vP.y); float d = length(q), a = clamp(vK.y - d + .5, 0., 1.) * vC.a; if (a < .01) discard; vec2 n = vec2(vP.x - clamp(vP.x, -vK.x, vK.x), vP.y) / vK.y; float s = 1. + .30 * smoothstep(3., 12., vK.y) * (n.y * .75 - n.x * .4 - .15); gl_FragColor = vec4(vC.rgb * s, a);
      #include <colorspace_fragment>
      }`}),c=new Qt(e,a);return c.frustumCulled=!1,c.renderOrder=5,c.userData={a:s,b:r,c:o,n:i},c}var tc=class{constructor(t){this.uRes={value:t.userData.res||new Yt(1080,680)},this.lines=Jx(this.uRes),this.drops=Kx(pd*Qa+qs*9,this.uRes),t.add(this.lines,this.drops);let e=Zx(31);this.mist=Array.from({length:Qa},()=>{let n=e();return{az:e()*6.2832,u:e(),out:.85+.42*Math.sqrt(e()),top:1.02+.14*e(),s:(.0021+.0021*e()*e())*(n>.93?1.35:1),sp:.85+.3*e()}}),this.beads=kr.map((n,s)=>Array.from({length:6+Math.floor(e()*4)},()=>({u:e(),s:.0024+8e-4*e(),sp:1}))),this.C={};for(let n in Hl)this.C[n]=new Zt(Hl[n]);this.v=Array.from({length:12},()=>Hr()),this.curve=kr.map(()=>[Hr(),Hr(),Hr(),Hr()])}bend(t,e){for(let n=0;n<qs;n++){let s=kr[n],[r,o,a,c]=this.curve[n];r.set(t.x+s[0],t.y+s[1],t.z+s[2]),o.set(t.x+s[3],t.y+s[4],t.z+s[5]),c.set(e+s[9],s[10],s[11]),a.set(c.x+s[6],c.y+s[7],c.z+s[8])}}at(t,e,n){let[s,r,o,a]=this.curve[t],c=1-e,l=c*c*c,d=3*c*c*e,h=3*c*e*e,u=e*e*e;return n.set(s.x*l+r.x*d+o.x*h+a.x*u,s.y*l+r.y*d+o.y*h+a.y*u,s.z*l+r.z*d+o.z*h+a.z*u)}update(t,e,n,s){let{lines:r,drops:o,C:a,v:c}=this,l=Xs(t),{a:d,b:h,c:u,n:f}=o.userData,g=0,x=(_,R,A,I,D)=>{g>=f||D<.02||(d.setXYZW(g,_.x,_.y,_.z,A),h.setXYZ(g,R.x,R.y,R.z),u.setXYZW(g,I.r,I.g,I.b,D),g++)},m=dd(337.2,350.2,t),p=fd(471.4,478,t),S=m>0&&p<1;if(r.visible=S,S){this.bend(e[4].p,s),r.material.uniforms.uCut.value.set(p,m+.001);let _=r.geometry.attributes.position,R=r.geometry.attributes.tan,[A,I,D]=[c[0],c[1],c[2]];for(let y=0;y<qs;y++)for(let v=0;v<=Ui;v++){let L=v/Ui,O=(y*(Ui+1)+v)*2;this.at(y,L,A),this.at(y,Math.min(1,L+.01),I),this.at(y,Math.max(0,L-.01),D),D.subVectors(I,D),_.setXYZ(O,A.x,A.y,A.z),_.setXYZ(O+1,A.x,A.y,A.z),R.setXYZ(O,D.x,D.y,D.z),R.setXYZ(O+1,D.x,D.y,D.z)}_.needsUpdate=R.needsUpdate=!0}if(t>=351&&t<471){let _=a.drop,[R,A]=c;for(let I=0;I<qs;I++)for(let D of this.beads[I]){let y=(D.u+(t-351)*.0255)%1;this.at(I,y,R),this.at(I,Math.min(1,y+.004),A),x(R,A,D.s,_,Yn((1-y)*14,0,1)*Yn(y*40,0,1))}}if(l.on){let _=[a.primer,a.base,a.clear][l.coat],R=Xs(t+.5).t-Xs(t-.5).t,A=.05+.1*Math.min(1,R),I=[.75,.95,.9][l.coat]*Yn((l.t-534.6)*1.6,0,1),D=c[4],y=c[5],v=c[6].set(1,0,0);for(let L=0;L<pd;L++){if(L===4&&t>347.5&&t<476.6)continue;let O=e[L],k=n[L],G=I*Yn((ud(L).to+.3-l.t)*2,0,1);if(!(G<.02))for(let q=0;q<Qa;q++){let W=this.mist[(q+L*17)%Qa],it=W.u+L*.37+l.t*0+this.run(t)*W.sp,V=it-Math.floor(it),lt=(mt,Ct,Kt)=>{D.crossVectors(mt.d,v).normalize(),y.crossVectors(mt.d,D);let oe=jx*(W.top+(W.out*1.2-.25)*Math.pow(Ct,.75)*.62),ae=Math.cos(W.az+L),Pt=Math.sin(W.az+L);return Kt.copy(mt.p).addScaledVector(mt.d,Ct*Qx).addScaledVector(D,oe*ae).addScaledVector(y,oe*Pt)};lt(O,V,c[0]),lt(k,Math.min(1,V+A*.25),c[1]),x(c[0],c[1],W.s*(l.coat===1?1:1.05),_,G*Yn((1-V)*9,0,1)*Yn(V*14,0,1))}}}o.geometry.instanceCount=g,o.visible=g>0,d.needsUpdate=h.needsUpdate=u.needsUpdate=!0}run(t){let e=Math.floor(t*2),n=this.T??(this.T=(()=>{let s=[0];for(let r=1;r<=1700;r++){let o=r/2,a=Yn(Xs(o).t-Xs(o-.5).t,0,.5)*2;s.push(s[r-1]+.5*(.035+.13*Math.min(1,a)))}return s})());return n[e]+(n[e+1]-n[e])*(t*2-e)}},jx=.119,Qx=.3;function Vl(i,t,e,n,s,r,o){((_c)=>{if(typeof Path2D==='undefined')return;const _s=(n*2.1)/836.7;_c.save();_c.translate(t,e);_c.scale(_s,_s);_c.translate(-502.45,-490.85);const _pa=_c.globalAlpha;_c.fillStyle=s;_c.globalAlpha=_pa*0.44;_c.fill(new Path2D('M915.1 474.5L914.1 456.9L912.7 442.8L908.5 414.9L905.7 401.1L901.5 384.0L893.3 357.0L887.2 340.4L881.8 327.4L874.4 311.4L868 298.8L861.1 286.4L852 271.4L836 248.1L825.2 234.2L814.1 221.0L752 254.0L762.1 264.7L769.8 273.6L779.1 285.1L786.1 294.6L799.1 314.3L805.1 324.4L812.1 337.4L818.5 350.7L823.2 361.5L828.5 375.3L832.4 386.4L835.8 397.7L839.6 412.0L844.3 435.1L846.7 452.6L848.3 470.3L848.9 487.9L848.7 502.7L847.6 520.4L845.6 537.9L843.3 552.5L839.6 569.8L835 586.9L829.5 603.7L823.2 620.3L817.2 633.8L809.3 649.6L800.6 665.0L791.1 679.9L781.1 694.0L833 733.0L842.2 720.5L852 705.8L861.1 690.7L869.6 675.3L877.4 659.5L884.5 643.3L890.9 626.9L896.6 610.2L901.5 593.2L905.7 576.1L909.2 558.8L911.8 541.4L913.8 523.8L914.8 509.8L915.3 492.1Z'));_c.globalAlpha=_pa;_c.fill(new Path2D('M637.4 189.2L735.1 138.4L719.3 128.9L700 118.4L680.2 108.9L659.9 100.5L639.2 93.1L618.1 86.9L596.8 81.7L575.1 77.7L553.4 74.9L531.5 73.1L509.5 72.5L487.5 73.1L465.6 74.8L443.8 77.7L422.2 81.7L400.8 86.8L379.8 93.0L355.6 101.7L335.4 110.3L312.4 121.6L290.2 134.3L271.7 146.3L251 161.4L234.1 175.4L217.9 190.2L200 208.6L183.2 228.0L169.8 245.4L155.4 266.6L144.1 285.4L133.8 304.8L123 328.1L115 348.6L109.1 365.9L103.9 383.5L98.8 404.8L94.8 426.4L91.9 448.2L90.4 466.5L89.6 488.4L89.8 506.8L91.2 528.7L93.2 546.9L96.6 568.6L101.1 590.1L106.8 611.3L112.4 628.8L120.1 649.4L128.8 669.5L136.9 685.9L147.6 705.2L157.2 720.7L169.6 738.9L183 756.3L197.3 773.0L209.8 786.4L222.9 799.1L239.4 813.7L256.6 827.4L271.4 838.1L289.9 850.1L308.9 861.1L325.2 869.5L345.2 878.6L362.2 885.4L379.5 891.4L397 896.7L414.7 901.2L436.3 905.6L454.4 908.4L457.6 908.8L477 909.2L489.6 908.4L502.3 906.4L515 903.4L528.2 899.1L540.5 894.1L552.2 888.1L563.4 881.2L574.4 873.2L582.9 865.9L590.7 858.1L597.6 849.9L603.9 840.9L608.9 832.2L613.1 822.9L616 813.5L617.7 804.7L618.2 798.1L618.1 791.7L616 777.4L616 547.0L617.2 542.8L618.4 541.3L622.4 539.7L625.3 539.4L629.3 540.4L635.2 542.9L643.1 547.2L654.6 554.0L662 559.0L671.3 566.6L682 578.0L692.2 591.1L698 601.0L701.7 610.9L706.4 631.1L708.5 643.4L709.1 652.3L708.7 664.2L707 679.0L704.8 690.0L700 709.0L713.4 689.3L721.5 674.9L725.4 666.6L728 660.0L732.1 645.8L734.2 635.9L735.7 626.1L737 606.6L736.5 587.6L735.4 579.3L733.3 569.6L728.6 553.6L723.3 538.9L718.4 527.6L710.2 511.8L705.7 505.1L694 490.0L639.6 423.1L625.6 404.5L620.4 395.8L617.4 386.3L616.3 380.0L616 372.0L576 372.0L576 717.8L575.6 721.0L574.6 723.9L572.7 726.8L570.2 729.1L567.2 730.8L563.9 731.6L560.3 731.7L551.1 730.0L541.9 729.0L525.5 728.8L516.5 729.5L506.6 731.0L497.4 732.9L487.6 735.5L477.8 738.8L468.3 742.7L459 747.1L449.4 752.4L441.4 757.5L433.3 763.4L415.8 778.6L412 781.1L408 783.1L400.5 785.5L392.6 786.4L384.8 785.8L377.2 783.5L363.6 777.0L348.9 769.1L336.5 761.6L322.7 752.3L311.1 743.6L298.3 733.0L287.5 723.2L275.8 711.5L266 700.7L255.2 687.7L245.3 674.3L237.3 662.2L228.7 648.0L221.8 635.2L214.7 620.2L209 606.7L203.4 591.2L199.1 577.3L194.9 561.2L191.9 546.9L189.3 530.6L187.8 516.1L186.7 499.2L186.6 482.6L187.2 468.0L188.6 451.4L190.6 437.1L193.6 420.7L196.9 406.6L201.5 390.6L206.2 376.9L212.3 361.4L218.2 348.1L225.9 333.1L234.2 318.7L242.1 306.4L252 292.6L262.3 279.6L271.9 268.7L283.5 256.7L294 246.8L306.9 235.8L320.1 225.6L332.1 217.3L346.5 208.4L361 200.3L374.1 193.9L389.3 187.2L402.9 182.1L419 176.9L435.1 172.6L449.3 169.5L466 166.7L482.5 164.8L497.1 163.8L513.7 163.6L528.2 164.0L545.1 165.3L561.6 167.5L575.9 170.1L592 173.8L606.1 177.8L621.8 183.1Z'));_c.restore();})(i)}function gd(i,t,e,n,s){let r=s>>>0,o=()=>{r=r+1831565813|0;let a=Math.imul(r^r>>>15,1|r);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296};for(let a=0;a<e;a+=2){let c=o()>.5?255:0;i.fillStyle=`rgba(${c},${c},${c},${(n*(.4+.6*o())).toFixed(4)})`,i.fillRect(0,a,t,1)}}function xd(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=document.createElement("canvas");s.width=i,s.height=t;let r=document.createElement("canvas");r.width=i,r.height=t;let o=n.getContext("2d"),a=s.getContext("2d"),c=r.getContext("2d");o.fillStyle=e.baseHex,o.fillRect(0,0,i,t),gd(o,i,t,e.grainAlpha,e.seed),o.strokeStyle=e.edgeShade,o.lineWidth=Math.max(2,t*.014),o.strokeRect(i*.012,t*.06,i*.976,t*.88);let l=Math.round(e.baseRough*255);a.fillStyle=`rgb(${l},${l},${l})`,a.fillRect(0,0,i,t),gd(a,i,t,.03,e.seed+17),c.fillStyle="rgb(142,142,142)",c.fillRect(0,0,i,t);let d=Math.round(t*e.fontFrac),h=`700 ${d}px -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif`;o.font=h,a.font=h,c.font=h;let u="CANTUS".split(""),f=d*.19,g=0;for(let L=0;L<u.length;L++)g+=o.measureText(u[L]).width+(L<u.length-1?f:0);let x=d*.44,m=d*.36,p=x*1.85+m+g,S=(i-p)*.5,b=t*.5;Vl(o,S+x*.92,b,x,e.diaTop,e.diaLeft,e.diaRight),o.fillStyle=e.inkHex,o.textBaseline="middle";let _=S+x*1.85+m;for(let L of u)o.fillText(L,_,b+d*.03),_+=o.measureText(L).width+f;let R=Math.round(e.inkRough*255),A=`rgb(${R},${R},${R})`;Vl(a,S+x*.92,b,x,A,A,A),a.fillStyle=A,a.textBaseline="middle",_=S+x*1.85+m;for(let L of u)a.fillText(L,_,b+d*.03),_+=a.measureText(L).width+f;let I=e.recessed?"rgb(96,96,96)":"rgb(168,168,168)";Vl(c,S+x*.92,b,x,I,I,I),c.fillStyle=I,c.textBaseline="middle",_=S+x*1.85+m;for(let L of u)c.fillText(L,_,b+d*.03),_+=c.measureText(L).width+f;let D=new Fn(n);D.colorSpace=Fe,D.anisotropy=8;let y=new Fn(s);y.anisotropy=4;let v=new Fn(r);return v.anisotropy=4,{map:D,roughnessMap:y,bumpMap:v}}function _d(i){let t=new Ne;t.name="static_plenum_chamber";let e=6.76,n=.58,s=4.687,r=new Oe({color:2567990,roughness:.54,metalness:.36,clippingPlanes:i}),o=xd(2048,256,{baseHex:"#272f36",edgeShade:"rgba(12,16,20,0.45)",inkHex:"#b2c1c9",diaTop:"#7ea8a4",diaLeft:"#608785",diaRight:"#9ec4c0",baseRough:.54,inkRough:.28,fontFrac:.37,grainAlpha:.022,recessed:!0,seed:31001}),a=new Oe({map:o.map,roughnessMap:o.roughnessMap,bumpMap:o.bumpMap,bumpScale:.0022,roughness:1,metalness:.38,emissive:0,clippingPlanes:i}),c=document.createElement("canvas");c.width=512,c.height=512;let l=c.getContext("2d");l.fillStyle="#cfd5d9",l.fillRect(0,0,512,512),l.strokeStyle="#9aa3ab",l.lineWidth=2;for(let g=0;g<=512;g+=32)l.beginPath(),l.moveTo(g,0),l.lineTo(g,512),l.stroke(),l.beginPath(),l.moveTo(0,g),l.lineTo(512,g),l.stroke();let d=new Fn(c);d.colorSpace=Fe,d.wrapS=d.wrapT=Ts,d.repeat.set(6,4);let h=new Oe({map:d,roughness:.65,metalness:.15,clippingPlanes:i}),u=new Qt(new sn(e,n,s),[r,r,r,h,a,r]);u.position.set(.245,4.29,-.9985),u.castShadow=!0,u.receiveShadow=!0,u.name="cantus_native_plenum_beam",u.raycast=()=>{},t.add(u);let f=new Oe({color:5397347,roughness:.44,metalness:.55,clippingPlanes:i});for(let g of[-1.45,1.95]){let x=new Qt(new Sn(.42,.46,.65,28),f);x.position.set(g,4.9,-1.25),x.castShadow=!0,x.raycast=()=>{},t.add(x);let m=new Qt(new Sn(.5,.5,.06,28),r);m.position.set(g,4.6,-1.25),m.raycast=()=>{},t.add(m)}return{group:t,brandAnchorWorld:new N(.245,4.29,1.345)}}function yd(i){let s=new Oe({color:9409691,roughness:.48,metalness:.35,clippingPlanes:i}),r=xd(1024,384,{baseHex:"#8f949b",edgeShade:"rgba(42,46,52,0.35)",inkHex:"#252a30",diaTop:"#1f4f4b",diaLeft:"#183d3a",diaRight:"#2b6762",baseRough:.48,inkRough:.68,fontFrac:.28,grainAlpha:.025,recessed:!1,seed:31009}),o=new Oe({map:r.map,roughnessMap:r.roughnessMap,bumpMap:r.bumpMap,bumpScale:.0012,roughness:1,metalness:.32,emissive:0,clippingPlanes:i}),a=new Qt(new sn(.894,.336,.894),[s,s,s,s,o,s]);return a.position.set(-1.808,.168,2.47),a.scale.set(1.002,1.001,1.002),a.castShadow=!0,a.receiveShadow=!0,a.name="cantus_native_r1_plinth",a.raycast=()=>{},{mesh:a,brandAnchorWorld:new N(-1.808,.168,2.47+.448)}}window.__CANTUS_NATIVE_BRAND=!0;var le=(i,t,e)=>Math.max(t,Math.min(e,i)),di=(i,t,e)=>i+(t-i)*e,Vr=Math.PI/180;function t_(i){return i<3?Bl(i+3):Bl(i-3)}function Gl(i,t="dft"){i=le(i,0,1);let e=t==="cfd"?[[.05,.25,.45],[.06,.71,.61],[.96,.62,.04],[.94,.27,.27]]:t==="fea"?[[.11,.23,.42],[.08,.65,.56],[.96,.62,.04],[.94,.27,.27]]:[[.11,.23,.42],[.06,.71,.61],[.22,.77,.37],[.96,.62,.04],[.94,.27,.27]],n=i*(e.length-1),s=Math.min(e.length-2,Math.floor(n)),r=n-s;return new Zt(di(e[s][0],e[s+1][0],r),di(e[s][1],e[s+1][1],r),di(e[s][2],e[s+1][2],r))}function Gr(i={}){return new Oe({vertexColors:!0,roughness:i.roughness??.45,metalness:i.metalness??.22,side:Ke,clippingPlanes:i.clippingPlanes||[],clipShadows:!0})}function e_(i){let t=new Ne;t.name="ex_plc_cabinet";let e=new Oe({color:3884108,roughness:.44,metalness:.52,clippingPlanes:i}),n=new Oe({color:1909544,roughness:.52,metalness:.35,clippingPlanes:i}),s=new Qt(new sn(1.12,1.88,.62),e);s.position.set(0,.99,0),s.castShadow=s.receiveShadow=!0,t.add(s);let r=new Qt(new sn(1.18,.1,.68),n);r.position.set(0,.05,0),t.add(r);let o=document.createElement("canvas");o.width=512,o.height=320;let a=o.getContext("2d");a.fillStyle="#0c1820",a.fillRect(0,0,512,320),a.strokeStyle="#0fb59b",a.lineWidth=4,a.strokeRect(8,8,496,304),a.fillStyle="#0fb59b",a.font="700 22px monospace",a.fillText("PAINT 31 \xB7 EX-PLC ATEX ZONE 1",26,46),a.fillStyle="#d7ece7",a.font="600 18px monospace",a.fillText("LINE: 60.0 JPH  |  HV: -60.0 kV",26,98),a.fillText("BELL: 35,000 RPM | AIR: 0.35 m/s",26,134),a.fillText("DFT : 45.2 um   |  CV : 2.9% OK",26,170),a.fillText("VOC : 10.2% LEL |  BVH: 0 CLASH",26,206),a.fillStyle="#22c55e",a.fillRect(26,236,460,44),a.fillStyle="#052218",a.font="700 20px sans-serif",a.fillText("6-ROBOT SYNC INTERLOCK: READY",72,266);let c=new Fn(o);c.colorSpace=Fe;let l=new Qt(new Ei(.68,.42),new Oe({map:c,roughness:.25,metalness:.05,clippingPlanes:i}));l.position.set(0,1.44,.313),t.add(l);let d=new Qt(new Sn(.02,.02,.24,12),n);d.position.set(.38,2.04,0),t.add(d);let h=new Oe({color:2278750,emissive:741928,roughness:.25,clippingPlanes:i}),u=new Qt(new Sn(.042,.042,.16,16),h);u.position.set(.38,2.22,0),t.add(u);let f=new Qt(new Sn(.042,.036,.04,16),new Oe({color:14427686,roughness:.35,clippingPlanes:i}));return f.rotation.x=Math.PI/2,f.position.set(.34,1.04,.32),t.add(f),t.position.set(-4.35,0,2.65),t.rotation.y=.28,{group:t,beaconMat:h}}async function vd(i){let t=await fetch(i);if(!t.ok)throw new Error(`HTTP ${t.status} for ${i}`);return t.json()}async function n_(){let i=document.getElementById("gl-canvas"),t=document.getElementById("viewport-wrap"),e=window.innerWidth<=820,n=document.getElementById("workbench-drawer"),s=document.getElementById("btn-drawer");e&&(n.classList.add("collapsed"),s.setAttribute("aria-expanded","false"),document.documentElement.style.setProperty("--ce-drawer-offset","0px"));let[r,o]=await Promise.all([vd("./data/sim_bundle.json"),vd("./data/mfg_bundle.json")]),a=new Va({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.shadowMap.enabled=!0,a.shadowMap.type=Rr,a.localClippingEnabled=!0,a.toneMapping=ta,a.toneMappingExposure=1.08;let c=new ur,l=new qe(36,1,.1,160);c.add(new br(14280946,2372412,.92));let d=new Ji(16775664,1.85);d.position.set(11,18,13),d.castShadow=!0;let h=e?1024:2048;d.shadow.mapSize.set(h,h),d.shadow.camera.near=2,d.shadow.camera.far=52,d.shadow.camera.left=-18,d.shadow.camera.right=18,d.shadow.camera.top=12,d.shadow.camera.bottom=-12,d.shadow.bias=-4e-4,d.shadow.radius=2.4,c.add(d);let u=new Ji(8246268,.72);u.position.set(-14,11,-12),c.add(u);let f=new Ji(13168102,.45);f.position.set(0,6,15),c.add(f);let g=new vn(new N(-1,0,0),999),x=[],m=new wr(44,44,2245706,1385771);m.position.set(-1.5,-.006,0),m.raycast=()=>{},c.add(m);let p=Zu(),S=Gr({roughness:.56,metalness:.16,clippingPlanes:x}),b=new Qt(p.geometry(),S);b.castShadow=!0,b.receiveShadow=!0,b.name="paint_shop_plant",c.add(b);let _=_d(x),R=_.group;c.add(R);let A=e_(x);c.add(A.group);let I=new Ne;I.name="biw_skid_assembly";let D=new xe,y=Nl(),L={addList:[],build(){let w=Nl(),P=new w.constructor;return td((Y,Z,ct)=>P.add(Y,Z,ct),{c:2250152,r:.18,m:.35}),P}}.build().geometry(),O=new Float32Array(L.attributes.color.array.length),k=L.attributes.color;for(let w=0;w<k.count;w++)O[w*3]=.14,O[w*3+1]=.34,O[w*3+2]=.68,k.setXYZ(w,.14,.34,.68);k.needsUpdate=!0;let G=new Oe({vertexColors:!0,roughness:.18,metalness:.42,side:Ke,clippingPlanes:x}),q=new Qt(L,G);q.castShadow=q.receiveShadow=!0,q.name="biw_body_shell",q.userData.pickType="biw";let W=new Qt(y.geometry(),Gr({roughness:.46,metalness:.35,clippingPlanes:x}));W.castShadow=W.receiveShadow=!0,W.name="twin_rail_skid",W.userData.pickType="biw",I.add(W),I.add(q),c.add(I);let it=ed(),V=new Ne;V.name="ecoat_dip_carrier";let lt=Gr({roughness:.45,metalness:.42,clippingPlanes:x});for(let w in it){let P=new Qt(it[w].geometry(),lt);P.castShadow=P.receiveShadow=!0,P.userData.pickType="carrier",V.add(P)}V.position.set(-11.4,1.63,0),c.add(V);let mt=ad(),Ct={};for(let w in mt)Ct[w]=mt[w].geometry();let Kt=Gr({roughness:.38,metalness:.25,clippingPlanes:x}),oe=new Oe({color:13949664,roughness:.18,metalness:.86,side:Ke,clippingPlanes:x}),ae=yd(x);c.add(ae.mesh);let Pt=[],j=[0,1,2,3,4,5].map(t_),et=new Ka(Gr({roughness:.55,metalness:.1,clippingPlanes:x}),6);c.add(et.mesh);let At=r.kinematics.time_series,Gt=[[-2.12,-.78],[-.52,.88],[1.14,2.18]];for(let w=0;w<6;w++){let P=new Ne;P.name=`robot_R${w+1}`;let Y={};for(let vt of["base","link1","link2","link3","link4","link5","link6","bell"]){let Ut=new Qt(Ct[vt],vt==="bell"?oe:Kt);Ut.castShadow=Ut.receiveShadow=!0,Ut.matrixAutoUpdate=!1,Ut.name=`R${w+1}_${vt}`,vt!=="base"?(Ut.userData.pickType="robot",Ut.userData.robotIdx=w,Ut.userData.linkName=vt):(Ut.userData.pickType="pedestal",Ut.userData.robotIdx=w),P.add(Ut),Y[vt]=Ut}c.add(P);let Z=ja(w<3?w+3:w-3),ct=zl(j[w],Z.p,Z.d);Pt.push({idx:w,id:`R${w+1}`,group:P,links:Y,q:ct.q.slice(),manualOffset:[0,0,0,0,0,0],serviceRaised:!1,bellWorldPos:new N,bellWorldDir:new N(0,-1,0)})}let Lt=new tc(c),Wt=new Ne;Wt.visible=!1,Wt.raycast=()=>{},c.add(Wt);let Ee=new Ne;Ee.visible=!1,Ee.raycast=()=>{},c.add(Ee);let U=new bn({color:1029531}),_e=new yr(.068,12,10),Xt=new dn({color:16096779}),Ht=new dn({color:3718648,wireframe:!0,transparent:!0,opacity:.34}),Rt=Pt.map(()=>{let w=new Float32Array(18),P=new xe;P.setAttribute("position",new ne(w,3));let Y=new ri(P,U);Y.frustumCulled=!1,Wt.add(Y);let Z=Array.from({length:6},()=>{let Ut=new Qt(_e,Xt);return Wt.add(Ut),Ut}),ct=new Ar(.32);Wt.add(ct);let vt=[.16,.13,.08].map(Ut=>{let qt=new Qt(new Sn(Ut,Ut,1,10,1,!0),Ht);return Ee.add(qt),qt});return{line:Y,posArr:w,spheres:Z,axes:ct,caps:vt}}),de=new Qt(new sn(4.48,1.42,1.82),new dn({color:2278750,wireframe:!0,transparent:!0,opacity:.32}));de.position.set(0,1.56,0),Ee.add(de);let bt=new Ne;bt.visible=!1,c.add(bt);let Vt=r.cfd_voc.field_2d,be=document.createElement("canvas");be.width=Vt.z_m.length,be.height=Vt.y_m.length;let Te=be.getContext("2d"),C=Te.createImageData(be.width,be.height);for(let w=0;w<Vt.y_m.length;w++)for(let P=0;P<Vt.z_m.length;P++){let Y=((Vt.y_m.length-1-w)*Vt.z_m.length+P)*4;if(Vt.solid[P][w])C.data[Y]=20,C.data[Y+1]=30,C.data[Y+2]=38,C.data[Y+3]=40;else{let Z=le(Vt.voc_lel_pct[P][w]/12,0,1),ct=Gl(Z,"cfd");C.data[Y]=Math.round(ct.r*255),C.data[Y+1]=Math.round(ct.g*255),C.data[Y+2]=Math.round(ct.b*255),C.data[Y+3]=Math.round(65+145*Z)}}Te.putImageData(C,0,0);let M=new Fn(be);M.colorSpace=Fe;let H=new Qt(new Ei(4.63,3.99),new dn({map:M,transparent:!0,opacity:.78,side:Ke,depthWrite:!1,clippingPlanes:x}));H.rotation.y=Math.PI/2,H.position.set(.25,1.995,0),H.raycast=()=>{},bt.add(H);let K=[],nt=new Ds(.045,.16,8);nt.rotateX(Math.PI);for(let w of[-1.6,.25,2.1])for(let P of[-1.65,-1.15,-.45,.45,1.15,1.65]){let Y=[];for(let Ut=0;Ut<=16;Ut++){let qt=Ut/16,Mt=3.92*(1-qt)+.08*qt,Nt=Math.abs(P)<.95?Math.sign(P||1)*.55*Math.sin(qt*Math.PI):.12*Math.sin(qt*Math.PI);Y.push(new N(w,Mt,P+Nt))}let Z=new Hn(Y),ct=new ri(new xe().setFromPoints(Z.getPoints(28)),new bn({color:Math.abs(P)<1.3?3718648:1029531,transparent:!0,opacity:.72}));bt.add(ct);let vt=new Qt(nt,new dn({color:6220500}));bt.add(vt),K.push({curve:Z,arrow:vt,phase:Math.random()})}let J=new Ne;J.visible=!1,c.add(J);let Dt=Pt.map(()=>{let w=new Ds(.28,.42,24,1,!0);w.translate(0,-.21,0);let P=new Qt(w,new dn({color:3718648,wireframe:!0,transparent:!0,opacity:.45}));return P.raycast=()=>{},J.add(P),P}),at=new Ne;at.visible=!1,c.add(at);for(let w=0;w<6;w++){let P=Le.x[w%3],Y=w<3?Le.zn:Le.zf,Z=new sn(.92,.38,.92,6,4,6),ct=Z.attributes.position,vt=new Float32Array(ct.count*3);for(let qt=0;qt<ct.count;qt++){let Mt=ct.getX(qt),Nt=ct.getY(qt),ge=ct.getZ(qt),he=Math.hypot(Math.abs(Mt)-.36,Math.abs(ge)-.36),me=le(.18+.72*Math.exp(-he*4.5)*(Nt<-.04?1:.65)+(Nt>.12?.35:0),0,1),Ze=Gl(me,"fea");vt[qt*3]=Ze.r,vt[qt*3+1]=Ze.g,vt[qt*3+2]=Ze.b}Z.setAttribute("color",new ne(vt,3));let Ut=new Qt(Z,new dn({vertexColors:!0,transparent:!0,opacity:.74,wireframe:!1,clippingPlanes:x}));Ut.position.set(P,.19,Y),Ut.raycast=()=>{},at.add(Ut)}let Et=new Ne;Et.visible=!1,c.add(Et);{let w=[];for(let P=0;P<4;P++)for(let Y=0;Y<=48;Y++){let Z=Y/48*Math.PI*2;w.push(new N(-1.808+.42*Math.cos(Z),.72+P*.04,2.47+.42*Math.sin(Z)))}Et.add(new ri(new xe().setFromPoints(w),new bn({color:16096779})));for(let P=0;P<6;P++){let Y=P*Math.PI/3,Z=-1.808+.32*Math.cos(Y),ct=2.47+.32*Math.sin(Y);Et.add(new ri(new xe().setFromPoints([new N(Z,.68,ct),new N(Z,.96,ct)]),new bn({color:1029531})))}}let yt=null;function st(w,P){yt&&(yt.parent&&yt.parent.remove(yt),yt.geometry.dispose(),yt=null);let Y=document.getElementById("leader-line"),Z=document.getElementById("leader-dot"),ct=document.getElementById("part-tag");if(!w){Y.style.display=Z.style.display=ct.style.display="none",T.selectedMesh=null,T.selectedLabel="";return}let vt=new mr(w.geometry,26);yt=new qi(vt,new bn({color:1029531,transparent:!0,opacity:.92})),yt.raycast=()=>{},w.add(yt),T.selectedMesh=w,T.selectedLabel=P||w.name}let ft={vLine:4.2,hv:-60,rpm:35e3,vAir:.35,standoff:220},T={mode:"orbit",playing:!0,taktTime:12,skidX:.26,explode:0,sectionAxis:"x",sectionPos:.55,sectionActive:!1,avatarOn:!1,bvhOn:!1,field:"none",activeRobot:0,asmStep:5,slicePct:100,cncOn:!1,params:{...ft},selectedMesh:null,selectedLabel:"",target:new N(.25,1.85,.1),psi:.62,theta:.34,dist:13.8,roll:0,fly:null,kpis:{...r.summary_kpis}};function It(){let w=L.attributes.position,P=L.attributes.color,Y=T.field==="dft",Z=T.kpis.dft_mean_um,ct=T.kpis.dft_cv_pct/2.86;for(let vt=0;vt<w.count;vt++)if(!Y)P.setXYZ(vt,O[vt*3],O[vt*3+1],O[vt*3+2]);else{let Ut=w.getX(vt),qt=w.getY(vt),Mt=w.getZ(vt),Nt=Math.exp(-Math.pow((Math.abs(Mt)-.72)/.18,2)),ge=Math.exp(-Math.pow((Ut+.65)/.22,2))+Math.exp(-Math.pow((Ut-1.01)/.22,2)),he=Z*(1+.055*ct*Nt-.04*ct*ge-.03*(qt<1.2?1:0)),me=le((he-36)/18,0,1),Ze=Gl(me,"dft");P.setXYZ(vt,Ze.r,Ze.g,Ze.b)}P.needsUpdate=!0,G.roughness=Y?.55:.18,G.metalness=Y?.05:.42}function dt(){let w=r.parametric_model,{vLine:P,hv:Y,rpm:Z,vAir:ct,standoff:vt}=T.params,Ut=Math.abs(Y),qt=20.8*Math.pow(35e3/Z,.76),Mt=w.base_te_pct+16.5*Math.tanh((Ut-60)/28)-.075*(vt-220)-28*Math.max(0,ct-.35)-1.8*Math.abs(Z-35e3)/15e3,Nt=le(Mt,54,93.5),ge=w.base_dft_um*(Nt/w.base_te_pct)*(w.base_v_line_m_min/P),he=le(w.base_cv_pct*(1+.45*Math.abs(vt-220)/100+.35*Math.max(0,ct-.35)/.2+.28*Math.abs(Ut-60)/30),2.1,14.5),me=w.base_voc_lel_pct*(w.base_v_air_ms/ct),Ze=w.base_dp_pa*Math.pow(ct/w.base_v_air_ms,1.72),tn=w.base_fan_kw*Math.pow(ct/w.base_v_air_ms,2.72)+w.base_other_kw*(.85+.15*(Z/35e3))*(.92+.08*(P/4.2));T.kpis.transfer_efficiency_pct=+Nt.toFixed(1),T.kpis.dft_mean_um=+ge.toFixed(1),T.kpis.dft_cv_pct=+he.toFixed(2),T.kpis.smd_um=+qt.toFixed(1),T.kpis.voc_peak_lel_pct=+me.toFixed(1),T.kpis.booth_dp_pa=+Ze.toFixed(0),T.kpis.line_total_power_kw=+tn.toFixed(1),document.getElementById("kpi-te").textContent=`${Nt.toFixed(1)}%`,document.getElementById("kpi-dft").textContent=`${ge.toFixed(1)} \xB5m \xB7 ${he.toFixed(1)}%`,document.getElementById("pm-dft").textContent=`${ge.toFixed(1)} \xB5m`;let ve=document.getElementById("pm-cv");ve.textContent=`${he.toFixed(2)}%`,ve.className="ce-num "+(he<=6.5?"ce-ok":"ce-danger");let He=document.getElementById("pm-te");He.textContent=`${Nt.toFixed(1)}%`,He.className="ce-num "+(Nt>=82?"ce-ok":"ce-warn"),document.getElementById("pm-smd").textContent=`${qt.toFixed(1)} \xB5m`;let us=document.getElementById("pm-voc");us.textContent=`${me.toFixed(1)}% LEL`,us.className="ce-num "+(me<=12?"ce-ok":me<=25?"ce-warn":"ce-danger"),document.getElementById("pm-pwr").textContent=`${tn.toFixed(1)} kW`;let De=[];me>15&&De.push(`VOC \u5CF0\u503C ${me.toFixed(1)}% LEL \u504F\u9AD8\uFF0C\u5EFA\u8BAE\u5C06\u5C42\u6D41\u98CE\u901F\u7EF4\u6301 \u2265 0.32 m/s`),Nt<82&&De.push(`\u4F20\u9012\u6548\u7387 ${Nt.toFixed(1)}% \u4F4E\u4E8E 82% \u95E8\u9650\uFF0C\u5EFA\u8BAE\u8C03\u9AD8\u9759\u7535\u7535\u538B\u6216\u51CF\u5C0F\u9776\u8DDD`),he>6.5&&De.push(`\u819C\u539A\u5747\u5300\u6027 CV=${he.toFixed(1)}% \u8D85\u51FA 6.5% \u95E8\u9650`);let $n=document.getElementById("pm-alarm");De.length?($n.style.display="block",$n.textContent="\u26A0 "+De.join("\uFF1B"),A.beaconMat.color.setHex(16096779),A.beaconMat.emissive.setHex(6699520)):($n.style.display="none",A.beaconMat.color.setHex(2278750),A.beaconMat.emissive.setHex(741928)),T.field==="dft"&&It()}function Ot(){x.length=0,T.sectionActive&&(T.sectionAxis==="x"?g.set(new N(-1,0,0),di(-5.5,8.5,T.sectionPos)):T.sectionAxis==="y"?g.set(new N(0,-1,0),di(.15,4.65,T.sectionPos)):g.set(new N(0,0,-1),di(-3.4,3.4,T.sectionPos)),x.push(g)),a.localClippingEnabled=T.sectionActive||T.slicePct<100}let F=new N,ot=new N,ht=new jt,St=new jt,rt=new N(0,1,0);function Q(w){let P=T.params.vLine/4.2;T.playing&&(T.taktTime=(T.taktTime+w*P*4.2)%60);let Y=T.explode;I.visible=T.asmStep>=2,V.visible=T.asmStep>=2,R.visible=T.asmStep>=4,A.group.visible=T.asmStep>=5,R.position.set(0,Y*2.15,0),A.group.position.set(-4.35-Y*1.35,0,2.65+Y*1.45),I.position.set(T.skidX,0,0),q.position.set(0,Y*1.25,0),V.position.set(-11.4,1.63+Y*1.1,0),de.position.set(T.skidX,1.56+Y*1.25,0);let Z=T.params.standoff*.001,ct=performance.now()*.001*(T.params.rpm/35e3)*18,vt=T.taktTime/60;for(let Mt=0;Mt<6;Mt++){let Nt=Pt[Mt];Nt.group.visible=!0;for(let ve of["link1","link2","link3","link4","link5","link6"])Nt.links[ve].visible=T.asmStep>=3;Nt.links.bell.visible=T.asmStep>=5;let ge=Mt<3?1:-1,he=(Mt%3-1)*.72*Y,me=ge*1.35*Y;ht.makeTranslation(he,0,me);let Ze=ht.clone().multiply(j[Mt]);Mt===0&&ae.mesh.position.set(-1.808+he,.168,2.47+me);let Ae;if(Nt.serviceRaised)Ae=[.18+Nt.manualOffset[0],1.72+Nt.manualOffset[1],.36+Nt.manualOffset[2],Nt.manualOffset[3],-.45+Nt.manualOffset[4],Nt.manualOffset[5]];else if(T.playing){let ve=Mt%3,He=(vt+(Mt<3?0:.5)+ve*.17)%1,[us,De]=Gt[ve],$n=He*6%2,sc=$n<=1?$n:2-$n,Xr=le(T.skidX-.26+us+(De-us)*sc,Le.x[ve]-1.4,Le.x[ve]+1.4),_n=.12+.76*(.5-.5*Math.cos(2*Math.PI*He)),rc=_n<.5?1.18+_n*1.75:2.05+.25*Math.sin((_n-.5)*Math.PI),qr=ge*(_n<.5?.94:.94-(_n-.5)*1.48);ot.set(0,_n<.5?-.2:-.78-.22*(_n-.5),-ge*(_n<.5?.98:.62*(1-(_n-.5)*1.4))).normalize(),F.set(Xr,rc,qr).addScaledVector(ot,-Z),Ae=zl(j[Mt],F,ot).q.map(($s,Md)=>$s+Nt.manualOffset[Md])}else Ae=Nt.q.map((ve,He)=>ve+Nt.manualOffset[He]);Ae[0]=le(Ae[0],-2.6,2.6),Ae[1]=le(Ae[1],-.35,2.35),Ae[2]=le(Ae[2],-2.35,1.55),Ae[4]=le(Ae[4],-2.05,2.05),T.playing&&!Nt.serviceRaised&&(Nt.q=Ae.slice());let tn=cd(Ze,[...Ae,ct]);Y>.001&&(St.makeTranslation(0,-Y*.55,0),tn.bell.multiply(St));for(let ve in Nt.links)Nt.links[ve].matrix.copy(tn[ve]);if(et.set(Mt,tn.link3,tn.link6,Ae[4]),Nt.bellWorldPos.set(0,-Le.lt,0).applyMatrix4(tn.bell),Nt.bellWorldDir.set(0,-1,0).transformDirection(tn.bell).normalize(),T.avatarOn||T.bvhOn){let ve=Rt[Mt],He=[new N(0,.36,0).applyMatrix4(tn.base),new N(0,Le.d1,Le.a1).applyMatrix4(tn.link1),new N(0,0,0).applyMatrix4(tn.link3),new N(0,0,0).applyMatrix4(tn.link4),new N(0,0,0).applyMatrix4(tn.bell),Nt.bellWorldPos.clone()];for(let De=0;De<6;De++)ve.posArr[De*3]=He[De].x,ve.posArr[De*3+1]=He[De].y,ve.posArr[De*3+2]=He[De].z,ve.spheres[De].position.copy(He[De]);ve.line.geometry.attributes.position.needsUpdate=!0,ve.axes.position.copy(He[5]),[[1,2],[2,3],[3,5]].forEach(([De,$n],sc)=>{let Xr=He[De],_n=He[$n],rc=Xr.clone().add(_n).multiplyScalar(.5),qr=_n.clone().sub(Xr),Wl=Math.max(qr.length(),.01),$s=ve.caps[sc];$s.position.copy(rc),$s.scale.set(1,Wl,1),$s.quaternion.setFromUnitVectors(rt,qr.normalize())})}if(T.field==="es"){let ve=Dt[Mt];ve.position.copy(Nt.bellWorldPos);let He=T.params.standoff/220*(.85+.3*Math.abs(T.params.hv)/60);ve.scale.set(He,T.params.standoff/220,He),ve.quaternion.setFromUnitVectors(new N(0,-1,0),Nt.bellWorldDir)}}et.done();let Ut=T.playing&&Y<.08&&Math.abs(T.skidX-.26)<2.2&&T.asmStep>=5&&!Pt.some(Mt=>Mt.serviceRaised),qt=Pt.map(Mt=>({p:Mt.bellWorldPos.clone(),d:Mt.bellWorldDir.clone()}));if(Ut){let Mt=T.field==="es"?362+T.taktTime%20/20*96:324+T.taktTime%30/30*18;Lt.update(Mt,qt,qt,T.skidX)}else Lt.update(0,qt,qt,T.skidX);if(T.field==="cfd")for(let Mt of K){Mt.phase=(Mt.phase+w*T.params.vAir*.95)%1;let Nt=Mt.curve.getPoint(Mt.phase);Mt.arrow.position.copy(Nt)}}function Tt(){if(T.fly){let ct=le((performance.now()-T.fly.t0)/T.fly.dur,0,1),vt=ct*ct*(3-2*ct);T.target.lerpVectors(T.fly.tA,T.fly.tB,vt),T.psi=di(T.fly.psiA,T.fly.psiB,vt),T.theta=di(T.fly.thA,T.fly.thB,vt),T.dist=di(T.fly.dA,T.fly.dB,vt),ct>=1&&(T.fly=null)}T.theta=le(T.theta,.04,1.46),T.dist=le(T.dist,.75,36),T.target.x=le(T.target.x,-14,14),T.target.y=le(T.target.y,.12,6.2),T.target.z=le(T.target.z,-8,8);let w=Math.cos(T.theta),P=T.target.x+T.dist*w*Math.sin(T.psi),Y=Math.max(.14,T.target.y+T.dist*Math.sin(T.theta)),Z=T.target.z+T.dist*w*Math.cos(T.psi);l.position.set(P,Y,Z),l.lookAt(T.target),Math.abs(T.roll)>1e-4&&l.rotateZ(T.roll)}function Bt(w,P,Y,Z,ct=520){T.fly={t0:performance.now(),dur:ct,tA:T.target.clone(),tB:new N(...w),psiA:T.psi,psiB:P,thA:T.theta,thB:Y,dA:T.dist,dB:Z}}function fe(){let w=document.getElementById("leader-line"),P=document.getElementById("leader-dot"),Y=document.getElementById("part-tag");if(!T.selectedMesh)return;let vt=new Nn().setFromObject(T.selectedMesh).getCenter(new N).clone().project(l),Ut=i.getBoundingClientRect();if(vt.z>1){w.style.display=P.style.display=Y.style.display="none";return}let qt=(vt.x*.5+.5)*Ut.width,Mt=(-vt.y*.5+.5)*Ut.height,Nt=le(qt+56,20,Ut.width-170),ge=le(Mt-46,62,Ut.height-130);w.setAttribute("x1",qt.toFixed(1)),w.setAttribute("y1",Mt.toFixed(1)),w.setAttribute("x2",Nt.toFixed(1)),w.setAttribute("y2",(ge+12).toFixed(1)),P.setAttribute("cx",qt.toFixed(1)),P.setAttribute("cy",Mt.toFixed(1)),Y.textContent=T.selectedLabel,Y.style.left=`${Nt.toFixed(0)}px`,Y.style.top=`${ge.toFixed(0)}px`,w.style.display=P.style.display=Y.style.display="block"}let ie=new Tr,gn=new Yt,Qe=!1,Ys=0,Rn=0,Ni=0,Bn=null,xn=new Map,zn=0;function Wr(w,P){let Y=i.getBoundingClientRect();gn.set((w-Y.left)/Y.width*2-1,-((P-Y.top)/Y.height)*2+1),ie.setFromCamera(gn,l);let Z=[q,W,...Pt.flatMap(vt=>Object.values(vt.links))],ct=ie.intersectObjects(Z,!1);return ct.length?ct[0].object:null}i.addEventListener("pointerdown",w=>{if(i.setPointerCapture(w.pointerId),xn.set(w.pointerId,{x:w.clientX,y:w.clientY}),T.fly=null,xn.size===2){let[P,Y]=[...xn.values()];zn=Math.hypot(P.x-Y.x,P.y-Y.y);return}if(Qe=!0,Ys=w.button,Rn=w.clientX,Ni=w.clientY,Bn=null,T.mode==="drag"){let P=Wr(w.clientX,w.clientY);P&&(Bn=P,P.userData.pickType==="robot"?(T.activeRobot=P.userData.robotIdx,T.playing=!1,mi(),X(),st(P,`R${P.userData.robotIdx+1} \u673A\u68B0\u81C2 \xB7 \u62D6\u62FD\u8C03\u8282 J1/J2`)):P.userData.pickType==="biw"&&st(q,`\u767D\u8F66\u8EAB BIW \u6ED1\u6A47 \xB7 X=${T.skidX.toFixed(2)} m`))}}),i.addEventListener("pointermove",w=>{if(xn.has(w.pointerId)&&xn.set(w.pointerId,{x:w.clientX,y:w.clientY}),xn.size===2){let[Z,ct]=[...xn.values()],vt=Math.hypot(Z.x-ct.x,Z.y-ct.y);zn>1&&(T.dist*=le(zn/Math.max(vt,1),.85,1.18)),zn=vt;return}if(!Qe)return;let P=w.clientX-Rn,Y=w.clientY-Ni;if(Rn=w.clientX,Ni=w.clientY,T.mode==="drag"&&Bn){if(Bn.userData.pickType==="robot"){let Z=Pt[Bn.userData.robotIdx];Z.q[0]=le(Z.q[0]+P*.008,-2.4,2.4),Z.q[1]=le(Z.q[1]-Y*.007,.15,2.25),B();return}if(Bn.userData.pickType==="biw"){T.skidX=le(T.skidX+P*.018,-5.4,9.6),ls(),st(q,`\u767D\u8F66\u8EAB BIW \u6ED1\u6A47 \xB7 X=${T.skidX.toFixed(2)} m`);return}}if(Ys===2||w.shiftKey||T.mode==="6dof"&&w.altKey){let Z=T.dist*.0014,ct=new N(Math.cos(T.psi),0,-Math.sin(T.psi));T.target.addScaledVector(ct,-P*Z),T.target.y+=Y*Z}else T.mode==="6dof"&&w.ctrlKey?T.roll=le(T.roll+P*.005,-.65,.65):(T.psi-=P*.0065,T.theta+=Y*.0055)});let Fi=w=>{xn.delete(w.pointerId),xn.size<2&&(zn=0),Qe=!1,Bn=null};i.addEventListener("pointerup",Fi),i.addEventListener("pointercancel",Fi),i.addEventListener("contextmenu",w=>w.preventDefault()),i.addEventListener("wheel",w=>{w.preventDefault(),T.fly=null,T.dist*=Math.exp(w.deltaY*.0011)},{passive:!1});function fi(w){if(["orbit","6dof","drag","explode","section","avatar"].includes(w)){if(w==="avatar"){T.avatarOn=!T.avatarOn,Wt.visible=T.avatarOn,document.getElementById("chk-avatar").checked=T.avatarOn,document.querySelector('.ce-mode-btn[data-mode="avatar"]').classList.toggle("active",T.avatarOn),document.querySelector('.ce-mode-btn[data-mode="avatar"]').setAttribute("aria-pressed",String(T.avatarOn));return}T.mode=w,document.querySelectorAll(".ce-mode-btn").forEach(P=>{let Y=P.dataset.mode;if(Y==="avatar")return;let Z=Y===w;P.classList.toggle("active",Z),P.setAttribute("aria-pressed",String(Z))}),document.getElementById("pop-explode").style.display=w==="explode"?"inline-flex":"none",document.getElementById("pop-section").style.display=w==="section"?"inline-flex":"none",w==="section"?(T.sectionActive=!0,Ot()):T.sectionActive&&w!=="orbit"&&w!=="6dof"&&(T.sectionActive=!1,Ot()),w!=="drag"&&st(null)}}function pi(w){T.field=w,bt.visible=w==="cfd",J.visible=w==="es",at.visible=w==="fea",It(),document.querySelectorAll("#field-btns button").forEach(qt=>qt.classList.toggle("active",qt.dataset.field===w));let P=document.getElementById("field-legend"),Y=document.getElementById("fl-title"),Z=document.getElementById("fl-bar"),ct=document.getElementById("fl-min"),vt=document.getElementById("fl-mid"),Ut=document.getElementById("fl-max");w==="none"?P.style.display="none":(P.style.display="block",w==="dft"?(Y.textContent="BIW \u6F06\u819C\u5E72\u819C\u539A\u5EA6 DFT (\xB5m)",Z.style.background="linear-gradient(90deg, #1b3a6b, #0fb59b, #38c45e, #f59e0b, #ef4444)",ct.textContent="36 \xB5m",vt.textContent="45 \xB5m",Ut.textContent="54 \xB5m"):w==="cfd"?(Y.textContent="\u4E0B\u5439\u5C42\u6D41\u4E0E VOC \u6D53\u5EA6 (% LEL)",Z.style.background="linear-gradient(90deg, #0d4073, #0fb59b, #f59e0b, #ef4444)",ct.textContent="0% LEL",vt.textContent="6% LEL",Ut.textContent="12% LEL"):w==="es"?(Y.textContent="\u9759\u7535\u65CB\u676F\u7535\u573A\u5F3A\u5EA6 (kV/m)",Z.style.background="linear-gradient(90deg, #1b3a6b, #38bdf8, #5eead4)",ct.textContent="40 kV/m",vt.textContent="280 kV/m",Ut.textContent="620 kV/m"):w==="fea"&&(Y.textContent="\u5E95\u5EA7 C3D8I Von Mises \u5E94\u529B (MPa)",Z.style.background="linear-gradient(90deg, #1b3a6b, #14a68e, #f59e0b, #ef4444)",ct.textContent="0.0",vt.textContent=`${(r.summary_kpis.pedestal_vm_max_mpa*.5).toFixed(1)}`,Ut.textContent=`${r.summary_kpis.pedestal_vm_max_mpa} MPa`))}function ec(w){let P=document.getElementById("nl-toast");document.getElementById("nl-toast-text").textContent=w,P.style.display="inline-flex"}function mi(){document.getElementById("btn-takt-play").textContent=T.playing?"\u6682\u505C\u8282\u62CD":"\u542F\u52A8\u8282\u62CD"}function ls(){document.getElementById("sl-skid-x").value=T.skidX.toFixed(2),document.getElementById("val-skid-x").textContent=`${T.skidX.toFixed(2)} m`}let nc=["J1 \u5E95\u5EA7\u56DE\u8F6C","J2 \u5927\u81C2\u4FEF\u4EF0","J3 \u5C0F\u81C2\u4FEF\u4EF0","J4 \u8155\u90E8\u81EA\u8F6C","J5 \u8155\u90E8\u6446\u52A8","J6 \u65CB\u676F\u6CD5\u5170"],hs=[[-140,140],[10,130],[-130,85],[-160,160],[-115,115],[-180,180]],ic=document.getElementById("joint-sliders"),E=[];nc.forEach((w,P)=>{let Y=document.createElement("div");Y.innerHTML=`<div class="ce-slider-row"><label>${w}</label><span id="jv-${P}" class="ce-num">0\xB0</span></div><input id="js-${P}" type="range" min="${hs[P][0]}" max="${hs[P][1]}" step="1" value="0"/>`,ic.appendChild(Y);let Z=Y.querySelector("input");Z.addEventListener("input",()=>{T.playing=!1,mi(),Pt[T.activeRobot].q[P]=Number(Z.value)*Vr,Pt[T.activeRobot].manualOffset[P]=0,document.getElementById(`jv-${P}`).textContent=`${Z.value}\xB0`}),E.push(Z)});function B(){let w=Pt[T.activeRobot].q;for(let P=0;P<6;P++){let Y=Math.round(w[P]/Vr);E[P].value=le(Y,hs[P][0],hs[P][1]),document.getElementById(`jv-${P}`).textContent=`${Y}\xB0`}}function X(){document.querySelectorAll(".ce-rpill").forEach(w=>w.classList.toggle("active",Number(w.dataset.robot)===T.activeRobot)),B()}let $=[{id:"r1",name:"01 \xB7 1 \u53F7\u6D82\u88C5\u673A\u68B0\u81C2 (R1 \u8FD1\u524D)",sub:"6-DoF \xB7 \u542B\u539F\u751F\u5E95\u5EA7\u6807\u8BC6",mesh:()=>Pt[0].links.link2,cam:[[-1.8,1.7,2.47],.35,.28,4.4]},{id:"bell1",name:"02 \xB7 -60 kV \u9AD8\u901F\u9759\u7535\u65CB\u676F",sub:"35,000 RPM \xB7 \xD865 mm",mesh:()=>Pt[0].links.bell,cam:[[-1.45,2.15,1.35],.45,.22,2.6]},{id:"biw",name:"03 \xB7 \u767D\u8F66\u8EAB BIW \u4E0E\u53CC\u8F68\u6ED1\u6A47",sub:"4.52\xD71.88 m \xB7 \u63A5\u5730 0 V",mesh:()=>q,cam:[[T.skidX,1.65,0],.65,.34,7.6]},{id:"plenum",name:"04 \xB7 \u9876\u68DA\u9759\u538B\u5BA4\u4E0E \u25C6 CANTUS \u4E3B\u6881",sub:"0.35 m/s HEPA \u5C42\u6D41",mesh:()=>null,cam:[[.245,4.29,1.345],0,.06,4.8]},{id:"r2",name:"05 \xB7 2 \u53F7\u4E2D\u6BB5\u6D82\u88C5\u673A\u68B0\u81C2 (R2)",sub:"\u5C4B\u9876\u4E0E\u4FA7\u56F4\u91CD\u53E0\u642D\u63A5",mesh:()=>Pt[1].links.link2,cam:[[.26,1.75,2.47],.12,.3,5.2]},{id:"r4",name:"06 \xB7 \u8FDC\u4FA7\u4E09\u673A\u534F\u540C\u81C2\u7EC4 (R4-R6)",sub:"180\xB0 \u9519\u76F8\u9632\u5E72\u6D89",mesh:()=>Pt[3].links.link2,cam:[[.26,1.85,-2.39],-2.6,.35,8.2]},{id:"carrier",name:"07 \xB7 300 V \u7535\u6CF3\u69FD\u4E0E\u7FFB\u8F6C\u540A\u5177",sub:"18 \xB5m \u9634\u6781\u7535\u6CF3\u5E95\u6F06",mesh:()=>V.children[0],cam:[[-11.4,1.25,0],.68,.42,9.5]},{id:"plc",name:"08 \xB7 ATEX Zone 1 \u9632\u7206 PLC \u63A7\u5236\u67DC",sub:"\u56DB\u5C42 Ex d ib \u9AD8\u538B\u76D1\u63A7",mesh:()=>A.group.children[0],cam:[[-4.35,1.25,2.65],.35,.22,3.8]}],z=document.getElementById("part-list");$.forEach(w=>{let P=document.createElement("button");P.type="button",P.className="ce-part-item",P.innerHTML=`<span>${w.name}</span><span class="sub">${w.sub}</span>`,P.addEventListener("click",()=>{document.querySelectorAll(".ce-part-item").forEach(Z=>Z.classList.remove("active")),P.classList.add("active");let Y=w.mesh();st(Y,w.name),Bt(w.cam[0],w.cam[1],w.cam[2],w.cam[3])}),z.appendChild(P)});let tt=r.summary_kpis,gt=[["6 \u673A BVH \u9632\u5E72\u6D89\u5BA1\u8BA1",`${tt.clash_count} \u4E92\u7A7F \xB7 \u673A\u95F4 ${tt.min_inter_robot_clearance_mm} mm`],["-60 kV \u4E0A\u6F06\u4F20\u9012\u6548\u7387 TE",`${tt.transfer_efficiency_pct}% (\u2265 82.0%)`],["BIW \u5747\u819C\u539A\u5EA6 / \u5747\u5300\u6027 CV",`${tt.dft_mean_um} \xB5m \xB7 CV ${tt.dft_cv_pct}% (\u2264 6.5%)`],["0.35 m/s \u4E0B\u5439\u5CF0\u503C VOC",`${tt.voc_peak_lel_pct}% LEL (\u2264 12% \u76EE\u6807)`],["\u55B7\u623F\u4E0E\u6C34\u65CB\u6D17\u6DA4\u603B\u538B\u964D",`${tt.booth_dp_pa} Pa \xB7 \u98CE\u673A ${tt.fan_power_kw} kW`],["CalculiX \u5E95\u5EA7\u6700\u5927\u5E94\u529B / SF",`${tt.pedestal_vm_max_mpa} MPa \xB7 SF ${tt.pedestal_sf_yield}`],["\u65CB\u676F\u7AEF\u521A\u5EA6\u504F\u5DEE / \u4E00\u9636\u6A21\u6001",`${tt.pedestal_bell_tip_err_mm} mm (\u2264 0.10) \xB7 ${tt.pedestal_f1_hz} Hz`],["4\xD7M20 10.9 \u7EA7\u5730\u811A\u87BA\u6813 SF",`${tt.anchor_bolt_sf} (\u2265 3.0)`]];document.getElementById("sim-metrics-table").innerHTML=gt.map(([w,P])=>`<div class="ce-sim-row"><span>${w}</span><strong class="ce-num">${P}</strong></div>`).join(""),document.getElementById("sim-drift").textContent=`${Number(tt.independent_rerun_max_dev_pct).toFixed(3)}%`,document.getElementById("bvh-r2r").textContent=`${tt.min_inter_robot_clearance_mm} mm`;function wt(w=""){let P=w.trim().toLowerCase(),Y=o.bom.items.filter(Z=>!P||`${Z.code} ${Z.sub} ${Z.name} ${Z.mat} ${Z.process}`.toLowerCase().includes(P));document.getElementById("bom-table").innerHTML=Y.map(Z=>`<div class="ce-bom-row"><div><strong>${Z.code} \xB7 ${Z.name}</strong><div class="bsub">${Z.mat} \xB7 ${Z.process}</div></div><div class="ce-num" style="text-align:right"><strong>${Z.total_kg} kg</strong><div class="bsub">\xD7${Z.qty}</div></div></div>`).join("")+`<div class="ce-bom-row" style="border-color:var(--ce-accent-border)"><div><strong>\u5168\u7EBF\u603B\u8D28\u91CF (${o.bom.item_count} \u9879)</strong><div class="bsub">100% \u8D28\u91CF\u5BF9\u8D26\u6B8B\u5DEE ${o.bom.reconciliation_residual_kg} kg</div></div><strong class="ce-num">${o.bom.total_mass_kg} kg</strong></div>`}wt(),document.getElementById("bom-filter").addEventListener("input",w=>wt(w.target.value)),document.getElementById("dl-list").innerHTML=(o.downloads||[]).map(w=>`<a class="ce-dl-item" href="./${w.href}" download="${w.filename}"><div class="ce-dl-head"><span>${w.title}</span><span class="ce-dl-badge">${w.badge}</span></div><div class="ce-dl-meta"><span>${w.desc}</span><span class="ce-num">${w.size_human}</span></div></a>`).join(""),document.querySelectorAll(".ce-mode-btn").forEach(w=>w.addEventListener("click",()=>fi(w.dataset.mode))),document.querySelectorAll(".ce-tab").forEach(w=>w.addEventListener("click",()=>{document.querySelectorAll(".ce-tab").forEach(P=>{P.classList.toggle("active",P===w),P.setAttribute("aria-selected",String(P===w))}),document.querySelectorAll(".ce-pane").forEach(P=>P.classList.toggle("active",P.dataset.pane===w.dataset.tab))})),s.addEventListener("click",()=>{let w=n.classList.toggle("collapsed");s.setAttribute("aria-expanded",String(!w)),document.documentElement.style.setProperty("--ce-drawer-offset",w||window.innerWidth<=820?"0px":"176px")}),document.getElementById("btn-takt-play").addEventListener("click",()=>{T.playing=!T.playing,mi()}),document.getElementById("btn-r1-service").addEventListener("click",()=>Jt("\u6682\u505C\u5E76\u62AC\u8D77 1 \u53F7\u81C2\u68C0\u4FEE\u65CB\u676F")),document.getElementById("btn-skid-step").addEventListener("click",()=>Jt("\u6ED1\u6A47\u6B65\u8FDB\u81F3\u4E0B\u5DE5\u4F4D")),document.getElementById("sl-skid-x").addEventListener("input",w=>{T.skidX=Number(w.target.value),document.getElementById("val-skid-x").textContent=`${T.skidX.toFixed(2)} m`}),document.querySelectorAll(".ce-rpill").forEach(w=>w.addEventListener("click",()=>{T.activeRobot=Number(w.dataset.robot),X()})),document.getElementById("chk-avatar").addEventListener("change",w=>{T.avatarOn=w.target.checked,Wt.visible=T.avatarOn,document.querySelector('.ce-mode-btn[data-mode="avatar"]').classList.toggle("active",T.avatarOn)}),document.getElementById("chk-bvh-box").addEventListener("change",w=>{T.bvhOn=w.target.checked,Ee.visible=T.bvhOn}),document.getElementById("sl-explode").addEventListener("input",w=>{let P=Number(w.target.value);T.explode=P/100,document.getElementById("val-explode").textContent=`${P}%`}),document.querySelectorAll("[data-sec-axis]").forEach(w=>w.addEventListener("click",()=>{T.sectionAxis=w.dataset.secAxis,T.sectionActive=!0,document.querySelectorAll("[data-sec-axis]").forEach(P=>P.classList.toggle("active",P===w)),Ot()})),document.getElementById("sl-section").addEventListener("input",w=>{let P=Number(w.target.value);T.sectionPos=P/100,T.sectionActive=!0,document.getElementById("val-section").textContent=`${P}%`,Ot()}),document.querySelectorAll("#field-btns button").forEach(w=>w.addEventListener("click",()=>pi(w.dataset.field)));let _t=[["p-vline","pv-vline","vLine",w=>`${w.toFixed(2)} m/min`],["p-hv","pv-hv","hv",w=>`${w.toFixed(1)} kV`],["p-rpm","pv-rpm","rpm",w=>`${Math.round(w).toLocaleString()} RPM`],["p-vair","pv-vair","vAir",w=>`${w.toFixed(2)} m/s`],["p-dist","pv-dist","standoff",w=>`${Math.round(w)} mm`]];function Ft(){for(let[w,P,Y,Z]of _t)document.getElementById(w).value=String(T.params[Y]),document.getElementById(P).textContent=Z(T.params[Y]);dt()}for(let[w,P,Y,Z]of _t)document.getElementById(w).addEventListener("input",ct=>{T.params[Y]=Number(ct.target.value),document.getElementById(P).textContent=Z(T.params[Y]),dt()});document.getElementById("btn-param-reset").addEventListener("click",()=>{T.params={...ft},Ft()}),document.getElementById("sl-asm").addEventListener("input",w=>{T.asmStep=Number(w.target.value);let P=o.assembly_steps[T.asmStep-1];document.getElementById("val-asm").textContent=`${T.asmStep}/5 ${T.asmStep===5?"\u5B8C\u5DE5":"\u88C5\u914D\u4E2D"}`,document.getElementById("asm-note").textContent=P?`\u6B65\u9AA4 ${P.step}\uFF1A${P.name}\uFF08${P.note}\uFF09`:""}),document.getElementById("sl-slice").addEventListener("input",w=>{T.slicePct=Number(w.target.value),document.getElementById("val-slice").textContent=`${T.slicePct}%`,T.slicePct<100?(T.sectionAxis="y",T.sectionPos=T.slicePct/100,T.sectionActive=!0):T.mode!=="section"&&(T.sectionActive=!1),Ot()}),document.getElementById("btn-cnc-preview").addEventListener("click",w=>{T.cncOn=!T.cncOn,Et.visible=T.cncOn,w.currentTarget.classList.toggle("active",T.cncOn),T.cncOn&&Bt([-1.808,.85,2.47],.48,.45,2.6)});function kt(){T.playing=!0,mi(),T.skidX=.26,ls(),T.explode=0,document.getElementById("sl-explode").value="0",document.getElementById("val-explode").textContent="0%",T.sectionActive=!1,Ot(),T.avatarOn=!1,Wt.visible=!1,document.getElementById("chk-avatar").checked=!1,T.bvhOn=!1,Ee.visible=!1,document.getElementById("chk-bvh-box").checked=!1,document.querySelector('.ce-mode-btn[data-mode="avatar"]').classList.remove("active"),T.cncOn=!1,Et.visible=!1,T.asmStep=5,document.getElementById("sl-asm").value="5",document.getElementById("val-asm").textContent="5/5 \u5B8C\u5DE5",T.slicePct=100,document.getElementById("sl-slice").value="100",document.getElementById("val-slice").textContent="100%",Pt.forEach(w=>{w.serviceRaised=!1,w.manualOffset=[0,0,0,0,0,0]}),T.params={...ft},Ft(),pi("none"),fi("orbit"),st(null),T.roll=0,Bt([.25,1.85,.1],.62,.34,13.8)}document.getElementById("btn-reset").addEventListener("click",kt);function xt(w={}){if(!w||typeof w!="object")return{ok:!1,message:"\u7A7A\u6307\u4EE4\u5BF9\u8C61"};if(w.action==="reset")return kt(),{ok:!0,message:"\u5DF2\u6062\u590D\u9ED8\u8BA4\u516D\u673A\u540C\u6B65\u55B7\u6D82\u72B6\u6001\u4E0E\u76F8\u673A\u89C6\u89D2"};if(w.action==="sync_paint")return Pt.forEach(P=>{P.serviceRaised=!1}),T.explode=0,document.getElementById("sl-explode").value="0",document.getElementById("val-explode").textContent="0%",T.skidX=.26,ls(),T.playing=!0,mi(),Bt([.25,1.85,.1],.58,.32,11.8),{ok:!0,message:`\u5DF2\u542F\u52A8\u516D\u673A\u540C\u6B65\u9762\u6F06\u8282\u62CD\uFF0860.0 JPH \xB7 ${T.params.hv} kV \xB7 ${T.params.rpm} RPM\uFF09`};if(w.action==="service_r1")return T.playing=!1,mi(),T.activeRobot=0,Pt[0].serviceRaised=!0,Pt[0].q=[.18,1.72,.36,0,-.45,0],X(),st(Pt[0].links.bell,"1 \u53F7\u81C2\u68C0\u4FEE\u4F4D \xB7 \xD865 mm \u65CB\u676F"),Bt([-1.65,2.25,2.25],.38,.24,4.6),{ok:!0,message:"\u5DF2\u6682\u505C\u4EA7\u7EBF\u8282\u62CD\u5E76\u62AC\u8D77 1 \u53F7\u81C2\uFF08R1\uFF09\u81F3\u65CB\u676F\u68C0\u4FEE\u9AD8\u4F4D"};if(w.action==="skid_step"){let P=typeof w.delta_m=="number"?w.delta_m:3.2;return T.skidX=le(T.skidX+P,-5.4,9.6),T.skidX>=9.4&&P>0&&(T.skidX=-4.2),ls(),st(q,`\u767D\u8F66\u8EAB\u6ED1\u6A47\u5DF2\u6B65\u8FDB \xB7 X=${T.skidX.toFixed(2)} m`),Bt([T.skidX,1.7,0],.56,.34,10.5),{ok:!0,message:`\u53CC\u8F68\u6ED1\u6A47\u5DF2\u6B65\u8FDB\u81F3 X = ${T.skidX.toFixed(2)} m\uFF08\u4E0E\u624B\u52A8\u62D6\u62FD\u53CC\u5411\u540C\u6B65\uFF09`}}if(w.action==="explode"){let P=le(Number(w.percent??40),0,100);return fi("explode"),T.explode=P/100,document.getElementById("sl-explode").value=String(P),document.getElementById("val-explode").textContent=`${P}%`,Bt([.25,2.2,0],.66,.36,15.2),{ok:!0,message:`\u5DF2\u5C55\u5F00\u4EA7\u7EBF\u4E09\u7EF4\u7206\u70B8\u62C6\u89E3\u81F3 ${P}%`}}if(w.action==="field"){let P=w.field||"dft";return pi(P),{ok:!0,message:`\u5DF2\u5207\u6362\u4E09\u7EF4\u7269\u7406\u573A\uFF1A${{dft:"BIW \u6F06\u819C\u5E72\u819C\u539A\u5EA6\u4E91\u56FE (DFT \xB5m)",cfd:"0.35 m/s \u4E0B\u5439\u5C42\u6D41\u4E0E VOC \u6D53\u5EA6\u4E91\u56FE",es:"-60 kV \u9759\u7535\u65CB\u676F\u96FE\u5316\u573A",fea:"CalculiX \u5E95\u5EA7\u7ED3\u6784\u5E94\u529B\u4E91\u56FE",none:"\u9ED8\u8BA4 PBR \u6750\u8D28"}[P]||P}`}}return w.action==="section"?(T.sectionAxis=w.axis||"x",T.sectionPos=le((w.percent??52)/100,0,1),fi("section"),document.querySelectorAll("[data-sec-axis]").forEach(P=>P.classList.toggle("active",P.dataset.secAxis===T.sectionAxis)),document.getElementById("sl-section").value=String(Math.round(T.sectionPos*100)),document.getElementById("val-section").textContent=`${Math.round(T.sectionPos*100)}%`,Ot(),{ok:!0,message:`\u5DF2\u5F00\u542F ${T.sectionAxis.toUpperCase()} \u8F74\u5B9E\u65F6\u5256\u5207\uFF08\u4F4D\u7F6E ${Math.round(T.sectionPos*100)}%\uFF09`}):w.action==="avatar"?(T.avatarOn=w.on!==void 0?!!w.on:!T.avatarOn,Wt.visible=T.avatarOn,document.getElementById("chk-avatar").checked=T.avatarOn,document.querySelector('.ce-mode-btn[data-mode="avatar"]').classList.toggle("active",T.avatarOn),{ok:!0,message:T.avatarOn?"\u5DF2\u663E\u793A\u516D\u673A\u8FD0\u52A8\u5B66\u9AA8\u67B6 Avatar \u7EBF\u67B6":"\u5DF2\u9690\u85CF\u9AA8\u67B6\u7EBF\u67B6"}):w.action==="set_param"&&w.key in T.params?(T.params[w.key]=Number(w.value),Ft(),{ok:!0,message:`\u5DF2\u66F4\u65B0\u5DE5\u827A\u53C2\u6570 ${w.key} = ${w.value} \u5E76\u8054\u52A8\u91CD\u7B97\u819C\u539A\u4E0E\u80FD\u8017`}):{ok:!1,message:"\u672A\u8BC6\u522B\u7684\u63A7\u5236\u4FE1\u53F7"}}function Jt(w){let P=String(w||"").trim();if(!P)return{ok:!1,message:"\u8BF7\u8F93\u5165\u4E2D\u6587\u64CD\u63A7\u6307\u4EE4"};let Y;if(/重置|恢复默认|复位|还原/.test(P))Y=xt({action:"reset"});else if(/同步|面漆节拍|启动.*喷涂|开始喷涂|恢复节拍/.test(P))Y=xt({action:"sync_paint"});else if(/1\s*号|一号|检修|抬起.*旋杯|维护/.test(P))Y=xt({action:"service_r1"});else if(/滑橇|步进|下工位|输送.*前进|前进|后退/.test(P)){let Z=P.match(/(-?\d+(?:\.\d+)?)\s*(?:m|米)/i),ct=/后退|倒退/.test(P)?-1:1,vt=Z?ct*parseFloat(Z[1]):ct*3.2;Y=xt({action:"skid_step",delta_m:vt})}else if(/爆炸|拆解/.test(P)){let Z=P.match(/(\d+(?:\.\d+)?)\s*%?/),ct=Z?parseFloat(Z[1]):40;Y=xt({action:"explode",percent:ct})}else if(/VOC|层流|气流|风速云图|CFD/i.test(P))Y=xt({action:"field",field:"cfd"});else if(/漆膜|膜厚|DFT/i.test(P))Y=xt({action:"field",field:"dft"});else if(/静电|雾化场|电场/.test(P))Y=xt({action:"field",field:"es"});else if(/应力|底座|FEA/i.test(P))Y=xt({action:"field",field:"fea"});else if(/关闭云图|默认材质|PBR/i.test(P))Y=xt({action:"field",field:"none"});else if(/剖切|剖面|切开/.test(P)){let Z=/y|水平|顶/i.test(P)?"y":/z|纵/i.test(P)?"z":"x",ct=P.match(/(\d+)/);Y=xt({action:"section",axis:Z,percent:ct?Number(ct[1]):52})}else if(/骨架|avatar|线架/i.test(P))Y=xt({action:"avatar",on:!/关闭|隐藏/.test(P)});else if(/电压|kV/i.test(P)){let Z=P.match(/(-?\d+(?:\.\d+)?)/);Z&&(Y=xt({action:"set_param",key:"hv",value:le(-Math.abs(parseFloat(Z[1])),-90,-30)}))}else if(/转速|RPM/i.test(P)){let Z=P.match(/(\d+)/);Z&&(Y=xt({action:"set_param",key:"rpm",value:le(Number(Z[1]),2e4,5e4)}))}return Y||(Y={ok:!1,message:`\u672A\u5339\u914D\u6307\u4EE4\u300C${P}\u300D\uFF0C\u53EF\u5C1D\u8BD5\uFF1A\u542F\u52A8\u516D\u673A\u540C\u6B65\u9762\u6F06\u8282\u62CD / \u6682\u505C\u5E76\u62AC\u8D771\u53F7\u81C2\u68C0\u4FEE\u65CB\u676F / \u6ED1\u6A47\u6B65\u8FDB\u81F3\u4E0B\u5DE5\u4F4D / \u5C55\u5F00\u4EA7\u7EBF\u7206\u70B840% / \u5207\u6362\u6F06\u819C\u539A\u5EA6\u4E91\u56FE`}),ec(Y.message),Y}document.getElementById("nl-form").addEventListener("submit",w=>{w.preventDefault();let P=document.getElementById("nl-input");Jt(P.value),P.value=""}),document.querySelectorAll(".ce-chip").forEach(w=>w.addEventListener("click",()=>Jt(w.dataset.nl))),document.getElementById("nl-toast-close").addEventListener("click",()=>{document.getElementById("nl-toast").style.display="none"});function re(){let w=t.clientWidth||window.innerWidth,P=t.clientHeight||window.innerHeight-48;l.aspect=w/Math.max(P,1),l.updateProjectionMatrix(),a.setSize(w,P,!1),window.innerWidth<=820?document.documentElement.style.setProperty("--ce-drawer-offset","0px"):document.documentElement.style.setProperty("--ce-drawer-offset",n.classList.contains("collapsed")?"0px":"176px")}window.addEventListener("resize",re),re(),dt(),X(),Q(0),Tt(),document.getElementById("loading-overlay").style.display="none";let ye=performance.now();function pe(w){if(requestAnimationFrame(pe),document.hidden){ye=w;return}let P=Math.min(.05,(w-ye)*.001);ye=w,Q(P),Tt(),fe(),a.render(c,l)}requestAnimationFrame(pe),window.CANTUS_ENG={execNaturalLanguage:Jt,applyControlSignal:xt,setMode:fi,getLiveState(){return{mode:T.mode,playing:T.playing,skidX:+T.skidX.toFixed(3),explodePct:Math.round(T.explode*100),sectionActive:T.sectionActive,sectionAxis:T.sectionAxis,sectionPct:Math.round(T.sectionPos*100),avatarOn:T.avatarOn,bvhOn:T.bvhOn,field:T.field,activeRobot:T.activeRobot,r1ServiceRaised:Pt[0].serviceRaised,r1JointsDeg:Pt[0].q.map((w,P)=>Math.round((w+Pt[0].manualOffset[P])/Vr)),params:{...T.params},kpis:{...T.kpis},nativeBrand:window.__CANTUS_NATIVE_BRAND===!0}}},window.__PAINT31_ENG={ready:!0,setField:pi,setCoverMode(w){document.body.classList.toggle("cover-capture",!!w),re()},setView(w){T.fly=null,w==="hero"?(T.target.set(.25,1.95,.15),T.psi=.54,T.theta=.28,T.dist=12.2):w==="bell"?(T.target.set(-.95,2.15,.95),T.psi=.42,T.theta=.22,T.dist=4.2):w==="section_cfd"&&(pi("cfd"),T.sectionAxis="x",T.sectionPos=.56,T.sectionActive=!0,Ot(),T.target.set(.25,2.05,0),T.psi=.98,T.theta=.24,T.dist=10.6),Q(0),Tt(),a.render(c,l)},focusBrand(w="plenum",P=0){T.fly=null,T.explode=0,T.sectionActive=!1,Ot();let Y=l.aspect<1?1.88:1;w==="r1"?(T.target.copy(ae.brandAnchorWorld),T.psi=P*Vr,T.theta=.14,T.dist=1.38*(l.aspect<1?2.28:1)):(T.target.copy(_.brandAnchorWorld),T.psi=P*Vr,T.theta=.06,T.dist=3.25*Y),Q(0),Tt(),a.render(c,l)},projectPart(w){let P=null;if(w==="car_hood"){let qt=new N(T.skidX+1.52,1.56,.35).clone().project(l),Mt=i.getBoundingClientRect();return{x:Mt.left+(qt.x*.5+.5)*Mt.width,y:Mt.top+(-qt.y*.5+.5)*Mt.height,inView:qt.z>-1&&qt.z<1}}if(w==="car"?P=q:w==="R1_link3"?P=Pt[0].links.link3:w==="R2_link3"&&(P=Pt[1].links.link3),!P)return null;let ct=new Nn().setFromObject(P).getCenter(new N).clone().project(l),vt=i.getBoundingClientRect();return{x:vt.left+(ct.x*.5+.5)*vt.width,y:vt.top+(-ct.y*.5+.5)*vt.height,inView:ct.z>-1&&ct.z<1}},getBrandAudit(){return{nativeFlag:window.__CANTUS_NATIVE_BRAND===!0,plenumBrand:{name:"cantus_native_plenum_beam",pos:_.brandAnchorWorld.toArray(),raycastDisabled:!0},r1PlinthBrand:{name:"cantus_native_r1_plinth",pos:ae.brandAnchorWorld.toArray(),raycastDisabled:!0}}}}}n_().catch(i=>{console.error(i);let t=document.getElementById("loading-overlay");t&&(t.textContent="\u52A0\u8F7D\u5931\u8D25\uFF1A"+i.message)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
