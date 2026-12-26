(()=>{var Wi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$u=0,Yc=1,Yu=2;var Zc=1,Zu=2,oi=3,yi=0,yn=1,Ft=2,Ti=0,vi=1,ai=2,Kc=3,jc=4,Ku=5,Oi=100,ju=101,Ju=102,Qu=103,ed=104,td=200,nd=201,id=202,sd=203,ya=204,va=205,rd=206,od=207,ad=208,ld=209,cd=210,hd=211,ud=212,dd=213,fd=214,Ya=0,Za=1,Ka=2,ps=3,ja=4,Ja=5,Qa=6,el=7,Jc=0,pd=1,md=2,Ai=0,_d=1,gd=2,xd=3,tl=4,yd=5,vd=6,bd=7;var Qc=300,Ss=301,ws=302,mr=303,nl=304,Mo=306,er=1e3,ki=1001,ba=1002,An=1003,Md=1004;var So=1005;var Kn=1006,il=1007;var qi=1008,eh=1008,ei=1009,th=1010,nh=1011,_r=1012,sl=1013,$i=1014,li=1015,Ei=1016,rl=1017,ol=1018,gr=1020,ih=35902,sh=35899,rh=1021,oh=1022,En=1023,tr=1026,xr=1027,ah=1028,al=1029,lh=1030,ll=1031;var cl=1033,wo=33776,To=33777,Ao=33778,Eo=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,_l=37496,gl=37808,xl=37809,yl=37810,vl=37811,bl=37812,Ml=37813,Sl=37814,wl=37815,Tl=37816,Al=37817,El=37818,Cl=37819,Rl=37820,Pl=37821,Il=36492,Ll=36494,Dl=36495,Fl=36283,Nl=36284,Ul=36285,kl=36286;var Wr=2300,Ma=2301,xa=2302,Nc=2400,Uc=2401,kc=2402;var Sd=3200,wd=3201;var ch=0,Td=1,Ci="",nn="srgb",ms="srgb-linear",Xr="linear",vt="srgb";var ds=7680;var Oc=519,Ad=512,Ed=513,Cd=514,hh=515,Rd=516,Pd=517,Id=518,Ld=519,Bc=35044;var uh="300 es",Zn=2e3,qr=2001;var si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mu=1234567,Js=Math.PI/180,nr=180/Math.PI;function Ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function dh(i,e){return(i%e+e)%e}function Xp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qp(i,e,t){return i!==e?(t-i)/(e-i):0}function Vr(i,e,t){return(1-t)*i+t*e}function $p(i,e,t,n){return Vr(i,e,1-Math.exp(-t*n))}function Yp(i,e=1){return e-Math.abs(dh(i,e*2)-e)}function Zp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Kp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jp(i,e){return i+Math.random()*(e-i)}function Qp(i){return i*(.5-Math.random())}function em(i){i!==void 0&&(mu=i);let e=mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tm(i){return i*Js}function nm(i){return i*nr}function im(i){return(i&i-1)===0&&i!==0}function sm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function om(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function js(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var fh={DEG2RAD:Js,RAD2DEG:nr,generateUUID:Ts,clamp:it,euclideanModulo:dh,mapLinear:Xp,inverseLerp:qp,lerp:Vr,damp:$p,pingpong:Yp,smoothstep:Zp,smootherstep:Kp,randInt:jp,randFloat:Jp,randFloatSpread:Qp,seededRandom:em,degToRad:tm,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:rm,setQuaternionFromProperEuler:om,normalize:mn,denormalize:js},Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=g;return}if(u!==g||l!==d||c!==f||h!==p){let _=1-a,m=l*d+c*f+h*p+u*g,w=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let T=Math.sqrt(y),v=Math.atan2(T,m*w);_=Math.sin(_*v)/T,a=Math.sin(a*v)/T}let x=a*w;if(l=l*_+d*x,c=c*_+f*x,h=h*_+p*x,u=u*_+g*x,_===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lc.copy(this).projectOnVector(e),this.sub(lc)}reflect(e){return this.sub(lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new D,_u=new Vn,st=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],g=s[0],_=s[3],m=s[6],w=s[1],y=s[4],x=s[7],T=s[2],v=s[5],E=s[8];return r[0]=o*g+a*w+l*T,r[3]=o*_+a*y+l*v,r[6]=o*m+a*x+l*E,r[1]=c*g+h*w+u*T,r[4]=c*_+h*y+u*v,r[7]=c*m+h*x+u*E,r[2]=d*g+f*w+p*T,r[5]=d*_+f*y+p*v,r[8]=d*m+f*x+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=d*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(cc.makeScale(e,t)),this}rotate(e){return this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cc=new st;function ph(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dd(){let i=$r("canvas");return i.style.display="block",i}var gu={};function ir(i){i in gu||(gu[i]=!0,console.warn(i))}function Fd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:e,whitePoint:n,transfer:Xr,toXYZ:xu,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:xu,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var ft=am();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,Sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bs===void 0&&(Bs=$r("canvas")),Bs.width=e.width,Bs.height=e.height;let s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lm=0,sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hc(s[o].image)):r.push(hc(s[o]))}else r=hc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cm=0,uc=new D,_n=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ki,s=ki,r=Kn,o=qi,a=En,l=ei,c=i.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Ts(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Qc;_n.DEFAULT_ANISOTROPY=1;var Ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],g=l[2],_=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(p-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(p+_)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(f+1)/2,T=(m+1)/2,v=(h+d)/4,E=(u+g)/4,C=(p+_)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=v/n,r=E/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=C/r),this.set(n,s,r,t),this}let w=Math.sqrt((_-p)*(_-p)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(_-p)/w,this.y=(u-g)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wa=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new _n(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends wa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yr=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),Xo.subVectors(this.max,Nr),zs.subVectors(e.a,Nr),Vs.subVectors(e.b,Nr),Gs.subVectors(e.c,Nr),Ii.subVectors(Vs,zs),Li.subVectors(Gs,Vs),ls.subVectors(zs,Gs);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-ls.z,ls.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,ls.z,0,-ls.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-ls.y,ls.x,0];return!dc(t,zs,Vs,Gs,Xo)||(t=[1,0,0,0,1,0,0,0,1],!dc(t,zs,Vs,Gs,Xo))?!1:(qo.crossVectors(Ii,Li),t=[qo.x,qo.y,qo.z],dc(t,zs,Vs,Gs,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new D,new D,new D,new D,new D,new D,new D,new D],qn=new D,Wo=new Hn,zs=new D,Vs=new D,Gs=new D,Ii=new D,Li=new D,ls=new D,Nr=new D,Xo=new D,qo=new D,cs=new D;function dc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hm=new Hn,Ur=new D,fc=new D,Bi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);let t=Ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(fc)),this.expandByPoint(Ur.copy(e.center).sub(fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},di=new D,pc=new D,$o=new D,Di=new D,mc=new D,Yo=new D,_c=new D,bi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){pc.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(pc);let r=e.distanceTo(t)*.5,o=-this.direction.dot($o),a=Di.dot(this.direction),l=-Di.dot($o),c=Di.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pc).addScaledVector($o,d),f}intersectSphere(e,t){di.subVectors(e.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,r){mc.subVectors(t,e),Yo.subVectors(n,e),_c.crossVectors(mc,Yo);let o=this.direction.dot(_c),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,e);let l=a*this.direction.dot(Yo.crossVectors(Di,Yo));if(l<0)return null;let c=a*this.direction.dot(mc.cross(Di));if(c<0||l+c>o)return null;let h=-a*Di.dot(_c);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,p,g,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,g,_)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,g,_){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=g,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,g=c*u;t[0]=d+g*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,g=c*u;t[0]=d-g*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,g=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=g-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(um,e,dm)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Fi.crossVectors(n,Ln),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Fi.crossVectors(n,Ln)),Fi.normalize(),Zo.crossVectors(Ln,Fi),s[0]=Fi.x,s[4]=Zo.x,s[8]=Ln.x,s[1]=Fi.y,s[5]=Zo.y,s[9]=Ln.y,s[2]=Fi.z,s[6]=Zo.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],g=n[6],_=n[10],m=n[14],w=n[3],y=n[7],x=n[11],T=n[15],v=s[0],E=s[4],C=s[8],S=s[12],M=s[1],P=s[5],F=s[9],z=s[13],N=s[2],B=s[6],O=s[10],q=s[14],V=s[3],ie=s[7],ae=s[11],re=s[15];return r[0]=o*v+a*M+l*N+c*V,r[4]=o*E+a*P+l*B+c*ie,r[8]=o*C+a*F+l*O+c*ae,r[12]=o*S+a*z+l*q+c*re,r[1]=h*v+u*M+d*N+f*V,r[5]=h*E+u*P+d*B+f*ie,r[9]=h*C+u*F+d*O+f*ae,r[13]=h*S+u*z+d*q+f*re,r[2]=p*v+g*M+_*N+m*V,r[6]=p*E+g*P+_*B+m*ie,r[10]=p*C+g*F+_*O+m*ae,r[14]=p*S+g*z+_*q+m*re,r[3]=w*v+y*M+x*N+T*V,r[7]=w*E+y*P+x*B+T*ie,r[11]=w*C+y*F+x*O+T*ae,r[15]=w*S+y*z+x*q+T*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],g=e[7],_=e[11],m=e[15];return p*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+g*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+_*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],g=e[13],_=e[14],m=e[15],w=u*_*c-g*d*c+g*l*f-a*_*f-u*l*m+a*d*m,y=p*d*c-h*_*c-p*l*f+o*_*f+h*l*m-o*d*m,x=h*g*c-p*u*c+p*a*f-o*g*f-h*a*m+o*u*m,T=p*u*l-h*g*l-p*a*d+o*g*d+h*a*_-o*u*_,v=t*w+n*y+s*x+r*T;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/v;return e[0]=w*E,e[1]=(g*d*r-u*_*r-g*s*f+n*_*f+u*s*m-n*d*m)*E,e[2]=(a*_*r-g*l*r+g*s*c-n*_*c-a*s*m+n*l*m)*E,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*E,e[4]=y*E,e[5]=(h*_*r-p*d*r+p*s*f-t*_*f-h*s*m+t*d*m)*E,e[6]=(p*l*r-o*_*r-p*s*c+t*_*c+o*s*m-t*l*m)*E,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*E,e[8]=x*E,e[9]=(p*u*r-h*g*r-p*n*f+t*g*f+h*n*m-t*u*m)*E,e[10]=(o*g*r-p*a*r+p*n*c-t*g*c-o*n*m+t*a*m)*E,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*E,e[12]=T*E,e[13]=(h*g*s-p*u*s+p*n*d-t*g*d-h*n*_+t*u*_)*E,e[14]=(p*a*s-o*g*s-p*n*l+t*g*l+o*n*_-t*a*_)*E,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,g=o*h,_=o*u,m=a*u,w=l*c,y=l*h,x=l*u,T=n.x,v=n.y,E=n.z;return s[0]=(1-(g+m))*T,s[1]=(f+x)*T,s[2]=(p-y)*T,s[3]=0,s[4]=(f-x)*v,s[5]=(1-(d+m))*v,s[6]=(_+w)*v,s[7]=0,s[8]=(p+y)*E,s[9]=(_-w)*E,s[10]=(1-(d+g))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);let c=1/r,h=1/o,u=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Zn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===Zn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===qr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Zn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===Zn)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===qr)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new D,$n=new bt,um=new D(0,0,0),dm=new D(1,1,1),Fi=new D,Zo=new D,Ln=new D,vu=new bt,bu=new Vn,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bu.setFromEuler(this),this.setFromQuaternion(bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fm=0,Mu=new D,Ws=new Vn,fi=new bt,Ko=new D,kr=new D,pm=new D,mm=new Vn,Su=new D(1,0,0),wu=new D(0,1,0),Tu=new D(0,0,1),Au={type:"added"},_m={type:"removed"},Xs={type:"childadded",child:null},gc={type:"childremoved",child:null},Kt=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new jn,n=new Vn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new st}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Su,e)}rotateY(e){return this.rotateOnAxis(wu,e)}rotateZ(e){return this.rotateOnAxis(Tu,e)}translateOnAxis(e,t){return Mu.copy(e).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Su,e)}translateY(e){return this.translateOnAxis(wu,e)}translateZ(e){return this.translateOnAxis(Tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ko.copy(e):Ko.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(kr,Ko,this.up):fi.lookAt(Ko,kr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(fi),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Au),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_m),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Au),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Kt.DEFAULT_UP=new D(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new D,pi=new D,xc=new D,mi=new D,qs=new D,$s=new D,Eu=new D,yc=new D,vc=new D,bc=new D,Mc=new Ot,Sc=new Ot,wc=new Ot,_i=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),pi.subVectors(n,t),xc.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(pi),l=Yn.dot(xc),c=pi.dot(pi),h=pi.dot(xc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Mc.setScalar(0),Sc.setScalar(0),wc.setScalar(0),Mc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),wc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mc,r.x),o.addScaledVector(Sc,r.y),o.addScaledVector(wc,r.z),o}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),pi.subVectors(e,t),Yn.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Yn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),$s.subVectors(r,n),yc.subVectors(e,n);let l=qs.dot(yc),c=$s.dot(yc);if(l<=0&&c<=0)return t.copy(n);vc.subVectors(e,s);let h=qs.dot(vc),u=$s.dot(vc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(qs,o);bc.subVectors(e,r);let f=qs.dot(bc),p=$s.dot(bc);if(p>=0&&f<=p)return t.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector($s,a);let _=h*p-f*u;if(_<=0&&u-h>=0&&f-p>=0)return Eu.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Eu,a);let m=1/(_+g+d);return o=g*m,a=d*m,t.copy(n).addScaledVector(qs,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Tc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=dh(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Tc(o,r,e+1/3),this.g=Tc(o,r,e),this.b=Tc(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return ft.workingToColorSpace(ln.copy(this),e),Math.round(it(ln.r*255,0,255))*65536+Math.round(it(ln.g*255,0,255))*256+Math.round(it(ln.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=nn){ft.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(jo);let n=Vr(Ni.h,jo.h,t),s=Vr(Ni.s,jo.s,t),r=Vr(Ni.l,jo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Ke;Ke.NAMES=Nd;var gm=0,ri=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=vi,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=va,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==va&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},sn=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gi=xm();function xm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function ym(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=it(i,-65504,65504),gi.floatView[0]=i;let e=gi.uint32View[0],t=e>>23&511;return gi.baseTable[t]+((e&8388607)>>gi.shiftTable[t])}function vm(i){let e=i>>10;return gi.uint32View[0]=gi.mantissaTable[gi.offsetTable[e]+(i&1023)]+gi.exponentTable[e],gi.floatView[0]}var Zr=class{static toHalfFloat(e){return ym(e)}static fromHalfFloat(e){return vm(e)}},Gt=new D,Jo=new Ee,bm=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bc,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=js(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=js(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=js(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=js(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bc&&(e.usage=this.usage),e}};var Kr=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jr=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mm=0,zn=new bt,Ac=new Kt,Ys=new D,Dn=new Hn,Or=new Hn,Yt=new D,ct=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ph(e)?jr:Kr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Dn.min,Or.min),Dn.expandByPoint(Yt),Yt.addVectors(Dn.max,Or.max),Dn.expandByPoint(Yt)):(Dn.expandByPoint(Or.min),Dn.expandByPoint(Or.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yt.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),Yt.add(Ys)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new D,l[C]=new D;let c=new D,h=new D,u=new D,d=new Ee,f=new Ee,p=new Ee,g=new D,_=new D;function m(C,S,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(P),_.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(P),a[C].add(g),a[S].add(g),a[M].add(g),l[C].add(_),l[S].add(_),l[M].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,S=w.length;C<S;++C){let M=w[C],P=M.start,F=M.count;for(let z=P,N=P+F;z<N;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new D,x=new D,T=new D,v=new D;function E(C){T.fromBufferAttribute(s,C),v.copy(T);let S=a[C];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(v,S);let P=x.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,P)}for(let C=0,S=w.length;C<S;++C){let M=w[C],P=M.start,F=M.count;for(let z=P,N=P+F;z<N;z+=3)E(e.getX(z+0)),E(e.getX(z+1)),E(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),g=e.getX(d+1),_=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let g=0,_=l.length;g<_;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Dt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cu=new bt,hs=new bi,Qo=new Bi,Ru=new D,ea=new D,ta=new D,na=new D,Ec=new D,ia=new D,Pu=new D,sa=new D,Be=class extends Kt{constructor(e=new ct,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ec.fromBufferAttribute(u,e),o?ia.addScaledVector(Ec,h):ia.addScaledVector(Ec.sub(t),h))}t.add(ia)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Qo.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Qo,Ru)===null||hs.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Cu.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let _=d[p],m=o[_.materialIndex],w=Math.max(_.start,f.start),y=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let x=w,T=y;x<T;x+=3){let v=a.getX(x),E=a.getX(x+1),C=a.getX(x+2);s=ra(this,m,e,n,c,h,u,v,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let _=p,m=g;_<m;_+=3){let w=a.getX(_),y=a.getX(_+1),x=a.getX(_+2);s=ra(this,o,e,n,c,h,u,w,y,x),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let _=d[p],m=o[_.materialIndex],w=Math.max(_.start,f.start),y=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let x=w,T=y;x<T;x+=3){let v=x,E=x+1,C=x+2;s=ra(this,m,e,n,c,h,u,v,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let _=p,m=g;_<m;_+=3){let w=_,y=_+1,x=_+2;s=ra(this,o,e,n,c,h,u,w,y,x),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function Sm(i,e,t,n,s,r,o,a){let l;if(e.side===yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===yi,a),l===null)return null;sa.copy(a),sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sa);return c<t.near||c>t.far?null:{distance:c,point:sa.clone(),object:i}}function ra(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ea),i.getVertexPosition(l,ta),i.getVertexPosition(c,na);let h=Sm(i,e,t,n,ea,ta,na,Pu);if(h){let u=new D;_i.getBarycoord(Pu,ea,ta,na,u),s&&(h.uv=_i.getInterpolatedAttribute(s,a,l,c,u,new Ee)),r&&(h.uv1=_i.getInterpolatedAttribute(r,a,l,c,u,new Ee)),o&&(h.normal=_i.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};_i.getNormal(ea,ta,na,d.normal),h.face=d,h.barycoord=u}return h}var rn=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function p(g,_,m,w,y,x,T,v,E,C,S){let M=x/E,P=T/C,F=x/2,z=T/2,N=v/2,B=E+1,O=C+1,q=0,V=0,ie=new D;for(let ae=0;ae<O;ae++){let re=ae*P-z;for(let de=0;de<B;de++){let pe=de*M-F;ie[g]=pe*w,ie[_]=re*y,ie[m]=N,c.push(ie.x,ie.y,ie.z),ie[g]=0,ie[_]=0,ie[m]=v>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(de/E),u.push(1-ae/C),q+=1}}for(let ae=0;ae<C;ae++)for(let re=0;re<E;re++){let de=d+re+B*ae,pe=d+re+B*(ae+1),Me=d+(re+1)+B*(ae+1),_e=d+(re+1)+B*ae;l.push(de,pe,_e),l.push(pe,Me,_e),V+=6}a.addGroup(f,V,S),f+=V,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function As(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=As(i[t]);for(let s in n)e[s]=n[s]}return e}function wm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Ud={clone:As,merge:un},Tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tm,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jr=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new D,Iu=new Ee,Lu=new Ee,Zt=class extends Jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Iu,Lu),t.subVectors(Lu,Iu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=-90,Ks=1,Aa=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Zs,Ks,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Zs,Ks,e,t);r.layers=this.layers,this.add(r);let o=new Zt(Zs,Ks,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Zs,Ks,e,t);a.layers=this.layers,this.add(a);let l=new Zt(Zs,Ks,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Zs,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qr=class extends _n{constructor(e=[],t=Ss,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ea=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Ti});r.uniforms.tEquirect.value=t;let o=new Be(s,r),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=Kn),new Aa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},_t=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,n),m=this._getHandJoint(c,g);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var eo=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var to=class extends _n{constructor(e=null,t=1,n=1,s,r,o,a,l,c=An,h=An,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cc=new D,Cm=new D,Rm=new st,cn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Cc.subVectors(n,t).cross(Cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rm.getNormalMatrix(e),s=this.coplanarPoint(Cc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new Bi,Pm=new Ee(.5,.5),oa=new D,ar=class{constructor(e=new cn,t=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],_=r[10],m=r[11],w=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,m-p,T-w).normalize(),s[1].setComponents(c+o,f+h,m+p,T+w).normalize(),s[2].setComponents(c+a,f+u,m+g,T+y).normalize(),s[3].setComponents(c-a,f-u,m-g,T-y).normalize(),n)s[4].setComponents(l,d,_,x).normalize(),s[5].setComponents(c-l,f-d,m-_,T-x).normalize();else if(s[4].setComponents(c-l,f-d,m-_,T-x).normalize(),t===Zn)s[5].setComponents(c+l,f+d,m+_,T+x).normalize();else if(t===qr)s[5].setComponents(l,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=Pm.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jt=class extends ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ca=new D,Ra=new D,Du=new bt,Br=new bi,aa=new Bi,Rc=new D,Fu=new D,lr=class extends Kt{constructor(e=new ct,t=new jt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ca.fromBufferAttribute(t,s-1),Ra.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ca.distanceTo(Ra);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;Du.copy(s).invert(),Br.copy(e.ray).applyMatrix4(Du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,_=p-1;g<_;g+=c){let m=h.getX(g),w=h.getX(g+1),y=la(this,e,Br,l,m,w,g);y&&t.push(y)}if(this.isLineLoop){let g=h.getX(p-1),_=h.getX(f),m=la(this,e,Br,l,g,_,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,_=p-1;g<_;g+=c){let m=la(this,e,Br,l,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=la(this,e,Br,l,p-1,f,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function la(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ca.fromBufferAttribute(a,s),Ra.fromBufferAttribute(a,r),t.distanceSqToSegment(Ca,Ra,Rc,Fu)>n)return;Rc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Rc);if(!(c<e.near||c>e.far))return{distance:c,point:Fu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Nu=new D,Uu=new D,gn=class extends lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nu.fromBufferAttribute(t,s),Uu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nu.distanceTo(Uu);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _s=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ku=new bt,zc=new bi,ca=new Bi,ha=new D,gs=class extends Kt{constructor(e=new ct,t=new _s){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;ku.copy(s).invert(),zc.copy(e.ray).applyMatrix4(ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,g=f;p<g;p++){let _=c.getX(p);ha.fromBufferAttribute(u,_),Ou(ha,_,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,g=f;p<g;p++)ha.fromBufferAttribute(u,p),Ou(ha,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ou(i,e,t,n,s,r,o){let a=zc.distanceSqToPoint(i);if(a<t){let l=new D;zc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xs=class extends _n{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},no=class extends _n{constructor(e,t,n=$i,s,r,o,a=An,l=An,c,h=tr,u=1){if(h!==tr&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},io=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var gt=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,g=[],_=n/2,m=0;w(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function w(){let x=new D,T=new D,v=0,E=(t-e)/n;for(let C=0;C<=r;C++){let S=[],M=C/r,P=M*(t-e)+e;for(let F=0;F<=s;F++){let z=F/s,N=z*l+a,B=Math.sin(N),O=Math.cos(N);T.x=P*B,T.y=-M*n+_,T.z=P*O,u.push(T.x,T.y,T.z),x.set(B,E,O).normalize(),d.push(x.x,x.y,x.z),f.push(z,1-M),S.push(p++)}g.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let M=g[S][C],P=g[S+1][C],F=g[S+1][C+1],z=g[S][C+1];(e>0||S!==0)&&(h.push(M,P,z),v+=3),(t>0||S!==r-1)&&(h.push(P,F,z),v+=3)}c.addGroup(m,v,0),m+=v}function y(x){let T=p,v=new Ee,E=new D,C=0,S=x===!0?e:t,M=x===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,_*M,0),d.push(0,M,0),f.push(.5,.5),p++;let P=p;for(let F=0;F<=s;F++){let N=F/s*l+a,B=Math.cos(N),O=Math.sin(N);E.x=S*O,E.y=_*M,E.z=S*B,u.push(E.x,E.y,E.z),d.push(0,M,0),v.x=B*.5+.5,v.y=O*.5*M+.5,f.push(v.x,v.y),p++}for(let F=0;F<s;F++){let z=T+F,N=P+F;x===!0?h.push(N,N+1,z):h.push(N+1,N,z),C+=3}c.addGroup(m,C,x===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ys=class i extends gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pa=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let y=new D,x=new D,T=new D;for(let v=0;v<t.length;v+=3)f(t[v+0],y),f(t[v+1],x),f(t[v+2],T),l(y,x,T,w)}function l(w,y,x,T){let v=T+1,E=[];for(let C=0;C<=v;C++){E[C]=[];let S=w.clone().lerp(x,C/v),M=y.clone().lerp(x,C/v),P=v-C;for(let F=0;F<=P;F++)F===0&&C===v?E[C][F]=S:E[C][F]=S.clone().lerp(M,F/P)}for(let C=0;C<v;C++)for(let S=0;S<2*(v-C)-1;S++){let M=Math.floor(S/2);S%2===0?(d(E[C][M+1]),d(E[C+1][M]),d(E[C][M])):(d(E[C][M+1]),d(E[C+1][M+1]),d(E[C+1][M]))}}function c(w){let y=new D;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(w),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let w=new D;for(let y=0;y<r.length;y+=3){w.x=r[y+0],w.y=r[y+1],w.z=r[y+2];let x=_(w)/2/Math.PI+.5,T=m(w)/Math.PI+.5;o.push(x,1-T)}p(),u()}function u(){for(let w=0;w<o.length;w+=6){let y=o[w+0],x=o[w+2],T=o[w+4],v=Math.max(y,x,T),E=Math.min(y,x,T);v>.9&&E<.1&&(y<.2&&(o[w+0]+=1),x<.2&&(o[w+2]+=1),T<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function f(w,y){let x=w*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function p(){let w=new D,y=new D,x=new D,T=new D,v=new Ee,E=new Ee,C=new Ee;for(let S=0,M=0;S<r.length;S+=9,M+=6){w.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),v.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),T.copy(w).add(y).add(x).divideScalar(3);let P=_(T);g(v,M+0,w,P),g(E,M+2,y,P),g(C,M+4,x,P)}}function g(w,y,x,T){T<0&&w.x===1&&(o[y]=w.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function _(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ua=new D,da=new D,Pc=new D,fa=new _i,Mi=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Js*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:_,c:m}=fa;if(g.fromBufferAttribute(a,c[0]),_.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),fa.getNormal(Pc),u[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[1]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let w=0;w<3;w++){let y=(w+1)%3,x=u[w],T=u[y],v=fa[h[w]],E=fa[h[y]],C=`${x}_${T}`,S=`${T}_${x}`;S in d&&d[S]?(Pc.dot(d[S].normal)<=r&&(f.push(v.x,v.y,v.z),f.push(E.x,E.y,E.z)),d[S]=null):C in d||(d[C]={index0:c[w],index1:c[y],normal:Pc.clone()})}}for(let p in d)if(d[p]){let{index0:g,index1:_}=d[p];ua.fromBufferAttribute(a,g),da.fromBufferAttribute(a,_),f.push(ua.x,ua.y,ua.z),f.push(da.x,da.y,da.z)}this.setAttribute("position",new Je(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ee:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new bt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(it(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(it(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cr=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ia=class extends cr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _h(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var pa=new D,Ic=new _h,Lc=new _h,Dc=new _h,xn=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(pa.subVectors(s[0],s[1]).add(s[0]),c=pa);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(pa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),_<1e-4&&(_=g),Ic.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,g,_),Lc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,g,_),Dc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,g,_)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Lc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Dc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ic.calc(l),Lc.calc(l),Dc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Im(i,e){let t=1-i;return t*t*e}function Lm(i,e){return 2*(1-i)*i*e}function Dm(i,e){return i*i*e}function Gr(i,e,t,n){return Im(i,e)+Lm(i,t)+Dm(i,n)}function Fm(i,e){let t=1-i;return t*t*t*e}function Nm(i,e){let t=1-i;return 3*t*t*i*e}function Um(i,e){return 3*(1-i)*i*i*e}function km(i,e){return i*i*i*e}function Hr(i,e,t,n,s){return Fm(i,e)+Nm(i,t)+Um(i,n)+km(i,s)}var so=class extends Fn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(e,s.x,r.x,o.x,a.x),Hr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},La=class extends Fn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(e,s.x,r.x,o.x,a.x),Hr(e,s.y,r.y,o.y,a.y),Hr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ro=class extends Fn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends Fn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends Fn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,s.x,r.x,o.x),Gr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends Fn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,s.x,r.x,o.x),Gr(e,s.y,r.y,o.y),Gr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Bu(a,l.x,c.x,h.x,u.x),Bu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Fa=Object.freeze({__proto__:null,ArcCurve:Ia,CatmullRomCurve3:xn,CubicBezierCurve:so,CubicBezierCurve3:La,EllipseCurve:cr,LineCurve:ro,LineCurve3:Da,QuadraticBezierCurve:oo,QuadraticBezierCurve3:ao,SplineCurve:lo}),Na=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Fa[s.type]().fromJSON(s))}return this}},co=class extends Na{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ro(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new oo(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new so(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new lo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new cr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zi=class extends co{constructor(e){super(e),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new co().fromJSON(s))}return this}};function Om(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=kd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Hm(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ho(r,o,t,a,l,c,0),o}function kd(i,e,t,n,s){let r;if(s===e0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=zu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=zu(o/n|0,i[o],i[o+1],r);return r&&hr(r,r.next)&&(fo(r),r=r.next),r}function vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hr(t,t.next)||kt(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ho(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ym(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?zm(i,n,s,r):Bm(i)){e.push(l.i,i.i,c.i),fo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vm(vs(i),e),ho(i,e,t,n,s,r,2)):o===2&&Gm(i,e,t,n,s,r):ho(vs(i),e,t,n,s,r,1);break}}}function Bm(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&zr(s,a,r,l,o,c,p.x,p.y)&&kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function zm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),g=Math.max(a,l,c),_=Math.max(h,u,d),m=Vc(f,p,e,t,n),w=Vc(g,_,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=m&&x&&x.z<=w;){if(y.x>=f&&y.x<=g&&y.y>=p&&y.y<=_&&y!==s&&y!==o&&zr(a,h,l,u,c,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=g&&x.y>=p&&x.y<=_&&x!==s&&x!==o&&zr(a,h,l,u,c,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=g&&y.y>=p&&y.y<=_&&y!==s&&y!==o&&zr(a,h,l,u,c,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=w;){if(x.x>=f&&x.x<=g&&x.y>=p&&x.y<=_&&x!==s&&x!==o&&zr(a,h,l,u,c,d,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Vm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!hr(n,s)&&Bd(n,t,t.next,s)&&uo(n,s)&&uo(s,n)&&(e.push(n.i,t.i,s.i),fo(t),fo(t.next),t=i=s),t=t.next}while(t!==i);return vs(t)}function Gm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jm(o,a)){let l=zd(o,a);o=vs(o,o.next),l=vs(l,l.next),ho(o,e,t,n,s,r,0),ho(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=kd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Km(c))}s.sort(Wm);for(let r=0;r<s.length;r++)t=Xm(s[r],t);return t}function Wm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Xm(i,e){let t=qm(i,e);if(!t)return e;let n=zd(t,i);return vs(n,n.next),vs(t,t.next)}function qm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(hr(i,t))return t;do{if(hr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Od(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);uo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&$m(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function $m(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function Ym(i,e,t,n){let s=i;do s.z===0&&(s.z=Vc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zm(s)}function Zm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Vc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Km(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Od(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function zr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Od(i,e,t,n,s,r,o,a)}function jm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Jm(i,e)&&(uo(i,e)&&uo(e,i)&&Qm(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||hr(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hr(i,e){return i.x===e.x&&i.y===e.y}function Bd(i,e,t,n){let s=_a(kt(i,e,t)),r=_a(kt(i,e,n)),o=_a(kt(t,n,i)),a=_a(kt(t,n,e));return!!(s!==r&&o!==a||s===0&&ma(i,t,e)||r===0&&ma(i,n,e)||o===0&&ma(t,i,n)||a===0&&ma(t,e,n))}function ma(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _a(i){return i>0?1:i<0?-1:0}function Jm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function uo(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function Qm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zd(i,e){let t=Gc(i.i,i.x,i.y),n=Gc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zu(i,e,t,n){let s=Gc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hc=class{static triangulate(e,t,n=2){return Om(e,t,n)}},fs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Vu(e),Gu(n,e);let o=e.length;t.forEach(Vu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Gu(n,t[l]);let a=Hc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var bs=class i extends ct{constructor(e=new zi([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:t0,y,x=!1,T,v,E,C;m&&(y=m.getSpacedPoints(h),x=!0,d=!1,T=m.computeFrenetFrames(h,!1),v=new D,E=new D,C=new D),d||(_=0,f=0,p=0,g=0);let S=a.extractPoints(c),M=S.shape,P=S.holes;if(!fs.isClockWise(M)){M=M.reverse();for(let ne=0,J=P.length;ne<J;ne++){let Q=P[ne];fs.isClockWise(Q)&&(P[ne]=Q.reverse())}}function z(ne){let Q=10000000000000001e-36,K=ne[0];for(let le=1;le<=ne.length;le++){let ce=le%ne.length,ee=ne[ce],we=ee.x-K.x,ve=ee.y-K.y,A=we*we+ve*ve,b=Math.max(Math.abs(ee.x),Math.abs(ee.y),Math.abs(K.x),Math.abs(K.y)),U=Q*b*b;if(A<=U){ne.splice(ce,1),le--;continue}K=ee}}z(M),P.forEach(z);let N=P.length,B=M;for(let ne=0;ne<N;ne++){let J=P[ne];M=M.concat(J)}function O(ne,J,Q){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(J,Q)}let q=M.length;function V(ne,J,Q){let K,le,ce,ee=ne.x-J.x,we=ne.y-J.y,ve=Q.x-ne.x,A=Q.y-ne.y,b=ee*ee+we*we,U=ee*A-we*ve;if(Math.abs(U)>Number.EPSILON){let G=Math.sqrt(b),$=Math.sqrt(ve*ve+A*A),W=J.x-we/G,Se=J.y+ee/G,he=Q.x-A/$,ye=Q.y+ve/$,Te=((he-W)*A-(ye-Se)*ve)/(ee*A-we*ve);K=W+ee*Te-ne.x,le=Se+we*Te-ne.y;let fe=K*K+le*le;if(fe<=2)return new Ee(K,le);ce=Math.sqrt(fe/2)}else{let G=!1;ee>Number.EPSILON?ve>Number.EPSILON&&(G=!0):ee<-Number.EPSILON?ve<-Number.EPSILON&&(G=!0):Math.sign(we)===Math.sign(A)&&(G=!0),G?(K=-we,le=ee,ce=Math.sqrt(b)):(K=ee,le=we,ce=Math.sqrt(b/2))}return new Ee(K/ce,le/ce)}let ie=[];for(let ne=0,J=B.length,Q=J-1,K=ne+1;ne<J;ne++,Q++,K++)Q===J&&(Q=0),K===J&&(K=0),ie[ne]=V(B[ne],B[Q],B[K]);let ae=[],re,de=ie.concat();for(let ne=0,J=N;ne<J;ne++){let Q=P[ne];re=[];for(let K=0,le=Q.length,ce=le-1,ee=K+1;K<le;K++,ce++,ee++)ce===le&&(ce=0),ee===le&&(ee=0),re[K]=V(Q[K],Q[ce],Q[ee]);ae.push(re),de=de.concat(re)}let pe;if(_===0)pe=fs.triangulateShape(B,P);else{let ne=[],J=[];for(let Q=0;Q<_;Q++){let K=Q/_,le=f*Math.cos(K*Math.PI/2),ce=p*Math.sin(K*Math.PI/2)+g;for(let ee=0,we=B.length;ee<we;ee++){let ve=O(B[ee],ie[ee],ce);me(ve.x,ve.y,-le),K===0&&ne.push(ve)}for(let ee=0,we=N;ee<we;ee++){let ve=P[ee];re=ae[ee];let A=[];for(let b=0,U=ve.length;b<U;b++){let G=O(ve[b],re[b],ce);me(G.x,G.y,-le),K===0&&A.push(G)}K===0&&J.push(A)}}pe=fs.triangulateShape(ne,J)}let Me=pe.length,_e=p+g;for(let ne=0;ne<q;ne++){let J=d?O(M[ne],de[ne],_e):M[ne];x?(E.copy(T.normals[0]).multiplyScalar(J.x),v.copy(T.binormals[0]).multiplyScalar(J.y),C.copy(y[0]).add(E).add(v),me(C.x,C.y,C.z)):me(J.x,J.y,0)}for(let ne=1;ne<=h;ne++)for(let J=0;J<q;J++){let Q=d?O(M[J],de[J],_e):M[J];x?(E.copy(T.normals[ne]).multiplyScalar(Q.x),v.copy(T.binormals[ne]).multiplyScalar(Q.y),C.copy(y[ne]).add(E).add(v),me(C.x,C.y,C.z)):me(Q.x,Q.y,u/h*ne)}for(let ne=_-1;ne>=0;ne--){let J=ne/_,Q=f*Math.cos(J*Math.PI/2),K=p*Math.sin(J*Math.PI/2)+g;for(let le=0,ce=B.length;le<ce;le++){let ee=O(B[le],ie[le],K);me(ee.x,ee.y,u+Q)}for(let le=0,ce=P.length;le<ce;le++){let ee=P[le];re=ae[le];for(let we=0,ve=ee.length;we<ve;we++){let A=O(ee[we],re[we],K);x?me(A.x,A.y+y[h-1].y,y[h-1].x+Q):me(A.x,A.y,u+Q)}}}X(),j();function X(){let ne=s.length/3;if(d){let J=0,Q=q*J;for(let K=0;K<Me;K++){let le=pe[K];ge(le[2]+Q,le[1]+Q,le[0]+Q)}J=h+_*2,Q=q*J;for(let K=0;K<Me;K++){let le=pe[K];ge(le[0]+Q,le[1]+Q,le[2]+Q)}}else{for(let J=0;J<Me;J++){let Q=pe[J];ge(Q[2],Q[1],Q[0])}for(let J=0;J<Me;J++){let Q=pe[J];ge(Q[0]+q*h,Q[1]+q*h,Q[2]+q*h)}}n.addGroup(ne,s.length/3-ne,0)}function j(){let ne=s.length/3,J=0;ue(B,J),J+=B.length;for(let Q=0,K=P.length;Q<K;Q++){let le=P[Q];ue(le,J),J+=le.length}n.addGroup(ne,s.length/3-ne,1)}function ue(ne,J){let Q=ne.length;for(;--Q>=0;){let K=Q,le=Q-1;le<0&&(le=ne.length-1);for(let ce=0,ee=h+_*2;ce<ee;ce++){let we=q*ce,ve=q*(ce+1),A=J+K+we,b=J+le+we,U=J+le+ve,G=J+K+ve;Re(A,b,U,G)}}}function me(ne,J,Q){l.push(ne),l.push(J),l.push(Q)}function ge(ne,J,Q){Ve(ne),Ve(J),Ve(Q);let K=s.length/3,le=w.generateTopUV(n,s,K-3,K-2,K-1);L(le[0]),L(le[1]),L(le[2])}function Re(ne,J,Q,K){Ve(ne),Ve(J),Ve(K),Ve(J),Ve(Q),Ve(K);let le=s.length/3,ce=w.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);L(ce[0]),L(ce[1]),L(ce[3]),L(ce[1]),L(ce[2]),L(ce[3])}function Ve(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function L(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return n0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fa[s.type]().fromJSON(s)),new i(n,e.options)}},t0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,o),new Ee(a,l),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],g=e[r*3],_=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ee(o,1-l),new Ee(c,1-u),new Ee(d,1-p),new Ee(g,1-m)]:[new Ee(a,1-l),new Ee(h,1-u),new Ee(f,1-p),new Ee(_,1-m)]}};function n0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ur=class i extends Pa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Jn=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],g=[],_=[];for(let m=0;m<h;m++){let w=m*d-o;for(let y=0;y<c;y++){let x=y*u-r;p.push(x,-w,0),g.push(0,0,1),_.push(y/a),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let y=w+c*m,x=w+c*(m+1),T=w+1+c*(m+1),v=w+1+c*m;f.push(y,x,v),f.push(x,T,v)}this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Qn=class i extends ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new D,p=new Ee;for(let g=0;g<=s;g++){for(let _=0;_<=n;_++){let m=r+_/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let g=0;g<s;g++){let _=g*(n+1);for(let m=0;m<n;m++){let w=m+_,y=w,x=w+n+1,T=w+n+2,v=w+1;a.push(y,x,v),a.push(x,T,v)}}this.setIndex(a),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Si=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],p=[],g=[],_=[];for(let m=0;m<=n;m++){let w=[],y=m/n,x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let v=T/t;u.x=-e*Math.cos(s+v*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+v*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),_.push(v+x,1-y),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<t;w++){let y=h[m][w+1],x=h[m][w],T=h[m+1][w],v=h[m+1][w+1];(m!==0||o>0)&&f.push(y,x,v),(m!==n-1||l<Math.PI)&&f.push(x,T,v)}this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vi=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let g=p/s*r,_=f/n*Math.PI*2;u.x=(e+t*Math.cos(_))*Math.cos(g),u.y=(e+t*Math.cos(_))*Math.sin(g),u.z=t*Math.sin(_),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let g=(s+1)*f+p-1,_=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,w=(s+1)*f+p;o.push(g,_,w),o.push(_,m,w)}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var wi=class i extends ct{constructor(e=new ao(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new Ee,h=new D,u=[],d=[],f=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function g(){for(let y=0;y<t;y++)_(y);_(r===!1?t:0),w(),m()}function _(y){h=e.getPointAt(y/t,h);let x=o.normals[y],T=o.binormals[y];for(let v=0;v<=s;v++){let E=v/s*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);l.x=S*x.x+C*T.x,l.y=S*x.y+C*T.y,l.z=S*x.z+C*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let T=(s+1)*(y-1)+(x-1),v=(s+1)*y+(x-1),E=(s+1)*y+x,C=(s+1)*(y-1)+x;p.push(T,v,C),p.push(v,E,C)}}function w(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)c.x=y/t,c.y=x/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Fa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Jt=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},po=class extends Jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ua=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ka=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var mo=class extends jt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ga(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function i0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oa=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uc:r=e,a=2*t-n;break;case kc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:o=e,l=2*n-t;break;case kc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),g=p*p,_=g*p,m=-d*_+2*d*g-d*p,w=(1+d)*_+(-1.5-2*d)*g+(-.5+d)*p+1,y=(-1-f)*_+(1.5+f)*g+.5*p,x=f*_-f*g;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+w*o[c+T]+y*o[l+T]+x*o[u+T];return r}},Ba=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},za=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ga(t,this.TimeBufferType),this.values=ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ga(e.times,Array),values:ga(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wr:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&i0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let g=t[u+p];if(g!==t[d+p]||g!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Ma;var Gi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Wr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="color";var Ga=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="number";var Ha=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},_o=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Wr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vd=new Xa,qa=class{constructor(e){this.manager=e!==void 0?e:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xo=class extends go{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fc=new bt,Hu=new D,Wu=new D,Wc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Hu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hu),Wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wu),t.updateMatrixWorld(),Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var yo=class extends Jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xc=class extends Wc{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Xc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var $a=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var gh="\\[\\]\\.:\\/",s0=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",r0="[^"+gh.replace("\\.","")+"]",o0=/((?:WC+[\/:])*)/.source.replace("WC",xh),a0=/(WCOD+)?/.source.replace("WCOD",r0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),h0=new RegExp("^"+o0+a0+l0+c0+"$"),u0=["material","materials","bones","map"],qc=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(s0,"")}static parseTrackName(e){let t=h0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);u0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=qc;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C1=new Float32Array(1);var Xu=new bt,vo=class{constructor(e,t,n=0,s=1/0){this.ray=new bi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xu),this}intersectObject(e,t=!0,n=[]){return $c(e,this,n,t),n.sort(qu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)$c(e[s],this,n,t);return n.sort(qu),n}};function qu(i,e){return i.distance-e.distance}function $c(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)$c(r[o],e,t,!0)}}var fr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=it(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(it(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var pr=class extends gn{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ke(n),s=new Ke(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let g=d===r?n:s;g.toArray(c,f),f+=3,g.toArray(c,f),f+=3,g.toArray(c,f),f+=3,g.toArray(c,f),f+=3}let h=new ct;h.setAttribute("position",new Je(l,3)),h.setAttribute("color",new Je(c,3));let u=new jt({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var bo=class extends si{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function yh(i,e,t,n){let s=d0(n);switch(t){case rh:return i*e;case ah:return i*e/s.components*s.byteLength;case al:return i*e/s.components*s.byteLength;case lh:return i*e*2/s.components*s.byteLength;case ll:return i*e*2/s.components*s.byteLength;case oh:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case cl:return i*e*4/s.components*s.byteLength;case wo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:case fl:return Math.max(i,16)*Math.max(e,8)/4;case hl:case dl:return Math.max(i,8)*Math.max(e,8)/2;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Il:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fl:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ul:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d0(i){switch(i){case ei:case th:return{byteLength:1,components:1};case _r:case nh:case Ei:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case $i:case sl:case li:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function df(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function f0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],g=u[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let g=u[f];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t_=`#ifdef USE_GRADIENTMAP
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
}`,n_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r_=`uniform bool receiveShadow;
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
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u_=`PhysicalMaterial material;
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
#endif`,d_=`struct PhysicalMaterial {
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
}`,f_=`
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,__=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S_=`#if defined( USE_POINTS_UV )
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
#endif`,w_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`#ifdef USE_MORPHTARGETS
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
#endif`,P_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,k_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,Q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Ug=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,zg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:_0,alphamap_pars_fragment:g0,alphatest_fragment:x0,alphatest_pars_fragment:y0,aomap_fragment:v0,aomap_pars_fragment:b0,batching_pars_vertex:M0,batching_vertex:S0,begin_vertex:w0,beginnormal_vertex:T0,bsdfs:A0,iridescence_fragment:E0,bumpmap_pars_fragment:C0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:F0,color_pars_vertex:N0,color_vertex:U0,common:k0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:V0,emissivemap_fragment:G0,emissivemap_pars_fragment:H0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:$0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:o_,envmap_vertex:K0,fog_vertex:j0,fog_pars_vertex:J0,fog_fragment:Q0,fog_pars_fragment:e_,gradientmap_pars_fragment:t_,lightmap_pars_fragment:n_,lights_lambert_fragment:i_,lights_lambert_pars_fragment:s_,lights_pars_begin:r_,lights_toon_fragment:a_,lights_toon_pars_fragment:l_,lights_phong_fragment:c_,lights_phong_pars_fragment:h_,lights_physical_fragment:u_,lights_physical_pars_fragment:d_,lights_fragment_begin:f_,lights_fragment_maps:p_,lights_fragment_end:m_,logdepthbuf_fragment:__,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:y_,map_fragment:v_,map_pars_fragment:b_,map_particle_fragment:M_,map_particle_pars_fragment:S_,metalnessmap_fragment:w_,metalnessmap_pars_fragment:T_,morphinstance_vertex:A_,morphcolor_vertex:E_,morphnormal_vertex:C_,morphtarget_pars_vertex:R_,morphtarget_vertex:P_,normal_fragment_begin:I_,normal_fragment_maps:L_,normal_pars_fragment:D_,normal_pars_vertex:F_,normal_vertex:N_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:k_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:z_,opaque_fragment:V_,packing:G_,premultiplied_alpha_fragment:H_,project_vertex:W_,dithering_fragment:X_,dithering_pars_fragment:q_,roughnessmap_fragment:$_,roughnessmap_pars_fragment:Y_,shadowmap_pars_fragment:Z_,shadowmap_pars_vertex:K_,shadowmap_vertex:j_,shadowmask_pars_fragment:J_,skinbase_vertex:Q_,skinning_pars_vertex:eg,skinning_vertex:tg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:og,transmission_fragment:ag,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:dg,background_vert:fg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:_g,cube_vert:gg,cube_frag:xg,depth_vert:yg,depth_frag:vg,distanceRGBA_vert:bg,distanceRGBA_frag:Mg,equirect_vert:Sg,equirect_frag:wg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Eg,meshbasic_frag:Cg,meshlambert_vert:Rg,meshlambert_frag:Pg,meshmatcap_vert:Ig,meshmatcap_frag:Lg,meshnormal_vert:Dg,meshnormal_frag:Fg,meshphong_vert:Ng,meshphong_frag:Ug,meshphysical_vert:kg,meshphysical_frag:Og,meshtoon_vert:Bg,meshtoon_frag:zg,points_vert:Vg,points_frag:Gg,shadow_vert:Hg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:qg},Fe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ci={basic:{uniforms:un([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:un([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:un([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:un([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:un([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:un([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:un([Fe.points,Fe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:un([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:un([Fe.common,Fe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:un([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:un([Fe.sprite,Fe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:un([Fe.common,Fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:un([Fe.lights,Fe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ci.physical={uniforms:un([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Ol={r:0,b:0,g:0},Es=new jn,$g=new bt;function Yg(i,e,t,n,s,r,o){let a=new Ke(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function g(y){let x=!1,T=p(y);T===null?m(a,l):T&&T.isColor&&(m(T,1),x=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,x){let T=p(x);T&&(T.isCubeTexture||T.mapping===Mo)?(h===void 0&&(h=new Be(new rn(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:As(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Es.copy(x.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(Es)),h.material.toneMapped=ft.getTransfer(T.colorSpace)!==vt,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Be(new Jn(2,2),new hn({name:"BackgroundMaterial",uniforms:As(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ft.getTransfer(T.colorSpace)!==vt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(Ol,mh(i)),n.buffers.color.setClear(Ol.r,Ol.g,Ol.b,x,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:g,addToRenderList:_,dispose:w}}function Zg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,P,F,z,N){let B=!1,O=u(z,F,P);r!==O&&(r=O,c(r.object)),B=f(M,z,F,N),B&&p(M,z,F,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,x(M,P,F,z),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,F){let z=F.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let B=N[P.id];B===void 0&&(B={},N[P.id]=B);let O=B[z];return O===void 0&&(O=d(l()),B[z]=O),O}function d(M){let P=[],F=[],z=[];for(let N=0;N<t;N++)P[N]=0,F[N]=0,z[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,P,F,z){let N=r.attributes,B=P.attributes,O=0,q=F.getAttributes();for(let V in q)if(q[V].location>=0){let ae=N[V],re=B[V];if(re===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),ae===void 0||ae.attribute!==re||re&&ae.data!==re.data)return!0;O++}return r.attributesNum!==O||r.index!==z}function p(M,P,F,z){let N={},B=P.attributes,O=0,q=F.getAttributes();for(let V in q)if(q[V].location>=0){let ae=B[V];ae===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor));let re={};re.attribute=ae,ae&&ae.data&&(re.data=ae.data),N[V]=re,O++}r.attributes=N,r.attributesNum=O,r.index=z}function g(){let M=r.newAttributes;for(let P=0,F=M.length;P<F;P++)M[P]=0}function _(M){m(M,0)}function m(M,P){let F=r.newAttributes,z=r.enabledAttributes,N=r.attributeDivisors;F[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),N[M]!==P&&(i.vertexAttribDivisor(M,P),N[M]=P)}function w(){let M=r.newAttributes,P=r.enabledAttributes;for(let F=0,z=P.length;F<z;F++)P[F]!==M[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function y(M,P,F,z,N,B,O){O===!0?i.vertexAttribIPointer(M,P,F,N,B):i.vertexAttribPointer(M,P,F,z,N,B)}function x(M,P,F,z){g();let N=z.attributes,B=F.getAttributes(),O=P.defaultAttributeValues;for(let q in B){let V=B[q];if(V.location>=0){let ie=N[q];if(ie===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){let ae=ie.normalized,re=ie.itemSize,de=e.get(ie);if(de===void 0)continue;let pe=de.buffer,Me=de.type,_e=de.bytesPerElement,X=Me===i.INT||Me===i.UNSIGNED_INT||ie.gpuType===sl;if(ie.isInterleavedBufferAttribute){let j=ie.data,ue=j.stride,me=ie.offset;if(j.isInstancedInterleavedBuffer){for(let ge=0;ge<V.locationSize;ge++)m(V.location+ge,j.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ge=0;ge<V.locationSize;ge++)_(V.location+ge);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ge=0;ge<V.locationSize;ge++)y(V.location+ge,re/V.locationSize,Me,ae,ue*_e,(me+re/V.locationSize*ge)*_e,X)}else{if(ie.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)m(V.location+j,ie.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let j=0;j<V.locationSize;j++)_(V.location+j);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let j=0;j<V.locationSize;j++)y(V.location+j,re/V.locationSize,Me,ae,re*_e,re/V.locationSize*j*_e,X)}}else if(O!==void 0){let ae=O[q];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(V.location,ae);break;case 3:i.vertexAttrib3fv(V.location,ae);break;case 4:i.vertexAttrib4fv(V.location,ae);break;default:i.vertexAttrib1fv(V.location,ae)}}}}w()}function T(){C();for(let M in n){let P=n[M];for(let F in P){let z=P[F];for(let N in z)h(z[N].object),delete z[N];delete P[F]}delete n[M]}}function v(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let F in P){let z=P[F];for(let N in z)h(z[N].object),delete z[N];delete P[F]}delete n[M.id]}function E(M){for(let P in n){let F=n[P];if(F[M.id]===void 0)continue;let z=F[M.id];for(let N in z)h(z[N].object),delete z[N];delete F[M.id]}}function C(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:_,disableUnusedAttributes:w}}function Kg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*d[g];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==En&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ei&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==li&&!C)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:v}}function Jg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new cn,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,g=u.clipIntersection,_=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!_)r?h(null):c();else{let w=r?0:n,y=w*4,x=m.clippingState||null;l.value=x,x=h(p,d,y,f);for(let T=0;T!==y;++T)x[T]=t[T];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let g=u!==null?u.length:0,_=null;if(g!==0){if(_=l.value,p!==!0||_===null){let m=f+g*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(_===null||_.length<m)&&(_=new Float32Array(m));for(let y=0,x=f;y!==g;++y,x+=4)o.copy(u[y]).applyMatrix4(w,a),o.normal.toArray(_,x),_[x+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,_}}function Qg(i){let e=new WeakMap;function t(o,a){return a===mr?o.mapping=Ss:a===nl&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mr||a===nl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ea(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vr=4,Gd=[.125,.215,.35,.446,.526,.582],Ps=20,vh=new yo,Hd=new Ke,bh=null,Mh=0,Sh=0,wh=!1,Rs=(1+Math.sqrt(5))/2,yr=1/Rs,Wd=[new D(-Rs,yr,0),new D(Rs,yr,0),new D(-yr,0,Rs),new D(yr,0,Rs),new D(0,Rs,-yr),new D(0,Rs,yr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ex=new D,Mr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ex}=r;bh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bh,Mh,Sh),this._renderer.xr.enabled=wh,e.scissorTest=!1,Bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Ei,format:En,colorSpace:ms,depthBuffer:!1},s=Xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tx(r)),this._blurMaterial=nx(r,e,t)}return s}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,vh)}_sceneToCubeUV(e,t,n,s,r){let l=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Hd),u.toneMapping=Ai,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new sn({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),_=new Be(new rn,g),m=!1,w=e.background;w?w.isColor&&(g.color.copy(w),e.background=null,m=!0):(g.color.copy(Hd),m=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;Bl(s,x*T,y>2?T:0,T,T),u.setRenderTarget(s),m&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ss||e.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Bl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,vh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wd[(s-r-1)%Wd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Be(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ps-1),g=r/p,_=isFinite(r)?1+Math.floor(h*g):Ps;_>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Ps}`);let m=[],w=0;for(let E=0;E<Ps;++E){let C=E/g,S=Math.exp(-C*C/2);m.push(S),E===0?w+=S:E<_&&(w+=2*S)}for(let E=0;E<m.length;E++)m[E]=m[E]/w;d.envMap.value=e.texture,d.samples.value=_,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let x=this._sizeLods[s],T=3*x*(s>y-vr?s-y+vr:0),v=4*(this._cubeSize-x);Bl(t,T,v,3*x,2*x),l.setRenderTarget(t),l.render(u,vh)}};function tx(i){let e=[],t=[],n=[],s=i,r=i-vr+1+Gd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-vr?l=Gd[o-i+vr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,g=3,_=2,m=1,w=new Float32Array(g*p*f),y=new Float32Array(_*p*f),x=new Float32Array(m*p*f);for(let v=0;v<f;v++){let E=v%3*2/3-1,C=v>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];w.set(S,g*p*v),y.set(d,_*p*v);let M=[v,v,v,v,v,v];x.set(M,m*p*v)}let T=new ct;T.setAttribute("position",new Dt(w,g)),T.setAttribute("uv",new Dt(y,_)),T.setAttribute("faceIndex",new Dt(x,m)),e.push(T),s>vr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xd(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function nx(i,e,t){let n=new Float32Array(Ps),s=new D(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function qd(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function $d(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Nh(){return`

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
	`}function ix(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===mr||l===nl,h=l===Ss||l===ws;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Mr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Mr(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function sx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,g=0;if(f!==null){let w=f.array;g=f.version;for(let y=0,x=w.length;y<x;y+=3){let T=w[y+0],v=w[y+1],E=w[y+2];d.push(T,v,v,E,E,T)}}else if(p!==void 0){let w=p.array;g=p.version;for(let y=0,x=w.length/3-1;y<x;y+=3){let T=y+0,v=y+1,E=y+2;d.push(T,v,v,E,E,T)}}else return;let _=new(ph(d)?jr:Kr)(d,1);_.version=g;let m=r.get(u);m&&e.remove(m),r.set(u,_)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ox(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];t.update(_,n,1)}function u(d,f,p,g){if(p===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],g[m]);else{_.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,p);let m=0;for(let w=0;w<p;w++)m+=f[w]*g[w];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ax(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lx(i,e,t){let n=new WeakMap,s=new Ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let x=a.attributes.position.count*y,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let v=new Float32Array(x*T*4*u),E=new Yr(v,x,T,u);E.type=li,E.needsUpdate=!0;let C=y*4;for(let M=0;M<u;M++){let P=_[M],F=m[M],z=w[M],N=x*T*4*M;for(let B=0;B<P.count;B++){let O=B*C;f===!0&&(s.fromBufferAttribute(P,B),v[N+O+0]=s.x,v[N+O+1]=s.y,v[N+O+2]=s.z,v[N+O+3]=0),p===!0&&(s.fromBufferAttribute(F,B),v[N+O+4]=s.x,v[N+O+5]=s.y,v[N+O+6]=s.z,v[N+O+7]=0),g===!0&&(s.fromBufferAttribute(z,B),v[N+O+8]=s.x,v[N+O+9]=s.y,v[N+O+10]=s.z,v[N+O+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Ee(x,T)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function cx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ff=new _n,Yd=new no(1,1),pf=new Yr,mf=new Ta,_f=new Qr,Zd=[],Kd=[],jd=new Float32Array(16),Jd=new Float32Array(9),Qd=new Float32Array(4);function Sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zd[s];if(r===void 0&&(r=new Float32Array(s),Zd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gl(i,e){let t=Kd[e];t===void 0&&(t=new Int32Array(e),Kd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Qd.set(n),i.uniformMatrix2fv(this.addr,!1,Qd),Xt(t,n)}}function mx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Jd.set(n),i.uniformMatrix3fv(this.addr,!1,Jd),Xt(t,n)}}function _x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;jd.set(n),i.uniformMatrix4fv(this.addr,!1,jd),Xt(t,n)}}function gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yd.compareFunction=hh,r=Yd):r=ff,t.setTexture2D(e||r,s)}function Ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mf,s)}function Ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_f,s)}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pf,s)}function Rx(i){switch(i){case 5126:return hx;case 35664:return ux;case 35665:return dx;case 35666:return fx;case 35674:return px;case 35675:return mx;case 35676:return _x;case 5124:case 35670:return gx;case 35667:case 35671:return xx;case 35668:case 35672:return yx;case 35669:case 35673:return vx;case 5125:return bx;case 36294:return Mx;case 36295:return Sx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Cx}}function Px(i,e){i.uniform1fv(this.addr,e)}function Ix(i,e){let t=Sr(e,this.size,2);i.uniform2fv(this.addr,t)}function Lx(i,e){let t=Sr(e,this.size,3);i.uniform3fv(this.addr,t)}function Dx(i,e){let t=Sr(e,this.size,4);i.uniform4fv(this.addr,t)}function Fx(i,e){let t=Sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nx(i,e){let t=Sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ux(i,e){let t=Sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kx(i,e){i.uniform1iv(this.addr,e)}function Ox(i,e){i.uniform2iv(this.addr,e)}function Bx(i,e){i.uniform3iv(this.addr,e)}function zx(i,e){i.uniform4iv(this.addr,e)}function Vx(i,e){i.uniform1uiv(this.addr,e)}function Gx(i,e){i.uniform2uiv(this.addr,e)}function Hx(i,e){i.uniform3uiv(this.addr,e)}function Wx(i,e){i.uniform4uiv(this.addr,e)}function Xx(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ff,r[o])}function qx(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||mf,r[o])}function $x(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_f,r[o])}function Yx(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||pf,r[o])}function Zx(i){switch(i){case 5126:return Px;case 35664:return Ix;case 35665:return Lx;case 35666:return Dx;case 35674:return Fx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return kx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return zx;case 5125:return Vx;case 36294:return Gx;case 36295:return Hx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Yx}}var Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rx(t.type)}},Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zx(t.type)}},Ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function ef(i,e){i.seq.push(e),i.map[e.id]=e}function Kx(i,e,t){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ef(t,c===void 0?new Ah(a,i,e):new Eh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Ch(a),ef(t,u)),t=u}}}var br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Kx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function tf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jx=37297,Jx=0;function Qx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var nf=new st;function ey(i){ft._getMatrix(nf,ft.workingColorSpace,i);let e=`mat3( ${nf.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Xr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Qx(i.getShaderSource(e),a)}else return r}function ty(i,e){let t=ey(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ny(i,e){let t;switch(e){case _d:t="Linear";break;case gd:t="Reinhard";break;case xd:t="Cineon";break;case tl:t="ACESFilmic";break;case vd:t="AgX";break;case bd:t="Neutral";break;case yd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zl=new D;function iy(){ft.getLuminanceCoefficients(zl);let i=zl.x.toFixed(4),e=zl.y.toFixed(4),t=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function ry(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Co(i){return i!==""}function rf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function of(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(ay,cy)}var ly=new Map;function cy(i,e){let t=ot[e];if(t===void 0){let n=ly.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rh(t)}var hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function af(i){return i.replace(hy,uy)}function uy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function dy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function fy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case ws:e="ENVMAP_TYPE_CUBE";break;case Mo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function py(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ws:e="ENVMAP_MODE_REFRACTION";break}return e}function my(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jc:e="ENVMAP_BLENDING_MULTIPLY";break;case pd:e="ENVMAP_BLENDING_MIX";break;case md:e="ENVMAP_BLENDING_ADD";break}return e}function _y(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=dy(t),c=fy(t),h=py(t),u=my(t),d=_y(t),f=sy(t),p=ry(r),g=s.createProgram(),_,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Co).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(_=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ai?ny("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,ty("linearToOutputTexel",t.outputColorSpace),iy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),o=Rh(o),o=rf(o,t),o=of(o,t),a=Rh(a),a=rf(a,t),a=of(a,t),o=af(o),a=af(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=w+_+o,x=w+m+a,T=tf(s,s.VERTEX_SHADER,y),v=tf(s,s.FRAGMENT_SHADER,x);s.attachShader(g,T),s.attachShader(g,v),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(v)||"",B=F.trim(),O=z.trim(),q=N.trim(),V=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,v);else{let ae=sf(s,T,"vertex"),re=sf(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+ae+`
`+re)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||q==="")&&(ie=!1);ie&&(P.diagnostics={runnable:V,programLog:B,vertexShader:{log:O,prefix:_},fragmentShader:{log:q,prefix:m}})}s.deleteShader(T),s.deleteShader(v),C=new br(s,g),S=oy(s,g)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,jx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=v,this}var xy=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ih(e),t.set(e,n)),n}},Ih=class{constructor(e){this.id=xy++,this.code=e,this.usedTimes=0}};function yy(i,e,t,n,s,r,o){let a=new rr,l=new Ph,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function _(S,M,P,F,z){let N=F.fog,B=z.geometry,O=S.isMeshStandardMaterial?F.environment:null,q=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),V=q&&q.mapping===Mo?q.image.height:null,ie=p[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ae=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,re=ae!==void 0?ae.length:0,de=0;B.morphAttributes.position!==void 0&&(de=1),B.morphAttributes.normal!==void 0&&(de=2),B.morphAttributes.color!==void 0&&(de=3);let pe,Me,_e,X;if(ie){let dt=ci[ie];pe=dt.vertexShader,Me=dt.fragmentShader}else pe=S.vertexShader,Me=S.fragmentShader,l.update(S),_e=l.getVertexShaderID(S),X=l.getFragmentShaderID(S);let j=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),me=z.isInstancedMesh===!0,ge=z.isBatchedMesh===!0,Re=!!S.map,Ve=!!S.matcap,L=!!q,ne=!!S.aoMap,J=!!S.lightMap,Q=!!S.bumpMap,K=!!S.normalMap,le=!!S.displacementMap,ce=!!S.emissiveMap,ee=!!S.metalnessMap,we=!!S.roughnessMap,ve=S.anisotropy>0,A=S.clearcoat>0,b=S.dispersion>0,U=S.iridescence>0,G=S.sheen>0,$=S.transmission>0,W=ve&&!!S.anisotropyMap,Se=A&&!!S.clearcoatMap,he=A&&!!S.clearcoatNormalMap,ye=A&&!!S.clearcoatRoughnessMap,Te=U&&!!S.iridescenceMap,fe=U&&!!S.iridescenceThicknessMap,be=G&&!!S.sheenColorMap,Ue=G&&!!S.sheenRoughnessMap,Ge=!!S.specularMap,De=!!S.specularColorMap,$e=!!S.specularIntensityMap,H=$&&!!S.transmissionMap,Ce=$&&!!S.thicknessMap,Le=!!S.gradientMap,Oe=!!S.alphaMap,Ae=S.alphaTest>0,xe=!!S.alphaHash,ke=!!S.extensions,Ze=Ai;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let ut={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:pe,fragmentShader:Me,defines:S.defines,customVertexShaderID:_e,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ge,batchingColor:ge&&z._colorsTexture!==null,instancing:me,instancingColor:me&&z.instanceColor!==null,instancingMorph:me&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ms,alphaToCoverage:!!S.alphaToCoverage,map:Re,matcap:Ve,envMap:L,envMapMode:L&&q.mapping,envMapCubeUVHeight:V,aoMap:ne,lightMap:J,bumpMap:Q,normalMap:K,displacementMap:d&&le,emissiveMap:ce,normalMapObjectSpace:K&&S.normalMapType===Td,normalMapTangentSpace:K&&S.normalMapType===ch,metalnessMap:ee,roughnessMap:we,anisotropy:ve,anisotropyMap:W,clearcoat:A,clearcoatMap:Se,clearcoatNormalMap:he,clearcoatRoughnessMap:ye,dispersion:b,iridescence:U,iridescenceMap:Te,iridescenceThicknessMap:fe,sheen:G,sheenColorMap:be,sheenRoughnessMap:Ue,specularMap:Ge,specularColorMap:De,specularIntensityMap:$e,transmission:$,transmissionMap:H,thicknessMap:Ce,gradientMap:Le,opaque:S.transparent===!1&&S.blending===vi&&S.alphaToCoverage===!1,alphaMap:Oe,alphaTest:Ae,alphaHash:xe,combine:S.combine,mapUv:Re&&g(S.map.channel),aoMapUv:ne&&g(S.aoMap.channel),lightMapUv:J&&g(S.lightMap.channel),bumpMapUv:Q&&g(S.bumpMap.channel),normalMapUv:K&&g(S.normalMap.channel),displacementMapUv:le&&g(S.displacementMap.channel),emissiveMapUv:ce&&g(S.emissiveMap.channel),metalnessMapUv:ee&&g(S.metalnessMap.channel),roughnessMapUv:we&&g(S.roughnessMap.channel),anisotropyMapUv:W&&g(S.anisotropyMap.channel),clearcoatMapUv:Se&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&g(S.sheenRoughnessMap.channel),specularMapUv:Ge&&g(S.specularMap.channel),specularColorMapUv:De&&g(S.specularColorMap.channel),specularIntensityMapUv:$e&&g(S.specularIntensityMap.channel),transmissionMapUv:H&&g(S.transmissionMap.channel),thicknessMapUv:Ce&&g(S.thicknessMap.channel),alphaMapUv:Oe&&g(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(K||ve),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!B.attributes.uv&&(Re||Oe),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:z.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:de,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Re&&S.map.isVideoTexture===!0&&ft.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:ce&&S.emissiveMap.isVideoTexture===!0&&ft.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ft,flipSided:S.side===yn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ke&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&S.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(w(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function w(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let M=p[S.type],P;if(M){let F=ci[M];P=Ud.clone(F.uniforms)}else P=S.uniforms;return P}function T(S,M){let P;for(let F=0,z=h.length;F<z;F++){let N=h[F];if(N.cacheKey===M){P=N,++P.usedTimes;break}}return P===void 0&&(P=new gy(i,M,S,r),h.push(P)),P}function v(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:x,acquireProgram:T,releaseProgram:v,releaseShaderCache:E,programs:h,dispose:C}}function vy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function by(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,p,g,_){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:g,group:_},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=g,m.group=_),e++,m}function a(u,d,f,p,g,_){let m=o(u,d,f,p,g,_);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,p,g,_){let m=o(u,d,f,p,g,_);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||by),n.length>1&&n.sort(d||cf),s.length>1&&s.sort(d||cf)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function My(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new hf,i.set(n,[o])):s>=r.length?(o=new hf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ke};break;case"SpotLight":t={position:new D,direction:new D,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ty=0;function Ay(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ey(i){let e=new Sy,t=wy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new bt,o=new bt;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,g=0,_=0,m=0,w=0,y=0,x=0,T=0,v=0,E=0;c.sort(Ay);for(let S=0,M=c.length;S<M;S++){let P=c[S],F=P.color,z=P.intensity,N=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*z,u+=F.g*z,d+=F.b*z;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],z);E++}else if(P.isDirectionalLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,V=t.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=P.shadow.matrix,w++}n.directional[f]=O,f++}else if(P.isSpotLight){let O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(F).multiplyScalar(z),O.distance=N,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[g]=O;let q=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,q.updateMatrices(P),P.castShadow&&v++),n.spotLightMatrix[g]=q.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.spotShadow[g]=V,n.spotShadowMap[g]=B,x++}g++}else if(P.isRectAreaLight){let O=e.get(P);O.color.copy(F).multiplyScalar(z),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=O,_++}else if(P.isPointLight){let O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let q=P.shadow,V=t.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=P.shadow.matrix,y++}n.point[p]=O,p++}else if(P.isHemisphereLight){let O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(z),O.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[m]=O,m++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==g||C.rectAreaLength!==_||C.hemiLength!==m||C.numDirectionalShadows!==w||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=_,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-v,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=E,C.directionalLength=f,C.pointLength=p,C.spotLength=g,C.rectAreaLength=_,C.hemiLength=m,C.numDirectionalShadows=w,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=E,n.version=Ty++)}function l(c,h){let u=0,d=0,f=0,p=0,g=0,_=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let y=c[m];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(_),u++}else if(y.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(_),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(_),f++}else if(y.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(_),d++}else if(y.isHemisphereLight){let x=n.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(_),g++}}}return{setup:a,setupView:l,state:n}}function uf(i){let e=new Ey(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Cy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new uf(i),e.set(s,[a])):r>=o.length?(a=new uf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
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
}`;function Iy(i,e,t){let n=new ar,s=new Ee,r=new Ee,o=new Ot,a=new Ua({depthPacking:wd}),l=new ka,c={},h=t.maxTextureSize,u={[yi]:yn,[yn]:yi,[Ft]:Ft},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Ry,fragmentShader:Py}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ct;p.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Be(p,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zc;let m=this.type;this.render=function(v,E,C){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||v.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ti),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=m!==oi&&this.type===oi,N=m===oi&&this.type!==oi;for(let B=0,O=v.length;B<O;B++){let q=v[B],V=q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ie=V.getFrameExtents();if(s.multiply(ie),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||z===!0||N===!0){let re=this.type!==oi?{minFilter:An,magFilter:An}:{};V.map!==null&&V.map.dispose(),V.map=new Gn(s.x,s.y,re),V.map.texture.name=q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ae=V.getViewportCount();for(let re=0;re<ae;re++){let de=V.getViewport(re);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),F.viewport(o),V.updateMatrices(q,re),n=V.getFrustum(),x(E,C,V.camera,q,this.type)}V.isPointLightShadow!==!0&&this.type===oi&&w(V,C),V.needsUpdate=!1}m=this.type,_.needsUpdate=!1,i.setRenderTarget(S,M,P)};function w(v,E){let C=e.update(g);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Gn(s.x,s.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(E,null,C,d,g,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(E,null,C,f,g,null)}function y(v,E,C,S){let M=null,P=C.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=M.uuid,z=E.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let B=N[z];B===void 0&&(B=M.clone(),N[z]=B,E.addEventListener("dispose",T)),M=B}if(M.visible=E.visible,M.wireframe=E.wireframe,S===oi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=C}return M}function x(v,E,C,S,M){if(v.visible===!1)return;if(v.layers.test(E.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&M===oi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,v.matrixWorld);let z=e.update(v),N=v.material;if(Array.isArray(N)){let B=z.groups;for(let O=0,q=B.length;O<q;O++){let V=B[O],ie=N[V.materialIndex];if(ie&&ie.visible){let ae=y(v,ie,S,M);v.onBeforeShadow(i,v,E,C,z,ae,V),i.renderBufferDirect(C,null,z,ae,v,V),v.onAfterShadow(i,v,E,C,z,ae,V)}}}else if(N.visible){let B=y(v,N,S,M);v.onBeforeShadow(i,v,E,C,z,B,null),i.renderBufferDirect(C,null,z,B,v,null),v.onAfterShadow(i,v,E,C,z,B,null)}}let F=v.children;for(let z=0,N=F.length;z<N;z++)x(F[z],E,C,S,M)}function T(v){v.target.removeEventListener("dispose",T);for(let C in c){let S=c[C],M=v.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Ly={[Ya]:Za,[Ka]:Qa,[ja]:el,[ps]:Ja,[Za]:Ya,[Qa]:Ka,[el]:ja,[Ja]:ps};function Dy(i,e){function t(){let H=!1,Ce=new Ot,Le=null,Oe=new Ot(0,0,0,0);return{setMask:function(Ae){Le!==Ae&&!H&&(i.colorMask(Ae,Ae,Ae,Ae),Le=Ae)},setLocked:function(Ae){H=Ae},setClear:function(Ae,xe,ke,Ze,ut){ut===!0&&(Ae*=Ze,xe*=Ze,ke*=Ze),Ce.set(Ae,xe,ke,Ze),Oe.equals(Ce)===!1&&(i.clearColor(Ae,xe,ke,Ze),Oe.copy(Ce))},reset:function(){H=!1,Le=null,Oe.set(-1,0,0,0)}}}function n(){let H=!1,Ce=!1,Le=null,Oe=null,Ae=null;return{setReversed:function(xe){if(Ce!==xe){let ke=e.get("EXT_clip_control");xe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Ce=xe;let Ze=Ae;Ae=null,this.setClear(Ze)}},getReversed:function(){return Ce},setTest:function(xe){xe?j(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(xe){Le!==xe&&!H&&(i.depthMask(xe),Le=xe)},setFunc:function(xe){if(Ce&&(xe=Ly[xe]),Oe!==xe){switch(xe){case Ya:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=xe}},setLocked:function(xe){H=xe},setClear:function(xe){Ae!==xe&&(Ce&&(xe=1-xe),i.clearDepth(xe),Ae=xe)},reset:function(){H=!1,Le=null,Oe=null,Ae=null,Ce=!1}}}function s(){let H=!1,Ce=null,Le=null,Oe=null,Ae=null,xe=null,ke=null,Ze=null,ut=null;return{setTest:function(dt){H||(dt?j(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(dt){Ce!==dt&&!H&&(i.stencilMask(dt),Ce=dt)},setFunc:function(dt,kn,ii){(Le!==dt||Oe!==kn||Ae!==ii)&&(i.stencilFunc(dt,kn,ii),Le=dt,Oe=kn,Ae=ii)},setOp:function(dt,kn,ii){(xe!==dt||ke!==kn||Ze!==ii)&&(i.stencilOp(dt,kn,ii),xe=dt,ke=kn,Ze=ii)},setLocked:function(dt){H=dt},setClear:function(dt){ut!==dt&&(i.clearStencil(dt),ut=dt)},reset:function(){H=!1,Ce=null,Le=null,Oe=null,Ae=null,xe=null,ke=null,Ze=null,ut=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,g=!1,_=null,m=null,w=null,y=null,x=null,T=null,v=null,E=new Ke(0,0,0),C=0,S=!1,M=null,P=null,F=null,z=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=q>=2);let ie=null,ae={},re=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),pe=new Ot().fromArray(re),Me=new Ot().fromArray(de);function _e(H,Ce,Le,Oe){let Ae=new Uint8Array(4),xe=i.createTexture();i.bindTexture(H,xe),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Le;ke++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(Ce+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return xe}let X={};X[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ps),Q(!1),K(Yc),j(i.CULL_FACE),ne(Ti);function j(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function ue(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function me(H,Ce){return u[H]!==Ce?(i.bindFramebuffer(H,Ce),u[H]=Ce,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ce),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function ge(H,Ce){let Le=f,Oe=!1;if(H){Le=d.get(Ce),Le===void 0&&(Le=[],d.set(Ce,Le));let Ae=H.textures;if(Le.length!==Ae.length||Le[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,ke=Ae.length;xe<ke;xe++)Le[xe]=i.COLOR_ATTACHMENT0+xe;Le.length=Ae.length,Oe=!0}}else Le[0]!==i.BACK&&(Le[0]=i.BACK,Oe=!0);Oe&&i.drawBuffers(Le)}function Re(H){return p!==H?(i.useProgram(H),p=H,!0):!1}let Ve={[Oi]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[Ju]:i.FUNC_REVERSE_SUBTRACT};Ve[Qu]=i.MIN,Ve[ed]=i.MAX;let L={[td]:i.ZERO,[nd]:i.ONE,[id]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[rd]:i.DST_ALPHA,[sd]:i.ONE_MINUS_SRC_COLOR,[va]:i.ONE_MINUS_SRC_ALPHA,[ld]:i.ONE_MINUS_DST_COLOR,[od]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[ud]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(H,Ce,Le,Oe,Ae,xe,ke,Ze,ut,dt){if(H===Ti){g===!0&&(ue(i.BLEND),g=!1);return}if(g===!1&&(j(i.BLEND),g=!0),H!==Ku){if(H!==_||dt!==S){if((m!==Oi||x!==Oi)&&(i.blendEquation(i.FUNC_ADD),m=Oi,x=Oi),dt)switch(H){case vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFunc(i.ONE,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}w=null,y=null,T=null,v=null,E.set(0,0,0),C=0,_=H,S=dt}return}Ae=Ae||Ce,xe=xe||Le,ke=ke||Oe,(Ce!==m||Ae!==x)&&(i.blendEquationSeparate(Ve[Ce],Ve[Ae]),m=Ce,x=Ae),(Le!==w||Oe!==y||xe!==T||ke!==v)&&(i.blendFuncSeparate(L[Le],L[Oe],L[xe],L[ke]),w=Le,y=Oe,T=xe,v=ke),(Ze.equals(E)===!1||ut!==C)&&(i.blendColor(Ze.r,Ze.g,Ze.b,ut),E.copy(Ze),C=ut),_=H,S=!1}function J(H,Ce){H.side===Ft?ue(i.CULL_FACE):j(i.CULL_FACE);let Le=H.side===yn;Ce&&(Le=!Le),Q(Le),H.blending===vi&&H.transparent===!1?ne(Ti):ne(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Oe=H.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ce(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function K(H){H!==$u?(j(i.CULL_FACE),H!==P&&(H===Yc?i.cullFace(i.BACK):H===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),P=H}function le(H){H!==F&&(O&&i.lineWidth(H),F=H)}function ce(H,Ce,Le){H?(j(i.POLYGON_OFFSET_FILL),(z!==Ce||N!==Le)&&(i.polygonOffset(Ce,Le),z=Ce,N=Le)):ue(i.POLYGON_OFFSET_FILL)}function ee(H){H?j(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function we(H){H===void 0&&(H=i.TEXTURE0+B-1),ie!==H&&(i.activeTexture(H),ie=H)}function ve(H,Ce,Le){Le===void 0&&(ie===null?Le=i.TEXTURE0+B-1:Le=ie);let Oe=ae[Le];Oe===void 0&&(Oe={type:void 0,texture:void 0},ae[Le]=Oe),(Oe.type!==H||Oe.texture!==Ce)&&(ie!==Le&&(i.activeTexture(Le),ie=Le),i.bindTexture(H,Ce||X[H]),Oe.type=H,Oe.texture=Ce)}function A(){let H=ae[ie];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(H){pe.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),pe.copy(H))}function Ue(H){Me.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Me.copy(H))}function Ge(H,Ce){let Le=c.get(Ce);Le===void 0&&(Le=new WeakMap,c.set(Ce,Le));let Oe=Le.get(H);Oe===void 0&&(Oe=i.getUniformBlockIndex(Ce,H.name),Le.set(H,Oe))}function De(H,Ce){let Oe=c.get(Ce).get(H);l.get(Ce)!==Oe&&(i.uniformBlockBinding(Ce,Oe,H.__bindingPointIndex),l.set(Ce,Oe))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ie=null,ae={},u={},d=new WeakMap,f=[],p=null,g=!1,_=null,m=null,w=null,y=null,x=null,T=null,v=null,E=new Ke(0,0,0),C=0,S=!1,M=null,P=null,F=null,z=null,N=null,pe.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ue,bindFramebuffer:me,drawBuffers:ge,useProgram:Re,setBlending:ne,setMaterial:J,setFlipSided:Q,setCullFace:K,setLineWidth:le,setPolygonOffset:ce,setScissorTest:ee,activeTexture:we,bindTexture:ve,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:U,texImage2D:Te,texImage3D:fe,updateUBOMapping:Ge,uniformBlockBinding:De,texStorage2D:he,texStorage3D:ye,texSubImage2D:G,texSubImage3D:$,compressedTexSubImage2D:W,compressedTexSubImage3D:Se,scissor:be,viewport:Ue,reset:$e}}function Fy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,b){return f?new OffscreenCanvas(A,b):$r("canvas")}function g(A,b,U){let G=1,$=ve(A);if(($.width>U||$.height>U)&&(G=U/Math.max($.width,$.height)),G<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let W=Math.floor(G*$.width),Se=Math.floor(G*$.height);u===void 0&&(u=p(W,Se));let he=b?p(W,Se):u;return he.width=W,he.height=Se,he.getContext("2d").drawImage(A,0,0,W,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+W+"x"+Se+")."),he}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function _(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,b,U,G,$=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=b;if(b===i.RED&&(U===i.FLOAT&&(W=i.R32F),U===i.HALF_FLOAT&&(W=i.R16F),U===i.UNSIGNED_BYTE&&(W=i.R8)),b===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.R8UI),U===i.UNSIGNED_SHORT&&(W=i.R16UI),U===i.UNSIGNED_INT&&(W=i.R32UI),U===i.BYTE&&(W=i.R8I),U===i.SHORT&&(W=i.R16I),U===i.INT&&(W=i.R32I)),b===i.RG&&(U===i.FLOAT&&(W=i.RG32F),U===i.HALF_FLOAT&&(W=i.RG16F),U===i.UNSIGNED_BYTE&&(W=i.RG8)),b===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RG8UI),U===i.UNSIGNED_SHORT&&(W=i.RG16UI),U===i.UNSIGNED_INT&&(W=i.RG32UI),U===i.BYTE&&(W=i.RG8I),U===i.SHORT&&(W=i.RG16I),U===i.INT&&(W=i.RG32I)),b===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGB8UI),U===i.UNSIGNED_SHORT&&(W=i.RGB16UI),U===i.UNSIGNED_INT&&(W=i.RGB32UI),U===i.BYTE&&(W=i.RGB8I),U===i.SHORT&&(W=i.RGB16I),U===i.INT&&(W=i.RGB32I)),b===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),U===i.UNSIGNED_INT&&(W=i.RGBA32UI),U===i.BYTE&&(W=i.RGBA8I),U===i.SHORT&&(W=i.RGBA16I),U===i.INT&&(W=i.RGBA32I)),b===i.RGB&&(U===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),b===i.RGBA){let Se=$?Xr:ft.getTransfer(G);U===i.FLOAT&&(W=i.RGBA32F),U===i.HALF_FLOAT&&(W=i.RGBA16F),U===i.UNSIGNED_BYTE&&(W=Se===vt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function x(A,b){let U;return A?b===null||b===$i||b===gr?U=i.DEPTH24_STENCIL8:b===li?U=i.DEPTH32F_STENCIL8:b===_r&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$i||b===gr?U=i.DEPTH_COMPONENT24:b===li?U=i.DEPTH_COMPONENT32F:b===_r&&(U=i.DEPTH_COMPONENT16),U}function T(A,b){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==An&&A.minFilter!==Kn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function v(A){let b=A.target;b.removeEventListener("dispose",v),C(b),b.isVideoTexture&&h.delete(b)}function E(A){let b=A.target;b.removeEventListener("dispose",E),M(b)}function C(A){let b=n.get(A);if(b.__webglInit===void 0)return;let U=A.source,G=d.get(U);if(G){let $=G[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(A),Object.keys(G).length===0&&d.delete(U)}n.remove(A)}function S(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let U=A.source,G=d.get(U);delete G[b.__cacheKey],o.memory.textures--}function M(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(b.__webglFramebuffer[G]))for(let $=0;$<b.__webglFramebuffer[G].length;$++)i.deleteFramebuffer(b.__webglFramebuffer[G][$]);else i.deleteFramebuffer(b.__webglFramebuffer[G]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[G])}else{if(Array.isArray(b.__webglFramebuffer))for(let G=0;G<b.__webglFramebuffer.length;G++)i.deleteFramebuffer(b.__webglFramebuffer[G]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let G=0;G<b.__webglColorRenderbuffer.length;G++)b.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[G]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let U=A.textures;for(let G=0,$=U.length;G<$;G++){let W=n.get(U[G]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(U[G])}n.remove(A)}let P=0;function F(){P=0}function z(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function N(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function B(A,b){let U=n.get(A);if(A.isVideoTexture&&ee(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&U.__version!==A.version){let G=A.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(U,A,b);return}}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+b)}function O(A,b){let U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){X(U,A,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+b)}function q(A,b){let U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){X(U,A,b);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+b)}function V(A,b){let U=n.get(A);if(A.version>0&&U.__version!==A.version){j(U,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+b)}let ie={[er]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},ae={[An]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[il]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},re={[Ad]:i.NEVER,[Ld]:i.ALWAYS,[Ed]:i.LESS,[hh]:i.LEQUAL,[Cd]:i.EQUAL,[Id]:i.GEQUAL,[Rd]:i.GREATER,[Pd]:i.NOTEQUAL};function de(A,b){if(b.type===li&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Kn||b.magFilter===il||b.magFilter===So||b.magFilter===qi||b.minFilter===Kn||b.minFilter===il||b.minFilter===So||b.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ie[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ie[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ie[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ae[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ae[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,re[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===An||b.minFilter!==So&&b.minFilter!==qi||b.type===li&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function pe(A,b){let U=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",v));let G=b.source,$=d.get(G);$===void 0&&($={},d.set(G,$));let W=N(b);if(W!==A.__cacheKey){$[W]===void 0&&($[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),$[W].usedTimes++;let Se=$[A.__cacheKey];Se!==void 0&&($[A.__cacheKey].usedTimes--,Se.usedTimes===0&&S(b)),A.__cacheKey=W,A.__webglTexture=$[W].texture}return U}function Me(A,b,U){return Math.floor(Math.floor(A/U)/b)}function _e(A,b,U,G){let W=A.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,U,G,b.data);else{W.sort((fe,be)=>fe.start-be.start);let Se=0;for(let fe=1;fe<W.length;fe++){let be=W[Se],Ue=W[fe],Ge=be.start+be.count,De=Me(Ue.start,b.width,4),$e=Me(be.start,b.width,4);Ue.start<=Ge+1&&De===$e&&Me(Ue.start+Ue.count-1,b.width,4)===De?be.count=Math.max(be.count,Ue.start+Ue.count-be.start):(++Se,W[Se]=Ue)}W.length=Se+1;let he=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),Te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let fe=0,be=W.length;fe<be;fe++){let Ue=W[fe],Ge=Math.floor(Ue.start/4),De=Math.ceil(Ue.count/4),$e=Ge%b.width,H=Math.floor(Ge/b.width),Ce=De,Le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,$e,H,Ce,Le,U,G,b.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function X(A,b,U){let G=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(G=i.TEXTURE_3D);let $=pe(A,b),W=b.source;t.bindTexture(G,A.__webglTexture,i.TEXTURE0+U);let Se=n.get(W);if(W.version!==Se.__version||$===!0){t.activeTexture(i.TEXTURE0+U);let he=ft.getPrimaries(ft.workingColorSpace),ye=b.colorSpace===Ci?null:ft.getPrimaries(b.colorSpace),Te=b.colorSpace===Ci||he===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let fe=g(b.image,!1,s.maxTextureSize);fe=we(b,fe);let be=r.convert(b.format,b.colorSpace),Ue=r.convert(b.type),Ge=y(b.internalFormat,be,Ue,b.colorSpace,b.isVideoTexture);de(G,b);let De,$e=b.mipmaps,H=b.isVideoTexture!==!0,Ce=Se.__version===void 0||$===!0,Le=W.dataReady,Oe=T(b,fe);if(b.isDepthTexture)Ge=x(b.format===xr,b.type),Ce&&(H?t.texStorage2D(i.TEXTURE_2D,1,Ge,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Ge,fe.width,fe.height,0,be,Ue,null));else if(b.isDataTexture)if($e.length>0){H&&Ce&&t.texStorage2D(i.TEXTURE_2D,Oe,Ge,$e[0].width,$e[0].height);for(let Ae=0,xe=$e.length;Ae<xe;Ae++)De=$e[Ae],H?Le&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,De.width,De.height,be,Ue,De.data):t.texImage2D(i.TEXTURE_2D,Ae,Ge,De.width,De.height,0,be,Ue,De.data);b.generateMipmaps=!1}else H?(Ce&&t.texStorage2D(i.TEXTURE_2D,Oe,Ge,fe.width,fe.height),Le&&_e(b,fe,be,Ue)):t.texImage2D(i.TEXTURE_2D,0,Ge,fe.width,fe.height,0,be,Ue,fe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){H&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Ge,$e[0].width,$e[0].height,fe.depth);for(let Ae=0,xe=$e.length;Ae<xe;Ae++)if(De=$e[Ae],b.format!==En)if(be!==null)if(H){if(Le)if(b.layerUpdates.size>0){let ke=yh(De.width,De.height,b.format,b.type);for(let Ze of b.layerUpdates){let ut=De.data.subarray(Ze*ke/De.data.BYTES_PER_ELEMENT,(Ze+1)*ke/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,Ze,De.width,De.height,1,be,ut)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,De.width,De.height,fe.depth,be,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,Ge,De.width,De.height,fe.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,De.width,De.height,fe.depth,be,Ue,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,Ge,De.width,De.height,fe.depth,0,be,Ue,De.data)}else{H&&Ce&&t.texStorage2D(i.TEXTURE_2D,Oe,Ge,$e[0].width,$e[0].height);for(let Ae=0,xe=$e.length;Ae<xe;Ae++)De=$e[Ae],b.format!==En?be!==null?H?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,De.width,De.height,be,De.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,Ge,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Le&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,De.width,De.height,be,Ue,De.data):t.texImage2D(i.TEXTURE_2D,Ae,Ge,De.width,De.height,0,be,Ue,De.data)}else if(b.isDataArrayTexture)if(H){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Ge,fe.width,fe.height,fe.depth),Le)if(b.layerUpdates.size>0){let Ae=yh(fe.width,fe.height,b.format,b.type);for(let xe of b.layerUpdates){let ke=fe.data.subarray(xe*Ae/fe.data.BYTES_PER_ELEMENT,(xe+1)*Ae/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,fe.width,fe.height,1,be,Ue,ke)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,be,Ue,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,fe.width,fe.height,fe.depth,0,be,Ue,fe.data);else if(b.isData3DTexture)H?(Ce&&t.texStorage3D(i.TEXTURE_3D,Oe,Ge,fe.width,fe.height,fe.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,be,Ue,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,fe.width,fe.height,fe.depth,0,be,Ue,fe.data);else if(b.isFramebufferTexture){if(Ce)if(H)t.texStorage2D(i.TEXTURE_2D,Oe,Ge,fe.width,fe.height);else{let Ae=fe.width,xe=fe.height;for(let ke=0;ke<Oe;ke++)t.texImage2D(i.TEXTURE_2D,ke,Ge,Ae,xe,0,be,Ue,null),Ae>>=1,xe>>=1}}else if($e.length>0){if(H&&Ce){let Ae=ve($e[0]);t.texStorage2D(i.TEXTURE_2D,Oe,Ge,Ae.width,Ae.height)}for(let Ae=0,xe=$e.length;Ae<xe;Ae++)De=$e[Ae],H?Le&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,be,Ue,De):t.texImage2D(i.TEXTURE_2D,Ae,Ge,be,Ue,De);b.generateMipmaps=!1}else if(H){if(Ce){let Ae=ve(fe);t.texStorage2D(i.TEXTURE_2D,Oe,Ge,Ae.width,Ae.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ue,fe)}else t.texImage2D(i.TEXTURE_2D,0,Ge,be,Ue,fe);_(b)&&m(G),Se.__version=W.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function j(A,b,U){if(b.image.length!==6)return;let G=pe(A,b),$=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+U);let W=n.get($);if($.version!==W.__version||G===!0){t.activeTexture(i.TEXTURE0+U);let Se=ft.getPrimaries(ft.workingColorSpace),he=b.colorSpace===Ci?null:ft.getPrimaries(b.colorSpace),ye=b.colorSpace===Ci||Se===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Te=b.isCompressedTexture||b.image[0].isCompressedTexture,fe=b.image[0]&&b.image[0].isDataTexture,be=[];for(let xe=0;xe<6;xe++)!Te&&!fe?be[xe]=g(b.image[xe],!0,s.maxCubemapSize):be[xe]=fe?b.image[xe].image:b.image[xe],be[xe]=we(b,be[xe]);let Ue=be[0],Ge=r.convert(b.format,b.colorSpace),De=r.convert(b.type),$e=y(b.internalFormat,Ge,De,b.colorSpace),H=b.isVideoTexture!==!0,Ce=W.__version===void 0||G===!0,Le=$.dataReady,Oe=T(b,Ue);de(i.TEXTURE_CUBE_MAP,b);let Ae;if(Te){H&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,$e,Ue.width,Ue.height);for(let xe=0;xe<6;xe++){Ae=be[xe].mipmaps;for(let ke=0;ke<Ae.length;ke++){let Ze=Ae[ke];b.format!==En?Ge!==null?H?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke,0,0,Ze.width,Ze.height,Ge,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke,$e,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke,0,0,Ze.width,Ze.height,Ge,De,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke,$e,Ze.width,Ze.height,0,Ge,De,Ze.data)}}}else{if(Ae=b.mipmaps,H&&Ce){Ae.length>0&&Oe++;let xe=ve(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,$e,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(fe){H?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,be[xe].width,be[xe].height,Ge,De,be[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,$e,be[xe].width,be[xe].height,0,Ge,De,be[xe].data);for(let ke=0;ke<Ae.length;ke++){let ut=Ae[ke].image[xe].image;H?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke+1,0,0,ut.width,ut.height,Ge,De,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke+1,$e,ut.width,ut.height,0,Ge,De,ut.data)}}else{H?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ge,De,be[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,$e,Ge,De,be[xe]);for(let ke=0;ke<Ae.length;ke++){let Ze=Ae[ke];H?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke+1,0,0,Ge,De,Ze.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke+1,$e,Ge,De,Ze.image[xe])}}}_(b)&&m(i.TEXTURE_CUBE_MAP),W.__version=$.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ue(A,b,U,G,$,W){let Se=r.convert(U.format,U.colorSpace),he=r.convert(U.type),ye=y(U.internalFormat,Se,he,U.colorSpace),Te=n.get(b),fe=n.get(U);if(fe.__renderTarget=b,!Te.__hasExternalTextures){let be=Math.max(1,b.width>>W),Ue=Math.max(1,b.height>>W);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,W,ye,be,Ue,b.depth,0,Se,he,null):t.texImage2D($,W,ye,be,Ue,0,Se,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ce(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,$,fe.__webglTexture,0,le(b)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,$,fe.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(A,b,U){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let G=b.depthTexture,$=G&&G.isDepthTexture?G.type:null,W=x(b.stencilBuffer,$),Se=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=le(b);ce(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,W,b.width,b.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,W,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,W,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,A)}else{let G=b.textures;for(let $=0;$<G.length;$++){let W=G[$],Se=r.convert(W.format,W.colorSpace),he=r.convert(W.type),ye=y(W.internalFormat,Se,he,W.colorSpace),Te=le(b);U&&ce(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,ye,b.width,b.height):ce(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,ye,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ye,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(b.depthTexture);G.__renderTarget=b,(!G.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);let $=G.__webglTexture,W=le(b);if(b.depthTexture.format===tr)ce(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(b.depthTexture.format===xr)ce(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Re(A){let b=n.get(A),U=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let G=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),G){let $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,G.removeEventListener("dispose",$)};G.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=G}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let G=A.texture.mipmaps;G&&G.length>0?ge(b.__webglFramebuffer[0],A):ge(b.__webglFramebuffer,A)}else if(U){b.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[G]),b.__webglDepthbuffer[G]===void 0)b.__webglDepthbuffer[G]=i.createRenderbuffer(),me(b.__webglDepthbuffer[G],A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=b.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,W)}}else{let G=A.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),me(b.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(A,b,U){let G=n.get(A);b!==void 0&&ue(G.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Re(A)}function L(A){let b=A.texture,U=n.get(A),G=n.get(b);A.addEventListener("dispose",E);let $=A.textures,W=A.isWebGLCubeRenderTarget===!0,Se=$.length>1;if(Se||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=b.version,o.memory.textures++),W){U.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer[he]=[];for(let ye=0;ye<b.mipmaps.length;ye++)U.__webglFramebuffer[he][ye]=i.createFramebuffer()}else U.__webglFramebuffer[he]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)U.__webglFramebuffer[he]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(Se)for(let he=0,ye=$.length;he<ye;he++){let Te=n.get($[he]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ce(A)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let he=0;he<$.length;he++){let ye=$[he];U.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[he]);let Te=r.convert(ye.format,ye.colorSpace),fe=r.convert(ye.type),be=y(ye.internalFormat,Te,fe,ye.colorSpace,A.isXRRenderTarget===!0),Ue=le(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,be,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,U.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),me(U.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),de(i.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)ue(U.__webglFramebuffer[he][ye],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ye);else ue(U.__webglFramebuffer[he],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);_(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let he=0,ye=$.length;he<ye;he++){let Te=$[he],fe=n.get(Te),be=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(be=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,fe.__webglTexture),de(be,Te),ue(U.__webglFramebuffer,A,Te,i.COLOR_ATTACHMENT0+he,be,0),_(Te)&&m(be)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(he=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,G.__webglTexture),de(he,b),b.mipmaps&&b.mipmaps.length>0)for(let ye=0;ye<b.mipmaps.length;ye++)ue(U.__webglFramebuffer[ye],A,b,i.COLOR_ATTACHMENT0,he,ye);else ue(U.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,he,0);_(b)&&m(he),t.unbindTexture()}A.depthBuffer&&Re(A)}function ne(A){let b=A.textures;for(let U=0,G=b.length;U<G;U++){let $=b[U];if(_($)){let W=w(A),Se=n.get($).__webglTexture;t.bindTexture(W,Se),m(W),t.unbindTexture()}}}let J=[],Q=[];function K(A){if(A.samples>0){if(ce(A)===!1){let b=A.textures,U=A.width,G=A.height,$=i.COLOR_BUFFER_BIT,W=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(A),he=b.length>1;if(he)for(let Te=0;Te<b.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let ye=A.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Te=0;Te<b.length;Te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Te]);let fe=n.get(b[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,U,G,0,0,U,G,$,i.NEAREST),l===!0&&(J.length=0,Q.length=0,J.push(i.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.resolveDepthBuffer===!1&&(J.push(W),Q.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Te=0;Te<b.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Te]);let fe=n.get(b[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function le(A){return Math.min(s.maxSamples,A.samples)}function ce(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ee(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function we(A,b){let U=A.colorSpace,G=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||U!==ms&&U!==Ci&&(ft.getTransfer(U)===vt?(G!==En||$!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),b}function ve(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=B,this.setTexture2DArray=O,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=Ve,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ce}function Ny(i,e){function t(n,s=Ci){let r,o=ft.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return i.BYTE;if(n===nh)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===rh)return i.ALPHA;if(n===oh)return i.RGB;if(n===En)return i.RGBA;if(n===tr)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===ah)return i.RED;if(n===al)return i.RED_INTEGER;if(n===lh)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===wo||n===To||n===Ao||n===Eo)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===_l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_l)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gl||n===xl||n===yl||n===vl||n===bl||n===Ml||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Nl||n===Ul||n===kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ky=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:Uy,fragmentShader:ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",_=new Lh,m={},w=t.getContextAttributes(),y=null,x=null,T=[],v=[],E=new Ee,C=null,S=new Zt;S.viewport=new Ot;let M=new Zt;M.viewport=new Ot;let P=[S,M],F=new $a,z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=T[X];return j===void 0&&(j=new or,T[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=T[X];return j===void 0&&(j=new or,T[X]=j),j.getGripSpace()},this.getHand=function(X){let j=T[X];return j===void 0&&(j=new or,T[X]=j),j.getHandSpace()};function B(X){let j=v.indexOf(X.inputSource);if(j===-1)return;let ue=T[j];ue!==void 0&&(ue.update(X.inputSource,X.frame,c||o),ue.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let X=0;X<T.length;X++){let j=v[X];j!==null&&(v[X]=null,T[X].disconnect(j))}z=null,N=null,_.reset();for(let X in m)delete m[X];e.setRenderTarget(y),f=null,d=null,u=null,s=null,x=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),w.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,me=null,ge=null;w.depth&&(ge=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=w.stencil?xr:tr,me=w.stencil?gr:$i);let Re={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Gn(d.textureWidth,d.textureHeight,{format:En,type:ei,depthTexture:new no(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Gn(f.framebufferWidth,f.framebufferHeight,{format:En,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(X){for(let j=0;j<X.removed.length;j++){let ue=X.removed[j],me=v.indexOf(ue);me>=0&&(v[me]=null,T[me].disconnect(ue))}for(let j=0;j<X.added.length;j++){let ue=X.added[j],me=v.indexOf(ue);if(me===-1){for(let Re=0;Re<T.length;Re++)if(Re>=v.length){v.push(ue),me=Re;break}else if(v[Re]===null){v[Re]=ue,me=Re;break}if(me===-1)break}let ge=T[me];ge&&ge.connect(ue)}}let V=new D,ie=new D;function ae(X,j,ue){V.setFromMatrixPosition(j.matrixWorld),ie.setFromMatrixPosition(ue.matrixWorld);let me=V.distanceTo(ie),ge=j.projectionMatrix.elements,Re=ue.projectionMatrix.elements,Ve=ge[14]/(ge[10]-1),L=ge[14]/(ge[10]+1),ne=(ge[9]+1)/ge[5],J=(ge[9]-1)/ge[5],Q=(ge[8]-1)/ge[0],K=(Re[8]+1)/Re[0],le=Ve*Q,ce=Ve*K,ee=me/(-Q+K),we=ee*-Q;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(we),X.translateZ(ee),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ge[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let ve=Ve+ee,A=L+ee,b=le-we,U=ce+(me-we),G=ne*L/A*ve,$=J*L/A*ve;X.projectionMatrix.makePerspective(b,U,G,$,ve,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function re(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,ue=X.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(ue=_.depthFar)),F.near=M.near=S.near=j,F.far=M.far=S.far=ue,(z!==F.near||N!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,N=F.far),F.layers.mask=X.layers.mask|6,S.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let me=X.parent,ge=F.cameras;re(F,me);for(let Re=0;Re<ge.length;Re++)re(ge[Re],me);ge.length===2?ae(F,S,M):F.projectionMatrix.copy(S.projectionMatrix),de(X,F,me)};function de(X,j,ue){ue===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(ue.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=nr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(F)},this.getCameraTexture=function(X){return m[X]};let pe=null;function Me(X,j){if(h=j.getViewerPose(c||o),p=j,h!==null){let ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let me=!1;ue.length!==F.cameras.length&&(F.cameras.length=0,me=!0);for(let L=0;L<ue.length;L++){let ne=ue[L],J=null;if(f!==null)J=f.getViewport(ne);else{let K=u.getViewSubImage(d,ne);J=K.viewport,L===0&&(e.setRenderTargetTextures(x,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(x))}let Q=P[L];Q===void 0&&(Q=new Zt,Q.layers.enable(L),Q.viewport=new Ot,P[L]=Q),Q.matrix.fromArray(ne.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ne.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(J.x,J.y,J.width,J.height),L===0&&(F.matrix.copy(Q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),me===!0&&F.cameras.push(Q)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let L=u.getDepthInformation(ue[0]);L&&L.isValid&&L.texture&&_.init(L,s.renderState)}if(ge&&ge.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<ue.length;L++){let ne=ue[L].camera;if(ne){let J=m[ne];J||(J=new io,m[ne]=J);let Q=u.getCameraImage(ne);J.sourceTexture=Q}}}}for(let ue=0;ue<T.length;ue++){let me=v[ue],ge=T[ue];me!==null&&ge!==void 0&&ge.update(me,j,c||o)}pe&&pe(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let _e=new df;_e.setAnimationLoop(Me),this.setAnimationLoop=function(X){pe=X},this.dispose=function(){}}},Cs=new jn,Oy=new bt;function By(i,e){function t(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function n(_,m){m.color.getRGB(_.fogColor.value,mh(i)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,w,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(_,m):m.isMeshToonMaterial?(r(_,m),u(_,m)):m.isMeshPhongMaterial?(r(_,m),h(_,m)):m.isMeshStandardMaterial?(r(_,m),d(_,m),m.isMeshPhysicalMaterial&&f(_,m,x)):m.isMeshMatcapMaterial?(r(_,m),p(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),g(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(o(_,m),m.isLineDashedMaterial&&a(_,m)):m.isPointsMaterial?l(_,m,w,y):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,t(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===yn&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,t(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===yn&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,t(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,t(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let w=e.get(m),y=w.envMap,x=w.envMapRotation;y&&(_.envMap.value=y,Cs.copy(x),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),_.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(Cs)),_.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,_.aoMapTransform))}function o(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform))}function a(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,w,y){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*w,_.scale.value=y*.5,m.map&&(_.map.value=m.map,t(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function u(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function d(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function f(_,m,w){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=w.texture,_.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,m){m.matcap&&(_.matcap.value=m.matcap)}function g(_,m){let w=e.get(m).light;_.referencePosition.value.setFromMatrixPosition(w.matrixWorld),_.nearDistance.value=w.shadow.camera.near,_.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,y){let x=y.program;n.uniformBlockBinding(w,x)}function c(w,y){let x=s[w.id];x===void 0&&(p(w),x=h(w),s[w.id]=x,w.addEventListener("dispose",_));let T=y.program;n.updateUBOMapping(w,T);let v=e.render.frame;r[w.id]!==v&&(d(w),r[w.id]=v)}function h(w){let y=u();w.__bindingPointIndex=y;let x=i.createBuffer(),T=w.__size,v=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let y=s[w.id],x=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let v=0,E=x.length;v<E;v++){let C=Array.isArray(x[v])?x[v]:[x[v]];for(let S=0,M=C.length;S<M;S++){let P=C[S];if(f(P,v,S,T)===!0){let F=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],N=0;for(let B=0;B<z.length;B++){let O=z[B],q=g(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,F+N,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,N),N+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,y,x,T){let v=w.value,E=y+"_"+x;if(T[E]===void 0)return typeof v=="number"||typeof v=="boolean"?T[E]=v:T[E]=v.clone(),!0;{let C=T[E];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return T[E]=v,!0}else if(C.equals(v)===!1)return C.copy(v),!0}return!1}function p(w){let y=w.uniforms,x=0,T=16;for(let E=0,C=y.length;E<C;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,P=S.length;M<P;M++){let F=S[M],z=Array.isArray(F.value)?F.value:[F.value];for(let N=0,B=z.length;N<B;N++){let O=z[N],q=g(O),V=x%T,ie=V%q.boundary,ae=V+ie;x+=ie,ae!==0&&T-ae<q.storage&&(x+=T-ae),F.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=q.storage}}}let v=x%T;return v>0&&(x+=T-v),w.__size=x,w.__cache={},this}function g(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function _(w){let y=w.target;y.removeEventListener("dispose",_);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Vl=class{constructor(e={}){let{canvas:t=Dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,w=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=nn;let v=0,E=0,C=null,S=-1,M=null,P=new Ot,F=new Ot,z=null,N=new Ke(0),B=0,O=t.width,q=t.height,V=1,ie=null,ae=null,re=new Ot(0,0,O,q),de=new Ot(0,0,O,q),pe=!1,Me=new ar,_e=!1,X=!1,j=new bt,ue=new D,me=new Ot,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ve(){return C===null?V:1}let L=n;function ne(I,Y){return t.getContext(I,Y)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),L===null){let Y="webgl2";if(L=ne(Y,I),L===null)throw ne(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let J,Q,K,le,ce,ee,we,ve,A,b,U,G,$,W,Se,he,ye,Te,fe,be,Ue,Ge,De,$e;function H(){J=new sx(L),J.init(),Ge=new Ny(L,J),Q=new jg(L,J,e,Ge),K=new Dy(L,J),Q.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),le=new ax(L),ce=new vy,ee=new Fy(L,J,K,ce,Q,Ge,le),we=new Qg(x),ve=new ix(x),A=new f0(L),De=new Zg(L,A),b=new rx(L,A,le,De),U=new cx(L,b,A,le),fe=new lx(L,Q,ee),he=new Jg(ce),G=new yy(x,we,ve,J,Q,De,he),$=new By(x,ce),W=new My,Se=new Cy(J),Te=new Yg(x,we,ve,K,U,f,l),ye=new Iy(x,U,Q),$e=new zy(L,le,Q,K),be=new Kg(L,J,le),Ue=new ox(L,J,le),le.programs=G.programs,x.capabilities=Q,x.extensions=J,x.properties=ce,x.renderLists=W,x.shadowMap=ye,x.state=K,x.info=le}H();let Ce=new Dh(x,L);this.xr=Ce,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=J.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=J.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(I){I!==void 0&&(V=I,this.setSize(O,q,!1))},this.getSize=function(I){return I.set(O,q)},this.setSize=function(I,Y,se=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,q=Y,t.width=Math.floor(I*V),t.height=Math.floor(Y*V),se===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(O*V,q*V).floor()},this.setDrawingBufferSize=function(I,Y,se){O=I,q=Y,V=se,t.width=Math.floor(I*se),t.height=Math.floor(Y*se),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(re)},this.setViewport=function(I,Y,se,oe){I.isVector4?re.set(I.x,I.y,I.z,I.w):re.set(I,Y,se,oe),K.viewport(P.copy(re).multiplyScalar(V).round())},this.getScissor=function(I){return I.copy(de)},this.setScissor=function(I,Y,se,oe){I.isVector4?de.set(I.x,I.y,I.z,I.w):de.set(I,Y,se,oe),K.scissor(F.copy(de).multiplyScalar(V).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(I){K.setScissorTest(pe=I)},this.setOpaqueSort=function(I){ie=I},this.setTransparentSort=function(I){ae=I},this.getClearColor=function(I){return I.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,se=!0){let oe=0;if(I){let Z=!1;if(C!==null){let Pe=C.texture.format;Z=Pe===cl||Pe===ll||Pe===al}if(Z){let Pe=C.texture.type,Ne=Pe===ei||Pe===$i||Pe===_r||Pe===gr||Pe===rl||Pe===ol,We=Te.getClearColor(),ze=Te.getClearAlpha(),Qe=We.r,tt=We.g,Ye=We.b;Ne?(p[0]=Qe,p[1]=tt,p[2]=Ye,p[3]=ze,L.clearBufferuiv(L.COLOR,0,p)):(g[0]=Qe,g[1]=tt,g[2]=Ye,g[3]=ze,L.clearBufferiv(L.COLOR,0,g))}else oe|=L.COLOR_BUFFER_BIT}Y&&(oe|=L.DEPTH_BUFFER_BIT),se&&(oe|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Te.dispose(),W.dispose(),Se.dispose(),ce.dispose(),we.dispose(),ve.dispose(),U.dispose(),De.dispose(),$e.dispose(),G.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",ii),Ce.removeEventListener("sessionend",cu),os.stop()};function Le(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=le.autoReset,Y=ye.enabled,se=ye.autoUpdate,oe=ye.needsUpdate,Z=ye.type;H(),le.autoReset=I,ye.enabled=Y,ye.autoUpdate=se,ye.needsUpdate=oe,ye.type=Z}function Ae(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function xe(I){let Y=I.target;Y.removeEventListener("dispose",xe),ke(Y)}function ke(I){Ze(I),ce.remove(I)}function Ze(I){let Y=ce.get(I).programs;Y!==void 0&&(Y.forEach(function(se){G.releaseProgram(se)}),I.isShaderMaterial&&G.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,se,oe,Z,Pe){Y===null&&(Y=ge);let Ne=Z.isMesh&&Z.matrixWorld.determinant()<0,We=Bp(I,Y,se,oe,Z);K.setMaterial(oe,Ne);let ze=se.index,Qe=1;if(oe.wireframe===!0){if(ze=b.getWireframeAttribute(se),ze===void 0)return;Qe=2}let tt=se.drawRange,Ye=se.attributes.position,lt=tt.start*Qe,St=(tt.start+tt.count)*Qe;Pe!==null&&(lt=Math.max(lt,Pe.start*Qe),St=Math.min(St,(Pe.start+Pe.count)*Qe)),ze!==null?(lt=Math.max(lt,0),St=Math.min(St,ze.count)):Ye!=null&&(lt=Math.max(lt,0),St=Math.min(St,Ye.count));let Vt=St-lt;if(Vt<0||Vt===1/0)return;De.setup(Z,oe,We,se,ze);let Pt,At=be;if(ze!==null&&(Pt=A.get(ze),At=Ue,At.setIndex(Pt)),Z.isMesh)oe.wireframe===!0?(K.setLineWidth(oe.wireframeLinewidth*Ve()),At.setMode(L.LINES)):At.setMode(L.TRIANGLES);else if(Z.isLine){let je=oe.linewidth;je===void 0&&(je=1),K.setLineWidth(je*Ve()),Z.isLineSegments?At.setMode(L.LINES):Z.isLineLoop?At.setMode(L.LINE_LOOP):At.setMode(L.LINE_STRIP)}else Z.isPoints?At.setMode(L.POINTS):Z.isSprite&&At.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))At.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let je=Z._multiDrawStarts,Nt=Z._multiDrawCounts,pt=Z._multiDrawCount,Pn=ze?A.get(ze).bytesPerElement:1,Os=ce.get(oe).currentProgram.getUniforms();for(let In=0;In<pt;In++)Os.setValue(L,"_gl_DrawID",In),At.render(je[In]/Pn,Nt[In])}else if(Z.isInstancedMesh)At.renderInstances(lt,Vt,Z.count);else if(se.isInstancedBufferGeometry){let je=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Nt=Math.min(se.instanceCount,je);At.renderInstances(lt,Vt,Nt)}else At.render(lt,Vt)};function ut(I,Y,se){I.transparent===!0&&I.side===Ft&&I.forceSinglePass===!1?(I.side=yn,I.needsUpdate=!0,Ho(I,Y,se),I.side=yi,I.needsUpdate=!0,Ho(I,Y,se),I.side=Ft):Ho(I,Y,se)}this.compile=function(I,Y,se=null){se===null&&(se=I),m=Se.get(se),m.init(Y),y.push(m),se.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),I!==se&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let oe=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Pe=Z.material;if(Pe)if(Array.isArray(Pe))for(let Ne=0;Ne<Pe.length;Ne++){let We=Pe[Ne];ut(We,se,Z),oe.add(We)}else ut(Pe,se,Z),oe.add(Pe)}),m=y.pop(),oe},this.compileAsync=function(I,Y,se=null){let oe=this.compile(I,Y,se);return new Promise(Z=>{function Pe(){if(oe.forEach(function(Ne){ce.get(Ne).currentProgram.isReady()&&oe.delete(Ne)}),oe.size===0){Z(I);return}setTimeout(Pe,10)}J.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let dt=null;function kn(I){dt&&dt(I)}function ii(){os.stop()}function cu(){os.start()}let os=new df;os.setAnimationLoop(kn),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(I){dt=I,Ce.setAnimationLoop(I),I===null?os.stop():os.start()},Ce.addEventListener("sessionstart",ii),Ce.addEventListener("sessionend",cu),this.render=function(I,Y){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(I,Y,this);if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(Y),Y=Ce.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,Y,C),m=Se.get(I,y.length),m.init(Y),y.push(m),j.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Me.setFromProjectionMatrix(j,Zn,Y.reversedDepth),X=this.localClippingEnabled,_e=he.init(this.clippingPlanes,X),_=W.get(I,w.length),_.init(),w.push(_),Ce.enabled===!0&&Ce.isPresenting===!0){let Pe=x.xr.getDepthSensingMesh();Pe!==null&&oc(Pe,Y,-1/0,x.sortObjects)}oc(I,Y,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(ie,ae),Re=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Re&&Te.addToRenderList(_,I),this.info.render.frame++,_e===!0&&he.beginShadows();let se=m.state.shadowsArray;ye.render(se,I,Y),_e===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=_.opaque,Z=_.transmissive;if(m.setupLights(),Y.isArrayCamera){let Pe=Y.cameras;if(Z.length>0)for(let Ne=0,We=Pe.length;Ne<We;Ne++){let ze=Pe[Ne];uu(oe,Z,I,ze)}Re&&Te.render(I);for(let Ne=0,We=Pe.length;Ne<We;Ne++){let ze=Pe[Ne];hu(_,I,ze,ze.viewport)}}else Z.length>0&&uu(oe,Z,I,Y),Re&&Te.render(I),hu(_,I,Y);C!==null&&E===0&&(ee.updateMultisampleRenderTarget(C),ee.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(x,I,Y),De.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],_e===!0&&he.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?_=w[w.length-1]:_=null};function oc(I,Y,se,oe){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)se=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Me.intersectsSprite(I)){oe&&me.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);let Ne=U.update(I),We=I.material;We.visible&&_.push(I,Ne,We,se,me.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Me.intersectsObject(I))){let Ne=U.update(I),We=I.material;if(oe&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),me.copy(I.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),me.copy(Ne.boundingSphere.center)),me.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(We)){let ze=Ne.groups;for(let Qe=0,tt=ze.length;Qe<tt;Qe++){let Ye=ze[Qe],lt=We[Ye.materialIndex];lt&&lt.visible&&_.push(I,Ne,lt,se,me.z,Ye)}}else We.visible&&_.push(I,Ne,We,se,me.z,null)}}let Pe=I.children;for(let Ne=0,We=Pe.length;Ne<We;Ne++)oc(Pe[Ne],Y,se,oe)}function hu(I,Y,se,oe){let Z=I.opaque,Pe=I.transmissive,Ne=I.transparent;m.setupLightsView(se),_e===!0&&he.setGlobalState(x.clippingPlanes,se),oe&&K.viewport(P.copy(oe)),Z.length>0&&Go(Z,Y,se),Pe.length>0&&Go(Pe,Y,se),Ne.length>0&&Go(Ne,Y,se),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function uu(I,Y,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[oe.id]===void 0&&(m.state.transmissionRenderTarget[oe.id]=new Gn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Ei:ei,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let Pe=m.state.transmissionRenderTarget[oe.id],Ne=oe.viewport||P;Pe.setSize(Ne.z*x.transmissionResolutionScale,Ne.w*x.transmissionResolutionScale);let We=x.getRenderTarget(),ze=x.getActiveCubeFace(),Qe=x.getActiveMipmapLevel();x.setRenderTarget(Pe),x.getClearColor(N),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),Re&&Te.render(se);let tt=x.toneMapping;x.toneMapping=Ai;let Ye=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),m.setupLightsView(oe),_e===!0&&he.setGlobalState(x.clippingPlanes,oe),Go(I,se,oe),ee.updateMultisampleRenderTarget(Pe),ee.updateRenderTargetMipmap(Pe),J.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let St=0,Vt=Y.length;St<Vt;St++){let Pt=Y[St],At=Pt.object,je=Pt.geometry,Nt=Pt.material,pt=Pt.group;if(Nt.side===Ft&&At.layers.test(oe.layers)){let Pn=Nt.side;Nt.side=yn,Nt.needsUpdate=!0,du(At,se,oe,je,Nt,pt),Nt.side=Pn,Nt.needsUpdate=!0,lt=!0}}lt===!0&&(ee.updateMultisampleRenderTarget(Pe),ee.updateRenderTargetMipmap(Pe))}x.setRenderTarget(We,ze,Qe),x.setClearColor(N,B),Ye!==void 0&&(oe.viewport=Ye),x.toneMapping=tt}function Go(I,Y,se){let oe=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,Pe=I.length;Z<Pe;Z++){let Ne=I[Z],We=Ne.object,ze=Ne.geometry,Qe=Ne.group,tt=Ne.material;tt.allowOverride===!0&&oe!==null&&(tt=oe),We.layers.test(se.layers)&&du(We,Y,se,ze,tt,Qe)}}function du(I,Y,se,oe,Z,Pe){I.onBeforeRender(x,Y,se,oe,Z,Pe),I.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(x,Y,se,oe,I,Pe),Z.transparent===!0&&Z.side===Ft&&Z.forceSinglePass===!1?(Z.side=yn,Z.needsUpdate=!0,x.renderBufferDirect(se,Y,oe,Z,I,Pe),Z.side=yi,Z.needsUpdate=!0,x.renderBufferDirect(se,Y,oe,Z,I,Pe),Z.side=Ft):x.renderBufferDirect(se,Y,oe,Z,I,Pe),I.onAfterRender(x,Y,se,oe,Z,Pe)}function Ho(I,Y,se){Y.isScene!==!0&&(Y=ge);let oe=ce.get(I),Z=m.state.lights,Pe=m.state.shadowsArray,Ne=Z.state.version,We=G.getParameters(I,Z.state,Pe,Y,se),ze=G.getProgramCacheKey(We),Qe=oe.programs;oe.environment=I.isMeshStandardMaterial?Y.environment:null,oe.fog=Y.fog,oe.envMap=(I.isMeshStandardMaterial?ve:we).get(I.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Qe===void 0&&(I.addEventListener("dispose",xe),Qe=new Map,oe.programs=Qe);let tt=Qe.get(ze);if(tt!==void 0){if(oe.currentProgram===tt&&oe.lightsStateVersion===Ne)return pu(I,We),tt}else We.uniforms=G.getUniforms(I),I.onBeforeCompile(We,x),tt=G.acquireProgram(We,ze),Qe.set(ze,tt),oe.uniforms=We.uniforms;let Ye=oe.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=he.uniform),pu(I,We),oe.needsLights=Vp(I),oe.lightsStateVersion=Ne,oe.needsLights&&(Ye.ambientLightColor.value=Z.state.ambient,Ye.lightProbe.value=Z.state.probe,Ye.directionalLights.value=Z.state.directional,Ye.directionalLightShadows.value=Z.state.directionalShadow,Ye.spotLights.value=Z.state.spot,Ye.spotLightShadows.value=Z.state.spotShadow,Ye.rectAreaLights.value=Z.state.rectArea,Ye.ltc_1.value=Z.state.rectAreaLTC1,Ye.ltc_2.value=Z.state.rectAreaLTC2,Ye.pointLights.value=Z.state.point,Ye.pointLightShadows.value=Z.state.pointShadow,Ye.hemisphereLights.value=Z.state.hemi,Ye.directionalShadowMap.value=Z.state.directionalShadowMap,Ye.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ye.spotShadowMap.value=Z.state.spotShadowMap,Ye.spotLightMatrix.value=Z.state.spotLightMatrix,Ye.spotLightMap.value=Z.state.spotLightMap,Ye.pointShadowMap.value=Z.state.pointShadowMap,Ye.pointShadowMatrix.value=Z.state.pointShadowMatrix),oe.currentProgram=tt,oe.uniformsList=null,tt}function fu(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=br.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function pu(I,Y){let se=ce.get(I);se.outputColorSpace=Y.outputColorSpace,se.batching=Y.batching,se.batchingColor=Y.batchingColor,se.instancing=Y.instancing,se.instancingColor=Y.instancingColor,se.instancingMorph=Y.instancingMorph,se.skinning=Y.skinning,se.morphTargets=Y.morphTargets,se.morphNormals=Y.morphNormals,se.morphColors=Y.morphColors,se.morphTargetsCount=Y.morphTargetsCount,se.numClippingPlanes=Y.numClippingPlanes,se.numIntersection=Y.numClipIntersection,se.vertexAlphas=Y.vertexAlphas,se.vertexTangents=Y.vertexTangents,se.toneMapping=Y.toneMapping}function Bp(I,Y,se,oe,Z){Y.isScene!==!0&&(Y=ge),ee.resetTextureUnits();let Pe=Y.fog,Ne=oe.isMeshStandardMaterial?Y.environment:null,We=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ms,ze=(oe.isMeshStandardMaterial?ve:we).get(oe.envMap||Ne),Qe=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,tt=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ye=!!se.morphAttributes.position,lt=!!se.morphAttributes.normal,St=!!se.morphAttributes.color,Vt=Ai;oe.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Vt=x.toneMapping);let Pt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,At=Pt!==void 0?Pt.length:0,je=ce.get(oe),Nt=m.state.lights;if(_e===!0&&(X===!0||I!==M)){let pn=I===M&&oe.id===S;he.setState(oe,I,pn)}let pt=!1;oe.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Nt.state.version||je.outputColorSpace!==We||Z.isBatchedMesh&&je.batching===!1||!Z.isBatchedMesh&&je.batching===!0||Z.isBatchedMesh&&je.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&je.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&je.instancing===!1||!Z.isInstancedMesh&&je.instancing===!0||Z.isSkinnedMesh&&je.skinning===!1||!Z.isSkinnedMesh&&je.skinning===!0||Z.isInstancedMesh&&je.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&je.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&je.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&je.instancingMorph===!1&&Z.morphTexture!==null||je.envMap!==ze||oe.fog===!0&&je.fog!==Pe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==he.numPlanes||je.numIntersection!==he.numIntersection)||je.vertexAlphas!==Qe||je.vertexTangents!==tt||je.morphTargets!==Ye||je.morphNormals!==lt||je.morphColors!==St||je.toneMapping!==Vt||je.morphTargetsCount!==At)&&(pt=!0):(pt=!0,je.__version=oe.version);let Pn=je.currentProgram;pt===!0&&(Pn=Ho(oe,Y,Z));let Os=!1,In=!1,Fr=!1,Ut=Pn.getUniforms(),On=je.uniforms;if(K.useProgram(Pn.program)&&(Os=!0,In=!0,Fr=!0),oe.id!==S&&(S=oe.id,In=!0),Os||M!==I){K.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ut.setValue(L,"projectionMatrix",I.projectionMatrix),Ut.setValue(L,"viewMatrix",I.matrixWorldInverse);let Tn=Ut.map.cameraPosition;Tn!==void 0&&Tn.setValue(L,ue.setFromMatrixPosition(I.matrixWorld)),Q.logarithmicDepthBuffer&&Ut.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Ut.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,In=!0,Fr=!0)}if(Z.isSkinnedMesh){Ut.setOptional(L,Z,"bindMatrix"),Ut.setOptional(L,Z,"bindMatrixInverse");let pn=Z.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ut.setValue(L,"boneTexture",pn.boneTexture,ee))}Z.isBatchedMesh&&(Ut.setOptional(L,Z,"batchingTexture"),Ut.setValue(L,"batchingTexture",Z._matricesTexture,ee),Ut.setOptional(L,Z,"batchingIdTexture"),Ut.setValue(L,"batchingIdTexture",Z._indirectTexture,ee),Ut.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ut.setValue(L,"batchingColorTexture",Z._colorsTexture,ee));let Bn=se.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&fe.update(Z,se,Pn),(In||je.receiveShadow!==Z.receiveShadow)&&(je.receiveShadow=Z.receiveShadow,Ut.setValue(L,"receiveShadow",Z.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(On.envMap.value=ze,On.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&Y.environment!==null&&(On.envMapIntensity.value=Y.environmentIntensity),In&&(Ut.setValue(L,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&zp(On,Fr),Pe&&oe.fog===!0&&$.refreshFogUniforms(On,Pe),$.refreshMaterialUniforms(On,oe,V,q,m.state.transmissionRenderTarget[I.id]),br.upload(L,fu(je),On,ee)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(br.upload(L,fu(je),On,ee),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Ut.setValue(L,"center",Z.center),Ut.setValue(L,"modelViewMatrix",Z.modelViewMatrix),Ut.setValue(L,"normalMatrix",Z.normalMatrix),Ut.setValue(L,"modelMatrix",Z.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let pn=oe.uniformsGroups;for(let Tn=0,ac=pn.length;Tn<ac;Tn++){let as=pn[Tn];$e.update(as,Pn),$e.bind(as,Pn)}}return Pn}function zp(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function Vp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,Y,se){let oe=ce.get(I);oe.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),ce.get(I.texture).__webglTexture=Y,ce.get(I.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:se,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let se=ce.get(I);se.__webglFramebuffer=Y,se.__useDefaultFramebuffer=Y===void 0};let Gp=L.createFramebuffer();this.setRenderTarget=function(I,Y=0,se=0){C=I,v=Y,E=se;let oe=!0,Z=null,Pe=!1,Ne=!1;if(I){let ze=ce.get(I);if(ze.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(L.FRAMEBUFFER,null),oe=!1;else if(ze.__webglFramebuffer===void 0)ee.setupRenderTarget(I);else if(ze.__hasExternalTextures)ee.rebindTextures(I,ce.get(I.texture).__webglTexture,ce.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ye=I.depthTexture;if(ze.__boundDepthTexture!==Ye){if(Ye!==null&&ce.has(Ye)&&(I.width!==Ye.image.width||I.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(I)}}let Qe=I.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ne=!0);let tt=ce.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(tt[Y])?Z=tt[Y][se]:Z=tt[Y],Pe=!0):I.samples>0&&ee.useMultisampledRTT(I)===!1?Z=ce.get(I).__webglMultisampledFramebuffer:Array.isArray(tt)?Z=tt[se]:Z=tt,P.copy(I.viewport),F.copy(I.scissor),z=I.scissorTest}else P.copy(re).multiplyScalar(V).floor(),F.copy(de).multiplyScalar(V).floor(),z=pe;if(se!==0&&(Z=Gp),K.bindFramebuffer(L.FRAMEBUFFER,Z)&&oe&&K.drawBuffers(I,Z),K.viewport(P),K.scissor(F),K.setScissorTest(z),Pe){let ze=ce.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ze.__webglTexture,se)}else if(Ne){let ze=Y;for(let Qe=0;Qe<I.textures.length;Qe++){let tt=ce.get(I.textures[Qe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Qe,tt.__webglTexture,se,ze)}}else if(I!==null&&se!==0){let ze=ce.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ze.__webglTexture,se)}S=-1},this.readRenderTargetPixels=function(I,Y,se,oe,Z,Pe,Ne,We=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ce.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ne!==void 0&&(ze=ze[Ne]),ze){K.bindFramebuffer(L.FRAMEBUFFER,ze);try{let Qe=I.textures[We],tt=Qe.format,Ye=Qe.type;if(!Q.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-oe&&se>=0&&se<=I.height-Z&&(I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+We),L.readPixels(Y,se,oe,Z,Ge.convert(tt),Ge.convert(Ye),Pe))}finally{let Qe=C!==null?ce.get(C).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(I,Y,se,oe,Z,Pe,Ne,We=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ce.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ne!==void 0&&(ze=ze[Ne]),ze)if(Y>=0&&Y<=I.width-oe&&se>=0&&se<=I.height-Z){K.bindFramebuffer(L.FRAMEBUFFER,ze);let Qe=I.textures[We],tt=Qe.format,Ye=Qe.type;if(!Q.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,lt),L.bufferData(L.PIXEL_PACK_BUFFER,Pe.byteLength,L.STREAM_READ),I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+We),L.readPixels(Y,se,oe,Z,Ge.convert(tt),Ge.convert(Ye),0);let St=C!==null?ce.get(C).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,St);let Vt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Fd(L,Vt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,lt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Pe),L.deleteBuffer(lt),L.deleteSync(Vt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,se=0){let oe=Math.pow(2,-se),Z=Math.floor(I.image.width*oe),Pe=Math.floor(I.image.height*oe),Ne=Y!==null?Y.x:0,We=Y!==null?Y.y:0;ee.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,se,0,0,Ne,We,Z,Pe),K.unbindTexture()};let Hp=L.createFramebuffer(),Wp=L.createFramebuffer();this.copyTextureToTexture=function(I,Y,se=null,oe=null,Z=0,Pe=null){Pe===null&&(Z!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=Z,Z=0):Pe=0);let Ne,We,ze,Qe,tt,Ye,lt,St,Vt,Pt=I.isCompressedTexture?I.mipmaps[Pe]:I.image;if(se!==null)Ne=se.max.x-se.min.x,We=se.max.y-se.min.y,ze=se.isBox3?se.max.z-se.min.z:1,Qe=se.min.x,tt=se.min.y,Ye=se.isBox3?se.min.z:0;else{let Bn=Math.pow(2,-Z);Ne=Math.floor(Pt.width*Bn),We=Math.floor(Pt.height*Bn),I.isDataArrayTexture?ze=Pt.depth:I.isData3DTexture?ze=Math.floor(Pt.depth*Bn):ze=1,Qe=0,tt=0,Ye=0}oe!==null?(lt=oe.x,St=oe.y,Vt=oe.z):(lt=0,St=0,Vt=0);let At=Ge.convert(Y.format),je=Ge.convert(Y.type),Nt;Y.isData3DTexture?(ee.setTexture3D(Y,0),Nt=L.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ee.setTexture2DArray(Y,0),Nt=L.TEXTURE_2D_ARRAY):(ee.setTexture2D(Y,0),Nt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Y.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Y.unpackAlignment);let pt=L.getParameter(L.UNPACK_ROW_LENGTH),Pn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Os=L.getParameter(L.UNPACK_SKIP_PIXELS),In=L.getParameter(L.UNPACK_SKIP_ROWS),Fr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Qe),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ye);let Ut=I.isDataArrayTexture||I.isData3DTexture,On=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let Bn=ce.get(I),pn=ce.get(Y),Tn=ce.get(Bn.__renderTarget),ac=ce.get(pn.__renderTarget);K.bindFramebuffer(L.READ_FRAMEBUFFER,Tn.__webglFramebuffer),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,ac.__webglFramebuffer);for(let as=0;as<ze;as++)Ut&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(I).__webglTexture,Z,Ye+as),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(Y).__webglTexture,Pe,Vt+as)),L.blitFramebuffer(Qe,tt,Ne,We,lt,St,Ne,We,L.DEPTH_BUFFER_BIT,L.NEAREST);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Z!==0||I.isRenderTargetTexture||ce.has(I)){let Bn=ce.get(I),pn=ce.get(Y);K.bindFramebuffer(L.READ_FRAMEBUFFER,Hp),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Wp);for(let Tn=0;Tn<ze;Tn++)Ut?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bn.__webglTexture,Z,Ye+Tn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Bn.__webglTexture,Z),On?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pn.__webglTexture,Pe,Vt+Tn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pn.__webglTexture,Pe),Z!==0?L.blitFramebuffer(Qe,tt,Ne,We,lt,St,Ne,We,L.COLOR_BUFFER_BIT,L.NEAREST):On?L.copyTexSubImage3D(Nt,Pe,lt,St,Vt+Tn,Qe,tt,Ne,We):L.copyTexSubImage2D(Nt,Pe,lt,St,Qe,tt,Ne,We);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else On?I.isDataTexture||I.isData3DTexture?L.texSubImage3D(Nt,Pe,lt,St,Vt,Ne,We,ze,At,je,Pt.data):Y.isCompressedArrayTexture?L.compressedTexSubImage3D(Nt,Pe,lt,St,Vt,Ne,We,ze,At,Pt.data):L.texSubImage3D(Nt,Pe,lt,St,Vt,Ne,We,ze,At,je,Pt):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Pe,lt,St,Ne,We,At,je,Pt.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Pe,lt,St,Pt.width,Pt.height,At,Pt.data):L.texSubImage2D(L.TEXTURE_2D,Pe,lt,St,Ne,We,At,je,Pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,pt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Os),L.pixelStorei(L.UNPACK_SKIP_ROWS,In),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Fr),Pe===0&&Y.generateMipmaps&&L.generateMipmap(Nt),K.unbindTexture()},this.initRenderTarget=function(I){ce.get(I).__webglFramebuffer===void 0&&ee.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ee.setTextureCube(I,0):I.isData3DTexture?ee.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ee.setTexture2DArray(I,0):ee.setTexture2D(I,0),K.unbindTexture()},this.resetState=function(){v=0,E=0,C=null,K.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var gf={type:"change"},kh={type:"start"},yf={type:"end"},Hl=new bi,xf=new cn,Vy=Math.cos(70*fh.DEG2RAD),qt=new D,Cn=2*Math.PI,wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Uh=1e-6,Wl=class extends bo{constructor(e,t=null){super(e,t),this.state=wt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wi.ROTATE,MIDDLE:Wi.DOLLY,RIGHT:Wi.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Vn,this._lastTargetPosition=new D,this._quat=new Vn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fr,this._sphericalDelta=new fr,this._scale=1,this._panOffset=new D,this._rotateStart=new Ee,this._rotateEnd=new Ee,this._rotateDelta=new Ee,this._panStart=new Ee,this._panEnd=new Ee,this._panDelta=new Ee,this._dollyStart=new Ee,this._dollyEnd=new Ee,this._dollyDelta=new Ee,this._dollyDirection=new D,this._mouse=new Ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hy.bind(this),this._onPointerDown=Gy.bind(this),this._onPointerUp=Wy.bind(this),this._onContextMenu=jy.bind(this),this._onMouseWheel=$y.bind(this),this._onKeyDown=Yy.bind(this),this._onTouchStart=Zy.bind(this),this._onTouchMove=Ky.bind(this),this._onMouseDown=Xy.bind(this),this._onMouseMove=qy.bind(this),this._interceptControlDown=Jy.bind(this),this._interceptControlUp=Qy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gf),this.update(),this.state=wt.NONE}update(e=null){let t=this.object.position;qt.copy(t).sub(this.target),qt.applyQuaternion(this._quat),this._spherical.setFromVector3(qt),this.autoRotate&&this.state===wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(qt.setFromSpherical(this._spherical),qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=qt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hl.origin.copy(this.object.position),Hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hl.direction))<Vy?this.object.lookAt(this.target):(xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hl.intersectPlane(xf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Uh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Uh||this._lastTargetPosition.distanceToSquared(this.target)>Uh?(this.dispatchEvent(gf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Cn/60*this.autoRotateSpeed*e:Cn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){qt.setFromMatrixColumn(t,0),qt.multiplyScalar(-e),this._panOffset.add(qt)}_panUp(e,t){this.screenSpacePanning===!0?qt.setFromMatrixColumn(t,1):(qt.setFromMatrixColumn(t,0),qt.crossVectors(this.object.up,qt)),qt.multiplyScalar(e),this._panOffset.add(qt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;qt.copy(s).sub(this.target);let r=qt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Gy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Hy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Wy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yf),this.state=wt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Xy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Wi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=wt.DOLLY;break;case Wi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}break;case Wi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(kh)}function qy(i){switch(this.state){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function $y(i){this.enabled===!1||this.enableZoom===!1||this.state!==wt.NONE||(i.preventDefault(),this.dispatchEvent(kh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yf))}function Yy(i){this.enabled!==!1&&this._handleKeyDown(i)}function Zy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=wt.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=wt.TOUCH_PAN;break;default:this.state=wt.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=wt.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=wt.TOUCH_DOLLY_ROTATE;break;default:this.state=wt.NONE}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(kh)}function Ky(i){switch(this._trackPointer(i),this.state){case wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=wt.NONE}}function jy(i){this.enabled!==!1&&i.preventDefault()}function Jy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var{sin:xt,cos:vn,PI:qe,abs:Qt,sqrt:bf,pow:Mf,exp:Ro,min:Sf,max:Is}=Math,Ie=(i,e,t)=>i+(e-i)*t,wf=(i,e=0,t=1)=>Sf(t,Is(e,i));function at(i,e,t){let n=wf((t-i)/(e-i));return n*n*(3-2*n)}function Ki(i,e){let t=i.length,n=i.map((r,o)=>(e[o+1]-e[o])/(i[o+1]-r)),s=i.map((r,o)=>{if(!o)return n[0];if(o===t-1)return n[o-1];let a=n[o-1],l=n[o];return a*l<=0?0:2*a*l/(a+l)});return r=>{if(r<=i[0])return e[0];if(r>=i[t-1])return e[t-1];let o=0;for(;i[o+1]<r;)o++;let a=i[o+1]-i[o],l=(r-i[o])/a;return Ie(e[o],e[o+1],l*l*(3-2*l))+l*(1-l)*a*((1-l)*s[o]-l*s[o+1])}}function nt(i,e){let t=new _t;return t.name=e,i.add(t),t}function wr(i,e,t,n){let s=new Be(t,n);return s.name=e,i.add(s),s}var mt=(i,e,t,n,s={})=>new po({name:i,color:e,metalness:t,roughness:n,side:Ft,...s});function et(i,e,t,n,s,r,o=!1){let a=new ct,l=[],c=[],h=[];for(let u=0;u<=s;u++)for(let d=0;d<=n;d++){let f=d/n,p=u/s;l.push(...r(f,p)),c.push(f,p);let g=u*(n+1)+d,_=g+1,m=_+n+1,w=m-1;d<n&&u<s&&(o?h.push(g,w,_,_,w,m):h.push(g,_,w,w,_,m))}return a.setAttribute("position",new Je(l,3)),a.setAttribute("uv",new Je(c,2)),a.setIndex(h),a.computeVertexNormals(),wr(i,e,a,t)}function Et(i,e,t,n,s,r=0,o=8,a=!1){let l=new xn(s.map(c=>new D(...c)),a);return wr(i,e,new wi(l,r||Is(8,s.length*2),n,o,a),t)}function Un(i,e,t,n,s){let r=wr(i,e,new Si(1,32,18),t);return r.position.set(...n),r.scale.set(...s),r}function rt(i,e,t,n,s){let r=wr(i,e,new rn(...s),t);return r.position.set(...n),r}var Ht=(i,e)=>Array.from({length:i+1},(t,n)=>e(n/i,n));function Zi(i,e,t,n=null){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let o=new xs(s);return o.colorSpace=nn,o.anisotropy=8,n&&(o.wrapS=o.wrapT=er,o.repeat.set(...n)),o}function Tf(){let i=mt("Rosso Rubino \u2022 2K clear",9177638,.61,.266,{clearcoat:1,clearcoatRoughness:.068}),e=mt("Smoked canopy",460557,.62,.123,{clearcoat:.8,clearcoatRoughness:.061}),t=mt("Satin composite",1052949,.18,.38),n=mt("Panel gaps",394761,.06,.52),s=mt("Ivory enamel",16315890,.12,.29,{clearcoat:.94,clearcoatRoughness:.105}),r=mt("Copper pinstripe",16742712,.25,.29,{clearcoat:1,clearcoatRoughness:.13}),o=mt("Brushed titanium",9343902,.9,.22),a=mt("Inside duct",197381,.08,.85),l=mt("Daytime running light",15399679,.05,.22,{emissive:13956863,emissiveIntensity:4}),c=mt("Twill 2x2 \u2022 lacquered carbon",11382195,.74,.33,{clearcoat:.19,clearcoatRoughness:.23,map:Zi(128,128,(u,d,f)=>{for(let p=0;p<16;p++)for(let g=0;g<16;g++){let _=(p+g)%4<2,m=p*8,w=g*8,y=u.createLinearGradient(m,w,m+(_?8:0),w+(_?0:8));y.addColorStop(0,"#101014"),y.addColorStop(.48,_?"#34363a":"#232427"),y.addColorStop(1,"#161619"),u.fillStyle=y,u.fillRect(m,w,8,8)}},[9,4])}),h=mt("Expanded honeycomb",16777215,.65,.58,{specularIntensity:.08,map:Zi(512,444,u=>{u.fillStyle="#060608",u.fillRect(0,0,512,444),u.lineWidth=3,u.strokeStyle="#34353b";for(let d=-1;d<18;d++)for(let f=-1;f<10;f++){u.beginPath();for(let p=0;p<=6;p++){let g=p*qe/3;u.lineTo(32*d+64/3*vn(g),55.5*(f+d%2*.5)+18.5*xt(g))}u.stroke()}},[1.8,1.6])});return{paint:i,glass:e,black:t,seam:n,white:s,orange:r,alloy:o,dark:a,led:l,carbon:c,meshMat:h}}var vf=[[-2.29,.879,.883,.89,.903,.921,.934,.938,.927,.901,.858],[-2.1,.912,.915,.925,.935,.95,.967,.972,.963,.929,.866],[-1.7,.949,.949,.947,.942,.962,.994,1,.983,.946,.871],[-1.37,.973,.966,.954,.94,.952,.992,1.003,.983,.948,.88],[-1.06,1.017,1.009,.971,.929,.929,.958,.967,.95,.913,.861],[-.78,1.075,1.054,1.011,.954,.902,.901,.904,.888,.858,.809],[-.54,1.136,1.122,1.074,.996,.907,.878,.868,.855,.827,.776],[-.3,1.206,1.183,1.138,1.045,.927,.875,.861,.846,.819,.77],[0,1.232,1.211,1.15,1.038,.921,.868,.851,.837,.813,.766],[.21,1.208,1.181,1.102,.997,.895,.858,.846,.835,.811,.765],[.45,1.127,1.088,1.021,.935,.865,.851,.847,.836,.813,.773],[.71,.998,.964,.915,.86,.84,.851,.856,.849,.826,.788],[.95,.856,.832,.808,.807,.844,.873,.882,.872,.844,.802],[1.19,.783,.765,.752,.777,.849,.903,.914,.9,.865,.813],[1.43,.725,.704,.693,.744,.843,.912,.925,.9,.863,.806],[1.64,.653,.643,.637,.692,.794,.858,.873,.853,.813,.757],[1.87,.567,.555,.565,.604,.682,.739,.748,.732,.703,.66],[2.06,.467,.477,.499,.522,.554,.58,.592,.586,.565,.545],[2.17,.405,.417,.435,.457,.481,.498,.511,.503,.488,.47],[2.23,.337,.365,.388,.403,.426,.444,.451,.438,.425,.406]],Af=[0,.26,.43,.56,.68,.78,.86,.93,.98,1],e1=Af.map((i,e)=>Ki(vf.map(t=>t[0]),vf.map(t=>t[e+1]))),$t=Ki([-2.29,-2.04,-1.58,-1.31,-1.09,-.75,-.3,.12,.58,.92,1.24,1.52,1.78,1.99,2.23],[.987,1.035,1.059,1.054,1.041,1.004,.957,.948,.963,1.004,1.034,1.038,1.025,.995,.938]),Ef=i=>-2.29+.14*i**4,Xl=i=>2.27-.211*(bf(45e-5+i*i)-.021213)-.081*i**4;function Ls(i,e){let t=at(2.151,2.23,i);return i+at(-1.85,-2.29,i)*.14*e**4+at(1.635,2.23,i)*(Xl(e)-2.23)+.015*t*(1-t)}function ji(i,e){let t=Qt(e)/$t(i),n=e1.map(c=>c(i)),s=Ki([-.26,...Af],[n[1],...n])(t),r=.017*at(1.56,1.99,i)*at(2.23,2.05,i)*at(.52,.94,t),o=at(2.12,2.23,i)*(.017*at(.25,0,Qt(e))-.023*at(.16,.55,Qt(e))),a=-.048*Ro(-(((i-1.26)/.31)**2))*at(.55,.18,t),l=.036*Ro(-(((i-2.02)/.145)**2))*at(.75,.33,t);return s+r-o+a+l-.014*at(2.17,2.23,i)**2-.018*at(-2.21,-2.29,i)**2}function Cf(i,e){let t=i;for(let n=0;n<6;n++)t+=i-Ls(t,e);return ji(t,e)}var yt=(i,e,t=0)=>[Ls(i,e),ji(i,e)+t,e],Po=i=>.143+.046*at(-1.35,-2.29,i)+.02*at(1.68,2.23,i);function Rf(i){let e=Qt(Qt(i)-1.46),t=.396;return e<=t?.368+bf(Is(0,t*t-e*e)):.368-.25*at(t,t+.043,e)}function t1(i,e){return at(-1.022,-.89,i)*at(-.3,-.44,i)*at(.213,.31,e)*at(.768,.655,e)}function en(i,e,t=1,n=0){let s=ji(i,$t(i)),r=wf((s-e)/(s-Po(i))),o=at(1.21,.78,Qt(i)),a=at(.98,1.27,Qt(i))*at(2.13,1.83,Qt(i)),l=$t(i)+.008*xt(Sf(1,r*7)*qe)-(.028+.062*o)*xt(r*qe)**1.5*(1-.85*a);return l-=.034*at(.8,1,r)*(1-o)+.108*t1(i,e),l+=.007*Ro(-((r-.235)**2)/.003)*o,[Ls(i,$t(i)),e,t*(l+n)]}function Pf(i,e){let{paint:t,black:n,carbon:s,dark:r,seam:o,meshMat:a,alloy:l}=e,c=nt(i,"01  |  Carbon monocoque & coachwork");et(c,"K1 \u2022 crown / fenders",t,236,128,(h,u)=>{let d=Ie(-2.29,2.23,h);return yt(d,(2*u-1)*$t(d))},!0);for(let h of[-1,1]){let f=function(y,x){let T=Ls(y,$t(y)),v=Ie(Is(Po(y),Rf(T)),ji(y,$t(y)),x);return en(y,v,h)},u=nt(c,h>0?"Starboard":"Port"),d=y=>Ie(-2.29,2.23,y);et(u,"Rolled quarter / waist",t,560,40,(y,x)=>f(d(y),x),h<0),et(u,"Sill return and wheel liners",n,560,8,(y,x)=>{let[T,v,E]=f(d(y),0),C=at(.46,.388,Qt(Qt(T)-1.46));return[T,v-.008*x,Ie(E,(.656+.052*C)*h,x)]},h>0);for(let y of[-1.46,1.46]){et(u,"Inner wheelhouse",r,72,5,(T,v)=>{let E=(.5-T)*qe*1.46,C=.388-.387*v;return[y+C*xt(E),.368+C*vn(E),h*.702]},h>0);let x=Ht(140,T=>{let v=y-.448+.896*T;for(let E=0;E<8;E++)v+=y-.448+.896*T-Ls(v,$t(v));return f(v,0)});Et(u,"Wheel opening \u2022 rolled lip",t,.006,x,160)}et(u,"Aero sill",s,58,10,(y,x)=>{let T=Ie(-1.02,1.02,y),v=x*2*qe;return[T,.123+.032*xt(v),h*($t(T)-.024+.058*vn(v))]},h<0),et(u,"Rocker / knife edge",n,56,4,(y,x)=>[Ie(-1.017,1.017,y),.094+.009*x,h*(.795+(.196+.04*(y-.5)**2)*x+.028*(2*y-1)**2)],h>0);for(let y of[!0,!1]){let x=E=>y?.737+.062*at(.16,.58,E):-.311-.069*at(.17,.5,E)-.086*at(.51,.81,E),T=Ht(48,E=>{let C=Ie(.163,.766,E);return en(x(C),C,h,.002)}),v=x(.766);T=T.concat(Ht(22,E=>yt(v-(y?.03:.13)*E,h*$t(v-(y?.03:.13)*E)*(1-.185*E),.0018))),Et(u,"Vertical door shut",o,.0029,T)}Et(u,"Sill shut",o,.003,Ht(48,y=>en(Ie(-.312,.738,y),.163,h,.002)));let p=en(-.07,.767,h,.006);Un(u,"Handle gasket",o,p,[.113,.018,.009]),Un(u,"Flush pull",t,[p[0],p[1],p[2]+h*.003],[.106,.014,.009]);let g=Ki([0,.45,1],[.305,.222,.282]),_=Ki([0,.31,.84,1],[.468,.717,.693,.548]),m=(y,x,T)=>{let v=Ie(-1.003,-.37,y),E=Ie(g(y),_(y),x);return en(v,E,h,T)};et(u,"Side intake \u2022 core",a,54,30,(y,x)=>m(y,x,.005),h<0);for(let y of[0,1])et(u,"Inlet return",s,54,6,(x,T)=>m(x,y+(.44-y)*.22*T,.007+.031*T*xt(qe*x)),h<0);let w=(y,x)=>{let T=Ie(-1.007,-.364,y),v=.385+.128*y+.006*xt(y*qe),E=Ie(1.015,.889,y)+.017*xt(y*qe);return[T,v+.004*x,h*Ie(Qt(en(T,v,h)[2])-.014,E,x)]};et(u,"Inlet splitter plane",n,45,10,w,h>0),Et(u,"Intake vane \u2022 painted edge",t,.009,Ht(40,y=>w(y,1))),et(u,"Front wheel extractor",r,20,14,(y,x)=>en(.842+.182*y,.42+.207*x-.032*y,h,.005),h<0);for(let y=0;y<3;y++)et(u,"Extractor vane",s,16,5,(x,T)=>en(.845+.176*x,.441+y*.06+.032*T-.031*x,h,.009+.021*T),h<0)}rt(c,"Tub \u2022 dark undertray",n,[0,.143,0],[4.08,.092,1.23]),rt(c,"Carbon floor \u2022 flat diffuser feed",s,[0,.118,0],[2.034,.048,1.78]);for(let h of[-1,1]){let u=h>0?2.23:-2.29;et(c,h>0?"Nose \u2022 pointed bumper":"Transom",t,132,30,(d,f)=>{let p=2*d-1,g=p*$t(u),_=en(u,Ie(Po(u),ji(u,$t(u)),f)),m=at(.79,1,Qt(p)),w=.017*xt(qe*f**5)-.028*(1-f)**2;return[Ls(u,g)+h*w*(1-m),Ie(Po(u),ji(u,g),f),g+p*(_[2]-$t(u))*m]},h>0)}}function If(i,e){let{paint:t,glass:n,seam:s,carbon:r,black:o,alloy:a,dark:l}=e,c=nt(i,"02  |  Glazing / roof / mirrors"),h=(p,g)=>{let _=2*p-1,m=Qt(_),w=_*(.404+.112*g)*(.971+.029*xt(qe*g));return yt(Ie(.146+.032*m**4,.965-.242*m**3.7,g),w,.004)};et(c,"Panoramic laminated windscreen",n,68,52,h);for(let p of[0,1])Et(c,"Screen seal",s,.004,Ht(62,g=>h(g,p)));for(let p of[0,1])Et(c,"A-pillar trim",s,.004,Ht(32,g=>h(p,g)));Et(c,"Wiper pivot arm",o,.005,Ht(24,p=>yt(.812-.114*p,.059+.4*p,.016))),Et(c,"Aero wiper",s,.006,Ht(30,p=>yt(.682+.046*xt(qe*p),.154+.348*p,.022))),Un(c,"Washer spindle",o,yt(.812,.059,.018),[.024,.008,.022]);let u=Ki([0,.08,.23,.38,.53,.7,.87,1],[.692,.585,.494,.464,.468,.504,.548,.645]),d=Ki([0,.08,.23,.38,.53,.7,.87,1],[.694,.751,.78,.792,.793,.788,.759,.647]);for(let p of[-1,1]){let g=(w,y)=>{let x=.5-.5*vn(qe*w),T=.142*xt(qe*w)*Math.exp(-x*17)+.127*xt(qe*w)*Math.exp((x-1)*20);return yt(Ie(-.623,.733,x),p*Ie(u(x)-T,d(x)+T,y),.0045)};et(c,"Side glass \u2022 teardrop",n,86,28,g,p>0);for(let w of[0,1])Et(c,"Window seal",s,.004,Ht(64,y=>g(y,w)),110);let _=yt(.506,p*.882,.001);Et(c,"Mirror blade stem",r,.011,[_,[.513,.868,p*.934],[.532,.951,p*1.094]],20),Un(c,"Mirror plinth",o,_,[.047,.013,.029]),Un(c,"Mirror housing",t,[.53,.968,p*1.104],[.092,.038,.093]),Un(c,"Mirror lower shell",o,[.527,.954,p*1.104],[.091,.031,.094]);let m=Un(c,"Mirror insert",a,[.461,.962,p*1.107],[.026,.026,.073]);m.rotation.y=p*.11;for(let w=0;w<5;w++){let y=1.08+w*.065;et(c,"Wheel arch louvre",l,7,26,(x,T)=>yt(y+.021*x-.024*T,p*(.753+.169*T),.003),p>0)}for(let w=0;w<7;w++){let y=-1.72+.107*w;et(c,"Powertrain cooling slot",l,6,26,(x,T)=>yt(y+.042*x+.035*T,p*(.411+.302*T),.003+.009*xt(qe*x)),p>0)}Et(c,"Decklid split",s,.003,Ht(48,w=>yt(-1-.032*w,p*.775*w,.003)))}let f=(p,g)=>{let _=Ie(-.987,.046,p),m=(g*2-1)*(.238-.091*p);return yt(_,m,.002+(.005+.043*p)*(1-(2*g-1)**4))};et(c,"Roof airbox",t,48,28,f,!0),Et(c,"Ram air rolled lip",t,.006,Ht(44,p=>f(1,p))),et(c,"Airbox mouth",l,32,4,(p,g)=>{let _=f(1,p);return _[1]=Ie(ji(_[0],_[2]),_[1],g),_},!0);for(let p of[-1,1])et(c,"Rear quarter glazing",n,38,18,(g,_)=>yt(Ie(-.988+.021*_,-.509-.046*_,g),p*Ie(.284-.042*g,.514-.052*g,_),.005),p>0)}function Lf(i,e){let{paint:t,black:n,glass:s,carbon:r,dark:o,seam:a,meshMat:l,alloy:c,led:h}=e,u=nt(i,"03  |  Projectors / ducts / front aero"),d=(g,_,m=0)=>[Xl(g)-.022*(1-at(.14,.38,_))+m,_,g],f=mt("Sapphire optics",4741765,.55,.11,{emissive:11193343,emissiveIntensity:.77,clearcoat:1}),p=(g,_,m)=>{let w=(g*2-1)*(.98+.046*(1-_));return[Ie(1.898,2.379-.264*w*w-.154*w**6,_),m+.034*Qt(w)**4+.007*_,w]};for(let g of[.092,.118])et(u,"Splitter \u2022 twill",r,100,12,(_,m)=>p(_,m,g),g<.11);et(u,"Splitter \u2022 polished leading edge",n,100,2,(g,_)=>p(g,1,.092+.026*_)),et(u,"Splitter \u2022 inlet floor",o,86,6,(g,_)=>d((g*2-1)*.883,Ie(.11,.178,_),-.012),!0);for(let g of[-1,1]){let _=nt(u,g>0?"Right projector module":"Left projector module"),m=(E,C,S=0)=>{let M=(1-vn(E*qe))/2,P=.093*Mf(Is(0,xt(qe*M)),.57)+8e-4,F=Ie(2.007,1.774,M)+.069*xt(qe*M)+(C*2-1)*P,z=.357+.641*M+(C*2-1)*.023*xt(M*qe);return yt(F,z*g,.006+.009*xt(qe*C)*xt(M*qe)+S)};et(_,"Obsidian lamp bucket",s,62,12,m,g<0);for(let E of[0,1])Et(_,"Lamp shadow line",a,.004,Ht(55,C=>m(C,E)),92);Et(_,"LED blade",h,.0062,Ht(46,E=>m(.108+.8*E,.932,.003)),74);for(let[E,C]of[.309,.488,.655].entries()){let S=m(C,.54,.013),M=new D(.77,.59,.21*g).normalize(),P=nt(_,"Bi-LED "+(E+1));P.position.set(...S),P.quaternion.setFromUnitVectors(new D(0,0,1),M);for(let[F,z]of[.026,.022,.02].entries()){let N=new Be(new Vi(z,.0037,7,30),F===0?n:c);N.position.z=F*.003,N.name="Retainer",P.add(N)}Un(P,"Projector lens",f,[0,0,.007],[.0185,.0185,.012])}let w=(E,C)=>yt(Ie(1.339+.061*E,1.721-.052*E,C),g*(.252+.034*C+E*(.258-.106*C)),.004);et(u,"Bonnet \u2022 recessed radiator",l,28,32,w,g>0);for(let E of[0,.485,1])Et(u,"Hood vent divider",t,.006,Ht(32,C=>w(E,C)));for(let E of[0,1])Et(u,"Vent trim",n,.003,Ht(24,C=>w(C,E)));let y=[[.994,0],[.984,.38],[.963,.523],[1.29,.561],[1.62,.503],[1.844,.346],[1.937,.195],[1.977,0]],x=new xn(y.map(([E,C])=>new D(E,C,0)));Et(u,"Bonnet shut",a,.00255,x.getPoints(94).map(E=>yt(E.x,E.y*g,.003)));let T=(E,C)=>d(g*(.003+(.371+.065*C)*E),Ie(.138,.267+.055*xt(qe*E)+.011*E,C),.025);et(u,"Central air dam",l,44,15,T,g<0),Et(u,"Mouth rim",n,.007,Ht(48,E=>T(E,1))),et(u,"Brake duct",o,40,16,(E,C)=>d(g*(.51+.111*C+E*(.396-.117*C)),Ie(.151,.254+.103*xt(qe*E*.78),C),.023),g<0);for(let E=0;E<2;E++){let C=.712+.052*E;et(u,"Duct \u2022 flying blade",r,20,6,(S,M)=>d(g*(C+.142*S),.302-.058*E+.014*S+.018*M,.029+.063*M),g<0),Et(u,"Dive plane \u2022 edge",n,.007,Ht(18,S=>d(g*(C+.142*S),.32-.058*E+.014*S,.093)))}for(let E of[.394,.645]){let C=Xl(E),S=E>.5?.18:.113,M=(P,F,z)=>[C-.058+P*S+.04*F,.121+.097*(1-P)*F,g*(E+.041*P+z)];for(let P of[-.006,.006])et(u,"Splitter strake",r,8,2,(F,z)=>M(F,z,P),g*P<0);et(u,"Strake cap",r,8,2,(P,F)=>M(P,1,Ie(-.006,.006,F)))}et(u,"Splitter end plate",r,16,4,(E,C)=>p(g>0?1:0,E,.092+C*.027))}}function Df(i,e){let{white:t,orange:n,paint:s}=e,r=nt(i,"04  |  Kestrel Racing \u2022 N\xBA 07"),o=(v,E)=>mt(v,16777215,.18,.29,{map:E,alphaTest:.38,clearcoat:.88,clearcoatRoughness:.112}),a=o("Endurance 07",Zi(512,512,(v,E,C)=>{v.translate(256,256);for(let[S,M]of[[250,"#eee9e2"],[243,"#16161b"],[228,"#f7f5f3"]])v.fillStyle=M,v.beginPath(),v.arc(0,0,S,0,qe*2),v.fill();v.transform(.94,0,-.156,1,0,0),v.textAlign="center",v.textBaseline="middle",v.fillStyle="#111017",v.font="1000 378px Impact, Arial Black, sans-serif",v.fillText("07",0,5,380)})),l=(v,E="#faf7ee",C="bold 100px Arial",S=null)=>o(v,Zi(1024,128,(M,P,F)=>{S&&(M.fillStyle=S,M.fillRect(0,0,P,F)),M.fillStyle=E,M.font=C,M.textAlign="center",M.textBaseline="middle";let z=P*.946/M.measureText(v).width;M.scale(z,1),M.fillText(v,P*.5/z,F*.546)})),c=o("Peregrine roundel",Zi(256,256,(v,E,C)=>{v.translate(128,128);for(let[S,M]of[[124,"#dedada"],[114,"#1b1c21"],[98,"#77767b"],[94,"#15151a"]])v.fillStyle=M,v.beginPath(),v.arc(0,0,S,0,2*qe),v.fill();v.fillStyle="#f0eae6",v.beginPath();for(let[S,M]of[[-75,38],[-7,-8],[-24,-72],[17,-16],[77,1],[20,10],[-21,39],[1,10]])v.lineTo(S,M);v.fill()})),h=l("K E S T R E L","#f9f8f4","bold 107px Arial"),u=l("KESTREL","#f6f3ed","italic 107px Arial"),d=l("C A R B O N   M O N O C O Q U E   \xB7   1 , 6 0 0   H P   \xB7   0 \u2013 1 0 0   I N   2 . 1   S","#eeeeee","700 96px Arial"),f=l("VOLTEX","#171619","900 96px Arial","#f9f5f1"),p=l("APEX OIL","#ede7e1","italic bold 104px Arial"),g=l("A.  VOSS","#ffffff","italic 900 100px Arial"),_=l("2 . 5  BAR","#ffffff","bold 100px Arial"),m=l("RESCUE","#ffffff","bold 104px Arial"),w=l("VELEX","#15110d","900 100px Arial","#e0732c"),y=(v,E,C,S,M,P=.009)=>et(r,v.name,v,26,28,(F,z)=>yt(E+M*(.5-z),C+S*(.5-F),P));y(a,1.226,0,.267,.261,.01),y(c,2.066,0,.079,.074,.01),y(h,.236,0,.433,.077,.012);let x=o("Telemetry blocks",Zi(1024,128,(v,E,C)=>{for(let S=0;S<9;S++){v.fillStyle=[1,5,8].includes(S)?"#ee6c32":"#f4eee5";let M=49+S*115,P=97-S*8;v.beginPath(),v.moveTo(M,14),v.lineTo(M+P,14),v.lineTo(M+P-35,112),v.lineTo(M-35,112),v.fill()}})),T=o("Directional chevrons",Zi(512,256,(v,E,C)=>{v.fillStyle="#ff7231";for(let S=0;S<3;S++){v.beginPath();for(let[M,P]of[[0,0],[59,0],[148,128],[59,256],[0,256],[86,128]])v.lineTo(170*S+M,P);v.fill()}}));for(let v of[-1,1]){let E=(C,S,M,P,F,z=.005,N=!1)=>et(r,C.name,C,Math.max(8,Math.ceil(P*86)),Math.max(8,Math.ceil(F*120)),(B,O)=>{let q=S+P*(N?1-2*B:2*B-1)*(N?1:v)*.5,V=M+(O-.5)*F;return en(q,V,v,z)},N?v>0:!1);E(a,.206,.446,.268,.251),E(u,.35,.253,.366,.063),E(T,-.15,.271,.222,.103,.006,!0),E(x,-1.514,.804,.888,.062,.004,!0),E(f,-2.047,.596,.171,.037),E(p,-1.985,.343,.154,.037),E(_,1.247,.788,.088,.019),E(_,-1.446,.851,.089,.018),et(r,g.name,g,15,5,(C,S)=>yt(.57+v*.099*(C-.5),v*(.986-.012*S),.006),!1),E(m,.556,.726,.067,.017),E(w,2.137,.451,.112,.034),et(r,"Sill \u2022 specification",d,58,5,(C,S)=>{let M=.096+.582*(C-.5)*v;return[M,.124+.024*(S-.5),v*($t(M)+.037)]});for(let[C,S,M]of[[t,.622,.035],[n,.594,.006]])et(r,"Door \u2022 speed flash",C,66,6,(P,F)=>en(Ie(-.328,.786,P)+.016*F,S+M*F+.022*(2*P-1)**2,v,.005),v<0);for(let[C,S,M]of[[t,.058,.137],[n,.205,.012]]){for(let[P,F]of[[.845,2.23],[-2.29,-.986],[.05,.159]])et(r,"Twin stripe \u2022 "+C.name,C,Math.max(12,Math.round((F-P)*83)),10,(z,N)=>{let B=Ie(P,F,z);return yt(B,v*(S+N*M)*(1-.3*at(2.105,2.23,B)),.0035)},v>0);et(r,"Airbox stripe",C,52,9,(P,F)=>{let z=Ie(-.987,.002,P),N=S+M*F,B=.238-.091*P;return yt(z,N*v,.005+(.005+.043*P)*Math.max(0,1-(N/B)**4))},v>0)}}}var Ds=2*Math.PI,Nf=Math.cos,Oh=Math.sin,Er=(i,e,t)=>[i*Nf(e),i*Oh(e),t];function Io(i,e,t,n){let s=t?new Be(t,n):new _t;return s.name=e,i.add(s),s}function Lo(){let i=[],e=[],t=[],n=[];function s(a){return i.push(...a),i.length/3-1}function r(a,l,c,h){e.push(a,l,h,l,c,h)}function o(){let a=new ct,l=(c,h,u)=>a.setAttribute(c,new Je(h,u));return l("position",i,3),t.length&&l("uv",t,2),n.length&&l("color",n,3),a.setIndex(e),a.computeVertexNormals(),a}return{vertex:s,quad:r,mesh:o,tri:e,uv:t,colors:n}}function Tr(i,e=96,t=0){let n=Lo();for(let[s,r]of i)for(let o=0;o<e;++o){let a=Er(s,o*Ds/e,r);n.vertex(a),t&&n.uv.push(.5+a[0]/t,.5+a[1]/t)}for(let s=0;s<i.length;++s)for(let r=0;r<e;++r){let o=s*e,a=(s+1)%i.length*e,l=(r+1)%e;n.quad(o+r,o+l,a+l,a+r)}return n.mesh()}function n1(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle="#16171a",e.fillRect(0,0,1024,1024),e.translate(512,512);function t(s,r,o,a,l,c){e.fillStyle=c,e.font="900 "+a+"px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle";for(let h=0;h<s.length;++h)e.save(),e.rotate(r+(h-(s.length-1)/2)*o),e.fillText(s[h],0,-l),e.restore()}for(let s=0;s<2;++s){let r=s*Math.PI;t("KESTREL CORSA",r,.071,31,454,"#e7e6de"),t("RACING ONLY   \u2022   K1  /  07",r+1.57,.032,14,449,"#57575b")}for(let s of[417,423,477,480])e.beginPath(),e.arc(0,0,s,0,Ds),e.strokeStyle="#242529",e.lineWidth=1.4,e.stroke();let n=new xs(i);return n.name="Kestrel Corsa | sidewall mould",n.colorSpace=nn,n.anisotropy=8,n}function i1(i){let e=[[.287,i-.025],[.287,i-.011],[.292,i-.008],[.299,i-.006],[.307,i-.004],[.319,i-.001],[.33,i],[.343,i-.001],[.351,i-.004],[.359,i-.01],[.364,i-.018],[.367,i-.026],[.368,i-.036]],t=e.map(([n,s])=>[n,-s]);for(let n of[-.47*i,0,.47*i])t.push([.368,n-.007],[.368,n-.0045],[.362,n-.0035],[.362,n+.0035],[.368,n+.0045],[.368,n+.007]);return t.push(...e.reverse()),Tr(t,112,.736)}function s1(i){let e=Lo(),t=[[1,-.018,.04],[1,-.005,.055],[.904,-.002,.1],[.69,-45e-5,.48],[.54,0,.16],[.19,45e-5,.079],[-.73,-4e-4,.055],[-.94,-.002,.087],[-1,-.004,.04],[-1,-.018,.028],[-.8,-.022,.026],[.81,-.022,.026]],n=t.length,s=15;for(let r=0;r<7;r++)for(let o of[-1,1]){let a;for(let c=0;c<=s;++c){let h=c/s,u=.056+.229*h,d=.135+r*Ds/7+o*(.097+.105*h*h)+.021*Oh(h*Math.PI),f=.0069-.00155*(1-h)**8+.0032*h**6,p=i-.035+.029*(1-(1-h)**2)-.003*h**6;for(let g=0;g<n;g++){let[_,m,w]=t[g],y=e.vertex(Er(u,d+_*o*f/u,p+m+_*.0014*h));if(e.colors.push(w*.97,w,w*1.055),!c&&!g&&(a=y),c){let x=g+1===n?y+1-n:y+1;o>0?e.quad(y-n,x-n,x,y):e.quad(y-n,y,x,x-n)}}}let l=a+s*n;for(let c=1;c<n-1;++c){let h=c+(o>0?1:0),u=c+(o<0?1:0);e.tri.push(a,a+h,a+u,l,l+u,l+h)}}return e.mesh()}function r1(i){let e=Lo(),t=26,n=Ds/t,s=.031,r=i-.108,o=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]];function a(l,c){let h=.121+s*l,u=n*c+.089*l;return Er(h,u,r)}for(let l=0;l<3;l++)for(let c=0;c<t;++c){let _=function(y,x){for(let T=0;T<8;T++){let v=(T+1)%8;e.quad(y[T],y[v],x[v],x[T])}},[h,u]=a(l+.5,c+.5),d=n*(c+.5)+.089*(l+.5),f=o.map(([y,x])=>a(l+.5+y*.5,c+.5+x*.5)),p=y=>o.map((x,T)=>[h+y*Nf(d+(T-3)*Ds/8),u+y*Oh(d+(T-3)*Ds/8)]),g=(y,x)=>y.map(([T,v])=>e.vertex([T,v,r-x])),m=p(.0051),w=p(.004);_(g(f,0),g(m,0)),_(g(m,0),g(w,.0012)),_(g(w,.0012),g(w,.031)),_(g(w,.031),g(f,.031));for(let y of l===0?[6,7]:l===2?[2,3]:[]){let x=f[y],T=f[(y+1)%8];e.quad(e.vertex(T),e.vertex(x),e.vertex([x[0],x[1],r-.031]),e.vertex([T[0],T[1],r-.031]))}}return e.mesh()}function ql(i,e,t,n,s,r,o){let a=Lo(),l=30;for(let c=0;c<=l;c++){let h=c/l,u=i+(h-.5)*e,d=Math.max(0,1-Math.min(h,1-h)*10)**2,f=t+d*o,p=n-d*o,g=r-d*o,_=[[f,s+o],[f,g-o],[f+o,g],[p-o,g],[p,g-o],[p,s+o],[p-o,s],[f+o,s]],m=_.length;for(let w=0;w<m;w++){let[y,x]=_[w],T=a.vertex(Er(y,u,x)),v=w===m-1?T+1-m:T+1;c&&a.quad(T-m,v-m,v,T)}if(!c||c===l)for(let w=1;w<m-1;w++){let y=c*m;c?a.tri.push(y,y+w,y+w+1):a.tri.push(y,y+w+1,y+w)}}return a.mesh()}function Ar(i,e,t,n,s,r){return new gt(i,i,e,t).rotateX(Math.PI/2).translate(n,s,r)}function Ff(i,e,t,n,s,r=0){let o=Lo();for(let a=0;a<i;++a){let l=r+Ds*a/i,c=Er(e,l,t),h=Ar(n,s,6,...c),u=h.attributes.position,d=o.vertex([u.getX(0),u.getY(0),u.getZ(0)]);for(let f=1;f<u.count;f++)o.vertex([u.getX(f),u.getY(f),u.getZ(f)]);for(let f of h.index.array)o.tri.push(d+f);h.dispose()}return o.mesh()}function Uf(i){let e=(u,d,f,p,g={})=>new Jt({name:u,color:d,metalness:f,roughness:p,...g}),t=e("Corsa | vulcanized rubber",16777215,.01,.76,{map:n1()}),n=e("Wheel | black oxide",1513758,.65,.36),s=e("Wheel | smoked titanium",4343372,.88,.24),r=e("Wheel | diamond cut",14408929,.94,.145),o=e("Wheel | machined graphite",16777215,.87,.205,{vertexColors:!0}),a=e("Brake | carbon ceramic",3552311,.74,.46),l=e("Wheel | anthracite barrel",2105637,.86,.38),c=e("Brake | vermilion",15874062,.36,.28),h=e("Wheel | recess",526347,.12,.7);for(let u of[!0,!1]){let d=u?.148:.163,f=u?1.46:-1.46,p=[["Corsa tyre",i1(d),t],["Rim barrel",Tr([[.287,-d+.011],[.287,-d+.025],[.287,d-.025],[.287,d-.012],[.293,d-.011],[.293,d-.006],[.286,d-.005],[.281,d-.01],[.281,d-.025],[.276,d-.038],[.276,-d+.025],[.28,-d+.012]]),l],["Bright lip",Tr([[.29,d-.009],[.294,d-.008],[.294,d-.0055],[.292,d-.004],[.288,d-.004],[.286,d-.005],[.286,d-.007]],112),r],["Split seven forging",s1(d),o],["Centre bell",Tr([[.043,d-.11],[.06,d-.102],[.068,d-.072],[.07,d-.046],[.066,d-.033],[.059,d-.03],[.043,d-.03],[.04,d-.034],[.04,d-.103]],56),n],["Lock washer",Tr([[.04,d-.039],[.045,d-.034],[.045,d-.026],[.041,d-.022],[.029,d-.022],[.029,d-.037]],48),s],["Hex centre lock",Ar(.039,.027,6,0,0,d-.012),r],["Socket",Ar(.026,.002,6,0,0,d+.0019),n],["Spindle",Ar(.015,.002,24,0,0,d+.003),s],["Drive key",Ar(.01,.001,3,0,0,d+.004),h],["CCM drilled rotor",r1(d),a],["Rotor bell",Tr([[.028,d-.147],[.1215,d-.14],[.1215,d-.107],[.114,d-.103],[.074,d-.101],[.068,d-.093],[.028,d-.092]],52),n],["Rotor bobbins",Ff(13,.107,d-.102,.0058,.008),s],["Rim fasteners",Ff(28,.284,d-.008,.0028,.004,.035),r]];for(let g of[1,-1]){let _=(u?"F":"R")+(g>0?"R":"L"),m=Io(i,"Wheel_"+_);m.position.set(f,.368,g*(u?.878:.89)),g<0&&(m.rotation.y=Math.PI);let w=Io(m,"WheelSpin_"+_),y=Io(m,"Caliper_"+_);w.userData={axis:"Z",radius:.368,side:g,width:2*d};for(let[v,E,C]of p)Io(w,v+" "+_,E,C);let x=g>0?2.57:Math.PI-2.57,T=(v,E,C)=>Io(y,v+" "+_,E,C);T("Outer caliper",ql(x,1.36,.134,.239,d-.103,d-.063,.009),c),T("Inner caliper",ql(x,1.31,.14,.237,d-.178,d-.144,.007),c),T("Bridge",ql(x,1.27,.217,.241,d-.152,d-.087,.004),c),T("Pads",ql(x,1.23,.142,.209,d-.1078,d-.098,.002),n);for(let v of[-1,1]){let[E,C]=Er(.191,x+.535*v,0);T("Bleed screw "+v,Ar(.006,.008,6,E,C,d-.064),s)}}}}function kf(i,{paint:e,carbon:t,black:n,top:s,rearX:r}){let o=Math.PI,a=2*o,l=[-1,1],c=(A,b,U)=>new D(A,b,U),h=(A,b)=>{let U=new _t;return U.name=b,A.add(U),U},u=h(i,"K1 \u2022 Rear assembly"),d=h(u,"01 \u2022 Rear aero bridge"),f=h(d,"K1 \u2022 Wing incidence pivot Z"),p=h(f,"Inverted aerofoil and end fences");f.position.set(-2.245,1.285,0),p.position.copy(f.position).negate();let g=h(u,"02 \u2022 Tail panel and cooling"),_=h(u,"03 \u2022 Light guides"),m=h(u,"04 \u2022 Titanium four-port exhaust"),w=h(u,"05 \u2022 Underfloor and strakes");function y(A,b,U,G,$={}){return new Jt({name:A,color:b,metalness:U,roughness:G,...$})}let x=y("Aero | graphite satin",2237225,.59,.28),T=y("Aero | gloss woven laminate",t.map?15198186:2500138,.55,.195,{map:t.map||null}),v=y("Aero | inside duct",526346,.05,.8),E=y("Aero | anodised alloy grille",3421500,.64,.34,{side:Ft}),C=y("Aero | brushed steel",12697014,.93,.21),S=y("Aero | titanium temper gradient",16777215,.94,.21,{vertexColors:!0}),M=y("Aero | technical graphics",15657701,.12,.39),P=y("Aero | copper pinline",12611134,.6,.35),F=y("Aero | oxblood lens",6751243,.36,.18,{emissive:5046276,emissiveIntensity:.65}),z=y("Aero | rear light pipe",16760502,.12,.22,{emissive:16730422,emissiveIntensity:5.8});function N(A,b,U,G,$=0,W=0,Se=0){let he=new Be(U,G);return he.name=b,he.position.set($,W,Se),A.add(he),he}function B(A,b,U,G){let $=new ct;return $.setAttribute("position",new Je(A,3)),U&&$.setAttribute("uv",new Je(U,2)),G&&$.setAttribute("color",new Je(G,3)),$.setIndex(b),$.computeVertexNormals(),$}function O(A,b,U,G,$,W,Se=!1,he=[1,1]){let ye=[],Te=[],fe=[];for(let be=0;be<=$;be++)for(let Ue=0;Ue<=G;Ue++){let Ge=Ue/G,De=be/$,$e=be*(G+1)+Ue,H=$e+G+1;ye.push(...W(Ge,De)),fe.push(Ge*he[0],De*he[1]),Ue<G&&be<$&&(Se?Te.push($e,H,$e+1,$e+1,H,H+1):Te.push($e,$e+1,H,$e+1,H+1,H))}return N(A,b,B(ye,Te,fe),U)}function q(A,b,U,G,$,W,Se=.0016){let he=new zi;U.forEach(([Te,fe],be)=>be?he.lineTo(Te,fe):he.moveTo(Te,fe)),he.closePath();let ye=new bs(he,{depth:$-2*Se,bevelSize:Se,bevelThickness:Se,bevelSegments:2,steps:1,curveSegments:8,bevelEnabled:Se>0});return N(A,b,ye,W,0,0,G-$*.5+Se)}function V(A,b,U,G,$,W,Se,he,ye="x",Te=32){let fe=N(A,b,new gt(G,G,$,Te),U,W,Se,he);return ye==="x"&&(fe.rotation.z=o/2),ye==="z"&&(fe.rotation.x=o/2),fe}function ie(A,b,U,G,$,W,Se,he,ye){return N(A,b,new rn(Se,he,ye),U,G,$,W)}let ae={K:"00 09|04 99|35 90",E:"99 09 00 90|04 74",S:"99 19 08 06 15 85 94 91 80 00",T:"09 99|49 40",R:"00 09 89 98 96 85 05|55 90",L:"09 00 90",A:"00 07 29 79 97 90|04 94",C:"99 29 07 02 20 90",I:"49 40",V:"09 40 50 99",U:"09 02 20 70 92 99",B:"00 09 79 88 86 75 05|75 94 91 80 00",O:"20 02 07 29 79 97 92 70 20",Q:"20 02 07 29 79 97 92 70 20|53 90",D:"00 09 69 97 92 60 00",0:"20 02 07 29 79 97 92 70 20",1:"17 49 40",6:"99 29 07 02 20 70 92 94 75 05",7:"09 99 30","-":"14 84","\xB7":"44 54"};function re(A,b,U,G,$,W=.085,Se=.47,he=M){let ye=[],Te=[],fe=[],be=U/(b.length+(b.length-1)*Se);for(let Ue=0;Ue<b.length;Ue++){let Ge=ae[b[Ue]];if(Ge)for(let De of Ge.split("|")){let $e=De.split(" ").map(H=>[be*(Ue*(1+Se)+Number(H[0])/9)-U/2,(Number(H[1])/9-.5)*G]);for(let H=1;H<$e.length;H++){let[Ce,Le]=$e[H-1],[Oe,Ae]=$e[H],xe=G*W*.5/Math.hypot(Oe-Ce,Ae-Le),ke=(Oe-Ce)*xe,Ze=(Ae-Le)*xe,ut=ye.length/3;for(let[dt,kn]of[[Ce-ke+Ze,Le-Ze-ke],[Oe+ke+Ze,Ae+Ze-ke],[Oe+ke-Ze,Ae+Ze+ke],[Ce-ke-Ze,Le-Ze+ke]])ye.push(...$(dt,kn)),fe.push(.5+dt/U,.5+kn/G);Te.push(ut,ut+1,ut+2,ut,ut+2,ut+3)}}}return N(A,"Inlay \u2022 "+b,B(ye,Te,fe),he)}let de=.946;function pe(A,b,U=1,G=0){let $=.018*(b/de)**2,W=1.3+.053*A*A-.008*Math.sin(o*A)+.009*(1-(b/de)**2),Se=.0185*Math.sqrt(Math.max(0,4*A*(1-A)))*(1.32-.76*A);return[-2.047-.552*A-$,W+U*Se+G,b]}O(p,"Pressure and suction skins",T,96,32,(A,b)=>pe(.5-.5*Math.cos(a*A),de*(2*b-1),A<.5?1:-1),!1,[2.2,3.8]),O(p,"Body-colour Gurney strip",e,14,32,(A,b)=>pe(.907+.093*A,de*(2*b-1),1,.00115)),O(p,"Trailing edge",e,1,32,(A,b)=>pe(1,de*(2*b-1),1,.00115-.014*A)),re(p,"KESTREL",1.05,.112,(A,b)=>pe(.4-b/.552,A,1,.0014),.069,.5);for(let A of l){let b=A>0?"R":"L",U=A*de,G=q(p,"End fence "+b,[[-2.035,1.312],[-2.047,1.319],[-2.437,1.376],[-2.532,1.378],[-2.592,1.371],[-2.616,1.361],[-2.623,1.343],[-2.616,1.31],[-2.591,1.209],[-2.579,1.19],[-2.552,1.177],[-2.505,1.171],[-2.283,1.178],[-2.177,1.19],[-2.092,1.209],[-2.045,1.241],[-2.035,1.262]],U,.014,t,.0024);G.userData.part="wing endplate";let $=(ye,Te)=>(fe,be)=>[ye+A*fe,Te+be,U+A*.0078];re(p,"KESTREL",.24,.023,$(-2.341,1.292),.077,.28),re(p,"K1 \xB7 ACTIVE AERO",.222,.012,$(-2.341,1.241),.148,.72),O(p,"Copper index "+b,P,1,1,(ye,Te)=>$(-2.341,1.266)((ye-.5)*.302,(Te-.5)*.003));let W=.435*A,Se=ye=>s(ye,W),he=Se(-1.69);q(d,"Swan pylon "+b,[[-1.542,Se(-1.542)-.014],[-1.785,Se(-1.785)-.02],[-2.299,1.249],[-2.306,1.294],[-2.178,1.298],[-2.133,1.256],[-1.792,he+.039]],W,.024,t,.0027),O(d,"Pylon gasket "+b,x,16,6,(ye,Te)=>{let fe=-1.524-.3*ye,be=W+.023*(2*Te-1);return[fe,s(fe,be)+.002,be]});for(let ye of[-1.55,-1.801])V(d,"Anchor "+b,C,.006,.004,ye,Se(ye)+.003,W,"y",8);V(d,"Incidence spindle "+b,x,.019,.052,-2.245,1.285,W,"z");for(let ye of l)V(d,"Spindle retainer "+b,C,.01,.005,-2.245,1.285,W+ye*.027,"z",8);for(let ye of[.12,.8]){let[Te,fe,be]=pe(ye,W);V(p,"Countersunk rivet "+b,x,.006,.002,Te,fe,be,"y",12)}}let Me=[],_e=A=>-.88-1.13*A,X=A=>Math.max(s(_e(A),0)+.014,1.132+.04*A+.023*A*A);for(let A=0;A<=12;A++)Me.push([_e(A/12),X(A/12)]);for(let A=36;A>=0;A--)Me.push([_e(A/36),s(_e(A/36),0)-.012]);q(d,"Central stabiliser",Me,0,.012,t,.001);let j=(X(.75)+s(_e(.75),0))*.5;for(let A of l)re(d,"07",.083,.075,(b,U)=>[_e(.822)+A*b,j+.034+U,A*.0067],.16,.61);let ue=A=>.014*(A/.895)**4;function me(A,b,U,G,$,W,Se,he,ye,Te=!1){return O(A,b,U,72,1,(fe,be)=>{let Ue=G+($-G)*fe;return[r(Ue)-he-(ye-he)*be,W+(Se-W)*be+ue(Ue),Ue]},Te)}me(g,"Cooling cavity",v,-.918,.918,.454,.79,.013,.013),me(g,"Upper shut line",x,-.918,.918,.793,.805,.045,-.004),me(g,"Top border",t,-.918,.918,.745,.793,.043,.045),me(g,"Lower sill",t,-.918,.918,.442,.471,.037,.041),me(g,"Return under sill",x,-.918,.918,.431,.442,-.003,.037),me(g,"Lower pin stripe",P,-.78,.78,.441,.443,.038,.038),me(g,"Exhaust surround",x,-.199,.199,.459,.759,.046,.046);for(let A of l){let b=A>0?"R":"L",U=.9*A,G=r(U)-.021;ie(g,"Side closeout "+b,n,G,.633,U,.048,.354,.04),ie(g,"Outer lens "+b,F,G-.017,.634,U,.019,.265,.024);for(let $ of[.523,.651])me(g,"Louvre "+b,x,A>0?.197:-.871,A>0?.871:-.197,$,$+.015,.022,.032);for(let $=0;$<2;$++){let W=A*(.751+.013*$);V(g,"Flush lock "+b,$?F:x,$?.017:.025,$?.012:.021,r(W)-.04,.547,W)}}let ge=[],Re=[],Ve=[];for(let A of l)for(let b=0;b<10;b++)for(let U=0;U<24;U++){let $=.485+b*1.5*.0165,W=A*(.215+Math.sqrt(3)*.0165*(U+.5*(b%2)));if(Math.abs(W)>.866)continue;let Se=ge.length/3;for(let[he,ye]of[[.0165,.039],[.0165-.00195,.039],[.0165-.00195,.03]])for(let Te=0;Te<6;Te++){let fe=o/6+Te*o/3,be=W+he*Math.cos(fe),Ue=$+he*Math.sin(fe);ge.push(r(be)-ye,Ue+ue(be),be),Ve.push(be,Ue)}for(let he=0;he<6;he++)for(let ye=0;ye<2;ye++){let Te=Se+6*ye+he,fe=Se+6*ye+(he+1)%6;Re.push(Te,fe,fe+6,Te,fe+6,Te+6)}}N(g,"Hexagonal alloy guard",B(ge,Re,Ve),E);let L=[];for(let A=0;A<2;A++){let b=A?1:-1,U=[];for(let G=0;G<=8;G++)U.push([b*.896,.515+.221*G/8]);for(let G=1;G<=8;G++){let $=o*.5*G/8;U.push([b*(.88+.016*Math.cos($)),.736+.016*Math.sin($)])}if(A?L.push(...U.reverse()):L.push(...U),!A)for(let G=1;G<64;G++)L.push([.88*(2*G/64-1),.752])}for(let[A,b,U,G]of[["Smoked perimeter",F,.015,.047],["Tail LED",z,.0078,.058]]){let $=new xn(L.map(([W,Se])=>c(r(W)-G,Se+ue(W),W)));N(_,A,new wi($,160,U,10,!1),b)}let ne=[[.041,.068,5326423],[.057,.069,5461886],[.079,.071,6641800],[.094,.071,9797793],[.108,.071,13087385],[.115,.071,14407371],[.118,.07,14802133],[.119,.0685,15723488],[.118,.0665,14605269],[.115,.066,12894137],[.096,.065,11248536],[.072,.062,8221548],[.058,.059,3485224],[.047,.058,1512983]],J=[],Q=[],K=[],le=[];for(let[A,[b,U,G]]of ne.entries()){let $=new Ke(G);for(let W=0;W<=56;W++){let Se=a*W/56,he=A*57+W;J.push(-b,U*Math.cos(Se),U*Math.sin(Se)),K.push(W/56,A/(ne.length-1)),le.push($.r,$.g,$.b),A>0&&W>0&&Q.push(he-58,he-1,he,he-58,he,he-57)}}let ce=B(J,Q,K,le);for(let A of l)for(let b=0;b<2;b++){let U=.0785*A,G=.522+b*.15,$=r(U);N(m,"Rolled titanium tip "+(A>0?"R":"L")+(b+1),ce,S,$,G,U),V(m,"Recessed bore",v,.062,.0015,$-.048,G,U,"x",48)}me(g,"Badge plinth",t,-.785,.785,.316,.442,.03,.034),me(g,"Valance lower bevel",x,-.785,.785,.291,.316,.011,.03);let ee=(A,b)=>(U,G)=>[r(A+U)-.035,b+G+ue(A+U),A+U];re(g,"KESTREL",.508,.038,ee(0,.388),.077,.89),re(g,"K1",.043,.041,ee(-.606,.388),.157,.82),re(g,"V16 QUAD-TURBO",.198,.017,ee(.621,.388),.136,.66);let we=A=>r(A)-.083,ve=(A,b)=>.102+.121*A*A+.018*b*b;for(let[A,b,U]of[["Ramp",0,!0],["Lower skin",-.012,!1]])O(w,A,t,44,18,(G,$)=>{let W=(2*G-1)*(.76+.157*$);return[-1.91+(we(W)+1.91)*$,ve($,W)+b,W]},U);O(w,"Diffuser exit",x,44,1,(A,b)=>{let U=(2*A-1)*.917;return[we(U),ve(1,U)-.012+.012*b,U]}),me(w,"Diffuser throat",n,-.78,.78,.199,.291,.009,.011);for(let A of l)for(let[b,U]of[.116,.33,.54,.739,.904].entries()){let G=A*U,$=we(G)-.011,W=b===4?-2.135:-1.912;q(w,"Strake "+(A>0?"R":"L")+(b+1),[[W,b===4?.18:.108],[b===4?-2.195:-2.109,b===4?.21:.144],[$+.036,.286],[$,.292],[$,.182],[$+.056,.146],[Math.max(W-.097,$+.106),.099],[W,.089]],G,.012,t,.0013)}ie(_,"Rain light bezel",x,we(0)+.007,.21,0,.047,.075,.075),ie(_,"Rain light lens",F,we(0)-.019,.21,0,.009,.059,.059);for(let A=-1;A<=1;A++)ie(_,"Rain LED",z,we(0)-.025,.21+.0175*A,0,.004,.0165,.052);return u}function Of(i,e){let s=new Uint16Array(2097152),r=(m,w,y)=>at(w+y,w,Qt(m));for(let m=0;m<512;m++){let w=(m/512-.5)*qe,y=xt(w);for(let x=0;x<1024;x++){let T=(x/1024-.5)*qe*2,v=vn(T)*vn(w),E=xt(T)*vn(w),C=v/Math.max(y,.001),S=E/Math.max(y,.001),M=.011+.079*at(-.1,.67,y);y>0&&(M+=14*r(S-.54,.034,.009)*r(C+.15,1.73,.08),M+=15*r(S+1.19,.051,.016)*r(C,1.99,.1),M+=3*r(C-.85,.098,.027)*r(S,.49,.019),M+=6*r(C+1.53,.052,.019)*r(S,.72,.12),M+=.22*Ro(-.42*(C*C+S*S))),M+=1.9*r(y-.24,.043,.014)*r(v+.1,.65,.045),M+=1.8*r(y+.23,.025,.014)*r(v-.36,.53,.13),M+=.34*r(y-.43,.14,.09)*r(E-.53,.135,.09),M+=.14*r(y+.15,.054,.023)*r(E,.83,.06),M+=1.56*r(v+.78,.018,.009)*r(y,.28,.14),M+=.84*r(v-.79,.024,.016)*r(y,.32,.11);let P=(x+1024*m)*4;for(let F=0;F<4;F++)s[P+F]=Zr.toHalfFloat(F===3?1:M*[1,.99,1.04][F])}}let o=new to(s,1024,512,En,Ei);o.mapping=mr,o.needsUpdate=!0;let a=new Mr(i);e.environment=a.fromEquirectangular(o).texture,e.environmentIntensity=.62,o.dispose(),a.dispose();let l=new dr(16774380,.94);l.position.set(3,7,4),e.add(l);let c=new dr(14543103,1.02);c.position.set(-3,5,-4),e.add(c);let h=new xo(16382719,4867664,.12);e.add(h);let u=new Gn(768,512,{generateMipmaps:!0,minFilter:eh,type:Ei}),d=new Zt,f={mir:{value:u.texture},px:{value:new Ee},gain:{value:1}},p=new Be(new Jn(300,300),new hn({uniforms:f,side:Ft,vertexShader:"varying vec3 p; void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p; uniform sampler2D mir; uniform vec2 px; uniform float gain;
  float disk(vec2 q,vec2 r){return exp(-dot(q/r,q/r));}
  void main(){
    vec2 q=p.xz; vec2 a=abs(q);
    float hot=exp(-dot(q,q)*.053);
    float shadow=1.-.87*exp(-pow(length(max(a-vec2(1.55,.55),0.)/vec2(.78,.54)),2.));
    shadow*=1.-.94*disk(a-vec2(1.46,.9),vec2(.27,.19));
    shadow*=1.-.55*disk(q,vec2(2.27,.98));
    vec3 col=mix(vec3(.013,.016,.019),vec3(.031,.036,.041),hot);
    col+=.009*disk(q+vec2(2.,3.),vec2(4.3,5.));
    col*=shadow;
    vec2 uv=gl_FragCoord.xy/px;
    float m=clamp(1.05+length(max(a-vec2(1.8,1.1),0.))*.79,1.05,3.1);
    vec2 uv2=vec2(1.-uv.x,uv.y);
    vec2 blur=exp2(m)*.88/vec2(textureSize(mir,0));
    vec3 refl=.28*textureLod(mir,uv2,m).rgb;
    for(int i=0;i<6;i++){
      float a=1.04719755*float(i);
      refl+=.12*textureLod(mir,uv2+blur*vec2(cos(a),sin(a)),m-.42).rgb;
    }
    float fresnel=1.-abs(normalize(cameraPosition-p).y);
    col+=min(refl,vec3(.98))*(.047+.124*fresnel*fresnel)*mix(.12,1.,shadow)*gain;
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.0392157,.0470588,.0588235),smoothstep(7.,35.,length(q)));
  }`}));p.name="Polished studio stage",p.rotation.x=-qe/2,p.position.y=-.001,e.add(p),e.background=new Ke(658447);let g=new D,_=new D;return function(w,y=!0){if(p.visible=w.position.y>0,f.gain.value=y&&p.visible?1:0,y&&p.visible){i.getDrawingBufferSize(f.px.value);let x=f.px.value,T=Math.min(.72,1080/x.x);u.setSize(Math.round(x.x*T),Math.round(x.y*T)),d.copy(w),d.position.y*=-1,w.getWorldDirection(_),_.y*=-1,g.set(0,1,0).applyQuaternion(w.quaternion),g.y*=-1,d.up.copy(g),d.lookAt(_.add(d.position));let v=e.background;e.background=null,p.visible=!1,i.setRenderTarget(u),i.render(e,d),i.setRenderTarget(null),p.visible=!0,e.background=v}i.render(e,w)}}var Lt=Math.PI/180,Bh=180/Math.PI,Xe=Object.freeze({wheelbase_m:2.92,front_track_m:1.756,rear_track_m:1.78,tyre_radius_m:.368,front_tyre_half_w_m:.148,rear_tyre_half_w_m:.163,mass_kg:1180,cog_height_m:.385,front_weight_dist:.44,body_datum_lift_m:.03,dive_pitch_pivot_x_m:.62,static_camber_front_deg:-1.8,static_camber_rear_deg:-1.5,limits:Object.freeze({bump_manual_min_mm:-28,bump_manual_max_mm:28,bump_phys_min_mm:-72,bump_phys_max_mm:28,steer_center_max_deg:16.92,steer_wheel_ratio:15.95,rack_max_mm:48,drs_min_pct:0,drs_max_pct:100,drs_closed_deg:-14,drs_open_deg:18,door_max_deg:62,decklid_max_deg:54,bonnet_max_deg:42,roll_max_deg:2,pitch_min_deg:-2,pitch_max_deg:1.5,speed_min_kmh:0,speed_max_kmh:320,whole_y_min_m:0,whole_y_max_m:1.5,whole_xz_max_m:3.5})}),bn=["FL","FR","RL","RR"];function $l(i){let e=i[0]==="F",t=i[1]==="R"?1:-1,n=e?1.46:-1.46,s=t*(e?.878:.89);return e?{corner:i,isFront:e,s:t,hub0:[n,.368,s],uca_f:[1.615,.502,t*.365],uca_r:[1.265,.498,t*.365],lca_f:[1.645,.222,t*.315],lca_r:[1.245,.222,t*.315],ubj0:[1.446,.526,t*.742],lbj0:[1.466,.224,t*.768],rack_in0:[1.318,.305,t*.335],tie_out0:[1.348,.31,t*.746],pushrod_lca_t:.78,rocker_pivot:[1.455,.562,t*.355],rocker_push_arm:[0,.038,t*.088],rocker_damp_arm:[0,.052,-t*.062],damper_chassis:[1.455,.614,t*.052],arb_chassis:[1.552,.562,t*.345]}:{corner:i,isFront:e,s:t,hub0:[n,.368,s],uca_f:[-1.255,.504,t*.352],uca_r:[-1.635,.5,t*.352],lca_f:[-1.225,.222,t*.308],lca_r:[-1.655,.222,t*.308],ubj0:[-1.452,.528,t*.748],lbj0:[-1.468,.222,t*.774],rack_in0:[-1.59,.305,t*.325],tie_out0:[-1.568,.308,t*.752],cv_in:[-1.46,.368,t*.24],cv_out0:[-1.46,.368,t*.785],pushrod_lca_t:.78,rocker_pivot:[-1.455,.576,t*.342],rocker_push_arm:[0,.036,t*.09],rocker_damp_arm:[0,.05,-t*.064],damper_chassis:[-1.455,.626,t*.052],arb_chassis:[-1.36,.576,t*.335]}}var ti=Object.freeze({FL:$l("FL"),FR:$l("FR"),RL:$l("RL"),RR:$l("RR")});function te(i,e,t){return Math.min(t,Math.max(e,i))}function o1(i){let e=te(i,-Xe.limits.steer_center_max_deg,Xe.limits.steer_center_max_deg),t=Xe.wheelbase_m,n=Xe.front_track_m;if(Math.abs(e)<1e-4)return{center_deg:0,fl_deg:0,fr_deg:0,inner_deg:0,outer_deg:0,rack_mm:0,steering_wheel_deg:0,ackermann_residual:0};let s=Math.sign(e),r=Math.abs(e)*Lt,o=t/Math.tan(r),a=Math.atan(t/(o-n*.5))*Bh,l=Math.atan(t/(o+n*.5))*Bh,c=s>0?a:-l,h=s>0?l:-a,d=Math.tan(e*Lt)/Math.tan(Xe.limits.steer_center_max_deg*Lt)*Xe.limits.rack_max_mm,f=1/Math.tan(l*Lt)-1/Math.tan(a*Lt);return{center_deg:+e.toFixed(3),fl_deg:+c.toFixed(3),fr_deg:+h.toFixed(3),inner_deg:+(s*a).toFixed(3),outer_deg:+(s*l).toFixed(3),rack_mm:+d.toFixed(2),steering_wheel_deg:+(e*Xe.limits.steer_wheel_ratio).toFixed(1),ackermann_residual:+(f-n/t).toFixed(6)}}function a1(i,e,t=0){let n=ti[i],s=n.s,r=te(e,Xe.limits.bump_phys_min_mm,Xe.limits.bump_phys_max_mm)/1e3,o=.5*(n.uca_f[1]+n.uca_r[1]),a=.5*(Math.abs(n.uca_f[2])+Math.abs(n.uca_r[2])),l=.5*(n.lca_f[1]+n.lca_r[1]),c=.5*(Math.abs(n.lca_f[2])+Math.abs(n.lca_r[2])),h=n.ubj0[1],u=Math.abs(n.ubj0[2]),d=n.lbj0[1],f=Math.abs(n.lbj0[2]),p=Math.hypot(u-a,h-o),g=Math.hypot(f-c,d-l),_=Math.hypot(u-f,h-d),m=d+r,w=te(m-l,-g*.92,g*.92),y=c+Math.sqrt(Math.max(1e-6,g*g-w*w)),x=y-a,T=m-o,v=Math.hypot(x,T),E=(p*p-_*_+v*v)/(2*Math.max(1e-6,v)),C=Math.sqrt(Math.max(1e-8,p*p-E*E)),S=a+E*x/v,M=o+E*T/v,P=-T*(C/v),F=x*(C/v),z=[S+P,M+F],N=[S-P,M-F],[B,O]=z[1]>=N[1]?z:N,q=Math.atan2(f-u,h-d),V=Math.atan2(y-B,O-m),ie=-(V-q)*Bh,re=(n.isFront?Xe.static_camber_front_deg:Xe.static_camber_rear_deg)+ie,de=.5*(u+f),pe=.5*(h+d),Me=.5*(B+y),_e=.5*(O+m),X=Math.abs(n.hub0[2])-de,j=n.hub0[1]-pe,ue=V-q,me=Me+X*Math.cos(ue)-j*Math.sin(ue),ge=_e+X*Math.sin(ue)+j*Math.cos(ue),Ve=r*.82,L=s*(r/.092),ne=n.pushrod_lca_t,J=.5*(n.lca_f[0]+n.lca_r[0]),Q=[J+ne*(n.lbj0[0]-J),l+ne*(m-l)+.022,s*(c+ne*(y-c))],K=(ye,Te)=>{let fe=Math.cos(Te),be=Math.sin(Te);return[ye[0],ye[1]*fe-ye[2]*be,ye[1]*be+ye[2]*fe]},le=n.rocker_pivot,ce=K(n.rocker_push_arm,L),ee=K(n.rocker_damp_arm,L),we=[le[0]+ce[0],le[1]+ce[1],le[2]+ce[2]],ve=[le[0]+ee[0],le[1]+ee[1],le[2]+ee[2]],A=(n.isFront?t:0)*Lt,b=.5*(n.ubj0[0]+n.lbj0[0]),U=s*Me,G=n.tie_out0[0]-b,$=n.tie_out0[2]-s*de,W=Math.cos(A),Se=Math.sin(A),he=[b+G*W+$*Se,n.tie_out0[1]+(ge-n.hub0[1]),U-G*Se+$*W];return{corner:i,bump_mm:+(r*1e3).toFixed(2),ubj:[n.ubj0[0],O,s*B],lbj:[n.lbj0[0],m,s*y],hub:[n.hub0[0],ge,s*me],pushLow:Q,pushHigh:we,dampOut:ve,tieOut:he,rockerAngleRad:L,damperCompressionM:Ve,camber_gain_deg:+ie.toFixed(3),camber_deg:+re.toFixed(2),steer_deg:+(n.isFront?t:0)}}function Yl(i){let e=o1(i.steer_center_deg||0),t=te(i.pitch_deg||0,Xe.limits.pitch_min_deg,Xe.limits.pitch_max_deg),n=te(i.roll_deg||0,-Xe.limits.roll_max_deg,Xe.limits.roll_max_deg),s=t*Lt,r=n*Lt,o=t<-.05?Xe.dive_pitch_pivot_x_m:0,a=(i.heave_mm||0)/1e3,l={},c={};for(let K of bn){let le=ti[K],ce=le.hub0[0]-o,ee=le.hub0[2],we=-(a+ce*Math.sin(s)-ee*Math.sin(r)),ve=te(i.manual_bump_mm?.[K]||0,Xe.limits.bump_manual_min_mm,Xe.limits.bump_manual_max_mm),A=te(we*1e3+ve,Xe.limits.bump_phys_min_mm,Xe.limits.bump_phys_max_mm),b=K==="FL"?e.fl_deg:K==="FR"?e.fr_deg:0;l[K]=a1(K,A,b),c[K]=.368+ve/1e3}let h=te(i.speed_kmh??250,Xe.limits.speed_min_kmh,Xe.limits.speed_max_kmh),u=h/3.6,d=1.225,f=2.02,p=te((i.drs_pct||0)/100,0,1),g=i.solver_aero||null,_=g?.cd_closed??.72,m=g?.cd_open??.56,w=g?.cl_closed??2.38,y=g?.cl_open??1.72,x=g?.front_balance_closed??.445,T=g?.front_balance_open??.515,v=_+(m-_)*p,E=w+(y-w)*p,C=x+(T-x)*p,S=.5*d*u*u,M=S*f*E,P=S*f*v,F=M*C,z=M*(1-C),N=i.lateral_g??+(n/1).toFixed(2),B=i.longitudinal_g??+(t<-.1?t*1.05:0).toFixed(2),O=9.81,q=Xe.mass_kg*O,V=q*Xe.front_weight_dist,ie=q*(1-Xe.front_weight_dist),ae=Xe.mass_kg*-B*O*Xe.cog_height_m/Xe.wheelbase_m,re=Xe.mass_kg*N*O*Xe.cog_height_m/Xe.front_track_m,de=.54,pe=Math.max(400,V+F+ae),Me=Math.max(400,ie+z-ae),_e={FL:Math.round(Math.max(250,pe*.5-re*de)),FR:Math.round(Math.max(250,pe*.5+re*de)),RL:Math.round(Math.max(250,Me*.5-re*(1-de))),RR:Math.round(Math.max(250,Me*.5+re*(1-de)))},j=(i.solver_thermal||null)?.peak_temp_c??892,ue=te(Math.max(i.overlays?.thermal?.92:0,Math.max(0,-B)/2,i.brake_heat_override??0),0,1),me=Math.round(95+(j-95)*ue),ge=i.solver_fea||null,Re=ge?.peak_von_mises_mpa??264.5,Ve=ge?.yield_strength_mpa??503,L=te(Math.max(_e.FL,_e.FR)/5200,.45,1.35),ne=+(Re*(.72+.28*L)).toFixed(1),J=+(Ve/Math.max(1,ne)).toFixed(2),Q=Xe.limits.drs_closed_deg+(Xe.limits.drs_open_deg-Xe.limits.drs_closed_deg)*p;return{ackermann:e,corners:l,bumpWorldY:c,sprungBody:{liftY:Xe.body_datum_lift_m+a,pivotX:o,pitchRad:s,rollRad:r,pitch_deg:+t.toFixed(2),roll_deg:+n.toFixed(2)},drs:{pct:Math.round(p*100),open:p>=.5,flap_angle_deg:+Q.toFixed(1)},telemetry:{speed_kmh:Math.round(h),cd:+v.toFixed(3),cl:+E.toFixed(3),ld_ratio:+(E/Math.max(.01,v)).toFixed(2),downforce_total_n:Math.round(M),downforce_front_n:Math.round(F),downforce_rear_n:Math.round(z),drag_n:Math.round(P),aero_balance_front_pct:+(C*100).toFixed(1),drs_open:p>=.5,drs_pct:Math.round(p*100),lateral_g:+N.toFixed(2),longitudinal_g:+B.toFixed(2),pitch_deg:+t.toFixed(2),roll_deg:+n.toFixed(2),wheel_loads_n:_e,camber_deg:{FL:l.FL.camber_deg,FR:l.FR.camber_deg,RL:l.RL.camber_deg,RR:l.RR.camber_deg},travel_mm:{FL:l.FL.bump_mm,FR:l.FR.bump_mm,RL:l.RL.bump_mm,RR:l.RR.bump_mm},ackermann:{center_deg:e.center_deg,fl_deg:e.fl_deg,fr_deg:e.fr_deg,inner_deg:e.inner_deg,outer_deg:e.outer_deg,rack_mm:e.rack_mm,steering_wheel_deg:e.steering_wheel_deg},brake_peak_temp_c:me,brake_intensity:+ue.toFixed(2),wishbone_peak_stress_mpa:ne,wishbone_safety_factor:J}}}var Zl=new D(0,1,0);function Bf(i,e,t){let n=Array.isArray(e)?new D(...e):e,s=Array.isArray(t)?new D(...t):t,r=s.clone().sub(n),o=r.length();o<1e-6||(i.position.copy(n).add(s).multiplyScalar(.5),i.quaternion.setFromUnitVectors(Zl,r.divideScalar(o)),i.scale.set(1,o,1))}function zf(i){return{cncAlu:mt("7075-T6 Billet Aluminum",13225686,.92,.22),tiRod:mt("Ti-6Al-4V Pushrod",9410210,.88,.26),anodRed:mt("Anodized 7075 Crimson",13114661,.78,.24,{clearcoat:.6}),anodGold:mt("Ohlins Anodized Gold",13935160,.86,.2,{clearcoat:.5}),springYellow:mt("Spring Steel High-Rate",15054894,.45,.28,{clearcoat:.7}),chrome:mt("Hard Chrome Shaft",15659767,.98,.08),carbonTub:i.carbon,matteCarbon:mt("Autoclave Monocoque Carbon",1908516,.35,.44),castAlu:mt("V16 Sand-Cast Billet Block",8159884,.84,.34),valveCover:mt("Kestrel V16 Red Crinkle",10162462,.42,.38),exhaustHot:mt("Inconel 718 Exhaust Manifold",11763294,.88,.26,{emissive:3871236,emissiveIntensity:.38}),turboComp:mt("Billet Compressor Scroll",13817823,.94,.16),radiatorCore:mt("Brazed Aluminum Core",10397102,.82,.38),alcantara:mt("Alcantara Charcoal",1513500,.05,.88),harnessRed:mt("FIA 6-Point Harness",14033956,.08,.68),dashGlow:mt("OLED Telemetry Cluster",726562,.1,.2,{emissive:1619711,emissiveIntensity:1.4}),feaDefault:mt("Wishbone 7075-T6 (FEA Ready)",13225686,.88,.24)}}function Vf(i,e){let t=[];i.traverse(s=>{if(s.isMesh&&(s.name==="Inner wheelhouse"&&(s.visible=!1,s.userData.replacedByEngineering=!0,t.push(s)),s.name==="Sill return and wheel liners")){let r=s.geometry.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),l=r.getY(o),c=r.getZ(o),h=Math.sign(c)||1,u=Math.abs(c),d=Math.abs(a-1.46),f=Math.abs(a+1.46),p=Math.min(d,f);if(p<.48){let g=at(.48,.36,p),_=at(.955,.71,u),w=d<f?.545:.6,y=Ie(u,w,g*_*.92),x=l+g*_*.068;r.setXYZ(o,a,x,h*y)}}r.needsUpdate=!0,s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}});let n=nt(i,"01b | Engineered Recessed Wheelhouse Tubs");for(let s of[-1,1])for(let[r,o,a,l]of[["Front",1.46,.535,.445],["Rear",-1.46,.59,.44]])et(n,`Carbon inner wheelhouse ${r} ${s>0?"R":"L"}`,e.dark,48,6,(c,h)=>{let u=(.5-c)*qe*1.38,d=l*(1-.88*h);return[o+d*xt(u),.368+d*vn(u),s*a]},s>0);return{tubs:n,replacedCount:t.length}}function Gf(i,e,t){let n=nt(i,"07 | Carbon Monocoque & Cockpit");rt(n,"Monocoque Survival Cell Floor",t.matteCarbon,[.12,.195,0],[2.42,.055,.96]);for(let u of[-1,1]){let d=u>0?"R":"L";rt(n,`Monocoque Side Sill ${d}`,t.carbonTub,[.1,.34,u*.49],[1.72,.26,.095]),rt(n,`Front Suspension Bulkhead Rail ${d}`,t.carbonTub,[1.44,.36,u*.31],[.56,.34,.085]),Et(n,`Carbon A-Pillar Frame ${d}`,t.carbonTub,.022,[[.86,.62,u*.47],[.56,.88,u*.44],[.16,1.11,u*.38],[-.36,1.08,u*.38]],24,8)}let s=new Be(new gt(.085,.21,.52,16),t.carbonTub);s.name="FIA Front Carbon Crash Box",s.rotation.z=-qe/2,s.position.set(1.91,.31,0),s.scale.set(1,1,1.35),n.add(s),rt(n,"Front Bulkhead Transverse Bridge",t.cncAlu,[1.455,.58,0],[.11,.09,.72]),rt(n,"Front Footwell Bulkhead",t.matteCarbon,[1.14,.42,0],[.06,.44,.84]),rt(n,"Rear Carbon Firewall",t.matteCarbon,[-.52,.54,0],[.07,.68,.94]),Et(n,"FIA Titanium Roll Hoop",t.tiRod,.024,[[-.46,.55,-.4],[-.46,.98,-.32],[-.44,1.12,0],[-.46,.98,.32],[-.46,.55,.4]],32,10);for(let u of[-1,1]){let d=nt(n,u<0?"Driver Carbon Bucket Seat":"Passenger Carbon Bucket Seat"),f=u*.255;rt(d,"Seat Base",t.alcantara,[-.04,.26,f],[.46,.07,.36]);let p=rt(d,"Seat Backrest",t.alcantara,[-.31,.52,f],[.08,.54,.36]);p.rotation.z=.36;let g=rt(d,"Carbon Seat Shell",t.carbonTub,[-.35,.51,f],[.03,.56,.39]);g.rotation.z=.36;for(let _ of[-1,1]){let m=rt(d,"Seat Bolster",t.alcantara,[-.14,.36,f+_*.175],[.42,.15,.055]);m.rotation.z=.14;let w=rt(d,"Racing Harness",t.harnessRed,[-.26,.55,f+_*.08],[.015,.46,.042]);w.rotation.z=.36}}rt(n,"Carbon Center Spine Console",t.carbonTub,[.22,.38,0],[1.18,.22,.13]),rt(n,"Dashboard Carbon Cowl",t.matteCarbon,[.68,.64,0],[.34,.14,.88]);let r=rt(n,"Digital Telemetry Dash",t.dashGlow,[.62,.69,-.255],[.02,.1,.22]);r.rotation.z=-.25;let o=nt(n,"Billet Racing Pedal Box");rt(o,"Pedal Box Floor Mount",t.cncAlu,[.98,.25,-.255],[.16,.04,.26]);for(let[u,[d,f]]of[["Clutch",-.075],["Brake",0],["Throttle",.075]].entries()){let p=rt(o,`${d} Pedal`,t.cncAlu,[.95,.37,-.255+f],[.014,.16,.042]);p.rotation.z=.24}let a=new Be(new gt(.018,.022,.58,12),t.tiRod);a.name="Collapsible Steering Column",a.rotation.z=qe/2-.3,a.position.set(.68,.6,-.255),n.add(a);let l=nt(n,"SteeringWheel_Pivot");l.position.set(.41,.68,-.255),l.rotation.z=-.3;let c=nt(l,"GT3 Carbon Steering Wheel");c.userData.interactivePart="steering_wheel";let h=rt(c,"Steering Center Plate",t.carbonTub,[0,0,0],[.022,.125,.25]);h.userData.interactivePart="steering_wheel",rt(c,"Steering Telemetry Screen",t.dashGlow,[-.014,.022,0],[.008,.048,.088]);for(let u of[-1,1]){let d=new Be(new gt(.017,.017,.145,12),t.alcantara);d.name=u>0?"Steering Grip R":"Steering Grip L",d.position.set(-.005,0,u*.132),d.userData.interactivePart="steering_wheel",c.add(d),rt(c,`Shift Paddle ${u>0?"Up":"Down"}`,t.anodRed,[.022,.015,u*.095],[.006,.068,.042])}return rt(c,"Top Rim Bar",t.carbonTub,[-.004,.068,0],[.018,.02,.24]),rt(c,"Top Center Marker",t.anodRed,[-.006,.068,0],[.021,.022,.018]),{group:n,steeringWheelPivot:l}}function Hf(i,e,t){let n=nt(i,"08 | V16 Quad-Turbo Powertrain & Cooling");rt(n,"V16 Billet Engine Block",t.castAlu,[-.97,.36,0],[.74,.26,.3]),rt(n,"Dry-Sump Carbon Oil Pan",t.matteCarbon,[-.97,.21,0],[.72,.06,.28]);for(let r of[-1,1]){let o=r>0?"R":"L",a=nt(n,`V16 Bank ${o}`);a.position.set(-.97,.44,r*.14),a.rotation.x=r*.56,rt(a,`Cylinder Head ${o}`,t.castAlu,[0,.06,0],[.72,.11,.15]),rt(a,`Valve Cover ${o}`,t.valveCover,[0,.135,0],[.7,.045,.14]);let l=new Be(new gt(.052,.058,.68,16),t.carbonTub);l.name=`Carbon Intake Plenum ${o}`,l.rotation.z=qe/2,l.position.set(-.97,.66,r*.1),n.add(l);for(let h=0;h<8;h++){let u=-1.27+h*.086,d=new Be(new gt(.015,.015,.14,10),t.cncAlu);d.name=`Intake Runner ${o}${h+1}`,d.position.set(u,.57,r*.13),d.rotation.x=-r*.32,n.add(d)}for(let[h,u]of[-.82,-1.16].entries()){let d=nt(n,`Turbocharger ${o}${h+1}`);d.position.set(u,.51,r*.31);let f=new Be(new Vi(.054,.024,10,20),t.turboComp);f.rotation.y=qe/2,f.position.set(.025,0,0),f.name=`Compressor Scroll ${o}${h+1}`,d.add(f);let p=new Be(new Vi(.048,.021,10,20),t.exhaustHot);p.rotation.y=qe/2,p.position.set(-.028,0,0),p.name=`Turbine Housing ${o}${h+1}`,d.add(p),Et(n,`Inconel Header ${o}${h+1}`,t.exhaustHot,.019,[[u+.08,.44,r*.24],[u+.02,.42,r*.32],[u-.03,.51,r*.31]],14,8)}Et(n,`Titanium Exhaust Downpipe ${o}`,t.exhaustHot,.03,[[-1.18,.51,r*.3],[-1.48,.54,r*.26],[-1.88,.58,r*.16],[-2.18,.59,r*.085]],24,10);let c=nt(n,`Sidepod Radiator ${o}`);c.position.set(-.62,.44,r*.68),c.rotation.y=r*.32,c.rotation.z=-.22,rt(c,`Radiator Core ${o}`,t.radiatorCore,[0,0,0],[.46,.29,.065]),rt(c,`Radiator End Tank Top ${o}`,t.cncAlu,[0,.16,0],[.48,.035,.075]),rt(c,`Radiator End Tank Bot ${o}`,t.cncAlu,[0,-.16,0],[.48,.035,.075]),Et(n,`Charge Air Pipe ${o}`,t.cncAlu,.024,[[-.64,.56,r*.58],[-.72,.66,r*.36],[-.78,.67,r*.14]],16,8)}let s=new Be(new gt(.125,.175,.62,16),t.matteCarbon);return s.name="7-Speed Sequential Transaxle",s.rotation.z=qe/2,s.position.set(-1.62,.37,0),s.scale.set(1.15,1,1.35),n.add(s),rt(n,"Rear Transaxle Suspension Bulkhead",t.cncAlu,[-1.455,.44,0],[.16,.38,.62]),rt(n,"FIA Rear Carbon Crash Structure",t.carbonTub,[-2.04,.34,0],[.28,.13,.22]),{group:n}}function l1(i=.025,e=.0046,t=8.5,n=96){let s=[];for(let a=0;a<=80;a++){let l=a/80,c=l*t*2*qe;s.push(new D(i*vn(c),l-.5,i*xt(c)))}let o=new xn(s);return new wi(o,n,e,8,!1)}function Wf(i,e){let t=nt(i,"09 | 4-Corner Double-Wishbone Pushrod Suspension"),n=new gt(1,1,1,12),s=l1(.026,.0048,8.5,92);function r(T,v,E,C,S=null){let M=new Be(n,C);return M.name=v,S&&(M.userData.interactivePart=S),T.add(M),{mesh:M,r:E}}function o(T,v,E){let C=Array.isArray(v)?new D(...v):v,S=Array.isArray(E)?new D(...E):E,M=S.clone().sub(C),P=M.length();P<1e-6||(T.mesh.position.copy(C).add(S).multiplyScalar(.5),T.mesh.quaternion.setFromUnitVectors(Zl,M.divideScalar(P)),T.mesh.scale.set(T.r,P,T.r))}let a=nt(t,"Front Steering Rack & Pinion"),l=new Be(new gt(.026,.026,.56,16),e.anodRed);l.name="Steering Rack Billet Housing",l.rotation.x=qe/2,l.position.set(1.318,.305,0),a.add(l);let c=new Be(new gt(.022,.026,.14,12),e.cncAlu);c.name="Steering Pinion Housing",c.position.set(1.29,.35,-.255),c.rotation.z=-.35,a.add(c);let h=new Be(new gt(.012,.012,.7,12),e.chrome);h.name="Steering Rack Translating Shaft",h.rotation.x=qe/2,h.position.set(1.318,.305,0),a.add(h);let u=new Be(new gt(.01,.01,.7,12),e.anodRed);u.name="Front Anti-Roll Bar",u.rotation.x=qe/2,u.position.set(1.552,.562,0),t.add(u);let d=new Be(new gt(.01,.01,.68,12),e.anodRed);d.name="Rear Anti-Roll Bar",d.rotation.x=qe/2,d.position.set(-1.36,.576,0),t.add(d);let f={},p=[];for(let T of bn){let v=ti[T],E=v.s,C=nt(t,`Suspension_${T}`),S=v.isFront?e.feaDefault.clone():e.cncAlu;v.isFront&&(S.name=`Wishbone_LCA_${T}_Mat`);let M=r(C,`UCA_FrontArm_${T}`,.0105,e.cncAlu),P=r(C,`UCA_RearArm_${T}`,.0105,e.cncAlu),F=r(C,`LCA_FrontArm_${T}`,.0135,S),z=r(C,`LCA_RearArm_${T}`,.0135,S),N=r(C,`LCA_CrossBrace_${T}`,.0095,S),B=r(C,`Pushrod_${T}`,.0095,e.tiRod),O=r(C,v.isFront?`Steering_TieRod_${T}`:`Rear_ToeLink_${T}`,.0085,e.tiRod),q=v.isFront?null:r(C,`Rear_CV_DriveAxle_${T}`,.017,e.matteCarbon),V=r(C,`ARB_DropLink_${T}`,.0055,e.tiRod);v.isFront&&p.push(F.mesh,z.mesh,N.mesh);let ie=Un(C,`UBJ_${T}`,e.anodGold,v.ubj0,[.016,.016,.016]),ae=Un(C,`LBJ_${T}`,e.anodGold,v.lbj0,[.018,.018,.018]),re=nt(C,`RockerBellcrank_${T}`);re.position.set(...v.rocker_pivot);let de=new zi;de.moveTo(0,0),de.lineTo(E*.095,.042),de.lineTo(-E*.068,.058),de.closePath();let pe=new bs(de,{depth:.022,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2});pe.rotateY(qe/2),pe.translate(-.011,0,0);let Me=wr(re,`Bellcrank_Plate_${T}`,pe,e.anodRed),_e=new Be(new gt(.01,.01,.036,12),e.chrome);_e.rotation.z=qe/2,_e.name=`Bellcrank_PivotBolt_${T}`,re.add(_e);let X=r(C,`Coilover_Body_${T}`,.018,e.anodGold),j=r(C,`Coilover_Shaft_${T}`,.008,e.chrome),ue=new Be(s,e.springYellow);ue.name=`Coilover_HelicalSpring_${T}`,C.add(ue);let me=nt(C,`Upright_Knuckle_${T}`),ge=-E*.115;rt(me,`Upright_MainBody_${T}`,e.cncAlu,[0,0,ge],[.072,.285,.046]);let Re=new Be(new gt(.056,.062,.095,18),e.cncAlu);Re.name=`Upright_HubBoss_${T}`,Re.rotation.x=qe/2,Re.position.set(0,0,ge+E*.052),me.add(Re);let Ve=(v.isFront,-.105);rt(me,`Upright_SteerArm_${T}`,e.cncAlu,[Ve*.55,-.058,ge-E*.012],[.115,.028,.026]),rt(me,`Upright_UpperClevis_${T}`,e.anodRed,[-.012,.15,ge-E*.014],[.042,.032,.036]),rt(me,`Upright_LowerClevis_${T}`,e.anodRed,[.006,-.144,ge+E*.005],[.044,.032,.038]),f[T]={group:C,hp:v,ucaF:M,ucaR:P,lcaF:F,lcaR:z,lcaCross:N,pushrod:B,tieRod:O,cvShaft:q,arbDrop:V,ubjSphere:ie,lbjSphere:ae,rockerPivot:re,damperBody:X,damperShaft:j,coilSpring:ue,upright:me,lcaMat:S}}let g=new bt,_=new D,m=new D,w=new D;function y(T,v,E,C=1){let S=Array.isArray(v)?new D(...v):v,M=Array.isArray(E)?new D(...E):E;m.subVectors(M,S);let P=m.length();if(P<1e-6)return;m.divideScalar(P),_.copy(Zl).addScaledVector(m,-Zl.dot(m)),_.lengthSq()<1e-6?_.set(1,0,0):_.normalize(),w.crossVectors(_,m).normalize(),g.makeBasis(_,m,w),T.mesh.position.copy(S).add(M).multiplyScalar(.5),T.mesh.quaternion.setFromRotationMatrix(g);let F=Math.max(.52,Math.min(1.45,C));T.mesh.scale.set(T.r*(.35+1.15*F),P,T.r*(.78+.22*F))}function x(T,v=1){let E=(T.ackermann.rack_mm||0)/1e3;h.position.z=E;for(let C of bn){let S=f[C],M=S.hp,P=T.corners[C];o(S.ucaF,M.uca_f,P.ubj),o(S.ucaR,M.uca_r,P.ubj),y(S.lcaF,M.lca_f,P.lbj,v),y(S.lcaR,M.lca_r,P.lbj,v);let F=M.lca_f.map((ae,re)=>Ie(ae,P.lbj[re],.65)),z=M.lca_r.map((ae,re)=>Ie(ae,P.lbj[re],.65));y(S.lcaCross,F,z,v),S.ubjSphere.position.set(...P.ubj),S.lbjSphere.position.set(...P.lbj),S.rockerPivot.rotation.x=P.rockerAngleRad,o(S.pushrod,P.pushLow,P.pushHigh);let N=M.damper_chassis,B=P.dampOut,O=N.map((ae,re)=>Ie(ae,B[re],.58));o(S.damperBody,N,O),o(S.damperShaft,N,B);let q=N.map((ae,re)=>Ie(ae,B[re],.14)),V=N.map((ae,re)=>Ie(ae,B[re],.88));Bf(S.coilSpring,q,V),o(S.arbDrop,M.arb_chassis,P.pushHigh);let ie=M.isFront?[M.rack_in0[0],M.rack_in0[1],M.rack_in0[2]+E]:M.rack_in0;o(S.tieRod,ie,P.tieOut),S.cvShaft&&o(S.cvShaft,M.cv_in,[P.hub[0],P.hub[1],M.s*(Math.abs(P.hub[2])-.095)]),S.upright.position.set(...P.hub),S.upright.rotation.set(M.s*P.camber_deg*Lt,P.steer_deg*Lt,0,"YXZ")}}return{group:t,cornerRigs:f,wishboneFeaMeshes:p,updateSuspension:x}}function Xf(i,e,t){let n=i.getObjectByName("K1 \u2022 Wing incidence pivot Z"),s=new _t;s.name="DRS_Active_Flap_Pivot",s.position.set(-.25,.117,0),n?n.add(s):i.add(s);let r=.914,o=et(s,"DRS Active Upper Flap",e.carbon,36,20,(x,T)=>{let v=x*2*qe,E=.5-.5*vn(v),C=x<.5?1:-1,S=Ie(.132,-.015,E),M=.014*xt(qe*E)+.008*(1-E),P=.0095*Math.sqrt(Math.max(0,4*E*(1-E)))*(1.2-.55*E),F=r*(2*T-1);return[S,M+C*P,F]},!1);o.userData.interactivePart="drs_flap";let a=rt(s,"DRS Flap Gurney Strip",e.paint,[-.014,.008,0],[.008,.014,r*2]);a.userData.interactivePart="drs_flap";let l=nt(n||i,"DRS Hydraulic Actuator Pod"),c=rt(l,"DRS Actuator Fairing",t.matteCarbon,[-.04,.088,0],[.22,.052,.056]);c.userData.interactivePart="drs_flap";let h=rt(l,"DRS Actuator Endcap",t.anodRed,[-.155,.088,0],[.018,.036,.042]);h.userData.interactivePart="drs_flap";let u=new Be(new gt(.0055,.0055,1,10),t.chrome);u.name="DRS Hydraulic Pushrod",l.add(u);let d=nt(i,"10 | Articulated Doors & Hatches"),f={};for(let x of[-1,1]){let T=x>0?"R":"L",v=nt(d,`ButterflyDoor_Pivot_${T}`);v.position.set(.73,.77,x*.86);let E=nt(v,`ButterflyDoor_Panel_${T}`),C=et(E,`Butterfly Door Outer Skin ${T}`,e.paint,26,16,(P,F)=>{let z=Ie(-.3,.72,P),N=Ie(.185,.755,F),B=en(z,N,x,.012);return[B[0]-.73,B[1]-.77,B[2]-x*.86]},x<0);C.userData.interactivePart=`door_${T.toLowerCase()}`;let S=et(E,`Butterfly Door Carbon Liner ${T}`,t.carbonTub,22,14,(P,F)=>{let z=Ie(-.27,.69,P),N=Ie(.21,.735,F),B=en(z,N,x,-.022);return[B[0]-.73,B[1]-.77,B[2]-x*.86]},x>0);S.userData.interactivePart=`door_${T.toLowerCase()}`;let M=new Be(new gt(.008,.008,.34,8),t.chrome);M.name=`Door Strut ${T}`,M.position.set(-.16,-.18,x*.04),M.rotation.z=.65,E.add(M),v.visible=!1,f[T]=v}let p=nt(d,"EngineDecklid_Pivot");p.position.set(-.98,1.025,0);let g=et(p,"Carbon Engine Decklid Hatch",t.carbonTub,24,18,(x,T)=>{let v=Ie(-1.74,-.99,x),E=Ie(-.46,.46,T),C=yt(v,E,.014);return[C[0]+.98,C[1]-1.025,C[2]]},!0);g.userData.interactivePart="decklid";let _=et(p,"Lexan V16 Viewing Window",e.glass,16,10,(x,T)=>{let v=Ie(-1.66,-1.06,x),E=Ie(-.24,.24,T),C=yt(v,E,.019);return[C[0]+.98,C[1]-1.025,C[2]]},!0);_.userData.interactivePart="decklid",p.visible=!1;let m=nt(d,"FrontBonnet_Pivot");m.position.set(1.74,.655,0);let w=et(m,"Front Service Bonnet Cover",t.carbonTub,18,16,(x,T)=>{let v=Ie(1.24,1.73,x),E=Ie(-.44,.44,T),C=yt(v,E,.014);return[C[0]-1.74,C[1]-.655,C[2]]},!0);w.userData.interactivePart="bonnet",m.visible=!1;function y(x,T){let v=T.drs.flap_angle_deg*Lt;s.rotation.z=v;let E=new D(.085,.018,0).applyAxisAngle(new D(0,0,1),v).add(s.position);Bf(u,new D(-.15,.088,0),E);let C=Math.max(0,Math.min(Xe.limits.door_max_deg,x.door_open_deg||0)),S=C>.5;for(let F of[-1,1]){let z=f[F>0?"R":"L"];if(z.visible=S,S){let N=C*Lt;z.rotation.set(-F*N*.72,F*N*.55,-N*.35,"YXZ")}}let M=Math.max(0,Math.min(Xe.limits.decklid_max_deg,x.decklid_open_deg||0));p.visible=M>.5,p.visible&&(p.rotation.z=-M*Lt);let P=Math.max(0,Math.min(Xe.limits.bonnet_max_deg,x.bonnet_open_deg||0));m.visible=P>.5,m.visible&&(m.rotation.z=-P*Lt)}return{drsFlapPivot:s,drsPod:l,doorPivots:f,decklidPivot:p,bonnetPivot:m,updateArticulated:y}}function qf(i,e){let t=nt(i,"Chassis_Avatar_Skeleton");t.visible=!1;let n=48,s=new Float32Array(n*2*3),r=new Float32Array(n*2*3),o=new ct;o.setAttribute("position",new Dt(s,3)),o.setAttribute("color",new Dt(r,3));let a=new jt({vertexColors:!0,transparent:!0,opacity:.94,depthTest:!1,blending:ai}),l=new gn(o,a);l.renderOrder=15,l.name="Avatar_Kinematic_Wireframe",t.add(l);let c=new sn({color:61695,depthTest:!1,transparent:!0,opacity:.92}),h=new Si(.018,10,8),u=[];for(let m=0;m<20;m++){let w=new Be(h,c);w.renderOrder=16,t.add(w),u.push(w)}let d=new Be(new ur(.055,0),new sn({color:61695,wireframe:!0,depthTest:!1}));d.name="CoG_Marker",d.position.set(-.175,Xe.cog_height_m,0),d.renderOrder=17,t.add(d);let f=new Be(new ur(.048,0),new sn({color:16750592,wireframe:!0,depthTest:!1}));f.name="CoP_Marker",f.position.set(-.16,.52,0),f.renderOrder=17,t.add(f);let p=nt(e,"Wheel_Vertical_Load_Vectors");p.visible=!1;let g={};for(let m of bn){let w=ti[m],y=nt(p,`LoadVector_${m}`);y.position.set(w.hub0[0],.008,w.hub0[2]);let x=new sn({color:58879,transparent:!0,opacity:.92,depthTest:!1}),T=new Be(new gt(.012,.012,1,10),x);T.position.y=.5,T.renderOrder=18;let v=new Be(new ys(.036,.095,12),x);v.position.y=1.04,v.renderOrder=18;let E=new Be(new Qn(.07,.095,24),x);E.rotation.x=-qe/2,E.renderOrder=18,y.add(T,v,E),g[m]={group:y,shaft:T,head:v,ring:E,mat:x}}function _(m,w){if(t.visible=w,p.visible=w,!w)return;let y=0,x=(S,M,P,F,z)=>{if(y>=n)return;let N=y*6;s[N]=S[0],s[N+1]=S[1],s[N+2]=S[2],s[N+3]=M[0],s[N+4]=M[1],s[N+5]=M[2],r[N]=P,r[N+1]=F,r[N+2]=z,r[N+3]=P,r[N+4]=F,r[N+5]=z,y++};x([1.46,.36,0],[-1.46,.36,0],0,.92,1),x([1.318,.305,-.335+m.ackermann.rack_mm/1e3],[1.318,.305,.335+m.ackermann.rack_mm/1e3],1,.85,.15);let T=0;for(let S of bn){let M=ti[S],P=m.corners[S];x(M.uca_f,P.ubj,0,.9,1),x(M.uca_r,P.ubj,0,.9,1),x(M.lca_f,P.lbj,.1,.7,1),x(M.lca_r,P.lbj,.1,.7,1),x(P.lbj,P.ubj,1,1,1),x(P.pushLow,P.pushHigh,1,.58,.12),x(P.dampOut,M.damper_chassis,1,.84,.2);let F=M.isFront?[M.rack_in0[0],M.rack_in0[1],M.rack_in0[2]+m.ackermann.rack_mm/1e3]:M.rack_in0;x(F,P.tieOut,.45,1,.35);let z=[Math.sin(P.steer_deg*Lt)*.22,0,Math.cos(P.steer_deg*Lt)*.22];x([P.hub[0]-z[0],P.hub[1],P.hub[2]-z[2]],[P.hub[0]+z[0],P.hub[1],P.hub[2]+z[2]],.95,.28,.55),T+3<u.length&&(u[T++].position.set(...P.ubj),u[T++].position.set(...P.lbj),u[T++].position.set(...P.hub),u[T++].position.set(...P.pushHigh))}o.setDrawRange(0,y*2),o.attributes.position.needsUpdate=!0,o.attributes.color.needsUpdate=!0;let v=m.telemetry.aero_balance_front_pct/100;f.position.x=Ie(-1.46,1.46,v);let E=m.telemetry.wheel_loads_n,C=new Ke;for(let S of bn){let M=E[S]||3e3,P=Math.min(1,Math.max(0,(M-1200)/7e3)),F=.18+P*.85,z=g[S];z.shaft.scale.set(1,F,1),z.shaft.position.y=F*.5,z.head.position.y=F+.045,P<.5?C.setHex(58879).lerp(new Ke(16757504),P*2):C.setHex(16757504).lerp(new Ke(16723541),(P-.5)*2),z.mat.color.copy(C)}}return{skelSprung:t,loadArrowsGroup:p,updateAvatar:_}}function Do(i){let e=te(i,0,1),t=te(.1357+e*(4.6153+e*(-42.6603+e*(132.131+e*(-152.9423+e*59.2863)))),0,1),n=te(.0914+e*(2.2641+e*(-14.0195+e*(32.2156+e*(-28.6787+e*8.1518)))),0,1),s=te(.1066+e*(12.7519+e*(-60.582+e*(110.3627+e*(-89.9031+e*27.3482)))),0,1);return[t,n,s]}function c1(i){let e=te((i-120)/800,0,1);if(e<.25){let n=e/.25;return[Ie(.14,.55,n),Ie(.12,.04,n),Ie(.15,.02,n)]}if(e<.55){let n=(e-.25)/.3;return[Ie(.55,.96,n),Ie(.04,.24,n),Ie(.02,.02,n)]}if(e<.82){let n=(e-.55)/.27;return[Ie(.96,1,n),Ie(.24,.72,n),Ie(.02,.12,n)]}let t=(e-.82)/.18;return[1,Ie(.72,.96,t),Ie(.12,.62,t)]}function $f(i){let e=new _t;e.name="Overlay_Aero_CFD",e.visible=!1,i.add(e);let t=new hn({transparent:!0,depthWrite:!1,blending:vi,uniforms:{uSize:{value:14},uOpacity:{value:.78}},vertexShader:`
      attribute vec3 color;
      varying vec3 vColor;
      uniform float uSize;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(uSize * (6.2 / max(1.0, -mv.z)), 3.0, 26.0);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      uniform float uOpacity;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float r2 = dot(c, c);
        if (r2 > 0.25) discard;
        float alpha = smoothstep(0.25, 0.04, r2) * uOpacity;
        gl_FragColor = vec4(vColor, alpha);
      }
    `}),n=[];function s(N,B,O){let q=-.18;q+=1.15*Math.exp(-(((N-2.25)/.24)**2+(O/.65)**2)),N>1.85&&B<.22&&(q+=.85*Math.exp(-(((N-2.28)/.22)**2))),q-=.72*Math.exp(-(((N-1.48)/.42)**2+((Math.abs(O)-.72)/.35)**2)),q+=.68*Math.exp(-(((N-.88)/.24)**2+(O/.52)**2)),q-=.58*Math.exp(-(((N+.05)/.52)**2+(O/.48)**2)),q-=.62*Math.exp(-(((N+1.85)/.42)**2));let V=q,ie=q;return N<-1.95&&B>1.18&&(V=B>1.32?.65:-1.55,ie=B>1.32?.2:-.52),[te(V,-1.6,1.05),te(ie,-1.6,1.05)]}for(let N=0;N<=42;N++){let B=Ie(-2.26,2.21,N/42),O=$t(B)*.96;for(let q=-7;q<=7;q++){let V=q/7*O,ie=yt(B,V,.024),[ae,re]=s(ie[0],ie[1],ie[2]);n.push({x:ie[0],y:ie[1],z:ie[2],cpClosed:ae,cpOpen:re})}}for(let N of[-1,1])for(let B=0;B<=26;B++){let O=Ie(-2.15,2.05,B/26);for(let q=0;q<4;q++){let V=Ie(.24,.76,q/3),ie=en(O,V,N,.022),[ae,re]=s(ie[0],ie[1],ie[2]);n.push({x:ie[0],y:ie[1],z:ie[2],cpClosed:ae,cpOpen:re})}}for(let N=0;N<=10;N++){let B=Ie(-2.59,-2.06,N/10);for(let O=-9;O<=9;O++){let q=O/9*.9;n.push({x:B,y:1.365,z:q,cpClosed:.72,cpOpen:.18}),n.push({x:B,y:1.285,z:q,cpClosed:-1.55,cpOpen:-.48})}}let r=new ct,o=new gs(r,t);o.name="Aero_Cp_Surface_Cloud",e.add(o);function a(N){let B=N.length,O=new Float32Array(B*3),q=new Float32Array(B*3);for(let V=0;V<B;V++)O[V*3]=N[V].x,O[V*3+1]=N[V].y,O[V*3+2]=N[V].z;return r.dispose(),r=new ct,r.setAttribute("position",new Dt(O,3)),r.setAttribute("color",new Dt(q,3)),o.geometry=r,N}let l=a(n);function c(N,B=1){let O=r.attributes.color,q=O.array;for(let V=0;V<l.length;V++){let ie=Ie(l[V].cpClosed,l[V].cpOpen,N)*B,ae=te((ie+1.5)/2.5,0,1),[re,de,pe]=Do(ae);q[V*3]=re,q[V*3+1]=de,q[V*3+2]=pe}O.needsUpdate=!0}c(0,1);let h=new _t;h.name="Aero_Velocity_Streamlines",e.add(h);let u=[-.82,-.58,-.34,-.14,.14,.34,.58,.82],d=[.075,.24],f=[];function p(N,B,O){let q=[],V=[2.95,2.45,2.05,1.55,.95,.35,-.25,-.85,-1.45,-1.98,-2.36,-2.72,-3.25,-3.85],ie=Math.abs(N);for(let ae of V){let re;if(ae>2.25)re=.26+B*.95+(ae-2.25)*.04;else if(ae>=-2.25){let pe=$t(te(ae,-2.28,2.22)),Me=te(N,-pe*.95,pe*.95);re=yt(te(ae,-2.28,2.22),Me,0)[1]+B+.045*Math.sin(te((ae+2.25)/4.5,0,1)*qe)}else{let pe=-2.25-ae,Me=ie<.92?1.38+B*.72:.92+B,_e=O?.085*pe:.34*pe,X=O?.015*Math.sin(pe*4):.055*Math.sin(pe*5.2+ie*3);re=Me+_e+X}let de=ae<-2.25?O?.96:.88:ae>.2&&ae<1.2?1.04:1;q.push(new D(ae,re,N*de))}return new xn(q)}let g=10,_=u.length*d.length,m=new Float32Array(_*g*3),w=new Float32Array(_*g*3),y=new ct;y.setAttribute("position",new Dt(m,3)),y.setAttribute("color",new Dt(w,3));let x=new _s({size:.048,vertexColors:!0,transparent:!0,opacity:.95,blending:ai,depthWrite:!1}),T=new gs(y,x);T.name="Aero_Flow_Particles",h.add(T);for(let N of u)for(let B of d){let O=p(N,B,!1),q=p(N,B,!0),V=44,ie=new Float32Array((V+1)*3),ae=new Float32Array((V+1)*3),re=new ct;re.setAttribute("position",new Dt(ie,3)),re.setAttribute("color",new Dt(ae,3));let de=new jt({vertexColors:!0,transparent:!0,opacity:.62,blending:ai,depthWrite:!1}),pe=new lr(re,de);h.add(pe),f.push({curveClosed:O,curveOpen:q,line:pe,segs:V,phase:Math.random()})}let v=-1,E=-1;function C(N,B){let O=new D,q=new D;for(let V of f){let ie=V.line.geometry.attributes.position.array,ae=V.line.geometry.attributes.color.array;for(let re=0;re<=V.segs;re++){let de=re/V.segs;V.curveClosed.getPoint(de,O),V.curveOpen.getPoint(de,q),ie[re*3]=Ie(O.x,q.x,N),ie[re*3+1]=Ie(O.y,q.y,N),ie[re*3+2]=Ie(O.z,q.z,N);let pe=te((.24+.5*Math.sin(de*qe)+(de>.72?N*.24-.1:0))*(.65+.45*B),.1,.98),[Me,_e,X]=Do(pe);ae[re*3]=Me,ae[re*3+1]=_e,ae[re*3+2]=X}V.line.geometry.attributes.position.needsUpdate=!0,V.line.geometry.attributes.color.needsUpdate=!0}}C(0,.85);let S=0,M=new D,P=new D;function F(N){if(N){if(N.surface_points&&N.surface_points.length>20){let B=[];for(let O of N.surface_points){let q=O.x??O[0],V=O.y??O[1],ie=O.z??O[2];if(!Number.isFinite(q)||!Number.isFinite(V)||!Number.isFinite(ie))continue;let ae=O.cp_closed??O.cp??O[3]??0,re=O.cp_open??(q<-1.9&&V>1.15?ae*.45:ae);B.push({x:q,y:V,z:ie,cpClosed:ae,cpOpen:re})}B.length>20&&(l=a(B),v=-1)}if(N.streamlines_closed&&N.streamlines_closed.length>=4){let B=N.streamlines_closed,O=N.streamlines_open||B;for(let q=0;q<Math.min(f.length,B.length);q++){let V=re=>{let de=re.map(pe=>new D(pe.x??pe[0],pe.y??pe[1],pe.z??pe[2])).filter(pe=>Number.isFinite(pe.x));return de.length>=3?new xn(de):null},ie=V(B[q]),ae=V(O[q%O.length]);ie&&(f[q].curveClosed=ie),ae&&(f[q].curveOpen=ae)}v=-1}}}function z(N,B,O,q){if(e.visible=B,!B)return;let V=te((q||250)/300,.2,1.15),ie=te(.68+.38*((q||250)/250),.55,1.25);t.uniforms.uOpacity.value=te(.45+.4*V,.45,.88),(Math.abs(O-v)>.005||Math.abs(ie-E)>.015)&&(v=O,E=ie,c(O,ie),C(O,V));let ae=.2+q/250*.68;S+=N*ae;let re=0;for(let de of f)for(let pe=0;pe<g;pe++){let Me=(S+de.phase+pe/g)%1;de.curveClosed.getPoint(Me,M),de.curveOpen.getPoint(Me,P),m[re*3]=Ie(M.x,P.x,O),m[re*3+1]=Ie(M.y,P.y,O),m[re*3+2]=Ie(M.z,P.z,O);let _e=te((.32+.5*Math.sin(Me*qe)+O*.14)*(.7+.35*V),.1,1),[X,j,ue]=Do(_e);w[re*3]=X,w[re*3+1]=j,w[re*3+2]=ue,re++}y.attributes.position.needsUpdate=!0,y.attributes.color.needsUpdate=!0}return{group:e,applySolverData:F,update:z}}function Yf(i){let e=[],t=()=>new hn({transparent:!0,depthWrite:!1,side:Ft,blending:ai,uniforms:{uPeakTemp:{value:741.7},uIntensity:{value:.95},uTime:{value:0}},vertexShader:`
      varying vec2 vXY;
      void main() {
        vXY = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vXY;
      uniform float uPeakTemp;
      uniform float uIntensity;
      uniform float uTime;
      vec3 blackbody(float tempC) {
        float t = clamp((tempC - 120.0) / 800.0, 0.0, 1.0);
        vec3 c0 = vec3(0.18, 0.05, 0.02);
        vec3 c1 = vec3(0.88, 0.10, 0.02);
        vec3 c2 = vec3(1.00, 0.48, 0.05);
        vec3 c3 = vec3(1.00, 0.94, 0.58);
        if (t < 0.35) return mix(c0, c1, t / 0.35);
        if (t < 0.72) return mix(c1, c2, (t - 0.35) / 0.37);
        return mix(c2, c3, (t - 0.72) / 0.28);
      }
      void main() {
        float r = length(vXY);
        float rn = clamp((r - 0.121) / (0.214 - 0.121), 0.0, 1.0);
        float radProf = smoothstep(0.0, 0.35, rn) * (1.0 - 0.18 * pow(max(0.0, rn - 0.78) / 0.22, 2.0));
        float ang = atan(vXY.y, vXY.x);
        float band = 0.94 + 0.06 * sin(ang * 26.0) * sin(rn * 18.0) + 0.04 * sin(ang * 2.0 - uTime * 3.0);
        float localTemp = mix(115.0, uPeakTemp, radProf * band * uIntensity);
        vec3 col = blackbody(localTemp) * (1.05 + 0.55 * uIntensity);
        float alpha = smoothstep(0.0, 0.12, rn) * smoothstep(1.0, 0.92, rn) * (0.38 + 0.58 * uIntensity);
        gl_FragColor = vec4(col, alpha);
      }
    `});for(let r of bn){let o=r[0]==="F",a=o?.148:.163,l=i[r].pivot.getObjectByName(`WheelSpin_${r}`);if(!l)continue;let c=new _t;c.name=`Overlay_BrakeThermal_${r}`,c.visible=!1,l.add(c);let h=t(),u=new Qn(.12,.215,64,8),d=new Be(u,h);d.position.z=a-.1055,d.renderOrder=10;let f=new Be(u,h);f.position.z=a-.1415,f.renderOrder=10;let p=new sn({color:16734740,transparent:!0,opacity:.28,blending:ai,depthWrite:!1,side:Ft}),g=new Be(new Qn(.135,.235,48),p);g.position.z=a-.102,g.renderOrder=11,c.add(d,f,g),e.push({corner:r,isFront:o,grp:c,mat:h,haloMat:p})}let n=0;function s(r,o,a,l){n+=r;for(let c of e){if(c.grp.visible=o,!o)continue;let h=c.isFront?a:Math.max(120,a*.84),u=c.isFront?l:l*.82;c.mat.uniforms.uPeakTemp.value=h,c.mat.uniforms.uIntensity.value=te(u,.25,1),c.mat.uniforms.uTime.value=n;let[d,f,p]=c1(h);c.haloMat.color.setRGB(d,f,p),c.haloMat.opacity=.14+.3*te(u,0,1)}}return{rotorOverlays:e,update:s}}function Zf(i,e){let t=new _t;t.name="Overlay_Wishbone_FEA",t.visible=!1,e.add(t);let n={},s=24;function r(v,E){let C=new gt(E,E,1,14,s,!1),S=C.attributes.position,M=new Float32Array(S.count*3);C.setAttribute("color",new Dt(M,3));let P=new Jt({vertexColors:!0,roughness:.28,metalness:.18,emissive:1118481,emissiveIntensity:.38}),F=new Be(C,P);return F.name=v,t.add(F),F}function o(v,E,C=1){let S=v.geometry.attributes.position,M=v.geometry.attributes.color;for(let P=0;P<S.count;P++){let F=te(S.getY(P)+.5,0,1),z=te(E(F)*C,.04,1),[N,B,O]=Do(z);M.setXYZ(P,N,B,O)}M.needsUpdate=!0}let a=new D(0,1,0),l=new bt,c=new D,h=new D,u=new D;function d(v,E,C,S=1){let M=new D(...E),P=new D(...C);h.subVectors(P,M);let F=h.length();if(F<1e-6)return;h.divideScalar(F),c.copy(a).addScaledVector(h,-a.dot(h)),c.lengthSq()<1e-6?c.set(1,0,0):c.normalize(),u.crossVectors(c,h).normalize(),l.makeBasis(c,h,u),v.position.copy(M).add(P).multiplyScalar(.5),v.quaternion.setFromRotationMatrix(l);let z=te(S,.55,1.45);v.scale.set(.38+1.12*z,F,.8+.2*z)}let f=v=>.18+.28*Math.exp(-Math.pow((v-.08)/.14,2))+.62*Math.exp(-Math.pow((v-.8)/.16,2)),p=v=>.15+.24*Math.exp(-Math.pow((v-.1)/.15,2))+.56*Math.exp(-Math.pow((v-.84)/.18,2)),g=v=>.32+.38*Math.sin(v*qe);for(let v of["FL","FR"]){let E=r(`FEA_LCA_Front_${v}`,.0165),C=r(`FEA_LCA_Rear_${v}`,.0165),S=r(`FEA_LCA_Cross_${v}`,.012),M=new Be(new Si(.025,14,12),new sn({color:16347926,transparent:!0,opacity:.78,depthTest:!1}));M.name=`FEA_PeakStress_Hotspot_${v}`,M.renderOrder=16,t.add(M),n[v]={frontArm:E,rearArm:C,crossArm:S,beacon:M}}let _=-1;function m(v,E=503){let C=te(v/(E*.48),.18,1.35);if(Math.abs(C-_)<.015)return;_=C;let S=v>E/2;for(let M of["FL","FR"]){let P=n[M];o(P.frontArm,f,C),o(P.rearArm,p,C),o(P.crossArm,g,C),P.beacon.material.color.setHex(S?16719426:C>.65?16347926:3718648)}}m(102.6,503);let w=null;function y(v){if(!v?.points||v.points.length<10)return;let E=v.points[0],C=E.x??E[0];if(!Number.isFinite(C)||Math.abs(C)>3)return;let S=Math.abs(C)>10?.001:1,M=v.peak_von_mises_mpa||102.6,P=[],F=[];for(let z of v.points){let N=(z.x??z[0])*S,B=(z.y??z[1])*S,O=(z.z??z[2])*S,q=z.von_mises_mpa??z.stress_mpa??z.vm??z[3]??0;if(!(!Number.isFinite(N)||!Number.isFinite(B)||!Number.isFinite(O))&&N>1&&N<1.9&&B>.05&&B<.85&&Math.abs(O)<1){let[V,ie,ae]=Do(te(q/Math.max(1,M),0,1));P.push(N,B,O),F.push(V,ie,ae),O>.15&&(P.push(N,B,-O),F.push(V,ie,ae))}}if(P.length>30){let z=new ct;z.setAttribute("position",new Je(P,3)),z.setAttribute("color",new Je(F,3));let N=new _s({size:.015,vertexColors:!0,transparent:!0,opacity:.88});w&&t.remove(w),w=new gs(z,N),w.name="CalculiX_Wishbone_NodalCloud",t.add(w)}}let x=0;function T(v,E,C,S=null,M=503,P=1){if(t.visible=E,!E)return;S!==null&&Number.isFinite(S)&&m(S,M);let F=(S||102.6)>M/2;x+=v*(F?7.5:4.2);let z=(F?1.05:.85)+(F?.35:.22)*Math.sin(x);for(let N of["FL","FR"]){let B=ti[N],O=C.corners[N],q=n[N];d(q.frontArm,B.lca_f,O.lbj,P),d(q.rearArm,B.lca_r,O.lbj,P);let V=B.lca_f.map((ae,re)=>Ie(ae,O.lbj[re],.65)),ie=B.lca_r.map((ae,re)=>Ie(ae,O.lbj[re],.65));d(q.crossArm,V,ie,P),q.beacon.position.set(...O.pushLow),q.beacon.scale.setScalar(z)}}return{group:t,applySolverData:y,update:T}}function Kf(i,e){let t=new cn(new D(-1,0,0),0),n=new _t;n.name="SectionPlane_Helper",n.visible=!1,i.add(n);let s=new Be(new Jn(1,1),new sn({color:1029531,transparent:!0,opacity:.085,side:Ft,depthWrite:!1})),r=new Mi(new Jn(1,1)),o=new gn(r,new jt({color:1029531,transparent:!0,opacity:.92})),a=[-.5,0,0,.5,0,0,0,-.5,0,0,.5,0,-.5,.42,0,-.42,.42,0,.42,.42,0,.5,.42,0,-.5,-.42,0,-.42,-.42,0,.42,-.42,0,.5,-.42,0],l=new ct;l.setAttribute("position",new Je(a,3));let c=new gn(l,new jt({color:6220500,transparent:!0,opacity:.4}));n.add(s,o,c);let h=new Map;function u(){e.traverse(_=>{if(!_.isMesh||!_.material||_.name.startsWith("Overlay_")||_.name.startsWith("Aero_")||_.name.startsWith("IK_Handle")||_.name.startsWith("FEA_")||_.name==="__selection_edge_rim__")return;let m=Array.isArray(_.material)?_.material:[_.material];for(let w of m)!w||w.isShaderMaterial||h.has(w)||h.set(w,{origSide:w.side})})}u();let d="off",f=0,p=1;function g(_="off",m=0,w=1){if(u(),d=_,f=m,p=w>=0?1:-1,_==="off"){n.visible=!1;for(let[x,T]of h.entries())x.clippingPlanes&&x.clippingPlanes.length>0&&(x.clippingPlanes=[],x.side=T.origSide,x.needsUpdate=!0);return}let y=p;_==="x"?(t.set(new D(-1*y,0,0),m*y),n.position.set(m,.72,0),n.rotation.set(0,Math.PI/2,0),n.scale.set(2.45,1.56,1)):_==="z"?(t.set(new D(0,0,-1*y),m*y),n.position.set(-.08,.72,m),n.rotation.set(0,0,0),n.scale.set(5.35,1.56,1)):_==="y"&&(t.set(new D(0,-1*y,0),m*y),n.position.set(-.08,m,0),n.rotation.set(Math.PI/2,0,0),n.scale.set(5.35,2.45,1)),n.visible=!0;for(let[x]of h.entries())(!x.clippingPlanes||x.clippingPlanes[0]!==t)&&(x.clippingPlanes=[t],x.clipShadows=!0,x.side=Ft,x.needsUpdate=!0)}return{plane:t,group:n,apply:g,getState:()=>({axis:d,pos:f,flip:p})}}function jf(i){let e=new _t;e.name="MFG_Stage_Preview",e.visible=!1,i.add(e);let t=new _t;t.name="MFG_Print_Preview",e.add(t);let n=2.56,s=new Be(new rn(n+.14,.045,n+.14),new Jt({color:1382946,roughness:.45,metalness:.65}));s.position.set(0,.024,0);let r=new Be(new Jn(n,n),new Jt({color:1975858,roughness:.72,metalness:.25}));r.rotation.x=-Math.PI/2,r.position.set(0,.048,0);let o=new pr(n,16,1029531,1978424);o.position.set(0,.05,0);let a=new gn(new Mi(new rn(n,.004,n)),new jt({color:1029531,transparent:!0,opacity:.85}));a.position.set(0,.052,0),t.add(s,r,o,a);let l=new _t;l.position.set(0,.055,0),t.add(l);let c=new _t,h=new Be(new ys(.032,.08,12),new Jt({color:16096779,roughness:.3,metalness:.85,emissive:14251782,emissiveIntensity:.35}));h.rotation.x=Math.PI,h.position.y=.04;let u=new Be(new rn(.11,.07,.09),new Jt({color:9741240,roughness:.35,metalness:.8}));u.position.y=.115,c.add(h,u),l.add(c);let d=new _t;d.name="MFG_CNC_Preview",e.add(d);let f=new Be(new rn(4.4,.08,2.2),new Jt({color:1646634,roughness:.38,metalness:.72}));f.position.set(0,.04,0);let p=new pr(4.2,21,3359061,1976635);p.scale.set(1,1,.5),p.position.set(0,.082,0),d.add(f,p);let g=new _t;g.position.set(0,.09,0),d.add(g);let _=new _t,m=new Be(new gt(.016,.016,.18,12),new Jt({color:16498468,roughness:.2,metalness:.92,emissive:16096779,emissiveIntensity:.45}));m.position.y=.09;let w=new Be(new gt(.065,.042,.18,16),new Jt({color:13358561,roughness:.25,metalness:.85}));w.position.y=.27;let y=new Be(new Qn(.025,.055,24),new sn({color:3718648,transparent:!0,opacity:.85,side:Ft}));y.rotation.x=-Math.PI/2,y.position.y=.005,_.add(m,w,y),g.add(_);function x(de,pe){for(let Me=de.children.length-1;Me>=0;Me--){let _e=de.children[Me];_e!==pe&&(de.remove(_e),_e.traverse(X=>{X.geometry&&X.geometry.dispose(),X.material&&(Array.isArray(X.material)?X.material.forEach(j=>j.dispose()):X.material.dispose())}))}}let T=null,v=[],E=1,C=.65,S=0;function M(de){let pe=de.bounds_mm||{x:[40,216],y:[30,226],z:[0,80]},Me=(pe.x[0]+pe.x[1])*.5,_e=(pe.y[0]+pe.y[1])*.5,X=(pe.x[1]-pe.x[0])*.5,j=(pe.y[1]-pe.y[0])*.5,ue=pe.z[1]||de.z_max_mm||60,me=48,ge=[],Re=de.shape||"nose";for(let Ve=0;Ve<me;Ve++){let L=Ve/(me-1),ne=L*ue,J=[],Q=Re==="nose"?1-.52*L*L:Re==="canopy"?.45+.55*Math.sin(te(L*.92+.08,0,1)*Math.PI):Re==="rear"?1-.35*L:Re==="cage"?.75+.25*Math.cos(L*Math.PI*.8):1-.08*L,K=Math.max(8,X*Q),le=Math.max(12,j*(Re==="wing"?1:.82+.18*Q)),ce=36,ee=[];for(let we=0;we<=ce;we++){let ve=we/ce*Math.PI*2,A=Math.cos(ve)*K,b=Math.sin(ve)*le;if(Re==="nose")b*=A>0?.72+.28*(1-A/K):1;else if(Re==="wing")A=Math.cos(ve)*K,b=Math.sin(ve)*le*(.28+.42*Math.abs(Math.cos(ve)));else if(Re==="wishbone"){let U=.55+.45*Math.cos(3*ve);A*=U,b*=.7+.3*Math.sin(2*ve)}else Re==="diffuser"&&(b*=.86+.14*Math.cos(6*ve));ee.push([Me+A,_e+b])}if(J.push(ee),Re==="cage"){let we=ee.map(([ve,A])=>[Ie(Me,ve,.78),Ie(_e,A,.78)]);J.push(we)}else{let we=ee.map(([A,b])=>[Ie(Me,A,.88),Ie(_e,b,.88)]);J.push(we);let ve=5;for(let A=-ve;A<=ve;A+=2){let b=A/(ve+1),U=Me+b*K*.76,G=Math.sqrt(Math.max(.05,1-b*b))*le*.74;J.push([[U,_e-G],[U,_e+G]])}}ge.push({z_mm:ne,paths:J})}return ge}function P(de){let pe=de.slice_layers;if(Array.isArray(pe)&&pe.length>0){let Me=[];for(let _e of pe){let X=_e.z_mm??_e.z??0,j=_e.paths||_e.polylines||_e.contours||_e.segments||[],ue=[];for(let me of j)if(Array.isArray(me)&&me.length>=2)if(typeof me[0]=="number"){let ge=[];for(let Re=0;Re+1<me.length;Re+=2)ge.push([me[Re],me[Re+1]]);ge.length>=2&&ue.push(ge)}else Array.isArray(me[0])&&ue.push(me);ue.length>0&&Me.push({z_mm:X,paths:ue})}if(Me.length>0)return Me}return M(de)}function F(de){if(!de||T===de.id)return;T=de.id,x(l,c),v=[];let pe=P(de);E=pe.length;let Me=.01,_e=1/0,X=-1/0,j=1/0,ue=-1/0;for(let Re of pe)for(let Ve of Re.paths)for(let L of Ve)L[0]<_e&&(_e=L[0]),L[0]>X&&(X=L[0]),L[1]<j&&(j=L[1]),L[1]>ue&&(ue=L[1]);let me=Number.isFinite(_e)?(_e+X)*.5:128,ge=Number.isFinite(j)?(j+ue)*.5:128;for(let Re=0;Re<pe.length;Re++){let Ve=pe[Re],L=Ve.z_mm*Me,ne=[],J=[];for(let ce of Ve.paths)for(let ee=0;ee<ce.length-1;ee++){let we=(ce[ee][0]-me)*Me,ve=(ce[ee][1]-ge)*Me,A=(ce[ee+1][0]-me)*Me,b=(ce[ee+1][1]-ge)*Me;ne.push(we,L,ve,A,L,b),J.length<40&&J.push([we,L,ve])}if(ne.length<6)continue;let Q=new ct;Q.setAttribute("position",new Je(ne,3));let K=new jt({color:3718648,transparent:!0,opacity:.72}),le=new gn(Q,K);l.add(le),v.push({line:le,mat:K,yWorld:L,zMm:Ve.z_mm,samplePts:J})}z(C)}function z(de){C=te(de,.02,1);let pe=v.length;if(pe===0)return;let Me=te(Math.floor(C*(pe-1)),0,pe-1);for(let X=0;X<pe;X++){let j=v[X];if(j.line.visible=X<=Me,X===Me)j.mat.color.setHex(16347926),j.mat.opacity=1;else if(X>=Me-3)j.mat.color.setHex(16498468),j.mat.opacity=.85;else{let ue=X/Math.max(1,pe-1);j.mat.color.setHSL(.55-ue*.08,.82,.52),j.mat.opacity=.56}}let _e=v[Me];if(_e&&_e.samplePts.length>0){let X=_e.samplePts[0];c.position.set(X[0],X[1],X[2])}}let N=null,B=[],O=.35;function q(de){let[pe,Me,_e]=de.stock_mm||[425,160,2.5],[X,j,ue]=de.part_mm||[412,148,2.5],me=[],ge=14,Re=-X*.45,Ve=0,L=ge;function ne(J,Q,K,le){me.push({type:J,x0:Re,y0:Ve,z0:L,x1:Q,y1:K,z1:le}),Re=Q,Ve=K,L=le}if(de.id.includes("wishbone")){let J=[[23.6,0,4.8],[-24.3,-17,4.8],[-24.3,17,4.8],[3.6,0,3.25]];for(let[K,le,ce]of J){ne("rapid",K,le,ge);let ee=Math.max(.6,ce*.5-1.2);for(let we=0;we<=16;we++){let ve=we/16*Math.PI*4;ne("drill",K+Math.cos(ve)*ee,le+Math.sin(ve)*ee,-ue*(we/16))}ne("rapid",K,le,ge)}for(let K of[-2.2,-4.4,-6.2])for(let le of[.55,.82]){let ce=[[-16*le,-10*le],[10*le,0],[-16*le,10*le],[-16*le,-10*le]];ne("rapid",ce[0][0],ce[0][1],ge),ne("pocket",ce[0][0],ce[0][1],K);for(let ee=1;ee<ce.length;ee++)ne("pocket",ce[ee][0],ce[ee][1],K);ne("rapid",Re,Ve,ge)}let Q=[[-27,-20],[26,-4],[28,0],[26,4],[-27,20],[-29,14],[-29,-14],[-27,-20]];for(let K of[-3.2,-6.4]){ne("rapid",Q[0][0],Q[0][1],ge),ne("contour",Q[0][0],Q[0][1],K);for(let le=1;le<Q.length;le++)ne("contour",Q[le][0],Q[le][1],K);ne("rapid",Re,Ve,ge)}}else{let J=X*.5,Q=j*.5,K=de.id.includes("tower")?8:10,le=[];for(let we=0;we<K;we++){let ve=Ie(-J*.86,J*.86,we/(K-1));le.push([ve,-Q*.72],[ve,Q*.72])}for(let[we,ve]of le)ne("rapid",we,ve,ge),ne("drill",we,ve,-ue-.1),ne("rapid",we,ve,ge);let ce=de.id.includes("tower")?2:6;for(let we=0;we<ce;we++){let ve=Ie(-J*.65,J*.65,we/Math.max(1,ce-1)),A=J*.14,b=Q*.42;for(let U of[-ue*.45,-ue])ne("rapid",ve-A,-b,ge),ne("pocket",ve-A,-b,U),ne("pocket",ve+A,-b,U),ne("pocket",ve+A,b,U),ne("pocket",ve-A,b,U),ne("pocket",ve-A,-b,U),ne("rapid",Re,Ve,ge)}let ee=[];for(let we=0;we<=40;we++){let ve=we/40*Math.PI*2,A=Math.cos(ve),b=Math.sin(ve),U=Math.sign(A)*Math.pow(Math.abs(A),.45)*J,G=1-.14*Math.exp(-Math.pow(U/J,2)*3.5),$=Math.sign(b)*Math.pow(Math.abs(b),.55)*Q*G;ee.push([U,$])}for(let we of[-ue*.4,-ue*.8,-ue-.1]){ne("rapid",ee[0][0],ee[0][1],ge),ne("contour",ee[0][0],ee[0][1],we);for(let ve=1;ve<ee.length;ve++)ne("contour",ee[ve][0],ee[ve][1],we);ne("rapid",Re,Ve,ge)}}return me}function V(de){let pe=de.toolpaths;if(!pe)return q(de);let Me=[];if(Array.isArray(pe))for(let _e of pe){if(!_e)continue;let X=_e.rapid?"rapid":String(_e.type||_e.op||"contour").toLowerCase(),j=X.includes("rapid")?"rapid":X.includes("drill")||X.includes("bore")?"drill":X.includes("pocket")||X.includes("rough")?"pocket":"contour",ue=Array.isArray(_e.pts)?_e.pts:Array.isArray(_e.points)?_e.points:null;if(ue&&ue.length>=2)for(let me=0;me<ue.length-1;me++){let ge=ue[me],Re=ue[me+1];Me.push({type:j,x0:ge[0],y0:ge[1],z0:ge[2]??0,x1:Re[0],y1:Re[1],z1:Re[2]??0})}else _e.x0!==void 0&&_e.x1!==void 0?Me.push({type:j,x0:_e.x0,y0:_e.y0,z0:_e.z0??0,x1:_e.x1,y1:_e.y1,z1:_e.z1??0}):Array.isArray(_e.from)&&Array.isArray(_e.to)&&Me.push({type:j,x0:_e.from[0],y0:_e.from[1],z0:_e.from[2]??0,x1:_e.to[0],y1:_e.to[1],z1:_e.to[2]??0})}else if(typeof pe=="object")for(let[_e,X]of Object.entries(pe)){if(!Array.isArray(X))continue;let j=_e.toLowerCase(),ue=j.includes("rapid")?"rapid":j.includes("drill")||j.includes("bore")?"drill":j.includes("pocket")||j.includes("rough")?"pocket":"contour";for(let me of X)if(Array.isArray(me)&&me.length>=2&&Array.isArray(me[0]))for(let ge=0;ge<me.length-1;ge++){let Re=me[ge],Ve=me[ge+1];Me.push({type:ue,x0:Re[0],y0:Re[1],z0:Re[2]??0,x1:Ve[0],y1:Ve[1],z1:Ve[2]??0})}}return Me.length>5?Me:q(de)}function ie(de){if(!de||N===de.id)return;N=de.id,x(g,_),B=[];let pe=V(de),[Me,_e,X]=de.stock_mm||[425,160,2.5],j=Math.min(3.5/Math.max(40,Me),1.65/Math.max(30,_e)),ue=Math.min(Math.max(j*2.2,.018),.035),me=1/0,ge=-1/0,Re=1/0,Ve=-1/0;for(let ee of pe)ee.type!=="rapid"&&(me=Math.min(me,ee.x0,ee.x1),ge=Math.max(ge,ee.x0,ee.x1),Re=Math.min(Re,ee.y0,ee.y1),Ve=Math.max(Ve,ee.y0,ee.y1));let L=Number.isFinite(me)?(me+ge)*.5:0,ne=Number.isFinite(Re)?(Re+Ve)*.5:0,J=Math.max(.03,X*ue),Q=new Be(new rn(Me*j,J,_e*j),new Jt({color:de.id.includes("wishbone")?9741240:2042167,roughness:.45,metalness:.55,transparent:!0,opacity:.32}));Q.position.set(0,J*.5,0);let K=new gn(new Mi(new rn(Me*j,J,_e*j)),new jt({color:6583435,transparent:!0,opacity:.72}));K.position.set(0,J*.5,0),g.add(Q,K);let le={drill:[],pocket:[],contour:[],rapid:[]};for(let ee of pe){let we=(ee.x0-L)*j,ve=-(ee.y0-ne)*j,A=J+te(ee.z0,-X*1.5,22)*ue,b=(ee.x1-L)*j,U=-(ee.y1-ne)*j,G=J+te(ee.z1,-X*1.5,22)*ue;(le[ee.type]||le.contour).push(we,A,ve,b,G,U),ee.type!=="rapid"&&B.push({x:b,y:G,z:U,type:ee.type})}let ce={drill:3732991,pocket:16761147,contour:2278750,rapid:9741240};for(let[ee,we]of Object.entries(le)){if(we.length<6)continue;let ve=new ct;ve.setAttribute("position",new Je(we,3));let A=ee==="rapid"?new mo({color:ce[ee],dashSize:.06,gapSize:.04,transparent:!0,opacity:.45}):new jt({color:ce[ee],transparent:!0,opacity:.94,depthTest:!1}),b=new gn(ve,A);ee==="rapid"&&b.computeLineDistances(),b.name=`CNC_Path_${ee}`,g.add(b)}ae(O)}function ae(de){if(O=te(de,0,1),B.length===0)return;let pe=te(Math.floor(O*(B.length-1)),0,B.length-1),Me=B[pe];_.position.set(Me.x,Me.y,Me.z);let _e=Me.type==="drill"?3718648:Me.type==="pocket"?16096779:2278750;y.material.color.setHex(_e)}function re(de,pe,Me,_e,X=!0){if(e.visible=pe!=="off",t.visible=pe==="print",d.visible=pe==="cnc",pe==="print"&&Me){if(F(Me),z(_e),X&&v.length>0){S+=de*14;let j=te(Math.floor(C*(v.length-1)),0,v.length-1),ue=v[j].samplePts;if(ue&&ue.length>1){let me=Math.floor(S)%ue.length;c.position.set(ue[me][0],ue[me][1],ue[me][2])}}}else pe==="cnc"&&Me&&(ie(Me),X&&(O=(O+de*.08)%1,m.rotation.y+=de*18),ae(X?O:_e))}return{root:e,update:re,resetCache:()=>{T=null,N=null},getProgress:()=>O}}function Mn(i,e,t=null){for(let n of e){let s=i.match(n);if(s&&s[1]!==void 0){let r=parseFloat(s[1]);if(Number.isFinite(r))return r}}return t}function zh(i,e={}){let t=String(i||"").trim(),n=t.toLowerCase(),s=Xe.limits,r={schema_version:"cantus.control_signal.v2",source_text:t,timestamp:new Date().toISOString(),intent:"custom_adjustment",is_relative:!1,reset_all:!1,mode:null,camera_hint:null,targets:{},overlays:{},parametric:{},sim_targets:{},clamped_notes:[]};if(!t)return r.intent="unrecognized_noop",r;if(!(/(蒙皮|车身|外壳|车壳|skin|body)/.test(n)&&/(恢复|盖上|合上|显示|show|restore)/.test(n)&&!/(复位|归零|重置|标准姿态|初始姿态|默认姿态|reset)/.test(n))&&/(复位|归零|恢复默认|重置|标准姿态|初始姿态|默认姿态|恢复初始|全部恢复|\breset\b|restore\s+default)/i.test(n))return r.intent="reset_vehicle",r.reset_all=!0,r.mode="orbit",r.camera_hint="hero",r;if(/(满载仿真|全负载|极限工况|满负荷仿真|full\s*load\s*sim)/i.test(n))return r.intent="full_load_simulation",r.targets.speed_kmh=300,r.targets.drs_pct=0,r.targets.roll_deg=1.8,r.targets.lateral_g=1.8,r.targets.steer_center_deg=12,r.sim_targets.speed_kmh=300,r.sim_targets.lat_g=1.8,r.sim_targets.impact_g=2.5,r.overlays.aero=!0,r.overlays.fea=!0,r.camera_hint="hero",r;if(/(左|右|left|right)/.test(n)&&/(打满|满舵|full)/.test(n)&&/(方向|转向|steer)/.test(n)||/(压弯|过弯|右倾|左倾|侧倾|cornering|roll)/.test(n)&&/\d+(\.\d+)?\s*g/i.test(n)){r.intent="cornering_load_transfer";let h=Mn(n,[/(\d+(?:\.\d+)?)\s*g/i],1.8),d=/(向右打满|向右转|右转|左倾|right\s+steer|left\s+roll)/.test(n)?-1:1,f=d*Math.min(s.roll_max_deg,h);return Math.abs(h)>s.roll_max_deg&&r.clamped_notes.push(`roll clamped from ${h}\xB0 to \xB1${s.roll_max_deg}\xB0 (BVH zero-clash)`),r.targets.steer_center_deg=d*s.steer_center_max_deg,r.targets.roll_deg=+f.toFixed(2),r.targets.lateral_g=+(d*h).toFixed(2),r.targets.pitch_deg=0,r.targets.longitudinal_g=0,r.sim_targets.lat_g=te(Math.abs(h),0,2.2),r.overlays.skeleton=!0,r.camera_hint="hero",r}if(/(drs|尾翼|低阻|直道)/.test(n)&&/(开启|打开|进入|open|active|低阻|直道)/.test(n)&&!/(关闭|收起|close|展长|攻角)/.test(n)){r.intent="drs_low_drag_straight";let h=Mn(n,[/(\d+(?:\.\d+)?)\s*(公里|km\/?h|kph)/i],null);return r.targets.drs_pct=100,h!==null?(r.targets.speed_kmh=te(h,s.speed_min_kmh,s.speed_max_kmh),r.sim_targets.speed_kmh=te(h,120,300),h>s.speed_max_kmh&&r.clamped_notes.push(`speed clamped to ${s.speed_max_kmh} km/h`)):/(直道|低阻|straight)/.test(n)&&(r.targets.speed_kmh=260,r.sim_targets.speed_kmh=260),/(直道|低阻|straight|模式)/.test(n)&&(r.targets.steer_center_deg=0,r.targets.roll_deg=0,r.targets.pitch_deg=0,r.targets.lateral_g=0,r.targets.longitudinal_g=0,r.overlays.aero=!0,r.camera_hint="rear"),r}if(/(重刹|急刹|刹车点头|点头|braking|brake dive)/.test(n)||/(刹车盘|制动盘|brake)/.test(n)&&/(热力|热云图|温度|thermal|heat)/.test(n))return r.intent="heavy_braking_thermal",r.targets.pitch_deg=-1.9,r.targets.longitudinal_g=-2,r.targets.roll_deg=0,r.targets.lateral_g=0,r.targets.steer_center_deg=0,r.targets.brake_heat_override=1,r.overlays.thermal=!0,r.camera_hint=/(热力|热云图|thermal|heat)/.test(n)?"wheel":"side",r;if(/(掀开|隐藏|剥离|透明|透视|peel|hide|strip)/.test(n)&&/(蒙皮|车身|外壳|车壳|skin|body)/.test(n)||/(双叉臂|底盘骨架|内部结构|底盘透视)/.test(n)&&/(展示|显示|查看|show)/.test(n))return r.intent="chassis_xray_skeleton",r.targets.skin_peeled=!0,r.overlays.skeleton=!0,r.camera_hint="chassis",r;let a=!1;if(/(尾翼展长|翼展|wing\s*span)/i.test(n)){let h=Mn(n,[/(\d+(?:\.\d+)?)\s*(毫米|mm)?/i],null);if(h!==null){let u=h<10?h*1e3:h;r.intent="parametric_cad_update",r.is_relative=!0,r.parametric.WING_SPAN_MM=te(u,1600,2100),r.camera_hint="rear",a=!0}}if(/(尾翼主攻角|尾翼攻角|主攻角|wing\s*aoa|incidence)/i.test(n)){let h=Mn(n,[/(\d+(?:\.\d+)?)\s*(度|deg|°)?/i],null);h!==null&&(r.intent="parametric_cad_update",r.is_relative=!0,r.parametric.WING_AOA_DEG=te(h,4,18),r.camera_hint="rear",a=!0)}if(/(前铲前伸|前铲伸出|分流铲|splitter)/i.test(n)&&/\d/.test(n)){let h=Mn(n,[/(\d+(?:\.\d+)?)\s*(毫米|mm)?/i],null);h!==null&&(r.intent="parametric_cad_update",r.is_relative=!0,r.parametric.SPLITTER_EXT_MM=te(h,180,420),r.camera_hint="front",a=!0)}if(/(摆臂腹板|腹板高度|腹板加厚|腹板减薄|下摆臂.*(厚|高)|web\s*height)/i.test(n)&&/\d/.test(n)){let h=Mn(n,[/(\d+(?:\.\d+)?)\s*(毫米|mm)?/i],null);h!==null&&(r.intent="parametric_cad_update",r.is_relative=!0,r.parametric.LCA_WEB_HEIGHT_MM=te(h,25,55),r.overlays.fea=!0,r.camera_hint="suspension",a=!0)}if(/(制动盘外径|刹车盘外径|刹车盘直径|制动盘直径|rotor\s*(od|dia))/i.test(n)&&/\d/.test(n)){let h=Mn(n,[/(\d+(?:\.\d+)?)\s*(毫米|mm)?/i],null);h!==null&&(r.intent="parametric_cad_update",r.is_relative=!0,r.parametric.ROTOR_DIAMETER_MM=te(h,380,450),r.camera_hint="wheel",a=!0)}if(/(壳体壁厚|外壳壁厚|壁厚|shell\s*wall)/i.test(n)&&/\d/.test(n)){let h=Mn(n,[/(\d+(?:\.\d+)?)\s*(毫米|mm)?/i],null);h!==null&&(r.intent="parametric_cad_update",r.is_relative=!0,r.parametric.RC_SHELL_WALL_MM=te(h,1.2,3.2),a=!0)}let c=[["FL",/(左前|前左|\bfl\b|front[- ]?left)/i],["FR",/(右前|前右|\bfr\b|front[- ]?right)/i],["RL",/(左后|后左|\brl\b|rear[- ]?left)/i],["RR",/(右后|后右|\brr\b|rear[- ]?right)/i]].filter(([,h])=>h.test(n)).map(([h])=>h);if(c.length>0&&/(压低|压缩|降低|下压|抬高|拉长|升高|回弹|悬架|轮|bump|droop|lower|raise|compress)/i.test(n)){let h=Mn(n,[/([+-]?\d+(?:\.\d+)?)\s*(毫米|mm)/i,/([+-]?\d+(?:\.\d+)?)/],10),u=/(再|继续|增加|减少|多|more|further|by\s)/i.test(n)||!/(到|设为|set\s+to|=)/i.test(n),f=/(抬高|升高|拉长|回弹|伸长|raise|droop|extend|lift)/i.test(n)?-Math.abs(h):Math.abs(h);r.intent="corner_suspension_adjust",r.is_relative=u,r.targets.manual_bump_mm={...e.manual_bump_mm||{FL:0,FR:0,RL:0,RR:0}};for(let p of c){let g=r.targets.manual_bump_mm[p]||0,_=u?g+f:f,m=te(_,s.bump_manual_min_mm,s.bump_manual_max_mm);m!==_&&r.clamped_notes.push(`${p} bump clamped from ${_.toFixed(1)} mm to ${m.toFixed(1)} mm (BVH \xB128 mm)`),r.targets.manual_bump_mm[p]=+m.toFixed(2)}a=!0}else if(c.length===0&&/(悬架|底盘|车身高度|车高|suspension|ride\s*height|heave)/i.test(n)&&/(抬高|升高|升起|降低|压低|压缩|raise|lift|lower|drop)/i.test(n)){let h=Mn(n,[/([+-]?\d+(?:\.\d+)?)\s*(毫米|mm)/i,/([+-]?\d+(?:\.\d+)?)/],15),u=/(抬高|升高|升起|raise|lift)/i.test(n),d=e.heave_mm||0,f=/(再|继续|增加|减少|多)/i.test(n)||!/(到|设为)/i.test(n),p=te(f?d+(u?Math.abs(h):-Math.abs(h)):u?Math.abs(h):-Math.abs(h),-24,24);r.intent="suspension_heave_adjust",r.is_relative=!0,r.targets.heave_mm=+p.toFixed(1),a=!0}if(/(回正|转向|方向|打方向|左转|右转|向左转|向右转|steer)/i.test(n)){let h=Mn(n,[/([+-]?\d+(?:\.\d+)?)\s*(度|deg|°)/i],null),u=e.steer_center_deg||0;if(/(完全回正|回正方向|方向回正|center\s+steer|straighten)/i.test(n)&&h===null)r.intent="steering_center",r.targets.steer_center_deg=0,r.targets.roll_deg=0,r.targets.lateral_g=0,a=!0;else if(h!==null){let d=/(向右|右转|右回|right)/i.test(n),f=/(向左|左转|左回|left)/i.test(n),p=/(再|回正|继续|加|减|by|back|return)/i.test(n),g=u;p?(r.is_relative=!0,d?g=u-Math.abs(h):f?g=u+Math.abs(h):g=u-Math.sign(u||1)*Math.abs(h)):(r.is_relative=!0,g=d?-Math.abs(h):Math.abs(h));let _=te(g,-s.steer_center_max_deg,s.steer_center_max_deg);_!==g&&r.clamped_notes.push(`steer center clamped to \xB1${s.steer_center_max_deg}\xB0 (Ackermann \xB118.5\xB0/15.6\xB0 BVH limit)`),r.intent="steering_adjust",r.targets.steer_center_deg=+_.toFixed(2),a=!0}}if(/(drs|尾翼)/i.test(n)&&!/(展长|攻角)/i.test(n)&&(/(关闭|收起|闭合|close|off|0%)/i.test(n)?(r.intent="drs_close",r.is_relative=!0,r.targets.drs_pct=0,a=!0):/(打开|开启|展开|open|on)/i.test(n)&&(r.intent="drs_open",r.is_relative=!0,r.targets.drs_pct=100,a=!0)),/(应力|fea|von\s*mises|结构强度)/i.test(n)||/(摆臂)/i.test(n)&&!r.parametric.LCA_WEB_HEIGHT_MM){let h=/(关闭|隐藏|取消|off|hide)/i.test(n);r.intent=h?"fea_overlay_off":"wishbone_fea_overlay",r.is_relative=!0,r.overlays.fea=!h,h||(r.targets.skin_peeled=!0,r.camera_hint="suspension"),a=!0}if(/(气动|流线|风洞|压力云图|cfd|\bcp\b|streamline|aero)/i.test(n)){let h=/(关闭|隐藏|取消|off|hide)/i.test(n);r.intent=h?"aero_overlay_off":"aero_cfd_overlay",r.is_relative=!0,r.overlays.aero=!h,a=!0}if(/(骨架|线框|载荷矢量|avatar|skeleton)/i.test(n)){let h=/(关闭|隐藏|取消|off|hide)/i.test(n);r.intent=h?"skeleton_off":"skeleton_on",r.is_relative=!0,r.overlays.skeleton=!h,a=!0}if(/(恢复|盖上|合上|显示|show|restore)/i.test(n)&&/(蒙皮|车身|外壳|车壳|skin|body)/i.test(n)&&(r.intent="restore_skin",r.is_relative=!0,r.targets.skin_peeled=!1,a=!0),/(爆炸|拆解|分解|explode|teardown)/i.test(n)||/(再展开|展开增加|继续展开|收起拆解)/i.test(n)){let h=/(合拢|关闭|收起|恢复|组装|collapse|assemble|\b0%)/i.test(n),u=!h&&/(再|增加|多|继续|\+)/i.test(n)&&!/(到|至|为|设为)/i.test(n),d=e.exploded_ratio||0,f=Mn(n,[/(\d+(?:\.\d+)?)\s*%/],h?0:u?20:45);r.intent=h?"collapse_assembly":u?"explode_teardown_relative":"explode_teardown",r.is_relative=u;let p=h?0:u?te(d+f/100,0,1):te(f/100,0,1);r.mode=p>.01?"explode":"orbit",r.targets.exploded_ratio=+p.toFixed(3),a=!0}if(/(车门|蝴蝶门|引擎盖|发动机盖|机舱盖|前盖|door|decklid|bonnet|hatch)/i.test(n)){let h=/(关闭|合上|关上|close|shut)/i.test(n);r.intent=h?"close_panels":"open_panels",r.is_relative=!0;let u=/(车门|蝴蝶门|door)/i.test(n)&&/(引擎盖|发动机盖|机舱盖|decklid|bonnet)/i.test(n);(/(车门|蝴蝶门|door)/i.test(n)||u)&&(r.targets.door_open_deg=h?0:60),(/(引擎盖|发动机盖|机舱盖|decklid)/i.test(n)||u)&&(r.targets.decklid_open_deg=h?0:52),(/(前盖|引擎盖|bonnet)/i.test(n)||u)&&(r.targets.bonnet_open_deg=h?0:40),a=!0}if(/(速度|车速|时速|speed|km\/?h|公里)/i.test(n)){let h=Mn(n,[/(\d+(?:\.\d+)?)\s*(公里|km\/?h|kph)?/i],null);h!==null&&(r.intent=r.intent==="custom_adjustment"?"speed_adjust":r.intent,r.is_relative=!0,r.targets.speed_kmh=te(h,s.speed_min_kmh,s.speed_max_kmh),r.sim_targets.speed_kmh=te(h,120,300),a=!0)}if(/(剖切|纵剖|横剖|水平剖|切面|clip|section)/i.test(n)){let h=/(关闭|取消|清除|off|hide|none)/i.test(n),u=Mn(n,[/([+-]?\d+(?:\.\d+)?)\s*(m|米)/i],null);r.intent=h?"section_plane_off":"section_plane_adjust",r.is_relative=!0,h?r.targets.section_plane={axis:"off",pos:0}:/(水平|y轴|y\s*剖|horizontal)/i.test(n)?r.targets.section_plane={axis:"y",pos:u!==null?te(u,0,1.4):.72}:/(横剖|中线|z轴|z\s*剖|sagittal)/i.test(n)?r.targets.section_plane={axis:"z",pos:u!==null?te(u,-1.2,1.2):0}:r.targets.section_plane={axis:"x",pos:u!==null?te(u,-2.6,2.4):.25},a=!0}if(!a&&/(仰角|关节|抬高|提高|升高|旋转|转动|偏转|俯仰|降低|压低|角度|当前姿态|raise|elevat|rotat|pitch|angle|joint)/i.test(n)){let h=Mn(n,[/([+-]?\d+(?:\.\d+)?)\s*(度|deg|°)/i,/([+-]?\d+(?:\.\d+)?)/],10),d=/(降低|压低|减小|下降|收低|回落|down|lower|decrease)/i.test(n)?-Math.abs(h):Math.abs(h),f=/(旋转|转动|偏转|转向|rotate|turn|yaw)/i.test(n),p=/(仰角|关节|抬高|提高|升高|俯仰|降低|压低|elevat|joint|pitch|lift|raise)/i.test(n);if(r.is_relative=!0,r.intent=f&&p?"relative_rotate_and_elevate":f?"relative_joint_rotate":"relative_joint_elevate",f){let g=e.steer_center_deg||0,_=/(右|顺时针|right)/i.test(n)?-1:1,m=g+_*Math.abs(h),w=te(m,-s.steer_center_max_deg,s.steer_center_max_deg);w!==m&&r.clamped_notes.push(`steer clamped to \xB1${s.steer_center_max_deg}\xB0 (BVH zero-clash)`),r.targets.steer_center_deg=+w.toFixed(2)}if(p||!f){let g=e.drs_pct||0,_=e.door_open_deg||0,m=e.decklid_open_deg||0,w=d/32*100;r.targets.drs_pct=+te(g+w,0,100).toFixed(1),r.targets.door_open_deg=+te(_+d,0,s.door_max_deg).toFixed(1),r.targets.decklid_open_deg=+te(m+d*.85,0,s.decklid_max_deg).toFixed(1);let y=e.parametric?.WING_AOA_DEG??11;r.parametric.WING_AOA_DEG=+te(y+d*.25,4,18).toFixed(1)}else if(f){let g=e.door_open_deg||0;r.targets.door_open_deg=+te(g+Math.abs(h),0,s.door_max_deg).toFixed(1)}a=!0}return a||(r.intent="unrecognized_noop"),r}var Jf="2.0.0",Cr=Object.freeze([{key:"WING_SPAN_MM",label:"\u5C3E\u7FFC\u5C55\u957F",unit:"mm",min:1600,max:2100,step:4,defaultVal:1892,cadRef:"src/aero.js::WING_SPAN",desc:"\u7B49\u6BD4\u7F29\u653E\u4E3B\u5C3E\u7FFC\u3001\u7AEF\u677F\u4E0E\u4E3B\u52A8 DRS \u7FFC\u7247 Z \u5411\u5C55\u957F\uFF0C\u8054\u52A8\u6709\u6548\u5C55\u5F26\u6BD4\u4E0E\u4E0B\u538B\u529B"},{key:"WING_AOA_DEG",label:"\u5C3E\u7FFC\u4E3B\u653B\u89D2",unit:"\xB0",min:4,max:18,step:.5,defaultVal:11,cadRef:"src/aero.js::WING_INCIDENCE_DEG",desc:"\u7ED5 Z \u8F74\u5B9E\u65F6\u504F\u8F6C\u4E3B\u5C3E\u7FFC\u8FCE\u89D2\uFF0C\u8054\u52A8\u540E\u8F74\u4E0B\u538B\u529B\u3001\u6C14\u52A8\u963B\u529B\u4E0E\u524D\u540E\u6C14\u52A8\u5E73\u8861"},{key:"SPLITTER_EXT_MM",label:"\u524D\u94F2\u524D\u4F38\u91CF",unit:"mm",min:180,max:420,step:5,defaultVal:280,cadRef:"src/nose.js::SPLITTER_EXT_MM",desc:"\u6CBF +X \u8F74\u524D\u4F38\u78B3\u7EA4\u7EF4\u5206\u6D41\u94F2\u524D\u7F18\u4E0E\u5BFC\u6D41\u9CCD\uFF0C\u8C03\u6574\u524D\u8F74\u4E0B\u538B\u529B\u5360\u6BD4"},{key:"LCA_WEB_HEIGHT_MM",label:"\u524D\u4E0B\u6446\u81C2\u8179\u677F\u9AD8\u5EA6",unit:"mm",min:25,max:55,step:.5,defaultVal:43,cadRef:"sim/fea/run_wishbone_fea.py::WEB_H_MM",desc:"\u5B9E\u65F6\u7F29\u653E 7075-T6 \u4E0B\u6446\u81C2\u5DE5\u5B57\u8179\u677F\u9AD8\u5EA6\uFF0C\u6309 Sx\u221Dh\xB2 / Ix\u221Dh\xB3 \u91CD\u7B97\u5E94\u529B\u3001\u6320\u5EA6\u4E0E SF"},{key:"ROTOR_DIAMETER_MM",label:"\u78B3\u9676\u5236\u52A8\u76D8\u5916\u5F84",unit:"mm",min:380,max:450,step:2,defaultVal:428,cadRef:"src/wheels.js::ROTOR_OD_MM",desc:"\u5F84\u5411\u7F29\u653E\u56DB\u8F6E 78 \u5B54 C/SiC \u5239\u8F66\u76D8\u5916\u5F84\uFF0C\u91CD\u7B97\u76D8\u4F53\u70ED\u5BB9\u4E0E 5 \u6B21\u91CD\u5239\u5CF0\u503C\u6E29\u5EA6"},{key:"RC_SHELL_WALL_MM",label:"1:10 \u8F66\u8EAB\u58F3\u4F53\u58C1\u539A",unit:"mm",min:1.2,max:3.2,step:.1,defaultVal:2.2,cadRef:"mfg/cad/generate_rc_parts.py::SHELL_WALL_MM",desc:"\u8054\u52A8 1:10 \u6253\u5370\u51C0\u58F3\u8D28\u91CF\u3001\u603B\u8017\u6750\u3001RTR \u6574\u5907\u8D28\u91CF\u4E0E DFM \u6700\u5C0F\u58C1\u539A\u5B89\u5168\u5224\u5B9A"}]);function Fo(){let i={};for(let e of Cr)i[e.key]=e.defaultVal;return i}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function Rn(i,e,t){return i+(e-i)*t}function He(i,e=0){return typeof i=="number"&&Number.isFinite(i)?i:e}function Kl(i,e,t,n){if(!Array.isArray(i)||i.length===0)return null;let s=[...i].sort((o,a)=>(o[e]??0)-(a[e]??0));if(t<=s[0][e]){let o={};for(let a of n)o[a]=s[0][a];return o}let r=s[s.length-1];if(t>=r[e]){let o={};for(let a of n)o[a]=r[a];return o}for(let o=0;o<s.length-1;o++){let a=s[o],l=s[o+1],c=a[e],h=l[e];if(t>=c&&t<=h){let u=h===c?0:(t-c)/(h-c),d={};for(let f of n)typeof a[f]=="number"&&typeof l[f]=="number"?d[f]=Rn(a[f],l[f],u):d[f]=u<.5?a[f]:l[f];return d}}return null}function Qf(){let i=[],e=[],t=[],n=[],s=[],r=[],o=[],a=[];for(let g=0;g<=120;g++){let _=+(g*.008).toFixed(3);i.push(_);let m=_>=.08&&_<=.42?37.9*Math.sin(Bt((_-.08)/.16,0,1)*Math.PI)*(_<.24?1:.35*Math.exp(-(_-.24)*9)):_>.42?-4.2*Math.exp(-(_-.42)*14)*Math.sin((_-.42)*34):0,w=_>=.17&&_<=.52?31.82*Math.sin(Bt((_-.17)/.16,0,1)*Math.PI)*(_<.33?1:.32*Math.exp(-(_-.33)*9)):_>.52?-3.4*Math.exp(-(_-.52)*14)*Math.sin((_-.52)*32):0;e.push(+m.toFixed(2)),t.push(+w.toFixed(2)),n.push(+(-.18*m).toFixed(2)),s.push(+(-.16*w).toFixed(2)),r.push(+(-(m*.036+w*.022)).toFixed(3)),o.push(+(1+Math.max(0,m/37.9)*1.76+Math.max(0,w/31.82)*.82).toFixed(3)),a.push(Math.round(4400+Math.max(0,m)*1595))}let l=[],c=[],h=[],u=[],d=[360.9,489.3,590.7,673.2,741.74],f=[215,338,418,470,506.56],p=[52,74,94,112,129.48];for(let g=0;g<5;g++){let _=g*24.67,m=g===0?35:d[g-1]*.62,w=g===0?35:f[g-1]*.86,y=g===0?35:p[g-1]*.94;for(let x=0;x<24;x++){let T=x/23;if(l.push(+(_+T*24.67).toFixed(2)),T<=.14){let v=T/.14;c.push(+Rn(m,d[g],Math.sqrt(v)).toFixed(1)),h.push(+Rn(w,f[g],v).toFixed(1)),u.push(+Rn(y,p[g],v*.55).toFixed(1))}else{let v=(T-.14)/.86;c.push(+Rn(d[g],d[g]*.62,1-Math.exp(-2.4*v)).toFixed(1)),h.push(+Rn(f[g],f[g]*.86,v).toFixed(1)),u.push(+Rn(Rn(y,p[g],.55),p[g],v).toFixed(1))}}}return{source:"calibrated_fallback",aero:{solver:"3D Hess-Smith Source Panel + Multi-Element VLM + Venturi Diffuser",rho:1.225,a_ref:1.98,cd_closed:.7922,cd_open:.5617,cl_closed:2.1664,cl_open:1.1295,front_balance_closed:44.66,front_balance_open:49.73,sweep:[{speed_kmh:120,closed_cd:.8033,closed_cl:2.1366,closed_downforce_N:2879.1,closed_drag_N:1082.4,closed_front_N:1283.5,closed_rear_N:1595.6,open_cd:.5749,open_cl:1.1041,open_downforce_N:1487.7,open_drag_N:774.6,open_front_N:741.8,open_rear_N:746},{speed_kmh:160,closed_cd:.7992,closed_cl:2.1502,closed_downforce_N:5150.9,closed_drag_N:1914.6,closed_front_N:2295.8,closed_rear_N:2855.1,open_cd:.5698,open_cl:1.1157,open_downforce_N:2672.8,open_drag_N:1365,open_front_N:1329.2,open_rear_N:1343.6},{speed_kmh:200,closed_cd:.7963,closed_cl:2.1607,closed_downforce_N:8087.8,closed_drag_N:2980.4,closed_front_N:3604.4,closed_rear_N:4483.4,open_cd:.5661,open_cl:1.1249,open_downforce_N:4210.4,open_drag_N:2118.9,open_front_N:2089.7,open_rear_N:2120.7},{speed_kmh:250,closed_cd:.7922,closed_cl:2.1664,closed_downforce_N:12670.2,closed_drag_N:4633.2,closed_front_N:5658.4,closed_rear_N:7011.8,open_cd:.5617,open_cl:1.1295,open_downforce_N:6605.9,open_drag_N:3285.3,open_front_N:3285.2,open_rear_N:3320.6},{speed_kmh:260,closed_cd:.7914,closed_cl:2.1669,closed_downforce_N:13707.1,closed_drag_N:5006.4,closed_front_N:6122.7,closed_rear_N:7584.4,open_cd:.5609,open_cl:1.1299,open_downforce_N:7147.2,open_drag_N:3548.4,open_front_N:3555,open_rear_N:3592.2},{speed_kmh:300,closed_cd:.7886,closed_cl:2.1686,closed_downforce_N:18263.9,closed_drag_N:6641.6,closed_front_N:8164.1,closed_rear_N:10099.9,open_cd:.5581,open_cl:1.1312,open_downforce_N:9526.6,open_drag_N:4700.2,open_front_N:4741.4,open_rear_N:4785.3}],surface_points:null,streamlines_closed:null,streamlines_open:null},cornering:{solver:"MuJoCo 4.2.0 (4-corner SLA Double-Wishbone + Pushrod + ARB)",ssf:2.238,sweep:[{lat_g:0,roll_deg:0,outer_camber_deg:-2.391,min_inner_load_N:4406.6},{lat_g:.6,roll_deg:.351,outer_camber_deg:-2.195,min_inner_load_N:3462.2},{lat_g:1,roll_deg:.586,outer_camber_deg:-2.065,min_inner_load_N:2833.1},{lat_g:1.4,roll_deg:.821,outer_camber_deg:-1.934,min_inner_load_N:2203.9},{lat_g:1.8,roll_deg:1.062,outer_camber_deg:-1.749,min_inner_load_N:1622.5},{lat_g:2,roll_deg:1.185,outer_camber_deg:-1.647,min_inner_load_N:1186.8},{lat_g:2.2,roll_deg:1.312,outer_camber_deg:-1.54,min_inner_load_N:879}]},fea:{solver:"Gmsh 5.0.0 OCC + CalculiX ccx 2.21 (C3D10, 23,863 nodes)",material:"7075-T6 Billet Aluminum",yield_mpa:503,locked_impact_g:2.5,baseline_vm_mpa_at_2p5g:102.63,baseline_disp_mm_at_2p5g:.7254,sweep:[{impact_g:1,max_vm_MPa:41.05,max_disp_mm:.29,safety_factor:12.253},{impact_g:1.5,max_vm_MPa:61.58,max_disp_mm:.435,safety_factor:8.168},{impact_g:2,max_vm_MPa:82.1,max_disp_mm:.58,safety_factor:6.127},{impact_g:2.5,max_vm_MPa:102.63,max_disp_mm:.725,safety_factor:4.901},{impact_g:3,max_vm_MPa:123.16,max_disp_mm:.87,safety_factor:4.084},{impact_g:3.5,max_vm_MPa:143.68,max_disp_mm:1.016,safety_factor:3.501},{impact_g:4.5,max_vm_MPa:184.73,max_disp_mm:1.306,safety_factor:2.723},{impact_g:5.5,max_vm_MPa:225.79,max_disp_mm:1.596,safety_factor:2.228},{impact_g:6.5,max_vm_MPa:266.84,max_disp_mm:1.886,safety_factor:1.885}],points:null},thermal:{solver:"2D Axisymmetric Implicit FVM (\xD8428\xD731 mm 78-hole C/SiC CCM Rotor)",material:"C/SiC Carbon-Ceramic (428 \xD7 31 mm)",target_surf_max_c:950,fluid_boil_warn_c:240,fluid_srf_boil_c:310,baseline_entry_kmh:250,stop_peaks_c:[360.9,489.3,590.7,673.2,741.74],speed_sweep:[{entry_kmh:180,peak_surface_C:446.49,peak_core_C:285.64,peak_fluid_C:76.89},{entry_kmh:220,peak_surface_C:613.77,peak_core_C:409.53,peak_fluid_C:105.22},{entry_kmh:250,peak_surface_C:741.74,peak_core_C:506.56,peak_fluid_C:129.48},{entry_kmh:280,peak_surface_C:871.44,peak_core_C:605.36,peak_fluid_C:155.82},{entry_kmh:310,peak_surface_C:1001.92,peak_core_C:706.11,peak_fluid_C:184.45}],stops:[{stop:1,T_surface_C:360.9,T_core_C:215.4,T_fluid_C:52.1},{stop:2,T_surface_C:489.3,T_core_C:325,T_fluid_C:74.3},{stop:3,T_surface_C:590.7,T_core_C:405,T_fluid_C:94},{stop:4,T_surface_C:673.2,T_core_C:462,T_fluid_C:112.4},{stop:5,T_surface_C:741.74,T_core_C:506.56,T_fluid_C:129.48}]},timeseries:{kerb:{label:"40 mm \u8DEF\u80A9\u51B2\u51FB @ 120 km/h (MuJoCo)",unit:"mm",time_s:i,primary_label:"FR \u538B\u7F29\u884C\u7A0B (mm)",primary:e,secondary_label:"RR \u538B\u7F29\u884C\u7A0B (mm)",secondary:t,FL_mm:n,RL_mm:s,roll_deg:r,az_G:o,pushrod_N:a},thermal:{label:"5 \u6B21 250\u219280 km/h \u8FDE\u7EED\u91CD\u5239\u6E29\u5347 (FVM)",unit:"\xB0C",time_s:l,primary_label:"\u76D8\u9762\u6E29\u5EA6 (\xB0C)",primary:c,secondary_label:"\u5236\u52A8\u6DB2\u6E29\u5EA6 (\xB0C)",secondary:u,core_C:h}},g19_locked_parameters:[{domain:"\u6574\u8F66\u6C14\u52A8 CFD",parameter:"\u5168\u5C3A\u5BF8\u6807\u5B9A\u8F66\u901F",locked_value:"250 km/h (69.444 m/s) / DRS 260 km/h",status:"LOCKED (G19)"},{domain:"\u6574\u8F66\u6C14\u52A8 CFD",parameter:"\u53C2\u8003\u8FCE\u98CE\u9762\u79EF / \u7A7A\u6C14\u5BC6\u5EA6",locked_value:"1.98 m\xB2 / 1.225 kg/m\xB3",status:"LOCKED (G19)"},{domain:"\u53CC\u53C9\u81C2\u60AC\u67B6\u52A8\u529B\u5B66",parameter:"\u6574\u5907\u8D28\u91CF\u4E0E\u9759\u8F74\u8377\u5206\u914D",locked_value:"1280 kg (44% F / 56% R, CoG h=0.395 m)",status:"LOCKED (G19)"},{domain:"\u53CC\u53C9\u81C2\u60AC\u67B6\u52A8\u529B\u5B66",parameter:"\u9AD8\u901F\u8FC7\u5F2F\u4FA7\u5411\u52A0\u901F\u5EA6 / \u8DEF\u80A9\u51B2\u51FB",locked_value:"1.8G (17.658 m/s\xB2) / 40 mm @ 120 km/h",status:"LOCKED (G19)"},{domain:"\u524D\u4E0B\u6446\u81C2\u7ED3\u6784 FEA",parameter:"\u6750\u6599\u724C\u53F7\u4E0E\u5C48\u670D\u5F3A\u5EA6",locked_value:"7075-T6 \u94DD\u5408\u91D1 (E=71.7 GPa, \u03C3_y=503 MPa)",status:"LOCKED (G19)"},{domain:"\u524D\u4E0B\u6446\u81C2\u7ED3\u6784 FEA",parameter:"\u6700\u6076\u52A3\u590D\u5408\u51B2\u51FB\u8F7D\u8377",locked_value:"2.5G \u51B2\u51FB + 1.8G \u4FA7\u8F7D + 1.6G \u91CD\u5239 (19.46 kN LBJ)",status:"LOCKED (G19)"},{domain:"\u78B3\u9676\u5236\u52A8\u70ED\u529B\u573A",parameter:"\u5239\u8F66\u76D8\u51E0\u4F55\u4E0E\u8FDE\u7EED\u91CD\u5239\u5DE5\u51B5",locked_value:"\xD8428\xD731 mm 78\u5B54 C/SiC \xB7 5\xD7(250\u219280 km/h @ 1.8G), T_surf < 950\xB0C",status:"LOCKED (G19)"}],claim_audit_summary:[{subsystem:"\u6574\u8F66\u6C14\u52A8 CFD",iter1:"Cl=-1.31 / L/D=1.96 / \u524D\u5E73\u8861 27.4% / DRS -2.8% (FAIL)",design_change:"12.5\xB0 \u5341\u9CCD\u6587\u4E18\u91CC\u6269\u6563\u5668 + 0.85\xB0 \u524D\u503E\u524D\u94F2 + \u524D\u7FFC\u5B50\u677F\u6CC4\u538B\u767E\u53F6 + \u53CC\u5C42\u98CE\u5200 + \u53CC\u7247\u5F0F\u4E3B\u52A8 DRS \u5C3E\u7FFC",iter2:"Cl=-2.17 / Cd=0.792 / L/D=2.73 / \u524D\u5E73\u8861 44.7% / DRS -29.1% (6/6 PASS)",anti_cheat:"G13 \u8F7D\u8377\u4E0E\u5DE5\u51B5\u96F6\u7F29\u6C34"},{subsystem:"\u53CC\u53C9\u81C2\u60AC\u67B6 MuJoCo",iter1:"1.8G \u4FA7\u503E 2.290\xB0 (>2.2\xB0 FAIL)",design_change:"\u5347\u7EA7\u8D5B\u9053\u521A\u5EA6\u5F39\u7C27 96/116 N/mm \u4E0E\u9632\u503E\u6746 56/48 kN\xB7m/rad",iter2:"1.8G \u4FA7\u503E 1.062\xB0 / \u5916\u503E -1.749\xB0 / 40mm \u8DEF\u80A9\u96F6\u89E6\u5E95 (PASS)",anti_cheat:"G13 \u8F7D\u8377\u4E0E\u5DE5\u51B5\u96F6\u7F29\u6C34"},{subsystem:"\u524D\u4E0B\u6446\u81C2 CalculiX FEA",iter1:"308.17 MPa / SF=1.632 / 4.52 mm (FAIL)",design_change:"\u6DF1\u8179\u677F 36\xD743 mm \u622A\u9762\u4E0E\u7403\u5934\u6839\u90E8\u52A0\u5F3A\u7B4B\uFF0823,863\u8282\u70B9 C3D10\uFF09",iter2:"102.63 MPa / SF=4.901 / 0.725 mm / f1=374.4 Hz (PASS)",anti_cheat:"G13 \u8F7D\u8377\u6052\u5B9A 19.46 kN"},{subsystem:"\u78B3\u9676\u5239\u8F66\u76D8 5\u6B21\u91CD\u5239\u70ED\u529B",iter1:"\u5CF0\u503C 790.52\xB0C / \u5236\u52A8\u6DB2 199.20\xB0C",design_change:"36\u7247\u5F2F\u66F2\u901A\u98CE\u53F6\u7247 + K1 \u51B2\u538B\u51B7\u5374\u98CE\u9053 + \u949B\u9676\u74F7\u9694\u70ED\u57AB",iter2:"\u5CF0\u503C 741.74\xB0C / \u5236\u52A8\u6DB2 129.48\xB0C (\u88D5\u5EA6 208.3\xB0C)",anti_cheat:"G13 \u5236\u52A8\u80FD\u96F6\u5220\u51CF"}]}}function ep(){return{source:"calibrated_fallback",dfm_summary:{total_parts:8,total_filament_g:1503.16,net_shell_g:732.9,support_g:770.3,cnc_cf_g:211.3,hardware_elec_g:1526.4,rtr_mass_g:2470.6,bom_total_usd:651.08},assembly_steps:[{step:1,title:"CNC 2.5mm \u78B3\u7EA4\u7EF4\u4E3B\u5E95\u76D8\u6574\u5907\u4E0E\u5C01\u8FB9",parts:["K1-CF-001 (412\xD7148\xD72.5mm CF Deck)"],torque_or_clearance:"\u5B54\u4F4D\u516C\u5DEE \xD83.2/\xD82.2mm \xB7 \u8FB9\u68F1\u5C01\u80F6\u56FA\u5316 10 min",clearance:"\u6838\u9A8C 40\xD7\xD83.2mm M3 \u5B54\u4E0E 8\xD7\xD82.2mm M2 \u5B54\uFF0C400 \u76EE\u6E7F\u78E8\u5E76\u4EE5\u7A00 CA \u80F6\u5C01\u8FB9\u9632\u5206\u5C42\u3002",layers:{chassis:1,susp:0,wheels:0,powertrain:0,aero:0,canopy:0,body:0},explode:0},{step:2,title:"3D \u6253\u5370\u673A\u8EAB\u6A21\u5757\u70ED\u7194\u9EC4\u94DC\u87BA\u6BCD\u9884\u57CB",parts:["24\xD7 M3\xD75 \u9EC4\u94DC\u70ED\u7194\u87BA\u6BCD (K1-HDW-001)","\u4E09\u6BB5\u5F0F ASA \u5916\u58F3"],torque_or_clearance:"\u70ED\u7194 240\xB0C \xB7 \xD84.6mm \u76F2\u5B54\u9F50\u5E73\u538B\u5165",clearance:"240\xB0C \u6052\u6E29\u70D9\u94C1\u5782\u76F4\u538B\u5165 \xD84.6mm \u76F2\u5B54\u81F3\u9F50\u5E73\uFF0C\u51B7\u5374 60s \u540E\u901A\u7259\u68C0\u67E5\u3002",layers:{chassis:1,susp:0,wheels:0,powertrain:0,aero:0,canopy:0,body:.35},explode:.55},{step:3,title:"\u524D\u540E 7075-T6 \u94DD\u5408\u91D1\u9694\u677F\u3001\u5DEE\u901F\u5668\u4E0E 3.0mm \u78B3\u7EA4\u907F\u9707\u5854",parts:["2\xD7 7075-T6 \u9694\u677F (K1-SUS-001)","3.0mm \u907F\u9707\u5854 (K1-CF-002)"],torque_or_clearance:"\u7D27\u56FA\u529B\u77E9 0.85 N\xB7m \xB7 292.0mm \u7CBE\u786E\u8F74\u8DDD",clearance:"\u94DD\u5408\u91D1\u87BA\u7EB9\u6D82\u62B9\u4E50\u6CF0 242 \u84DD\u80F6\uFF0C\u786E\u4FDD 292.0mm \u7CBE\u786E\u8F74\u8DDD\u4E0E\u987A\u7545\u4F1E\u9F7F\u556E\u5408\u3002",layers:{chassis:1,susp:.45,wheels:0,powertrain:.3,aero:0,canopy:0,body:0},explode:.4},{step:4,title:"\u53CC\u53C9\u81C2\u63A8\u6746\u60AC\u67B6\u3001\u7403\u5934\u4E0E\u8F6E\u6BC2\u603B\u6210\u88C5\u914D",parts:["8\xD7 PA-CF \u6446\u81C2 (K1-3DP-008)","16\xD7 M3 \u94A2\u5236\u7403\u5934"],torque_or_clearance:"\u7D27\u56FA\u529B\u77E9 0.50 N\xB7m \xB7 0.25mm \u7403\u7A9D\u914D\u5408\u95F4\u9699",clearance:"\u6838\u9A8C \xD84.55mm \u7403\u5934\u4E0E \xD84.80mm PA-CF \u7403\u7A9D 0.25mm \u914D\u5408\u95F4\u9699\uFF0C\u60AC\u67B6\u91CD\u529B\u4E0B\u81EA\u7531\u5782\u843D\u65E0\u5361\u6EDE\u3002",layers:{chassis:1,susp:1,wheels:0,powertrain:.3,aero:0,canopy:0,body:0},explode:.32},{step:5,title:"65mm \u6CB9\u538B\u7EDE\u7259\u907F\u9707\u4E0E\u8F6C\u5411\u6447\u81C2/25kg \u8235\u673A\u5B89\u88C5",parts:["4\xD7 65mm \u6CB9\u538B\u907F\u9707 (K1-SUS-002)","25kg \u91D1\u5C5E\u8235\u673A (K1-ELC-001)"],torque_or_clearance:"\u7D27\u56FA\u529B\u77E9 0.65 N\xB7m \xB7 45WT \u7845\u6CB9\u6392\u7A7A",clearance:"\u6CE8\u6EE1 45WT \u7845\u6CB9\u6392\u7A7A\uFF1B1500\u03BCs \u8235\u673A\u5F52\u4E2D\uFF0C\u9A8C\u8BC1\u5168\u8F6C\u5411\u626B\u63A0\u4E0E\u8F6E\u62F1\u96F6\u5E72\u6D89\u3002",layers:{chassis:1,susp:1,wheels:.35,powertrain:.5,aero:0,canopy:0,body:0},explode:.28},{step:6,title:"3660 \u65E0\u5237\u52A8\u529B\u3001120A \u7535\u8C03\u3001\u63A5\u6536\u673A\u4E0E 3S \u7535\u6C60\u88C5\u673A",parts:["3660 3300KV \u7535\u673A","120A \u9632\u6C34\u7535\u8C03","3S 5000mAh LiPo"],torque_or_clearance:"\u7D27\u56FA\u529B\u77E9 0.75 N\xB7m \xB7 0.10mm \u9F7F\u9699\u5B9A\u6807",clearance:"22T \u94A2\u9F7F\u4E0E 64T \u5927\u9F7F\u7528 0.10mm \u7EB8\u7247\u5B9A\u9F7F\u9699\uFF1B\u7535\u6C60\u9B54\u672F\u8D34\u7A7F\u8FC7\u5E95\u76D8 4 \u5904 22\xD74.2mm \u69FD\u53E3\u3002",layers:{chassis:1,susp:1,wheels:.6,powertrain:1,aero:0,canopy:0,body:0},explode:.22},{step:7,title:"\u524D\u7A7A\u6C14\u52A8\u529B\u524D\u94F2\u4E0E\u540E 12.5\xB0 \u6587\u4E18\u91CC\u6269\u6563\u5668\u7D27\u56FA",parts:["PETG-CF \u524D\u94F2 (K1-3DP-004)","PETG-CF \u6269\u6563\u5668 (K1-3DP-005)"],torque_or_clearance:"\u7D27\u56FA\u529B\u77E9 0.45 N\xB7m \xB7 \u79BB\u5730\u95F4\u9699 9.2mm",clearance:"6\xD7 M3 \u6C89\u5934\u87BA\u9489\u5B8C\u5168\u9F50\u5E73\u4FDD\u8BC1 9.2mm \u5E95\u90E8\u987A\u6ED1\u6C14\u6D41\uFF1B\u6269\u6563\u5668\u9CCD\u7247\u8DDD\u540E\u80CE \u2265 6mm\u3002",layers:{chassis:1,susp:1,wheels:.85,powertrain:1,aero:.7,canopy:0,body:0},explode:.18},{step:8,title:"PA-CF \u5185\u90E8\u7BA1\u72B6\u9632\u6EDA\u67B6\u4E0E\u5EA7\u8231\u7ED3\u6784\u9501\u5B9A",parts:["PA-CF \u9632\u6EDA\u67B6 (K1-3DP-007)","6\xD7 M3\xD710 \u9632\u677E\u87BA\u6BCD"],torque_or_clearance:"\u7D27\u56FA\u529B\u77E9 0.50 N\xB7m \xB7 6 \u5904\u6CD5\u5170\u5E73\u8D34\u5E95\u76D8",clearance:"6 \u5904\u5E95\u5EA7\u6CD5\u5170\u5E73\u8D34 2.5mm \u78B3\u7EA4\u7EF4\u4E3B\u5E95\u76D8\uFF0C\u786E\u8BA4\u4E0D\u5E72\u6D89\u7535\u6C60\u62C6\u88C5\u4E0E\u8F6C\u5411\u8FDE\u6746\u3002",layers:{chassis:1,susp:1,wheels:1,powertrain:1,aero:.85,canopy:.7,body:0},explode:.14},{step:9,title:"\u4E09\u6BB5\u71D5\u5C3E\u69AB\u4E92\u9501\u8F66\u8EAB\u5916\u58F3\u4E0E\u5EA7\u8231\u7F69\u5408\u88C5",parts:["\u524D\u9F3B\u9525 (ASA)","\u4E2D\u6BB5\u5EA7\u8231 (ASA)","\u540E\u5F15\u64CE\u76D6 (ASA)"],torque_or_clearance:"\u7D27\u56FA\u529B\u77E9 0.45 N\xB7m \xB7 0.25mm \u71D5\u5C3E\u69AB\u95F4\u9699",clearance:"\u8BD5\u62FC 6 \u5904\u71D5\u5C3E\u69AB\u63A5\u5934 (0.25mm \u6253\u5370\u95F4\u9699) \u540E\u4EE5 4\xD7 M3 \u9694\u677F\u87BA\u6813\u62C9\u7D27\uFF0C\u590D\u67E5\u56DB\u8F6E\u5168\u8DF3\u52A8\u8F6E\u62F1\u4F59\u91CF\u3002",layers:{chassis:1,susp:1,wheels:1,powertrain:1,aero:.9,canopy:1,body:.88},explode:.08},{step:10,title:"\u4E3B\u52A8 DRS \u5C3E\u7FFC\u673A\u6784\u3001GT \u8D5B\u80CE\u5B89\u88C5\u4E0E\u6574\u8F66\u6807\u5B9A",parts:["PETG-CF \u4E3B\u52A8 DRS \u5C3E\u7FFC","9g \u91D1\u5C5E\u8235\u673A","4\xD7 \xD873.6mm GT \u5149\u5934\u80CE"],torque_or_clearance:"\u8F6E\u6BC2\u87BA\u6BCD 1.40 N\xB7m \xB7 \u6574\u8F66 2,470.6 g \u6807\u5B9A",clearance:"\u590D\u6838 \xD83.0mm \u94F0\u94FE\u9500 0.25mm \u95F4\u9699\u5B9E\u73B0 Ch3 \u4E00\u952E 0\xB0\u2192-22\xB0 DRS \u5207\u6362\uFF1BM4 \u8F6E\u6BC2\u9632\u677E\u87BA\u6BCD 1.4 N\xB7m\uFF1B\u6574\u8F66 2.47 kg \u6807\u5B9A\u5B8C\u6210\u3002",layers:{chassis:1,susp:1,wheels:1,powertrain:1,aero:1,canopy:1,body:1},explode:0}],print_jobs:[{id:"body_front_nose",name:"\u524D\u9F3B\u9525\u4E0E\u5F15\u64CE\u76D6\u5206\u5757",material:"ASA",layers:512,z_max_mm:90.58,filament_g:370.85,print_time:"1d 5h",bounds_mm:{x:[30.2,225.8],y:[17.1,238.9],z:[0,90.6]},shape:"nose",slice_layers:null},{id:"body_center_canopy",name:"\u4E2D\u6BB5\u9A7E\u9A76\u8231\u4E0E\u4FA7\u7BB1\u5206\u5757",material:"ASA",layers:754,z_max_mm:115.21,filament_g:453.83,print_time:"1d 10h",bounds_mm:{x:[38.9,217.1],y:[21.5,234.5],z:[0,115.2]},shape:"canopy",slice_layers:null},{id:"body_rear_engine_deck",name:"\u540E\u5F15\u64CE\u76D6\u4E0E\u8F6E\u62F1\u5206\u5757",material:"ASA",layers:617,z_max_mm:89.52,filament_g:398.45,print_time:"1d 6h",bounds_mm:{x:[52,204.1],y:[12.7,243.3],z:[0,89.5]},shape:"rear",slice_layers:null},{id:"aero_front_splitter",name:"\u524D\u6C14\u52A8\u5206\u6D41\u94F2",material:"PETG-CF",layers:56,z_max_mm:11.2,filament_g:27.39,print_time:"2h 16m",bounds_mm:{x:[88.7,167.2],y:[23.3,233.4],z:[0,11.2]},shape:"splitter",slice_layers:null},{id:"aero_rear_diffuser",name:"\u540E\u6587\u4E18\u91CC\u6269\u6563\u5668",material:"PETG-CF",layers:133,z_max_mm:26.6,filament_g:45.68,print_time:"3h 33m",bounds_mm:{x:[90.6,165.4],y:[32.6,223.4],z:[0,26.6]},shape:"diffuser",slice_layers:null},{id:"aero_drs_rear_wing_assembly",name:"\u4E3B\u52A8 DRS \u5C3E\u7FFC\u603B\u6210",material:"PETG-CF",layers:60,z_max_mm:12,filament_g:51.64,print_time:"4h 27m",bounds_mm:{x:[30.1,226],y:[52.8,206.8],z:[0,12]},shape:"wing",slice_layers:null},{id:"chassis_roll_cage",name:"\u5185\u90E8\u7BA1\u72B6\u9632\u6EDA\u67B6",material:"PA-CF",layers:467,z_max_mm:93.4,filament_g:124.34,print_time:"11h 34m",bounds_mm:{x:[25.6,230.4],y:[54.7,201.4],z:[0,93.4]},shape:"cage",slice_layers:null},{id:"suspension_wishbone_set",name:"\u53CC\u53C9\u81C2\u60AC\u67B6\u5957\u4EF6",material:"PA-CF",layers:31,z_max_mm:6.2,filament_g:30.98,print_time:"3h 23m",bounds_mm:{x:[50.1,205.8],y:[32.6,223.4],z:[0,6.2]},shape:"wishbone",slice_layers:null}],cnc_jobs:[{id:"cf_main_chassis",name:"1:10 \u78B3\u7EA4\u7EF4\u4E3B\u5E95\u76D8 2.5mm (3\u8F74CNC)",material:"3K Twill Carbon Fiber (2.5 mm)",tool:"\xD82.0 mm Diamond-Cut Burr \xB7 18,000 RPM \xB7 F600",stock_mm:[425,160,2.5],part_mm:[412,148,2.5],cycle_time_min:43.87,cutting_length_mm:18471,gcode_lines:3535,g17_warning:"\u4EC5\u4F5C\u5DE5\u827A\u4EFF\u771F\u4E0E\u6821\u9A8C\uFF0C\u672A\u83B7\u4EBA\u5DE5\u88C5\u5939\u3001\u5BF9\u5200\u4E0E\u5DE5\u827A\u590D\u6838\u4E25\u7981\u76F4\u63A5\u4E0A\u771F\u673A\u5207\u524A\uFF01",toolpaths:null},{id:"wishbone_7075",name:"7075-T6 \u524D\u4E0B\u6446\u81C2 CNC \u7CBE\u52A0\u5DE5",material:"7075-T6 Aerospace Aluminum Billet",tool:"\xD83.0 mm 3-Flute ZrN Endmill \xB7 14,000 RPM \xB7 F900",stock_mm:[65,50,10],part_mm:[57.1,43,6.2],cycle_time_min:29.37,cutting_length_mm:23426.1,gcode_lines:8565,g17_warning:"\u4EC5\u4F5C\u5DE5\u827A\u4EFF\u771F\u4E0E\u6821\u9A8C\uFF0C\u672A\u83B7\u4EBA\u5DE5\u88C5\u5939\u3001\u5BF9\u5200\u4E0E\u5DE5\u827A\u590D\u6838\u4E25\u7981\u76F4\u63A5\u4E0A\u771F\u673A\u5207\u524A\uFF01",toolpaths:null}],bom:[{pn:"K1-3DP-001",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u524D\u9F3B\u9525\u4E0E\u5F15\u64CE\u76D6\u5206\u5757 (ASA 3D\u6253\u5370)",mat:"ASA",qty:1,mass_g:151.6,cost_usd:14.85},{pn:"K1-3DP-002",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u4E2D\u6BB5\u9A7E\u9A76\u8231\u4E0E\u4FA7\u7BB1\u5206\u5757 (ASA 3D\u6253\u5370)",mat:"ASA",qty:1,mass_g:194.6,cost_usd:17.84},{pn:"K1-3DP-003",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u540E\u5F15\u64CE\u76D6\u4E0E\u8F6E\u62F1\u5206\u5757 (ASA 3D\u6253\u5370)",mat:"ASA",qty:1,mass_g:194.7,cost_usd:15.84},{pn:"K1-3DP-004",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u524D\u6C14\u52A8\u5206\u6D41\u94F2 (PETG-CF)",mat:"PETG-CF",qty:1,mass_g:26.9,cost_usd:2.73},{pn:"K1-3DP-005",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u540E\u6587\u4E18\u91CC\u6269\u6563\u5668 (PETG-CF)",mat:"PETG-CF",qty:1,mass_g:45.2,cost_usd:3.56},{pn:"K1-3DP-006",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u4E3B\u52A8 DRS \u5C3E\u7FFC\u603B\u6210 (PETG-CF)",mat:"PETG-CF",qty:1,mass_g:51.1,cost_usd:3.82},{pn:"K1-3DP-007",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u7BA1\u72B6\u9632\u6EDA\u67B6 (PA-CF)",mat:"PA-CF",qty:1,mass_g:38.3,cost_usd:11.2},{pn:"K1-3DP-008",cat:"3D\u6253\u5370\u6C14\u52A8\u4EF6",name:"\u53CC\u53C9\u81C2\u60AC\u67B6\u5957\u4EF6 (8\xD7 PA-CF)",mat:"PA-CF",qty:1,mass_g:30.5,cost_usd:3.92},{pn:"K1-CF-001",cat:"CNC\u78B3\u677F",name:"2.5mm \u78B3\u7EA4\u7EF4\u4E3B\u5E95\u76D8 (412\xD7148mm)",mat:"3K Twill CF",qty:1,mass_g:179.5,cost_usd:38},{pn:"K1-CF-002",cat:"CNC\u78B3\u677F",name:"3.0mm \u78B3\u7EA4\u7EF4\u524D\u540E\u907F\u9707\u5854 (1\u5BF9)",mat:"3K Twill CF",qty:1,mass_g:31.8,cost_usd:22},{pn:"K1-PWR-001",cat:"\u52A8\u529B\u7535\u63A7",name:"3660 3300KV \u65E0\u5237\u7535\u673A (\xD85mm \u8F74)",mat:"6061/NdFeB",qty:1,mass_g:198,cost_usd:42},{pn:"K1-PWR-002",cat:"\u52A8\u529B\u7535\u63A7",name:"120A \u9632\u6C34\u65E0\u5237\u7535\u8C03 (\u542B\u98CE\u6247/XT60)",mat:"PCB/Alu",qty:1,mass_g:92,cost_usd:48},{pn:"K1-PWR-003",cat:"\u52A8\u529B\u7535\u63A7",name:"3S 11.1V 5000mAh 60C \u786C\u58F3\u7535\u6C60",mat:"LiPo/ABS",qty:1,mass_g:348,cost_usd:49},{pn:"K1-ELC-001",cat:"\u52A8\u529B\u7535\u63A7",name:"25 kg\xB7cm \u77EE\u8EAB\u91D1\u5C5E\u65E0\u5237\u8F6C\u5411\u8235\u673A",mat:"Alu/Ti Gear",qty:1,mass_g:52,cost_usd:34},{pn:"K1-ELC-002",cat:"\u52A8\u529B\u7535\u63A7",name:"25T CNC \u94DD\u5408\u91D1\u5939\u7D27\u8235\u673A\u81C2",mat:"7075-T6",qty:1,mass_g:5.5,cost_usd:5.5},{pn:"K1-ELC-003",cat:"\u52A8\u529B\u7535\u63A7",name:"2.4 GHz 4\u901A\u9053\u5FAE\u578B\u9065\u6D4B\u63A5\u6536\u673A",mat:"ABS/PCB",qty:1,mass_g:9.5,cost_usd:18},{pn:"K1-ELC-004",cat:"\u52A8\u529B\u7535\u63A7",name:"9g \u91D1\u5C5E\u9F7F\u5FAE\u578B DRS \u5C3E\u7FFC\u8235\u673A",mat:"Metal Gear",qty:1,mass_g:11,cost_usd:11},{pn:"K1-DRV-001",cat:"\u52A8\u529B\u7535\u63A7",name:"\u524D\u540E\u5BC6\u5C01\u4F1E\u9F7F\u5DEE\u901F\u5668 + \u4E2D\u4F20 + 4\xD7CVD",mat:"Chromoly",qty:1,mass_g:196,cost_usd:58},{pn:"K1-SUS-001",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"\u524D\u540E CNC \u94DD\u5408\u91D1\u60AC\u67B6\u9694\u677F + \u7535\u673A\u5EA7",mat:"7075-T6",qty:2,mass_g:116,cost_usd:52},{pn:"K1-SUS-002",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"65mm \u5168\u91D1\u5C5E\u6CB9\u538B\u7EDE\u7259\u907F\u9707 (45WT)",mat:"6061-T6",qty:4,mass_g:84,cost_usd:46},{pn:"K1-SUS-003",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"CNC \u94DD\u5408\u91D1\u8F6C\u5411\u8282\u4E0E\u540E\u8F6E\u5EA7 (4\u89D2)",mat:"7075-T6",qty:4,mass_g:48,cost_usd:38},{pn:"K1-WHL-001",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"1:10 GT \u5149\u5934\u8D5B\u80CE \xD873.6mm \u542B7\u8F90\u8F6E\u6BC2",mat:"Rubber/Nylon",qty:4,mass_g:232,cost_usd:40},{pn:"K1-BRG-001",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"10\xD715\xD74mm \u80F6\u76D6\u8F6E\u6BC2\u8F74\u627F (6700-2RS)",mat:"GCr15 Steel",qty:8,mass_g:20,cost_usd:10},{pn:"K1-BRG-002",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"5\xD710\xD74mm \u8F6C\u5411/\u6447\u81C2\u8F74\u627F (MR105-2RS)",mat:"GCr15 Steel",qty:12,mass_g:14.4,cost_usd:11.4},{pn:"K1-HDW-001",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"M3\xD75 \u6EDA\u82B1\u9EC4\u94DC\u70ED\u7194\u87BA\u6BCD (\xD84.6mm)",mat:"C36000 Brass",qty:24,mass_g:12,cost_usd:4.32},{pn:"K1-HDW-002",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"M3 \u94A2\u5236\u7403\u5934 + \u7403\u5934\u6263 + \u8C03\u957F\u62C9\u6746",mat:"Steel/Nylon",qty:16,mass_g:24,cost_usd:17.6},{pn:"K1-HDW-003",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"M3 \u949B\u5408\u91D1/304 \u7D27\u56FA\u4EF6\u5957\u88C5 + \xD83mm \u9500",mat:"Ti-6Al-4V",qty:1,mass_g:46,cost_usd:24},{pn:"K1-HDW-004",cat:"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6",name:"LiPo \u7535\u6C60\u9B54\u672F\u8D34\u7ED1\u5E26 + 12AWG \u7845\u80F6\u7EBF",mat:"Nylon/Cu",qty:1,mass_g:18,cost_usd:8.5}],bom_totals:{items:28,mass_g:2470.6,cost_usd:651.08},downloads:[{id:"cad_cam_pack",name:"CAD + CNC \u78B3\u677F\u56FE\u7EB8\u4E0E\u5200\u8DEF\u5305 (STEP/DXF/NC)",file:"./downloads/kestrel_1_10_cad_cam_pack.zip",badge:"ZIP \xB7 CAD/CNC",size_label:"425.8 KB"},{id:"print_pack",name:"1:10 RC \u6C34\u5BC6 3D \u6253\u5370\u6C14\u52A8\u4EF6\u5305 (3MF + \u5207\u7247)",file:"./downloads/kestrel_1_10_print_pack.zip",badge:"ZIP \xB7 3MF",size_label:"3.57 MB"},{id:"urdf",name:"\u5B8C\u6574\u8FD0\u52A8\u5B66\u6A21\u578B (38\u8FDE\u6746 37\u5173\u8282 URDF)",file:"./downloads/kestrel_k1.urdf",badge:"URDF",size_label:"44.4 KB"},{id:"bom_csv",name:"28 \u9879\u591A\u7EA7\u5BF9\u8D26\u7269\u6599\u6E05\u5355 (BOM CSV)",file:"./downloads/bom_full.csv",badge:"CSV",size_label:"5.5 KB"},{id:"chassis_dxf",name:"1:10 \u78B3\u7EA4\u7EF4\u4E3B\u5E95\u76D8 CNC \u5207\u5272\u56FE\u7EB8 (DXF)",file:"./downloads/kestrel_1_10_cf_main_chassis_2p5mm.dxf",badge:"DXF",size_label:"61.3 KB"}]}}function h1(i){return!Number.isFinite(i)||i<=0?"":i<1024?`${i} B`:i<1024*1024?`${(i/1024).toFixed(1)} KB`:`${(i/(1024*1024)).toFixed(2)} MB`}function u1(i){if(!Number.isFinite(i)||i<=0)return"\u2014";if(i>=1440){let n=Math.floor(i/1440),s=Math.floor(i%1440/60);return`${n}d ${s}h`}let e=Math.floor(i/60),t=Math.round(i%60);return e>0?`${e}h ${t}m`:`${t}m`}function d1(i){return!Number.isFinite(i)||i<=0?"":i>=1024?`${(i/1024).toFixed(2)} MB`:`${i.toFixed(1)} KB`}function f1(i){let e=String(i||"").toLowerCase();return e.includes("3d")||e.includes("print")||e.includes("\u6253\u5370")?"3D\u6253\u5370\u6C14\u52A8\u4EF6":e.includes("carbon")||e.includes("cnc")||e.includes("\u78B3")?"CNC\u78B3\u677F":e.includes("drive")||e.includes("elec")||e.includes("power")||e.includes("\u52A8\u529B")||e.includes("\u7535\u63A7")?"\u52A8\u529B\u7535\u63A7":"\u60AC\u67B6\u4E0E\u7D27\u56FA\u4EF6"}function Vh(i,e=Qf()){if(!i||typeof i!="object")return e;let t=structuredClone(e);t.source="sim_bundle_live";let n=i.aero||i.aero_cfd||i.aerodynamics;if(n&&typeof n=="object"){if(n.solver&&(t.aero.solver=n.solver),n.drs_closed){let p=n.drs_closed;t.aero.cd_closed=He(p.Cd??p.cd,t.aero.cd_closed),t.aero.cl_closed=Math.abs(He(p.Cl??p.cl,t.aero.cl_closed)),t.aero.front_balance_closed=Bt(He(p.front_balance_pct,t.aero.front_balance_closed),25,65)}if(n.drs_open){let p=n.drs_open;t.aero.cd_open=He(p.Cd??p.cd,t.aero.cd_open),t.aero.cl_open=Math.abs(He(p.Cl??p.cl,t.aero.cl_open)),t.aero.front_balance_open=Bt(He(p.front_balance_pct,t.aero.front_balance_open),25,65)}let h=n.speed_sweep||n.sweep||i.aero_sweep;Array.isArray(h)&&h.length>=2&&(t.aero.sweep=h.map(p=>{let g=He(p.speed_kmh??p.v_kmh,250),_=p.drs_closed||{},m=p.drs_open||{},w=Math.abs(He(p.closed_cl??_.Cl??_.cl,t.aero.cl_closed)),y=He(p.closed_cd??_.Cd??_.cd,t.aero.cd_closed),x=Math.abs(He(p.open_cl??m.Cl??m.cl,t.aero.cl_open)),T=He(p.open_cd??m.Cd??m.cd,t.aero.cd_open),v=Math.abs(He(p.closed_downforce_N??_.df_N??_.downforce_N,0)),E=Math.abs(He(p.closed_drag_N??_.drag_N,0)),C=Math.abs(He(p.open_downforce_N??m.df_N??m.downforce_N,0)),S=Math.abs(He(p.open_drag_N??m.drag_N,0)),M=Bt(He(p.closed_front_balance_pct??_.front_balance_pct,t.aero.front_balance_closed),25,65),P=Bt(He(p.open_front_balance_pct??m.front_balance_pct,t.aero.front_balance_open),25,65),F=.5*1.225*(g/3.6)**2*1.98,z=v||F*w,N=C||F*x;return{speed_kmh:g,closed_cd:y,closed_cl:w,closed_downforce_N:z,closed_drag_N:E||F*y,closed_front_N:Math.abs(He(p.closed_front_N??_.front_N,0))||z*M/100,closed_rear_N:Math.abs(He(p.closed_rear_N??_.rear_N,0))||z*(1-M/100),open_cd:T,open_cl:x,open_downforce_N:N,open_drag_N:S||F*T,open_front_N:Math.abs(He(p.open_front_N??m.front_N,0))||N*P/100,open_rear_N:Math.abs(He(p.open_rear_N??m.rear_N,0))||N*(1-P/100)}}));let u=n.drs_closed?.cp_points||n.cp_points||n.surface_cp;Array.isArray(u)&&u.length>20&&(t.aero.surface_points=u);let d=n.drs_closed?.streamlines||n.streamlines_closed||n.streamlines,f=n.drs_open?.streamlines||n.streamlines_open;Array.isArray(d)&&d.length>0&&(t.aero.streamlines_closed=d),Array.isArray(f)&&f.length>0&&(t.aero.streamlines_open=f)}let s=i.suspension||i.dynamics||i.suspension_dynamics||i.cornering||i.mbd;if(s&&typeof s=="object"){s.solver&&(t.cornering.solver=s.solver),He(s.summary?.ssf??s.ssf,0)>0&&(t.cornering.ssf=He(s.summary?.ssf??s.ssf,2.238));let h=s.cornering_sweep||s.cornering_g_sweep||s.lat_g_sweep||s.sweep;Array.isArray(h)&&h.length>=2&&(t.cornering.sweep=h.map(d=>({lat_g:He(d.lat_g??d.a_lat_G??d.g,0),roll_deg:He(d.roll_deg??d.steady_roll_angle_deg,0),outer_camber_deg:He(d.outer_camber_deg??d.outer_front_camber_deg,-1.8),min_inner_load_N:He(d.min_inner_load_N??d.min_inner_wheel_load_N,1622.5)})));let u=s.kerb_40mm_timeseries||s.kerb_timeseries||s.kerb_impact?.timeseries;if(u&&Array.isArray(u.t_s||u.time_s)&&(u.t_s||u.time_s).length>10){let d=u.t_s||u.time_s,f=u.fr_travel_mm||u.FR_compression_mm||u.primary||t.timeseries.kerb.primary,p=u.rr_travel_mm||u.RR_compression_mm||u.secondary||t.timeseries.kerb.secondary;t.timeseries.kerb={label:"40 mm \u8DEF\u80A9\u51B2\u51FB @ 120 km/h (MuJoCo \u5B9E\u7B97)",unit:"mm",time_s:d,primary_label:"FR \u538B\u7F29\u884C\u7A0B (mm)",primary:f,secondary_label:"RR \u538B\u7F29\u884C\u7A0B (mm)",secondary:p,FL_mm:u.FL_compression_mm||f.map(g=>+(-.18*g).toFixed(2)),RL_mm:u.RL_compression_mm||p.map(g=>+(-.16*g).toFixed(2)),roll_deg:u.roll_deg||f.map((g,_)=>+(-(g*.032+(p[_]||0)*.02)).toFixed(3)),az_G:u.chassis_g||u.chassis_az_G||d.map(()=>1),pushrod_N:u.fr_pushrod_kN?u.fr_pushrod_kN.map(g=>Math.round(g*1e3)):u.FR_pushrod_N||d.map(()=>4500)}}}let r=i.fea||i.wishbone_fea||i.structural;if(r&&typeof r=="object"){r.solver&&(t.fea.solver=r.solver),He(r.yield_MPa??r.yield_mpa??r.yield_strength_MPa,0)>0&&(t.fea.yield_mpa=He(r.yield_MPa??r.yield_mpa??r.yield_strength_MPa,503)),r.active_summary&&(t.fea.baseline_vm_mpa_at_2p5g=He(r.active_summary.max_vm_MPa,t.fea.baseline_vm_mpa_at_2p5g),t.fea.baseline_disp_mm_at_2p5g=He(r.active_summary.max_disp_mm,t.fea.baseline_disp_mm_at_2p5g));let h=r.load_sweep||r.impact_sweep||r.impact_g_sweep||r.sweep;Array.isArray(h)&&h.length>=2&&(t.fea.sweep=h.map(d=>{let f=He(d.max_vm_MPa??d.von_mises_MPa??d.vm_MPa,102.63);return{impact_g:He(d.impact_g??d.g_load??d.g,2.5),max_vm_MPa:f,max_disp_mm:He(d.max_disp_mm??d.deflection_mm??d.disp_mm,.725),safety_factor:He(d.sf??d.safety_factor,+(t.fea.yield_mpa/Math.max(1,f)).toFixed(3))}}));let u=r.points||r.nodal_cloud;Array.isArray(u)&&u.length>10&&(t.fea.points=u)}let o=i.thermal||i.brake_thermal;if(o&&typeof o=="object"){o.solver&&(t.thermal.solver=o.solver),Array.isArray(o.stop_peaks_C)&&o.stop_peaks_C.length>=5&&(t.thermal.stop_peaks_c=o.stop_peaks_C.map(u=>He(u,500))),Array.isArray(o.speed_sweep)&&o.speed_sweep.length>=2&&(t.thermal.speed_sweep=o.speed_sweep.map(u=>({entry_kmh:He(u.entry_kmh,250),peak_surface_C:He(u.peak_surface_C,741.74),peak_core_C:He(u.peak_core_C,506.56),peak_fluid_C:He(u.peak_fluid_C,129.48)})));let h=o.five_stop_timeseries||o.timeseries;h&&Array.isArray(h.t_s||h.time_s)&&(h.t_s||h.time_s).length>10&&(t.timeseries.thermal={label:"5 \u6B21\u8FDE\u7EED\u91CD\u5239 FVM \u6E29\u5347\u6F14\u8FDB (\u5B9E\u7B97)",unit:"\xB0C",time_s:h.t_s||h.time_s,primary_label:"\u76D8\u9762\u6E29\u5EA6 (\xB0C)",primary:h.T_surface_C||h.surface_C||t.timeseries.thermal.primary,secondary_label:"\u5236\u52A8\u6DB2\u6E29\u5EA6 (\xB0C)",secondary:h.T_fluid_C||h.fluid_C||t.timeseries.thermal.secondary,core_C:h.T_core_C||h.core_C||(h.t_s||h.time_s).map(()=>300)})}let a=i.g19_locked_parameters||i.g19_parameters||i.locked_parameters;Array.isArray(a)&&a.length>0&&(t.g19_locked_parameters=a.map(h=>({domain:h.domain||h.subsystem||h.module||"\u7269\u7406\u57FA\u7EBF",parameter:h.param||h.parameter||h.name||h.key||"",locked_value:h.value??h.locked_value??h.spec??"",basis:h.basis||"",status:h.status||(h.locked?"LOCKED (G19)":"VERIFIED")})));let l=i.claim_audit_summary||i.claim_audit||i.iterations_audit,c=Array.isArray(l?.iterations_executed)?l.iterations_executed:l;return Array.isArray(c)&&c.length>0&&(t.claim_audit_summary=c.map(h=>({subsystem:h.subsystem||h.domain||h.claim||"\u5B50\u7CFB\u7EDF\u6838\u67E5",iter1:h.iter1||h.iteration_1||h.baseline||"",design_change:h.design_fix||h.design_change||h.engineering_fix||"",iter2:h.iter2||h.iteration_2||h.optimized||"",anti_cheat:h.anti_cheat||(h.load_reduced===!1?"G13 \u8F7D\u8377\u6052\u5B9A\u96F6\u7F29\u6C34":"G19 \u590D\u6838\u901A\u8FC7")}))),t}function Gh(i,e=ep()){if(!i||typeof i!="object")return e;let t=structuredClone(e);t.source="mfg_bundle_live",i.dfm_summary&&(t.dfm_summary={...t.dfm_summary,...i.dfm_summary});let n=i.assembly_steps||i.assembly?.steps||i.steps;Array.isArray(n)&&n.length>=5&&(t.assembly_steps=n.map((l,c)=>{let h=e.assembly_steps[Math.min(c,e.assembly_steps.length-1)],u=h.layers;if(l.explode_map&&typeof l.explode_map=="object"){let d=l.explode_map,f=p=>Bt(1-He(d[p],0),0,1);u={chassis:f("chassis"),susp:f("suspension"),wheels:f("wheels"),powertrain:f("powertrain"),aero:f("aero"),canopy:f("canopy"),body:f("body")}}else l.layers&&(u=l.layers);return{step:He(l.step,c+1),title:l.title_zh||l.title||h.title,parts:Array.isArray(l.parts)?l.parts:Array.isArray(l.part_groups)?l.part_groups:h.parts,torque_or_clearance:l.torque_or_clearance||h.torque_or_clearance||"",clearance:l.description||l.clearance_zh||h.clearance,layers:u,explode:typeof l.explode=="number"?l.explode:0}}));let s=i.print_parts||i.print_jobs;Array.isArray(s)&&s.length>0&&(t.print_jobs=s.map(l=>{let c=l.id||l.part_id||l.name,h=e.print_jobs.find(f=>f.id===c)||e.print_jobs[0],u=l.preview_layers||l.slice_layers||null,d=He(l.z_max_mm??(Array.isArray(l.bbox_mm)?l.bbox_mm[2]:void 0),h?.z_max_mm||50);return{id:c,name:l.name||h?.name||c,material:l.material||h?.material||"ASA",layers:He(l.layers_total??l.layer_count,u?.length||h?.layers||100),z_max_mm:d,filament_g:He(l.filament_g,h?.filament_g||50),print_time:typeof l.print_time_min=="number"?u1(l.print_time_min):l.print_time||h?.print_time||"3h",bounds_mm:l.gcode_bounds_mm||l.bounds_mm||h?.bounds_mm,shape:h?.shape||"nose",slice_layers:u}}));let r=i.cnc_jobs||i.cnc_toolpaths;Array.isArray(r)&&r.length>0&&(t.cnc_jobs=r.map(l=>{let c=l.id||l.job_id||l.name,h=e.cnc_jobs.find(u=>u.id===c)||e.cnc_jobs[0];return{id:c,name:l.name||h?.name||c,material:l.material||h?.material||"3K Carbon Fiber",tool:typeof l.tool=="string"?`${l.tool}${l.spindle_rpm?` \xB7 ${l.spindle_rpm} RPM`:""}${l.feed_mm_min?` \xB7 F${l.feed_mm_min}`:""}`:h?.tool||"\xD82.0mm Carbide",stock_mm:l.stock_mm||h?.stock_mm||[425,160,2.5],part_mm:l.part_extents_mm||l.part_mm||h?.part_mm||[412,148,2.5],cycle_time_min:He(l.cycle_time_min,h?.cycle_time_min||35),cutting_length_mm:He(l.cutting_length_mm,h?.cutting_length_mm||0),gcode_lines:He(l.gcode_lines,h?.gcode_lines||0),g17_warning:l.g17_warning||h?.g17_warning,toolpaths:l.toolpath_segments||l.toolpaths||null}}));let o=Array.isArray(i.bom)?i.bom:i.bom?.items||null;if(Array.isArray(o)&&o.length>0){t.bom=o.filter(p=>String(p.id||p.part_number||"").toUpperCase()!=="TOTAL").map(p=>({pn:p.id||p.part_number||p.pn||"",cat:f1(p.category||p.subsystem),name:p.name||p.description||"",mat:p.spec||p.material||p.mat||"",qty:He(p.qty,1),mass_g:He(p.total_mass_g??p.mass_g,0),cost_usd:He(p.est_usd??p.cost_usd,0)}));let l=t.bom.filter(p=>p.cat==="3D\u6253\u5370\u6C14\u52A8\u4EF6").reduce((p,g)=>p+g.mass_g,0),c=t.bom.filter(p=>p.cat==="CNC\u78B3\u677F").reduce((p,g)=>p+g.mass_g,0),h=t.bom.filter(p=>p.cat!=="3D\u6253\u5370\u6C14\u52A8\u4EF6"&&p.cat!=="CNC\u78B3\u677F").reduce((p,g)=>p+g.mass_g,0),u=i.dfm_summary?.rtr_mass_g??l+c+h,d=i.dfm_summary?.bom_total_usd??t.bom.reduce((p,g)=>p+g.cost_usd,0),f=i.dfm_summary?.total_filament_g??1503.16;t.dfm_summary.net_shell_g=+l.toFixed(1),t.dfm_summary.support_g=+Math.max(0,f-l).toFixed(1),t.dfm_summary.cnc_cf_g=+c.toFixed(1),t.dfm_summary.hardware_elec_g=+h.toFixed(1),t.bom_totals={items:t.bom.length,mass_g:+u.toFixed(1),cost_usd:+d.toFixed(2)}}let a=i.downloads;return Array.isArray(a)&&a.length>0&&(t.downloads=a.map((l,c)=>{let h=e.downloads.find(p=>(l.file||"").endsWith(p.file.split("/").pop()))||e.downloads[c]||{},u=(l.file||h.file||"").split("/").pop(),d=`./downloads/${u}`,f=u.split(".").pop().toUpperCase();return{id:l.id||h.id||`dl_${c}`,name:l.label||l.name||h.name||u,file:d,badge:h.badge||f,size_label:l.size_kb?d1(l.size_kb):l.size_bytes?h1(l.size_bytes):h.size_label||"",contents:l.contents||""}})),t}async function tp(){let i=Qf(),e=ep();async function t(r){try{let o=await fetch(r,{cache:"no-cache"});if(!o.ok)return null;let a=await o.json();if(a&&typeof a=="object")return a}catch{}return null}let[n,s]=await Promise.all([t(`./data/sim_bundle.json?v=${Jf}`),t(`./data/mfg_bundle.json?v=${Jf}`)]);return{sim:Vh(n,i),mfg:Gh(s,e)}}function jl(i,e,t=null){let n=t||Fo(),s=Bt(He(n.WING_SPAN_MM,1892),1600,2100),r=Bt(He(n.WING_AOA_DEG,11),4,18),o=Bt(He(n.SPLITTER_EXT_MM,280),180,420),a=Bt(He(n.LCA_WEB_HEIGHT_MM,43),25,55),l=Bt(He(n.ROTOR_DIAMETER_MM,428),380,450),c=Bt(He(n.RC_SHELL_WALL_MM,2.2),1.2,3.2),h=Bt(He(e.speed_kmh,250),0,320),u=Bt(He(e.drs_pct,0)/100,0,1),d=Bt(He(e.lat_g,0),0,2.5),f=Bt(He(e.impact_g,2.5),1,6.5),p=Bt(Math.round(He(e.brake_stop,5)),1,5),g=Bt(He(e.brake_entry_kmh,250),180,310),_=Kl(i.aero.sweep,"speed_kmh",Bt(h,120,300),["closed_downforce_N","closed_drag_N","closed_front_N","closed_rear_N","closed_cd","closed_cl","open_downforce_N","open_drag_N","open_front_N","open_rear_N","open_cd","open_cl"]),m=h<120?(h/120)**2:1,w=Rn(_.closed_front_N,_.open_front_N,u)*m,y=Rn(_.closed_rear_N,_.open_rear_N,u)*m,x=Rn(_.closed_drag_N,_.open_drag_N,u)*m,T=Rn(_.closed_cd,_.open_cd,u),v=Rn(_.closed_cl,_.open_cl,u),E=s/1892,C=r-11,S=(C>=0?.042*C-.0018*Math.max(0,C-4)**2:.042*C)*(1-.55*u),M=(.036*C+.0015*Math.max(0,C)**2)*(1-.58*u),F=.48+.52*(E*(1+.1*(E-1))*(1+S)),z=(o-280)/280,N=1+.22*z,B=1+.24*(E*(1-.06*(E-1))*(1+M)-1)+.04*z,O=Math.max(0,w*N),q=Math.max(0,y*F),V=O+q,ie=Math.max(1,x*B),ae=Math.max(1,w+y),re=v*(V/ae),de=T*B,pe=ie*(h/3.6)/1e3,Me=re/Math.max(.01,de),_e=V>1?O/V*100:Rn(44.66,49.73,u),X=Kl(i.cornering.sweep,"lat_g",d,["roll_deg","outer_camber_deg","min_inner_load_N"]),j=d>2||X.roll_deg>2.2,ue=Kl(i.fea.sweep,"impact_g",f,["max_vm_MPa","max_disp_mm","safety_factor"]),me=43/a,ge=ue.max_vm_MPa*me*me,Re=ue.max_disp_mm*me*me*me,Ve=i.fea.yield_mpa/Math.max(1,ge),L=Ve<2,ne=i.thermal.speed_sweep,J=Kl(ne,"entry_kmh",Bt(g,180,310),["peak_surface_C","peak_core_C","peak_fluid_C"]),Q=i.thermal.stop_peaks_c||[360.9,489.3,590.7,673.2,741.74],K=30,le=(Q[Bt(p-1,0,Q.length-1)]-K)/Math.max(1,Q[Q.length-1]-K),ce=((l*.5)**2-121**2)/(214**2-121**2),ee=Math.pow(Bt(ce,.5,1.5),-.42),we=K+(J.peak_surface_C-K)*le*ee,ve=K+(J.peak_core_C-K)*le*ee,A=K+(J.peak_fluid_C-K)*(.35+.65*le)*Math.pow(ee,.65),b=we>950||A>240,G=+(1280+((E-1)*5.8+z*4.2+(a/43-1)*18+(ce-1)*24.8)).toFixed(1),$=.28+.72*(c/2.2),W=(E-1)*51.1,Se=z*26.9,he=(a/43-1)*18,ye=+(732.9*$+W+Se+he).toFixed(1),Te=770.3,fe=+(ye+Te).toFixed(1),be=+(ye+211.3+1526.4).toFixed(1),Ue=c>=1.5;return{aero:{speed_kmh:Math.round(h),drs_pct:Math.round(u*100),downforce_total_N:Math.round(V),downforce_kN:+(V/1e3).toFixed(2),downforce_front_N:Math.round(O),downforce_rear_N:Math.round(q),drag_N:Math.round(ie),cd:+de.toFixed(3),cl:+re.toFixed(3),ld_ratio:+Me.toFixed(3),aero_power_kW:+pe.toFixed(1),front_balance_pct:+_e.toFixed(2)},cornering:{lat_g:+d.toFixed(2),roll_deg:+X.roll_deg.toFixed(2),outer_camber_deg:+X.outer_camber_deg.toFixed(2),min_inner_load_N:Math.round(X.min_inner_load_N),ssf:i.cornering.ssf,alert:j},fea:{impact_g:+f.toFixed(2),web_height_mm:+a.toFixed(1),max_vm_MPa:+ge.toFixed(1),max_disp_mm:+Re.toFixed(3),safety_factor:+Ve.toFixed(2),yield_mpa:i.fea.yield_mpa,alert:L,margin_warn:!L&&(Ve<2.5||a<30.8)},thermal:{brake_stop:p,brake_entry_kmh:Math.round(g),rotor_diameter_mm:Math.round(l),rotor_mass_ratio:+ce.toFixed(3),T_surface_C:+we.toFixed(1),T_core_C:+ve.toFixed(1),T_fluid_C:+A.toFixed(1),alert:b},parametric_summary:{full_scale_mass_kg:G,rc_net_shell_g:ye,rc_support_g:Te,rc_filament_g:fe,rc_rtr_mass_g:be,dfm_wall_mm:+c.toFixed(1),dfm_wall_status:Ue?"PASS":"WARN",dfm_wall_pass:Ue}}}var k=i=>document.getElementById(i),Lr=new eo,tn=new Vl({antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});tn.localClippingEnabled=!0;tn.toneMapping=tl;tn.toneMappingExposure=.88;document.body.prepend(tn.domElement);var dn=new Zt(26,window.innerWidth/Math.max(1,window.innerHeight),.04,180),ht=new Wl(dn,tn.domElement);ht.enablePan=!0;ht.enableDamping=!0;ht.dampingFactor=.11;ht.rotateSpeed=.72;ht.zoomSpeed=.88;ht.minDistance=1.6;ht.maxDistance=16;ht.minPolarAngle=.08;ht.maxPolarAngle=Math.PI*.485;var up=Of(tn,Lr);Lr.background=new Ke(857369);var Sn=nt(Lr,"KESTREL_K1_DIGITAL_TWIN"),Xh=nt(Sn,"ChassisSprungPivot"),Pi=nt(Xh,"ChassisSprungInner"),Fs=nt(Pi,"CoachworkGroup");Fs.position.y=Xe.body_datum_lift_m;var Xn=Tf(),nc=zf(Xn),No=nt(Fs,"Layer_OuterSkin"),qh=nt(Fs,"Layer_Glazing"),Uo=nt(Fs,"Layer_FrontAero"),Ir=nt(Fs,"Layer_RearAero");Pf(No,Xn);Df(No,Xn);If(qh,Xn);Lf(Uo,Xn);kf(Ir,{...Xn,top:Cf,rearX:Ef});Vf(No,Xn);var dp=[],Oo=new _t;Oo.name="Parametric_FrontSplitter_Anchor";Oo.position.set(1.898,0,0);Uo.add(Oo);var fp=[];Uo.traverse(i=>{if(!i.isMesh)return;let e=i.name.toLowerCase();!e.includes("splitter")&&!e.includes("strake")?dp.push(i):e.includes("inlet floor")||fp.push(i)});for(let i of fp)Oo.add(i),i.position.x-=1.898;var p1=Gf(Pi,Xn,nc),np=Hf(Pi,Xn,nc),$h=Wf(Pi,nc),Yh=Xf(Fs,Xn,nc),ip=Ir.getObjectByName("K1 \u2022 Wing incidence pivot Z"),sp=Ir.getObjectByName("Inverted aerofoil and end fences");Ir.traverse(i=>{i.isMesh&&(i.name.includes("Pressure and suction")||i.name.includes("Gurney")||i.name.includes("DRS"))&&(i.userData.interactivePart="drs_flap")});var pp=nt(Pi,"Layer_Wheels"),mp=new _t;Uf(mp);var jh={},Jh=[];for(let i of bn){let e=nt(pp,`WheelKnucklePivot_${i}`),t=mp.getObjectByName(`Wheel_${i}`);t.position.set(0,0,0),t.traverse(s=>{s.isMesh&&(s.userData.interactivePart=`wheel_${i.toLowerCase()}`,s.name.startsWith("CCM drilled rotor")&&Jh.push(s))}),e.add(t);let n=t.getObjectByName(`WheelSpin_${i}`);jh[i]={pivot:e,origWheel:t,spinNode:n}}var m1=qf(Pi,Sn),_p=$f(Fs),gp=Yf(jh),xp=Zf($h,Pi),Zh=Kf(Lr,Sn),yp=jf(Lr);for(let i of gp.rotorOverlays)Jh.push(i.grp);var Ri=nt(Pi,"IK_Drag_Handles");Ri.visible=!1;var vp=[];function ss(i,e,t,n,s,r=[0,0,0]){let o=new sn({color:n,transparent:!0,opacity:.88,side:Ft,depthTest:!1}),a=new Be(new Qn(t*.78,t,32),o);return a.name=i,a.position.set(...s),a.rotation.set(...r),a.renderOrder=19,a.userData.interactivePart=e,a.userData.isIkHandle=!0,Ri.add(a),vp.push({mesh:a,partKey:e,basePos:[...s]}),a}ss("IK_Handle_FL","wheel_fl",.2,1029531,[1.46,.368,-1.06]);ss("IK_Handle_FR","wheel_fr",.2,1029531,[1.46,.368,1.06]);ss("IK_Handle_RL","wheel_rl",.2,1029531,[-1.46,.368,-1.08]);ss("IK_Handle_RR","wheel_rr",.2,1029531,[-1.46,.368,1.08]);ss("IK_Handle_DRS","drs_flap",.14,16096779,[-2.46,1.46,0],[0,Math.PI/2,0]);ss("IK_Handle_DoorL","door_l",.13,2278750,[.18,.62,-1.04]);ss("IK_Handle_DoorR","door_r",.13,2278750,[.18,.62,1.04]);ss("IK_Handle_Decklid","decklid",.13,3718648,[-1.36,1.06,0],[Math.PI/2,0,0]);var _1=[{id:"drs_flap",label:"\u4E3B\u52A8 DRS \u5C3E\u7FFC\u4E0A\u7FFC\u7247",meshName:"DRS Active Upper Flap",mat:"PETG-CF / \u78B3\u7EA4\u7EF4",cam:"rear",internal:!1},{id:"main_wing",label:"\u4E3B\u5C3E\u7FFC\u7FFC\u578B\u8499\u76AE",meshName:"Pressure and suction skins",mat:"\u9884\u6D78\u78B3\u7EA4\u590D\u6750",cam:"rear",internal:!1},{id:"splitter",label:"\u524D\u6C14\u52A8\u78B3\u7EA4\u7EF4\u5206\u6D41\u94F2",meshName:"Splitter \u2022 twill",mat:"3K \u659C\u7EB9\u78B3\u7EA4\u7EF4",cam:"front",internal:!1},{id:"diffuser",label:"12.5\xB0 \u540E\u6587\u4E18\u91CC\u6269\u6563\u5668",meshName:"Ramp",mat:"\u78B3\u7EA4\u7EF4\u590D\u6750",cam:"rear",internal:!1},{id:"lca_fl",label:"\u5DE6\u524D 7075-T6 \u4E0B\u6446\u81C2",meshName:"LCA_FrontArm_FL",mat:"7075-T6 \u822A\u7A7A\u94DD",cam:"suspension",internal:!0},{id:"lca_fr",label:"\u53F3\u524D 7075-T6 \u4E0B\u6446\u81C2",meshName:"LCA_FrontArm_FR",mat:"7075-T6 \u822A\u7A7A\u94DD",cam:"suspension",internal:!0},{id:"rotor_fl",label:"\u5DE6\u524D \xD8428 \u78B3\u9676\u94BB\u5B54\u5236\u52A8\u76D8",meshName:"CCM drilled rotor FL",mat:"C/SiC \u78B3\u9676",cam:"wheel",internal:!1},{id:"wheel_fl",label:"\u5DE6\u524D 7 \u8F90\u953B\u9020\u7ADE\u8D5B\u8F6E\u6BC2",meshName:"Split seven forging FL",mat:"\u953B\u9020\u9541\u94DD\u5408\u91D1",cam:"wheel",internal:!1},{id:"v16_block",label:"V16 \u56DB\u6DA1\u8F6E\u53D1\u52A8\u673A\u7F38\u4F53",meshName:"V16 Billet Engine Block",mat:"\u7802\u94F8\u94DD\u5408\u91D1",cam:"chassis",internal:!0},{id:"transaxle",label:"7 \u901F\u5E8F\u5217\u5F0F\u7EB5\u7F6E\u53D8\u901F\u7BB1",meshName:"7-Speed Sequential Transaxle",mat:"\u78B3\u7EA4\u7EF4\u58F3\u4F53",cam:"chassis",internal:!0},{id:"monocoque",label:"\u78B3\u7EA4\u7EF4\u5355\u4F53\u58F3\u751F\u5B58\u8231\u5E95\u677F",meshName:"Monocoque Survival Cell Floor",mat:"\u70ED\u538B\u7F50\u78B3\u7EA4\u7EF4",cam:"chassis",internal:!0},{id:"steer_rack",label:"\u524D Ackermann \u8F6C\u5411\u9F7F\u6761\u58F3\u4F53",meshName:"Steering Rack Billet Housing",mat:"\u9633\u6781\u6C27\u5316 7075",cam:"suspension",internal:!0},{id:"steer_wheel",label:"GT3 \u78B3\u7EA4\u7EF4\u7ADE\u8D5B\u65B9\u5411\u76D8",meshName:"Steering Center Plate",mat:"\u78B3\u7EA4\u7EF4 / Alcantara",cam:"chassis",internal:!0},{id:"roll_hoop",label:"FIA \u949B\u5408\u91D1\u4E3B\u9632\u6EDA\u67B6",meshName:"FIA Titanium Roll Hoop",mat:"Ti-6Al-4V \u949B\u5408\u91D1",cam:"chassis",internal:!0}],ni=null,Ji=null,rp=new Hn,Rr=new D;function Ql(){let i=k("leader-line"),e=k("leader-dot");i&&i.setAttribute("opacity","0"),e&&e.setAttribute("opacity","0")}function bp(){if(!Ji||R.clean_mode||R.mfg_preview.mode!=="off"){Ql();return}let i=k("part-badge"),e=k("leader-line"),t=k("leader-dot");if(!i||!e||!t||!i.classList.contains("show")){Ql();return}if(Ji.updateWorldMatrix(!0,!1),Ji.geometry.boundingBox||Ji.geometry.computeBoundingBox(),rp.copy(Ji.geometry.boundingBox).applyMatrix4(Ji.matrixWorld),rp.getCenter(Rr),Rr.project(dn),Rr.z<-1||Rr.z>1){Ql();return}let n=(Rr.x*.5+.5)*window.innerWidth,s=(-Rr.y*.5+.5)*window.innerHeight,r=i.getBoundingClientRect(),o=r.right,a=r.top+r.height*.5;e.setAttribute("x1",o.toFixed(1)),e.setAttribute("y1",a.toFixed(1)),e.setAttribute("x2",n.toFixed(1)),e.setAttribute("y2",s.toFixed(1)),e.setAttribute("opacity","0.88"),t.setAttribute("cx",n.toFixed(1)),t.setAttribute("cy",s.toFixed(1)),t.setAttribute("opacity","0.95")}function Ns(){ni&&ni.parent&&(ni.parent.remove(ni),ni.geometry.dispose(),ni.material.dispose()),ni=null,Ji=null,R.selected_part_id=null,k("part-badge").classList.remove("show"),Ql(),document.querySelectorAll(".part-row.selected").forEach(i=>i.classList.remove("selected"))}function Qh(i,e=null){if(Ns(),!i||!i.isMesh||!i.geometry)return;Ji=i,R.selected_part_id=i.name||"Engineering Component";let t=new Mi(i.geometry,28),n=new jt({color:1029531,transparent:!0,opacity:.96,depthTest:!1});ni=new gn(t,n),ni.name="__selection_edge_rim__",ni.renderOrder=20,i.add(ni),k("pb-name").textContent=e||i.name||"Engineering Component",k("pb-mat").textContent=i.material?.name||"Composite / Billet Alloy";let s=i.userData.interactivePart;k("pb-hint").textContent=s?`\u53EF\u4EA4\u4E92\u90E8\u4EF6 (${s}) \xB7 \u5207\u6362\u201C\u96F6\u4EF6\u62D6\u62FD\u201D\u53EF\u76F4\u63A5\u62D6\u63A7`:"VQA-02 \u9752\u7EFF\u8F6E\u5ED3\u63CF\u8FB9 \xB7 \u5B8C\u6574\u4FDD\u7559\u539F\u59CB PBR \u6750\u8D28",k("part-badge").classList.add("show"),document.querySelectorAll(".part-row").forEach(r=>{r.classList.toggle("selected",r.dataset.meshName===i.name)}),bp(),Rt("user_ui")}function g1(){return{revision:1,updated_by:"init",active_tab:"control",clean_mode:!1,interaction_mode:"orbit",show_telemetry_overlay:!0,overlays:{aero:!1,thermal:!1,fea:!1,skeleton:!1},layers:{glass:!0,aero:!0,powertrain:!0,susp:!0,wheels:!0},paint_index:0,skin_peeled:!1,exploded_ratio:0,section_plane:{axis:"off",pos:0,flip:1},steer_center_deg:0,manual_bump_mm:{FL:0,FR:0,RL:0,RR:0},pitch_deg:0,roll_deg:0,heave_mm:0,lateral_g:0,longitudinal_g:0,drs_pct:0,door_open_deg:0,decklid_open_deg:0,bonnet_open_deg:0,speed_kmh:250,brake_heat_override:0,whole_body_transform:{x:0,y:0,z:0,yaw_deg:0,pitch_deg:0,roll_deg:0},selected_part_id:null,parametric:Fo(),sim:{speed_kmh:250,drs_pct:0,lat_g:0,impact_g:2.5,brake_stop:5,brake_entry_kmh:250},sim_playback:{playing:!1,scenario:"kerb",tRatio:0},assembly:{active:!1,step:10,playing:!1,timer:0,curWeights:{chassis:1,susp:1,wheels:1,powertrain:1,aero:1,canopy:1,body:1},targetWeights:{chassis:1,susp:1,wheels:1,powertrain:1,aero:1,canopy:1,body:1}},mfg_preview:{mode:"off",print_job_id:"body_front_nose",print_layer_ratio:.65,cnc_job_id:"cf_main_chassis",cnc_ratio:.35},bom_filter:{cat:"\u5168\u90E8",q:""},part_filter:"",solver_aero:null,solver_fea:null,solver_thermal:null,solver_dynamics:null,solver_status:{aero:"calibrated_fallback",fea:"calibrated_fallback",thermal:"calibrated_fallback",dynamics:"calibrated_fallback"}}}var R=g1(),wn=Vh(null),zt=Gh(null),Ct=jl(wn,R.sim,R.parametric),Mp=Yl(R),ic={status:"Ready"},hi=null,Pr=null,Hh=null,on=!0;function ko(i){return{steer_center_deg:i.steer_center_deg,pitch_deg:i.pitch_deg,roll_deg:i.roll_deg,heave_mm:i.heave_mm,lateral_g:i.lateral_g,longitudinal_g:i.longitudinal_g,drs_pct:i.drs_pct,door_open_deg:i.door_open_deg,decklid_open_deg:i.decklid_open_deg,bonnet_open_deg:i.bonnet_open_deg,speed_kmh:i.speed_kmh,exploded_ratio:i.exploded_ratio,brake_heat_override:i.brake_heat_override,manual_bump_mm:{...i.manual_bump_mm},whole_body_transform:{...i.whole_body_transform}}}var es=ko(R);function rs(){hi=null,Object.assign(es,ko(R))}function Rt(i="api"){R.revision++,R.updated_by=i,on=!0}function eu(i){let e=k("nl-toast"),t=k("nl-status");!e||!t||(t.textContent=i,e.classList.remove("hidden","dimmed"),Hh&&clearTimeout(Hh),Hh=setTimeout(()=>{e.classList.add("dimmed")},4800))}var op={hero:[.84,.24,7.6,-.05,.54,0,27],front:[Math.PI/2,.16,6.2,0,.56,0,25],side:[0,.1,8.8,-.05,.56,0,24],rear:[-Math.PI/2-.34,.22,6.4,-.45,.68,0,26],top:[0,1.48,9.2,-.08,.55,0,25],suspension:[.46,.22,2.35,1.44,.42,.62,28],wheel:[.34,.14,2.55,1.46,.39,.86,26],chassis:[.72,.56,5.9,-.1,.48,0,27],mfg_print:[.62,.62,5.1,0,.42,0,30],mfg_cnc:[.18,.88,5.6,0,.12,0,30]},tu=27;function nu(i){tu=i;let e=Math.max(.45,window.innerWidth/Math.max(1,window.innerHeight)),t=e<1?Math.min(1.85,1.18/e):Math.max(1,1.5/e);dn.fov=te(2*Math.atan(Math.tan(i*Math.PI/360)*t)*180/Math.PI,20,62),dn.updateProjectionMatrix()}function iu(){ht.target.y=te(ht.target.y,.12,2.2),ht.target.x=te(ht.target.x,-3.2,3.2),ht.target.z=te(ht.target.z,-2.5,2.5),dn.position.y<.14&&(dn.position.y=.14)}function Wn(i,e=!1){let t=op[i]||op.hero,[n,s,r,o,a,l,c=26]=t,h=new D(o,Math.max(.12,a),l),u=te(r,ht.minDistance,ht.maxDistance),d=te(Math.PI/2-s,ht.minPolarAngle,ht.maxPolarAngle);if(document.querySelectorAll("[data-cam]").forEach(f=>f.classList.toggle("active",f.dataset.cam===i)),e)Pr=null,ht.target.copy(h),nu(c),dn.position.setFromSphericalCoords(u,d,n).add(h),iu(),ht.update(),on=!0;else{let f=ht.getAzimuthalAngle(),p=Math.atan2(Math.sin(n-f),Math.cos(n-f));Pr={start:performance.now(),dur:600,a0:f,diff:p,pol0:ht.getPolarAngle(),pol1:d,r0:ht.getDistance(),r1:u,t0:ht.target.clone(),t1:h,f0:tu,f1:c},on=!0}}var ap=[9177638,1190030,11119537,2302760,10215205],x1=[.61,.58,.77,.65,.38];function su(i){let e=te(Math.round(i),0,ap.length-1);R.paint_index=e,Xn.paint.color.setHex(ap[e]),Xn.paint.metalness=x1[e],document.querySelectorAll(".paint-dot").forEach(t=>t.setAttribute("aria-pressed",String(+t.dataset.paint===e))),on=!0}var Sp={x:{min:-2.6,max:2.4,def:.25,label:"X"},y:{min:0,max:1.4,def:.72,label:"Y"},z:{min:-1.2,max:1.2,def:0,label:"Z"}};function ns(i="off",e=void 0,t=void 0){let n=["off","x","y","z"].includes(String(i).toLowerCase())?String(i).toLowerCase():"off";if(n!=="off"&&R.mfg_preview.mode!=="off"&&fn("off"),R.section_plane.axis=n,t!==void 0&&(R.section_plane.flip=t>=0?1:-1),n==="off")R.section_plane.pos=0;else{let s=Sp[n],r=typeof e=="number"&&Number.isFinite(e)?e:s.def;R.section_plane.pos=+te(r,s.min,s.max).toFixed(3)}return Zh.apply(R.section_plane.axis,R.section_plane.pos,R.section_plane.flip),y1(),Rt("user_ui"),on=!0,{...R.section_plane}}function y1(){let{axis:i,pos:e}=R.section_plane,t=i!=="off",n=k("btn-mode-section");n&&(n.classList.toggle("active",t),n.setAttribute("aria-pressed",String(t)));let s=k("dock-section-bar");s&&s.classList.toggle("hidden",!t),document.querySelectorAll("[data-clip]").forEach(a=>{let l=a.dataset.clip===i;a.classList.toggle("active",l),a.setAttribute("aria-pressed",String(l))});let r=k("sl-clip-pos"),o=k("val-clip-pos");if(t&&r&&o){let a=Sp[i];r.min=String(a.min),r.max=String(a.max),r.value=String(e),o.textContent=`${a.label} ${e>=0?"+":""}${e.toFixed(2)} m`}}function ru(i){k("drawer").classList.toggle("collapsed",!i),document.body.classList.toggle("drawer-collapsed",!i);let t=k("btn-drawer");t.setAttribute("aria-pressed",String(i)),t.classList.toggle("active",i)}function wp(i){let e=["control","parametric","sim","mfg"].includes(i)?i:"control";R.active_tab=e,document.querySelectorAll("[data-workspace]").forEach(t=>{let n=t.dataset.workspace===e;t.classList.toggle("active",n),t.setAttribute("aria-selected",String(n))});for(let t of["control","parametric","sim","mfg"])k("panel-"+t).classList.toggle("hidden",t!==e);return ru(!0),e!=="mfg"&&R.mfg_preview.mode!=="off"&&fn("off"),e==="sim"&&Bo(),Rt("user_ui"),e}function Tp(i){return R.clean_mode=!!i,document.body.classList.toggle("clean-mode",R.clean_mode),R.clean_mode&&(Ns(),R.mfg_preview.mode!=="off"&&fn("off")),on=!0,R.clean_mode}function v1(){let i=k("param-sliders-container");if(i){i.innerHTML="";for(let e of Cr){let t=document.createElement("div");t.className="param-item",t.id=`param-item-${e.key}`;let n=document.createElement("div");n.className="param-top";let s=document.createElement("span");s.className="param-name",s.textContent=e.label;let r=document.createElement("span");r.className="param-val ce-num",r.id=`val-param-${e.key}`,r.textContent=Ap(e,R.parametric[e.key]),n.append(s,r);let o=document.createElement("div");o.className="param-cad-ref ce-num",o.textContent=e.cadRef;let a=document.createElement("input");a.type="range",a.id=`sl-param-${e.key}`,a.min=String(e.min),a.max=String(e.max),a.step=String(e.step),a.value=String(R.parametric[e.key]),a.setAttribute("aria-label",e.label),a.addEventListener("input",h=>{Ep(e.key,+h.target.value)});let l=document.createElement("div");l.className="param-range-meta ce-num",l.innerHTML=`<span>${e.min} ${e.unit}</span><span>\u9ED8\u8BA4 ${e.defaultVal} ${e.unit}</span><span>${e.max} ${e.unit}</span>`;let c=document.createElement("div");c.className="param-desc",c.textContent=e.desc,t.append(n,o,a,l,c),i.appendChild(t)}}}function Ap(i,e){let t=i.step<1?1:0;return`${Number(e).toFixed(t)} ${i.unit}`}function Ep(i,e){let t=Cr.find(s=>s.key===i||s.key.toLowerCase()===String(i).toLowerCase());if(!t)return null;let n=Number(e);return Number.isFinite(n)?(R.parametric[t.key]=+te(n,t.min,t.max).toFixed(t.step<1?1:0),R.mfg_preview.mode!=="off"&&fn("off"),Rt("parametric_cad"),Tt(0),ou()):null}function ou(){return{dims:{...R.parametric},summary:Ct?.parametric_summary||null,aero:Ct?.aero||null,fea:Ct?.fea||null,thermal:Ct?.thermal||null}}function Cp(){return R.parametric=Fo(),Rt("parametric_cad"),Tt(0),eu("\u53C2\u6570\u5316\u5C3A\u5BF8\u5DF2\u6062\u590D\u9ED8\u8BA4\u51FA\u5382\u6807\u5B9A\u503C"),ou()}function b1(){let i=R.parametric,e=i.WING_SPAN_MM/1892;sp&&(sp.scale.z=e),Yh.drsFlapPivot&&(Yh.drsFlapPivot.scale.z=e),ip&&(ip.rotation.z=-(i.WING_AOA_DEG-11)*Lt);let t=1+(i.SPLITTER_EXT_MM-280)/481;Oo.scale.x=te(t,.72,1.38);let n=i.ROTOR_DIAMETER_MM/428;for(let s of Jh)s.scale.set(n,n,1)}function Rp(){let i=k("part-catalog-list");if(!i)return;let e=R.part_filter.trim().toLowerCase(),t=_1.filter(n=>!e||`${n.label} ${n.meshName} ${n.mat}`.toLowerCase().includes(e));k("part-count-badge").textContent=`${t.length} \u603B\u6210`,i.innerHTML="";for(let n of t){let s=document.createElement("button");s.type="button",s.className="part-row"+(R.selected_part_id===n.meshName?" selected":""),s.dataset.meshName=n.meshName;let r=document.createElement("span");r.textContent=n.label;let o=document.createElement("span");o.className="part-row-mat ce-num",o.textContent=n.mat,s.append(r,o),s.addEventListener("click",()=>{R.mfg_preview.mode!=="off"&&fn("off"),n.internal&&!R.skin_peeled&&(R.skin_peeled=!0,Tt(0));let a=Sn.getObjectByName(n.meshName);a&&a.isMesh&&(Qh(a,n.label),n.cam&&Wn(n.cam))}),i.appendChild(s)}}function Us(i,e){let t=Number(e);if(!Number.isFinite(t))return Ct;let n=String(i).toLowerCase();if(n==="speed_kmh"||n==="speed")R.sim.speed_kmh=te(t,120,300),R.speed_kmh=R.sim.speed_kmh;else if(n==="drs"||n==="drs_pct"){let s=t>0&&t<=1?t*100:t;R.sim.drs_pct=te(s,0,100),R.drs_pct=R.sim.drs_pct}else if(n==="lat_g"||n==="cornering_g"){R.sim.lat_g=te(t,0,2.2),R.lateral_g=R.sim.lat_g;let s=jl(wn,R.sim,R.parametric);R.roll_deg=te(s.cornering.roll_deg,-Xe.limits.roll_max_deg,Xe.limits.roll_max_deg)}else n==="impact_g"?R.sim.impact_g=te(t,1,6.5):n==="brake_stop"||n==="stop"?(R.sim.brake_stop=te(Math.round(t),1,5),R.brake_heat_override=te(R.sim.brake_stop/5,.25,1)):(n==="brake_entry_kmh"||n==="entry_kmh")&&(R.sim.brake_entry_kmh=te(t,180,310),R.brake_heat_override=te((R.sim.brake_entry_kmh-140)/150,.3,1));return Rt("sim_param"),Tt(0),Ct}function sc(i="play",e=void 0){e&&["kerb","thermal","aero"].includes(e)&&(R.sim_playback.scenario=e,k("sim-scenario-sel").value=e);let t=R.sim_playback.scenario;return i==="play"?(R.mfg_preview.mode!=="off"&&fn("off"),R.sim_playback.playing=!0,t==="thermal"?(R.overlays.thermal=!0,Wn("wheel")):t==="aero"?(R.overlays.aero=!0,Wn("rear")):(R.overlays.skeleton=!0,Wn("suspension"))):i==="pause"?R.sim_playback.playing=!1:i==="reset"&&(R.sim_playback.playing=!1,R.sim_playback.tRatio=0,R.manual_bump_mm={FL:0,FR:0,RL:0,RR:0},R.roll_deg=0,R.lateral_g=0,R.sim.lat_g=0,Tt(0)),Pp(),Bo(),on=!0,{...R.sim_playback}}function Pp(){k("btn-sim-play").classList.toggle("active",R.sim_playback.playing),k("btn-sim-play").textContent=R.sim_playback.playing?"\u25CF \u56DE\u653E\u4E2D\u2026":"\u25B6 \u64AD\u653E\u56DE\u653E"}function M1(i){if(!R.sim_playback.playing||!wn)return!1;let e=R.sim_playback.scenario,t=e==="kerb"?.28:e==="thermal"?.12:.16;R.sim_playback.tRatio=(R.sim_playback.tRatio+i*t)%1;let n=R.sim_playback.tRatio;if(e==="kerb"){let s=wn.timeseries.kerb,r=te(Math.floor(n*(s.time_s.length-1)),0,s.time_s.length-1),o=Xe.limits;R.manual_bump_mm.FR=te((s.primary[r]||0)*.72,o.bump_manual_min_mm,o.bump_manual_max_mm),R.manual_bump_mm.RR=te((s.secondary[r]||0)*.72,o.bump_manual_min_mm,o.bump_manual_max_mm),R.manual_bump_mm.FL=te((s.FL_mm?.[r]||0)*.72,o.bump_manual_min_mm,o.bump_manual_max_mm),R.manual_bump_mm.RL=te((s.RL_mm?.[r]||0)*.72,o.bump_manual_min_mm,o.bump_manual_max_mm),R.roll_deg=te(s.roll_deg?.[r]||0,-o.roll_max_deg,o.roll_max_deg),k("spark-readout").textContent=`t=${s.time_s[r].toFixed(2)}s \xB7 FR ${(s.primary[r]||0).toFixed(1)}mm`}else if(e==="thermal"){let s=wn.timeseries.thermal,r=te(Math.floor(n*(s.time_s.length-1)),0,s.time_s.length-1),o=s.primary[r]||35;R.sim.brake_stop=te(Math.ceil(n*5),1,5),R.brake_heat_override=te((o-35)/720,.1,1),R.pitch_deg=n*5%1<.16?-1.6:0,k("spark-readout").textContent=`t=${s.time_s[r].toFixed(1)}s \xB7 ${o.toFixed(0)}\xB0C`}else if(e==="aero"){let s=Math.round(120+n*180),r=n>.55?te((n-.55)/.18*100,0,100):0;R.sim.speed_kmh=s,R.speed_kmh=s,R.sim.drs_pct=Math.round(r),R.drs_pct=R.sim.drs_pct,k("spark-readout").textContent=`${s} km/h \xB7 DRS ${Math.round(r)}%`}return Bo(),!0}function Bo(){let i=k("spark-svg");if(!i||!wn)return;let e=R.sim_playback.scenario,t=[],n=[],s=[],r="";if(e==="kerb"){let g=wn.timeseries.kerb;t=g.time_s,n=g.primary,s=g.secondary,r=`${g.primary_label} / ${g.secondary_label}`}else if(e==="thermal"){let g=wn.timeseries.thermal;t=g.time_s,n=g.primary,s=g.secondary,r=`${g.primary_label} / ${g.secondary_label}`}else{let g=wn.aero.sweep;t=g.map(_=>_.speed_kmh),n=g.map(_=>_.closed_downforce_N),s=g.map(_=>_.open_downforce_N),r="\u4E0B\u538B\u529B (N): DRS \u95ED vs DRS \u5F00"}if(k("spark-title").textContent=r,t.length<2)return;let o=296,a=74,l=6,c=[...n,...s||[]],h=Math.min(0,...c),u=Math.max(1,...c),d=g=>g.map((_,m)=>{let w=l+m/(g.length-1)*(o-l*2),y=a-l-(_-h)/Math.max(1e-6,u-h)*(a-l*2);return`${w.toFixed(1)},${y.toFixed(1)}`}).join(" "),f=l+te(R.sim_playback.tRatio,0,1)*(o-l*2),p=a-l-(0-h)/Math.max(1e-6,u-h)*(a-l*2);i.innerHTML=`
    <line x1="${l}" y1="${p.toFixed(1)}" x2="${o-l}" y2="${p.toFixed(1)}" stroke="rgba(176,212,204,0.16)" stroke-dasharray="3,3"/>
    <polyline fill="none" stroke="#0fb59b" stroke-width="1.9" points="${d(n)}"/>
    ${s&&s.length?`<polyline fill="none" stroke="#f59e0b" stroke-width="1.4" opacity="0.88" points="${d(s)}"/>`:""}
    <line x1="${f.toFixed(1)}" y1="2" x2="${f.toFixed(1)}" y2="${a-2}" stroke="#38bdf8" stroke-width="1.2"/>
  `}function S1(){let i=k("g19-modal-body");if(!i||!wn)return;i.innerHTML="";let e=document.createElement("div");e.className="ce-card-head",e.innerHTML='<span class="ce-card-title">\u4E00\u3001G19 \u51BB\u7ED3\u57FA\u7EBF\u5DE5\u51B5\u4E0E\u7269\u7406\u53C2\u6570\u8868 (Iter 1 \u2192 Iter 2 \u5168\u7A0B\u96F6\u5220\u51CF)</span><span class="ce-badge ok ce-num">G19 LOCKED</span>',i.appendChild(e);let t=document.createElement("table");t.className="audit-table",t.innerHTML="<thead><tr><th>\u5B50\u7CFB\u7EDF</th><th>\u9501\u5B9A\u53C2\u6570</th><th>\u51BB\u7ED3\u6570\u503C</th><th>\u72B6\u6001</th></tr></thead>";let n=document.createElement("tbody");for(let r of wn.g19_locked_parameters||[]){let o=document.createElement("tr"),a=document.createElement("td");a.textContent=r.domain;let l=document.createElement("td");l.textContent=r.parameter;let c=document.createElement("td");c.className="ce-num",c.textContent=r.locked_value;let h=document.createElement("td");h.innerHTML=`<span class="ce-badge ok ce-num">${String(r.status||"LOCKED").replace(/</g,"")}</span>`,o.append(a,l,c,h),n.appendChild(o)}t.appendChild(n),i.appendChild(t);let s=document.createElement("div");s.className="ce-card-head",s.style.marginTop="6px",s.innerHTML='<span class="ce-card-title">\u4E8C\u3001\u9632\u4F5C\u5F0A\u4E3B\u5F20\u6838\u67E5\u8BB0\u5F55 (\u6B63\u5411\u7ED3\u6784\u5347\u7EA7\uFF0C\u4E25\u7981\u4EE5\u524A\u51CF\u8F7D\u8377\u6362\u53D6\u901A\u8FC7)</span><span class="ce-badge ok ce-num">G13 PASS</span>',i.appendChild(s);for(let r of wn.claim_audit_summary||[]){let o=document.createElement("div");o.className="audit-card";let a=document.createElement("div");a.className="audit-card-title";let l=document.createElement("span");l.textContent=r.subsystem;let c=document.createElement("span");c.className="ce-badge ok ce-num",c.textContent=r.anti_cheat,a.append(l,c);let h=document.createElement("div");h.className="audit-line",h.innerHTML="<strong>Iter 1 \u57FA\u7EBF\uFF1A</strong>";let u=document.createElement("span");u.className="audit-fail ce-num",u.textContent=r.iter1,h.appendChild(u);let d=document.createElement("div");d.className="audit-line";let f=document.createElement("strong");f.textContent="\u5DE5\u7A0B\u6539\u8FDB\uFF1A",d.append(f,document.createTextNode(r.design_change));let p=document.createElement("div");p.className="audit-line",p.innerHTML="<strong>Iter 2 \u590D\u6838\uFF1A</strong>";let g=document.createElement("span");g.className="audit-pass ce-num",g.textContent=r.iter2,p.appendChild(g),o.append(a,h,d,p),i.appendChild(o)}}function zo(i=!0){return i&&S1(),k("g19-modal").classList.toggle("hidden",!i),!!i}function is(i){if(!zt)return null;let e=zt.assembly_steps.length,t=te(Math.round(i),1,e);R.mfg_preview.mode!=="off"&&fn("off"),R.assembly.active=t<e,R.assembly.step=t;let n=zt.assembly_steps[t-1];return R.assembly.targetWeights={...n.layers},R.exploded_ratio=n.explode??0,k("sl-asm-step").value=String(t),k("tag-asm-step").textContent=`\u6B65\u9AA4 ${t} / ${e}`,k("asm-title").textContent=`${t}. ${n.title}`,k("asm-meta").textContent=n.torque_or_clearance||(n.parts||[]).slice(0,2).join(" + "),k("asm-desc").textContent=n.clearance,Rt("assembly_step"),Tt(0),on=!0,n}function Dr(i="play"){return i==="play"?(R.mfg_preview.mode!=="off"&&fn("off"),R.assembly.step>=10&&is(1),R.assembly.playing=!0,R.assembly.timer=0):i==="pause"?R.assembly.playing=!1:i==="reset"&&(R.assembly.playing=!1,R.assembly.timer=0,is(10)),k("btn-asm-play").classList.toggle("active",R.assembly.playing),k("btn-asm-play").textContent=R.assembly.playing?"\u23F8 \u6682\u505C\u88C5\u914D":"\u25B6 \u81EA\u52A8\u88C5\u914D",on=!0,{playing:R.assembly.playing,step:R.assembly.step}}function fn(i="off",e=void 0,t=void 0){let n=["off","print","cnc"].includes(i)?i:"off";return R.mfg_preview.mode=n,n==="print"?(e&&(R.mfg_preview.print_job_id=e),typeof t=="number"&&Number.isFinite(t)&&(R.mfg_preview.print_layer_ratio=te(t>1?t/100:t,.02,1)),R.assembly.playing=!1,R.sim_playback.playing=!1,Wn("mfg_print")):n==="cnc"?(e&&(R.mfg_preview.cnc_job_id=e),typeof t=="number"&&Number.isFinite(t)&&(R.mfg_preview.cnc_ratio=te(t>1?t/100:t,0,1)),R.assembly.playing=!1,R.sim_playback.playing=!1,Wn("mfg_cnc")):Wn("hero"),Sn.visible=n==="off",n!=="off"?(Zh.apply("off",0,1),Ns()):R.section_plane.axis!=="off"&&Zh.apply(R.section_plane.axis,R.section_plane.pos,R.section_plane.flip),rc(),Rt("mfg_preview"),Tt(0),on=!0,{...R.mfg_preview}}function rc(){let i=R.mfg_preview.mode;document.querySelectorAll("[data-mfg-mode]").forEach(t=>{let n=t.dataset.mfgMode===i;t.classList.toggle("active",n),t.setAttribute("aria-pressed",String(n))}),k("mfg-print-controls").classList.toggle("hidden",i!=="print"),k("mfg-cnc-controls").classList.toggle("hidden",i!=="cnc");let e=k("mfg-banner");if(!zt||i==="off"){e.classList.remove("show");return}if(e.classList.add("show"),i==="print"){let t=zt.print_jobs.find(n=>n.id===R.mfg_preview.print_job_id)||zt.print_jobs[0];if(t){R.mfg_preview.print_job_id=t.id,k("sel-print-job").value=t.id;let n=Math.round(R.mfg_preview.print_layer_ratio*100);k("sl-print-layer").value=String(n);let s=Math.max(1,Math.round(t.layers*R.mfg_preview.print_layer_ratio)),r=(t.z_max_mm*R.mfg_preview.print_layer_ratio).toFixed(1);k("val-print-layer").textContent=`Layer ${s} / ${t.layers} (Z=${r}mm)`,k("pr-mat").textContent=t.material,k("pr-mass").textContent=`${t.filament_g.toFixed(1)} g`,k("pr-time").textContent=t.print_time,k("mfg-banner-title").textContent=`3D \u6253\u5370\u5207\u7247\u5C42\u7EB9\u9884\u89C8 \xB7 ${t.name}`,k("mfg-banner-sub").textContent=`256\xD7256 mm \u6210\u578B\u5E73\u53F0 \xB7 ${t.material} \xB7 ${t.filament_g.toFixed(1)} g \xB7 ${t.print_time}`}}else if(i==="cnc"){let t=zt.cnc_jobs.find(n=>n.id===R.mfg_preview.cnc_job_id)||zt.cnc_jobs[0];t&&(R.mfg_preview.cnc_job_id=t.id,k("sel-cnc-job").value=t.id,k("cnc-stock").textContent=`${t.stock_mm[0]}\xD7${t.stock_mm[1]}mm`,k("cnc-time").textContent=`${t.cycle_time_min.toFixed(1)} min`,k("cnc-lines").textContent=t.cutting_length_mm>0?`${(t.cutting_length_mm/1e3).toFixed(1)} m`:`${t.gcode_lines} \u884C`,k("mfg-banner-title").textContent=`3 \u8F74 CNC \u5200\u8DEF\u8F68\u8FF9\u4EFF\u771F \xB7 ${t.name}`,k("mfg-banner-sub").textContent=`${t.tool} \xB7 \u26A0 G17 \u4E25\u7981\u672A\u7ECF\u590D\u6838\u76F4\u63A5\u4E0A\u673A`)}}function Ip(){if(!zt)return;let i=k("sel-print-job");i.innerHTML="";for(let t of zt.print_jobs){let n=document.createElement("option");n.value=t.id,n.textContent=`${t.name} (${t.material}, ${t.filament_g.toFixed(0)}g)`,i.appendChild(n)}let e=k("sel-cnc-job");e.innerHTML="";for(let t of zt.cnc_jobs){let n=document.createElement("option");n.value=t.id,n.textContent=`${t.name} (${t.cycle_time_min.toFixed(1)} min)`,e.appendChild(n)}au(),w1(),is(R.assembly.step),rc()}function au(){if(!zt)return;let i=k("bom-tbody"),e=R.bom_filter.cat,t=R.bom_filter.q.trim().toLowerCase(),n=zt.bom.filter(o=>!(e!=="\u5168\u90E8"&&o.cat!==e||t&&!`${o.pn} ${o.name} ${o.mat} ${o.cat}`.toLowerCase().includes(t))),s=n.reduce((o,a)=>o+a.mass_g,0),r=n.reduce((o,a)=>o+a.cost_usd,0);k("bom-summary-badge").textContent=`${n.length} \u9879 \xB7 ${s.toFixed(1)} g \xB7 $${r.toFixed(2)}`,i.innerHTML="";for(let o of n){let a=document.createElement("tr"),l=document.createElement("td"),c=document.createElement("span");c.className="bom-pn",c.textContent=`${o.pn} \xB7 ${o.mat}`,l.append(c,document.createTextNode(o.name));let h=document.createElement("td");h.className="num",h.textContent=String(o.qty);let u=document.createElement("td");u.className="num",u.textContent=`${o.mass_g.toFixed(1)}g`;let d=document.createElement("td");d.className="num",d.textContent=`$${o.cost_usd.toFixed(2)}`,a.append(l,h,u,d),i.appendChild(a)}}function w1(){if(!zt)return;let i=k("dl-list");i.innerHTML="";for(let e of zt.downloads){let t=document.createElement("a");t.className="dl-card",t.href=e.file,t.setAttribute("download",e.file.split("/").pop());let n=document.createElement("div"),s=document.createElement("div");s.className="dl-name",s.textContent=e.name;let r=document.createElement("div");r.className="dl-sub ce-num",r.textContent=`${e.file.split("/").pop()}${e.size_label?` \xB7 ${e.size_label}`:""}`,n.append(s,r);let o=document.createElement("span");o.className="dl-badge ce-num",o.textContent=`\u2193 ${e.badge}`,t.append(n,o),i.appendChild(t)}}function Tt(i=.016){R.sim.speed_kmh=te(R.speed_kmh,0,320),R.sim.drs_pct=te(R.drs_pct,0,100),wn&&(Ct=jl(wn,R.sim,R.parametric));let e=Yl(R);Mp=e;let t=hi?{...R,...es}:R,n=hi?Yl(t):e;b1();let s=R.parametric.LCA_WEB_HEIGHT_MM/43,r=t.whole_body_transform;Sn.position.set(te(r.x,-Xe.limits.whole_xz_max_m,Xe.limits.whole_xz_max_m),te(r.y,Xe.limits.whole_y_min_m,Xe.limits.whole_y_max_m),te(r.z,-Xe.limits.whole_xz_max_m,Xe.limits.whole_xz_max_m)),Sn.rotation.set(r.roll_deg*Lt,r.yaw_deg*Lt,r.pitch_deg*Lt,"YXZ");let o=n.sprungBody;Xh.position.set(o.pivotX,.368+(t.heave_mm||0)/1e3,0),Xh.rotation.set(o.rollRad,0,o.pitchRad,"ZXY"),Pi.position.set(-o.pivotX,-.368,0);let a=R.assembly.curWeights,l=R.assembly.targetWeights;if(i>0){let T=te(i*6.5,0,1);for(let v of Object.keys(a))a[v]+=(l[v]-a[v])*T}else Object.assign(a,l);let c=te(t.exploded_ratio||0,0,1),h=(1-a.body)*1.15,u=(1-a.canopy)*1.45,d=(1-a.aero)*.85,f=(1-a.powertrain)*.65,p=(1-a.wheels)*.55;No.position.set(0,c*1.18+h,0),qh.position.set(0,c*1.72+u,0),Uo.position.set(c*.85+d,-c*.1,0),Ir.position.set(-c*.96-d,c*.36+d*.3,0),np.group.position.set(-c*.42-f*.4,c*.56+f,0);let g=!!R.skin_peeled,_=R.assembly.active;No.visible=!g&&(!_||a.body>.04),qh.visible=R.layers.glass&&!g&&(!_||a.canopy>.04);for(let T of dp)T.visible=!g&&(!_||a.body>.04);Uo.visible=R.layers.aero&&(!_||a.aero>.04),Ir.visible=R.layers.aero&&(!_||a.aero>.04),np.group.visible=R.layers.powertrain&&(!_||a.powertrain>.04),$h.group.visible=R.layers.susp&&(!_||a.susp>.04),pp.visible=R.layers.wheels&&(!_||a.wheels>.04),p1.steeringWheelPivot.rotation.x=-n.ackermann.steering_wheel_deg*Lt,$h.updateSuspension(n,s);for(let T of bn){let v=ti[T],E=n.corners[T],C=jh[T];if(C.pivot.position.set(E.hub[0],E.hub[1],E.hub[2]+v.s*(c*.58+p)),C.pivot.rotation.set(v.s*E.camber_deg*Lt,E.steer_deg*Lt,0,"YXZ"),R.overlays.aero&&t.speed_kmh>5&&C.spinNode){let S=t.speed_kmh/3.6/Xe.tyre_radius_m;C.spinNode.rotation.z-=v.s*S*i*.14}}if(Ri.visible=R.interaction_mode==="drag_part_ik"&&R.mfg_preview.mode==="off",Ri.visible){for(let T of vp)if(T.partKey.startsWith("wheel_")){let v=T.partKey.slice(6).toUpperCase(),E=n.corners[v],C=ti[v].s;T.mesh.position.set(E.hub[0],E.hub[1],E.hub[2]+C*(.19+c*.58+p))}}Yh.updateArticulated(t,n),m1.updateAvatar(n,!!R.overlays.skeleton),_p.update(i,!!R.overlays.aero,t.drs_pct/100,t.speed_kmh);let m=Ct?Ct.thermal.T_surface_C:n.telemetry.brake_peak_temp_c,w=te((m-90)/720,.25,1);gp.update(i,!!R.overlays.thermal,m,Math.max(n.telemetry.brake_intensity,w));let y=Ct?Ct.fea.max_vm_MPa:n.telemetry.wishbone_peak_stress_mpa,x=Ct?Ct.fea.yield_mpa:503;if(xp.update(i,!!R.overlays.fea,n,y,x,s),zt){let T=R.mfg_preview.mode,v=T==="print"?zt.print_jobs.find(E=>E.id===R.mfg_preview.print_job_id)||zt.print_jobs[0]:T==="cnc"?zt.cnc_jobs.find(E=>E.id===R.mfg_preview.cnc_job_id)||zt.cnc_jobs[0]:null;yp.update(i,T,v,T==="print"?R.mfg_preview.print_layer_ratio:R.mfg_preview.cnc_ratio,!0)}T1(e)}function T1(i){let e=i.telemetry;k("sl-steer").value=String(R.steer_center_deg),k("val-steer").textContent=`${R.steer_center_deg.toFixed(1)}\xB0`,k("sl-drs").value=String(Math.round(R.drs_pct)),k("val-drs").textContent=`${Math.round(R.drs_pct)}%`,k("sl-door").value=String(Math.round(R.door_open_deg)),k("val-door").textContent=`${Math.round(R.door_open_deg)}\xB0`,k("sl-decklid").value=String(Math.round(R.decklid_open_deg)),k("val-decklid").textContent=`${Math.round(R.decklid_open_deg)}\xB0`,k("sl-bonnet").value=String(Math.round(R.bonnet_open_deg)),k("val-bonnet").textContent=`${Math.round(R.bonnet_open_deg)}\xB0`;let t=Math.round(R.exploded_ratio*100);k("sl-explode").value=String(t),k("val-explode").textContent=`${t}%`;let n=R.interaction_mode==="explode"||R.exploded_ratio>.01;k("dock-explode-bar").classList.toggle("hidden",!n),k("tel-fl").textContent=`${e.camber_deg.FL}\xB0\xB7${Math.round(e.travel_mm.FL)}`,k("tel-fr").textContent=`${e.camber_deg.FR}\xB0\xB7${Math.round(e.travel_mm.FR)}`,k("tel-rl").textContent=`${e.camber_deg.RL}\xB0\xB7${Math.round(e.travel_mm.RL)}`,k("tel-rr").textContent=`${e.camber_deg.RR}\xB0\xB7${Math.round(e.travel_mm.RR)}`,k("tel-ack").textContent=`${e.ackermann.inner_deg.toFixed(1)}\xB0 / ${e.ackermann.outer_deg.toFixed(1)}\xB0`,k("tel-att").textContent=`${e.ackermann.rack_mm.toFixed(0)}mm \xB7 ${e.pitch_deg}\xB0 / ${e.roll_deg}\xB0`;let s=!!R.overlays.skeleton;if(k("btn-mode-avatar").classList.toggle("active",s),k("btn-mode-avatar").setAttribute("aria-pressed",String(s)),k("ov-skeleton").setAttribute("aria-pressed",String(s)),k("ov-skeleton-sim").setAttribute("aria-pressed",String(s)),k("ov-aero").setAttribute("aria-pressed",String(!!R.overlays.aero)),k("ov-thermal").setAttribute("aria-pressed",String(!!R.overlays.thermal)),k("ov-fea").setAttribute("aria-pressed",String(!!R.overlays.fea)),k("ly-peel").setAttribute("aria-pressed",String(!!R.skin_peeled)),k("ly-glass").setAttribute("aria-pressed",String(!!R.layers.glass)),k("ly-aero").setAttribute("aria-pressed",String(!!R.layers.aero)),k("ly-powertrain").setAttribute("aria-pressed",String(!!R.layers.powertrain)),k("ly-susp").setAttribute("aria-pressed",String(!!R.layers.susp)),k("ly-wheels").setAttribute("aria-pressed",String(!!R.layers.wheels)),document.querySelectorAll("[data-mode]").forEach(o=>{let a=o.dataset.mode===R.interaction_mode;o.classList.toggle("active",a),o.setAttribute("aria-pressed",String(a))}),tn.domElement.className=R.interaction_mode==="drag_part_ik"?"mode-ik":R.interaction_mode==="drag_whole"?"mode-whole":"",Ct){let o=Ct.aero,a=Ct.cornering,l=Ct.fea,c=Ct.thermal,h=Ct.parametric_summary;k("kpi-df").textContent=`${o.downforce_kN.toFixed(2)} kN`;let u=k("kpi-sf");u.textContent=`SF ${l.safety_factor.toFixed(2)}`,u.className="ce-num "+(l.alert?"is-danger":l.margin_warn?"is-warn":"is-ok");for(let g of Cr){let _=R.parametric[g.key],m=k(`sl-param-${g.key}`),w=k(`val-param-${g.key}`),y=k(`param-item-${g.key}`);m&&(m.value=String(_)),w&&(w.textContent=Ap(g,_)),y&&(y.classList.toggle("is-modified",Math.abs(_-g.defaultVal)>1e-4),y.classList.toggle("is-danger",g.key==="LCA_WEB_HEIGHT_MM"&&l.alert||g.key==="RC_SHELL_WALL_MM"&&!h.dfm_wall_pass))}k("param-mass-full").textContent=`${h.full_scale_mass_kg.toFixed(1)} kg`,k("param-mass-rc").textContent=`${h.rc_rtr_mass_g.toFixed(1)} g`,k("param-df-bal").textContent=`${o.downforce_kN.toFixed(2)} kN \xB7 ${o.front_balance_pct.toFixed(1)}% F`;let d=k("param-lca-sf");d.textContent=`SF ${l.safety_factor.toFixed(2)} \xB7 ${l.max_vm_MPa} MPa`,d.className="v ce-num "+(l.alert?"bad":l.margin_warn?"warn":"ok");let f=k("param-brake-t");f.textContent=`${c.T_surface_C} \xB0C`,f.className="v ce-num "+(c.alert?"bad":"warn");let p=k("param-dfm-wall");p.textContent=`${h.dfm_wall_status} \xB7 ${h.dfm_wall_mm.toFixed(1)} mm`,p.className="v ce-num "+(h.dfm_wall_pass?"ok":"bad"),k("alert-param-sf").classList.toggle("show",l.alert),k("alert-param-dfm").classList.toggle("show",!h.dfm_wall_pass),k("mfg-wall-lbl").textContent=`${h.dfm_wall_mm.toFixed(1)}mm`,k("mfg-mass-shell").textContent=`${h.rc_net_shell_g.toFixed(1)} g`,k("mfg-mass-sup").textContent=`+${h.rc_support_g.toFixed(1)} g \u8017\u6750`,k("mfg-mass-rtr").textContent=`${h.rc_rtr_mass_g.toFixed(1)} g RTR`,k("sl-sim-speed").value=String(te(o.speed_kmh,120,300)),k("val-sim-speed").textContent=`${o.speed_kmh} km/h`,k("tag-aero").textContent=`${o.speed_kmh} km/h`,k("sl-sim-drs").value=String(o.drs_pct),k("val-sim-drs").textContent=`${o.drs_pct}%`,k("sim-df").textContent=`${o.downforce_total_N} N (${o.downforce_front_N}/${o.downforce_rear_N})`,k("sim-drag").textContent=`${o.drag_N} N \xB7 ${o.aero_power_kW} kW`,k("sim-coeff").textContent=`${o.cd.toFixed(3)} / -${o.cl.toFixed(3)} / ${o.ld_ratio.toFixed(3)}`,k("sim-bal").textContent=`${o.front_balance_pct.toFixed(2)}% F \xB7 ${o.drs_pct>=50?"DRS \u5F00":"DRS \u95ED"}`,k("sl-sim-latg").value=String(a.lat_g),k("val-sim-latg").textContent=`${a.lat_g.toFixed(2)} G`,k("sim-roll").textContent=`${a.roll_deg.toFixed(2)}\xB0`,k("sim-roll").className="v ce-num "+(a.alert?"bad":""),k("sim-camber").textContent=`${a.outer_camber_deg.toFixed(2)}\xB0`,k("sim-inner").textContent=`${a.min_inner_load_N} N`,k("sim-inner").className="v ce-num "+(a.alert?"bad":"ok"),k("alert-corner").classList.toggle("show",a.alert),k("tag-corner-state").textContent=a.alert?"\u8FC7\u8F7D\u544A\u8B66":`SSF ${a.ssf}`,k("tag-corner-state").className="ce-badge ce-num"+(a.alert?" alert":""),k("sl-sim-impact").value=String(l.impact_g),k("val-sim-impact").textContent=`${l.impact_g.toFixed(2)} G`,k("sim-vm").textContent=`${l.max_vm_MPa} MPa`,k("sim-vm").className="v ce-num "+(l.alert?"bad":"hi"),k("sim-disp").textContent=`${l.max_disp_mm} mm`,k("sim-sf").textContent=`${l.safety_factor.toFixed(2)}`,k("sim-sf").className="v ce-num "+(l.alert?"bad":"ok"),k("alert-fea").classList.toggle("show",l.alert),k("tag-fea-state").textContent=l.alert?"SF < 2.0 \u544A\u8B66":`h=${l.web_height_mm}mm \xB7 SF ${l.safety_factor.toFixed(2)}`,k("tag-fea-state").className="ce-badge ce-num"+(l.alert?" alert":""),k("sl-sim-stop").value=String(c.brake_stop),k("val-sim-stop").textContent=`\u7B2C ${c.brake_stop} \u6B21`,k("sl-sim-entry").value=String(c.brake_entry_kmh),k("val-sim-entry").textContent=`${c.brake_entry_kmh} km/h`,k("sim-tsurf").textContent=`${c.T_surface_C} \xB0C`,k("sim-tsurf").className="v ce-num "+(c.alert?"bad":"warn"),k("sim-tcore").textContent=`${c.T_core_C} \xB0C`,k("sim-tfluid").textContent=`${c.T_fluid_C} \xB0C`,k("sim-tfluid").className="v ce-num "+(c.T_fluid_C>240?"bad":"ok"),k("alert-thermal").classList.toggle("show",c.alert),k("tag-th-state").textContent=c.alert?"\u70ED\u8870\u9000/\u6CB8\u817E\u544A\u8B66":"\u70ED\u88D5\u5EA6\u6B63\u5E38",k("tag-th-state").className="ce-badge ce-num"+(c.alert?" alert":"")}let r=k("colorbar");if(R.mfg_preview.mode!=="off")r.classList.remove("show");else if(R.overlays.thermal){let o=Math.round(Ct?Ct.thermal.T_surface_C:e.brake_peak_temp_c);r.classList.add("show"),k("cb-label").textContent="CCM \u78B3\u9676\u5236\u52A8\u76D8\u70ED\u529B\u573A",k("cb-unit").textContent="\xB0C",k("cb-grad").className="cb-bar thermal",k("cb-min").textContent="100\xB0C",k("cb-mid").textContent=`${Math.round(o*.55)}\xB0C`,k("cb-max").textContent=`${o}\xB0C`}else if(R.overlays.fea){let o=Ct?Ct.fea.max_vm_MPa:e.wishbone_peak_stress_mpa,a=Ct?Ct.fea.safety_factor:e.wishbone_safety_factor;r.classList.add("show"),k("cb-label").textContent="7075-T6 \u524D\u4E0B\u6446\u81C2 Von Mises",k("cb-unit").textContent="MPa",k("cb-grad").className="cb-bar turbo",k("cb-min").textContent="0",k("cb-mid").textContent=`${Math.round(o*.5)}`,k("cb-max").textContent=`${o} (SF ${a})`}else R.overlays.aero?(r.classList.add("show"),k("cb-label").textContent=`\u6C14\u52A8\u8868\u9762\u538B\u529B\u7CFB\u6570 Cp (${e.drs_open?"DRS \u5F00":"DRS \u95ED"})`,k("cb-unit").textContent="Cp",k("cb-grad").className="cb-bar turbo",k("cb-min").textContent="-1.50 (\u5438\u529B)",k("cb-mid").textContent="0.00",k("cb-max").textContent="+1.00 (\u6EDE\u6B62)"):r.classList.remove("show");k("rev-badge").textContent=`rev ${R.revision} \xB7 ${R.updated_by}`,k("nl-json-details")?.open&&(k("json-signal").textContent=JSON.stringify(ic,null,2))}var Lp=["steer_center_deg","pitch_deg","roll_deg","heave_mm","lateral_g","longitudinal_g","drs_pct","door_open_deg","decklid_open_deg","bonnet_open_deg","speed_kmh","exploded_ratio","brake_heat_override"];function Vo(i,e=340,t=!1){let n=ko(hi?es:R);for(let r of Lp)i[r]!==void 0&&(R[r]=i[r]);if(i.manual_bump_mm)for(let r of bn)i.manual_bump_mm[r]!==void 0&&(R.manual_bump_mm[r]=i.manual_bump_mm[r]);if(i.whole_body_transform&&Object.assign(R.whole_body_transform,i.whole_body_transform),t||e<=0){rs(),Tt(0);return}let s=ko(R);Object.assign(es,n),hi={start:performance.now(),dur:e,from:n,to:s},Tt(0),on=!0}function A1(i){if(!hi)return!1;let e=hi,t=te((i-e.start)/e.dur,0,1),n=t*t*t*(10+t*(-15+6*t));for(let s of Lp)es[s]=e.from[s]+(e.to[s]-e.from[s])*n;for(let s of bn)es.manual_bump_mm[s]=e.from.manual_bump_mm[s]+(e.to.manual_bump_mm[s]-e.from.manual_bump_mm[s])*n;for(let s of Object.keys(e.to.whole_body_transform))es.whole_body_transform[s]=e.from.whole_body_transform[s]+(e.to.whole_body_transform[s]-e.from.whole_body_transform[s])*n;return t>=1&&(hi=null,Object.assign(es,ko(R))),!0}var Qi=new vo,ec=new Ee,Kh=new cn(new D(0,1,0),0),Mt=null;function Dp(i){let e=tn.domElement.getBoundingClientRect();ec.x=(i.clientX-e.left)/e.width*2-1,ec.y=-((i.clientY-e.top)/e.height)*2+1}var Jl=new Hn,Wh=new D,lp=new Hn;function Fp(i,e="click"){if(R.mfg_preview.mode!=="off")return null;if(Dp(i),Qi.setFromCamera(ec,dn),e==="whole"){lp.setFromObject(Sn);let a=Qi.ray.intersectBox(lp,Wh.clone());return a?{mesh:Sn,partKey:"whole_body",point:a}:null}if(R.interaction_mode==="drag_part_ik"||e==="ik"){let a=Ri.visible;Ri.visible=!0;let l=Qi.intersectObjects(Ri.children,!0);if(Ri.visible=a,l.length>0)return{mesh:l[0].object,partKey:l[0].object.userData.interactivePart,point:l[0].point};let c=null,h=1/0;for(let u of Ri.children){if(!u.userData?.interactivePart)continue;Jl.setFromObject(u).expandByScalar(.16);let d=Qi.ray.intersectBox(Jl,Wh.clone());if(d){let f=d.distanceToSquared(dn.position);f<h&&(h=f,c={mesh:u,partKey:u.userData.interactivePart,point:d})}}if(c)return c;if(e==="ik")return null}let t=null,n=1/0;if(Sn.traverse(a=>{if(!a.isMesh||!a.visible||a.name==="__selection_edge_rim__"||a.name.startsWith("Overlay_")||a.name.startsWith("Aero_")||a.name.startsWith("IK_Handle_"))return;a.geometry.boundingBox||a.geometry.computeBoundingBox(),Jl.copy(a.geometry.boundingBox).applyMatrix4(a.matrixWorld);let l=Qi.ray.intersectBox(Jl,Wh);if(l){let c=l.distanceToSquared(dn.position);c<n&&(n=c,t={mesh:a,point:l.clone()})}}),!t)return null;let s=t.mesh,r=s.userData.interactivePart||null,o=s;for(;!r&&o&&o!==Sn;)o.userData?.interactivePart&&(r=o.userData.interactivePart),o=o.parent;return{mesh:s,partKey:r,point:t.point}}tn.domElement.addEventListener("pointerdown",i=>{if(i.button!==0)return;let e=i.clientX,t=i.clientY;if(R.interaction_mode==="orbit"||R.interaction_mode==="explode"){Mt={type:"click_inspect",startX:e,startY:t,moved:!1,hitMesh:null,deferEvent:{clientX:e,clientY:t}};return}let n=Fp(i,R.interaction_mode==="drag_whole"?"whole":"ik");if(R.interaction_mode==="drag_whole"&&n){hi=null,ht.enabled=!1;let s=new D;Kh.setFromNormalAndCoplanarPoint(new D(0,1,0),n.point),Qi.ray.intersectPlane(Kh,s),Mt={type:"whole",startX:e,startY:t,moved:!1,shift:i.shiftKey,alt:i.altKey,startGround:s.clone(),startTransform:{...R.whole_body_transform},hitMesh:n.mesh},tn.domElement.setPointerCapture(i.pointerId);return}if(R.interaction_mode==="drag_part_ik"&&n&&n.partKey){hi=null,ht.enabled=!1,Mt={type:"part_ik",partKey:n.partKey,startX:e,startY:t,moved:!1,startSteer:R.steer_center_deg,startBump:{...R.manual_bump_mm},startDrs:R.drs_pct,startDoor:R.door_open_deg,startDecklid:R.decklid_open_deg,startBonnet:R.bonnet_open_deg,hitMesh:n.mesh},tn.domElement.setPointerCapture(i.pointerId);return}Mt={type:"click_inspect",startX:e,startY:t,moved:!1,hitMesh:n?.mesh||null}});tn.domElement.addEventListener("pointermove",i=>{if(!Mt)return;let e=i.clientX-Mt.startX,t=i.clientY-Mt.startY;if(Math.hypot(e,t)>4&&(Mt.moved=!0),Mt.type==="whole"){let n=Xe.limits;if(Mt.shift||i.shiftKey)R.whole_body_transform.yaw_deg=Mt.startTransform.yaw_deg+e*.32,R.whole_body_transform.pitch_deg=te(Mt.startTransform.pitch_deg-t*.08,-12,12);else if(Mt.alt||i.altKey)R.whole_body_transform.y=te(Mt.startTransform.y-t*.004,n.whole_y_min_m,n.whole_y_max_m);else{Dp(i),Qi.setFromCamera(ec,dn);let s=new D;if(Qi.ray.intersectPlane(Kh,s)){let r=s.sub(Mt.startGround);R.whole_body_transform.x=te(Mt.startTransform.x+r.x,-n.whole_xz_max_m,n.whole_xz_max_m),R.whole_body_transform.z=te(Mt.startTransform.z+r.z,-n.whole_xz_max_m,n.whole_xz_max_m)}}Rt("user_drag"),Tt(0);return}if(Mt.type==="part_ik"){let n=Xe.limits,s=Mt.partKey;if(s.startsWith("wheel_")){let r=s.slice(6).toUpperCase();r[0]==="F"&&Math.abs(e)>Math.abs(t)*1.15?R.steer_center_deg=te(Mt.startSteer-e*.12,-n.steer_center_max_deg,n.steer_center_max_deg):R.manual_bump_mm[r]=te(Mt.startBump[r]-t*.28,n.bump_manual_min_mm,n.bump_manual_max_mm)}else s==="steering_wheel"?R.steer_center_deg=te(Mt.startSteer-e*.14,-n.steer_center_max_deg,n.steer_center_max_deg):s==="drs_flap"?R.drs_pct=te(Mt.startDrs-t*.75+e*.45,0,100):s==="door_l"||s==="door_r"?R.door_open_deg=te(Mt.startDoor-t*.45+e*.25,0,n.door_max_deg):s==="decklid"?R.decklid_open_deg=te(Mt.startDecklid-t*.42,0,n.decklid_max_deg):s==="bonnet"&&(R.bonnet_open_deg=te(Mt.startBonnet-t*.35,0,n.bonnet_max_deg));Rt("user_drag"),Tt(0)}});tn.domElement.addEventListener("pointerup",i=>{if(!Mt)return;let e=Mt;if(Mt=null,ht.enabled=!0,tn.domElement.hasPointerCapture(i.pointerId)&&tn.domElement.releasePointerCapture(i.pointerId),!e.moved){let t=e.hitMesh;!t&&e.deferEvent&&(t=Fp(e.deferEvent,"click")?.mesh||null),t&&!t.userData?.isIkHandle?Qh(t):t||Ns()}});function ts(){let i=Mp;return{schema_version:"cantus.live_state.v2.0",revision:R.revision,updated_by:R.updated_by,active_tab:R.active_tab,clean_mode:R.clean_mode,interaction_mode:R.interaction_mode,show_avatar_skeleton:!!R.overlays.skeleton,show_telemetry_overlay:!!R.show_telemetry_overlay,overlays:{...R.overlays},section_plane:{...R.section_plane},active_pose_joints:{steer_center_deg:+R.steer_center_deg.toFixed(3),steer_fl_deg:i.ackermann.fl_deg,steer_fr_deg:i.ackermann.fr_deg,rack_mm:i.ackermann.rack_mm,steering_wheel_deg:i.ackermann.steering_wheel_deg,bump_fl_mm:i.corners.FL.bump_mm,bump_fr_mm:i.corners.FR.bump_mm,bump_rl_mm:i.corners.RL.bump_mm,bump_rr_mm:i.corners.RR.bump_mm,manual_bump_mm:{...R.manual_bump_mm},pitch_deg:+R.pitch_deg.toFixed(2),roll_deg:+R.roll_deg.toFixed(2),heave_mm:+R.heave_mm.toFixed(2),drs_pct:Math.round(R.drs_pct),drs_flap_angle_deg:i.drs.flap_angle_deg,door_open_deg:+R.door_open_deg.toFixed(1),decklid_open_deg:+R.decklid_open_deg.toFixed(1),bonnet_open_deg:+R.bonnet_open_deg.toFixed(1)},whole_body_transform:{...R.whole_body_transform},exploded_ratio:+R.exploded_ratio.toFixed(3),skin_peeled:!!R.skin_peeled,selected_part_id:R.selected_part_id,parametric_dims:{...R.parametric},parametric_summary:Ct?.parametric_summary||null,sim_params:{...R.sim},sim_eval:Ct,sim_playback:{...R.sim_playback},assembly_step:R.assembly.step,mfg_preview:{...R.mfg_preview},telemetry:i.telemetry,solver_status:{...R.solver_status}}}function Np(i){return["orbit","drag_whole","drag_part_ik","explode"].includes(i)?(R.mfg_preview.mode!=="off"&&fn("off"),R.interaction_mode=i,i==="explode"&&R.exploded_ratio<.05&&(R.assembly.active=!1,Vo({exploded_ratio:.45},580,!1)),Rt("user_ui"),Tt(0),!0):!1}function ks(i,e){return i in R.overlays?(e&&R.mfg_preview.mode!=="off"&&fn("off"),R.overlays[i]=!!e,i==="thermal"&&e&&R.brake_heat_override<.85&&(R.brake_heat_override=.92),Rt("user_ui"),Tt(0),!0):!1}function E1(i,e={}){let t=Xe.limits;rs(),R.mfg_preview.mode!=="off"&&fn("off");let n=String(i||"").toLowerCase();if(n==="whole_body")R.whole_body_transform.x=te(R.whole_body_transform.x+(e.dx||0),-t.whole_xz_max_m,t.whole_xz_max_m),R.whole_body_transform.y=te(R.whole_body_transform.y+(e.dy||0),t.whole_y_min_m,t.whole_y_max_m),R.whole_body_transform.z=te(R.whole_body_transform.z+(e.dz||0),-t.whole_xz_max_m,t.whole_xz_max_m),R.whole_body_transform.yaw_deg+=e.dYawDeg||0,R.whole_body_transform.pitch_deg=te(R.whole_body_transform.pitch_deg+(e.dPitchDeg||0),-12,12),R.whole_body_transform.roll_deg=te(R.whole_body_transform.roll_deg+(e.dRollDeg||0),-12,12);else if(n.startsWith("wheel_")){let s=n.slice(6).toUpperCase();if(bn.includes(s)){if(e.dyMm!==void 0||e.bumpDeltaMm!==void 0){let r=e.dyMm??e.bumpDeltaMm??0;R.manual_bump_mm[s]=te(R.manual_bump_mm[s]+r,t.bump_manual_min_mm,t.bump_manual_max_mm)}if(s[0]==="F"&&(e.steerDeg!==void 0||e.steerDeltaDeg!==void 0)){let r=e.steerDeg??e.steerDeltaDeg??0;R.steer_center_deg=te(R.steer_center_deg+r,-t.steer_center_max_deg,t.steer_center_max_deg)}}}else if(n==="steering_wheel"){let s=e.steerDeg??e.steerDeltaDeg??0;R.steer_center_deg=te(R.steer_center_deg+s,-t.steer_center_max_deg,t.steer_center_max_deg)}else n==="drs_flap"?R.drs_pct=te(R.drs_pct+(e.deltaPct??e.drsPct??0),0,100):n==="door_l"||n==="door_r"||n==="doors"?R.door_open_deg=te(R.door_open_deg+(e.deltaDeg??0),0,t.door_max_deg):n==="decklid"?R.decklid_open_deg=te(R.decklid_open_deg+(e.deltaDeg??0),0,t.decklid_max_deg):n==="bonnet"&&(R.bonnet_open_deg=te(R.bonnet_open_deg+(e.deltaDeg??0),0,t.bonnet_max_deg));return Rt("user_drag"),Tt(0),ts()}function lu(i={}){let e=!!i.instant;return Ns(),R.sim_playback.playing=!1,R.sim_playback.tRatio=0,R.assembly.playing=!1,R.assembly.active=!1,R.assembly.step=10,R.assembly.targetWeights={chassis:1,susp:1,wheels:1,powertrain:1,aero:1,canopy:1,body:1},R.mfg_preview.mode!=="off"&&(R.mfg_preview.mode="off",Sn.visible=!0,rc()),ns("off",0,1),R.interaction_mode="orbit",R.skin_peeled=!1,R.overlays={aero:!1,thermal:!1,fea:!1,skeleton:!1},R.layers={glass:!0,aero:!0,powertrain:!0,susp:!0,wheels:!0},R.parametric=Fo(),R.sim={speed_kmh:250,drs_pct:0,lat_g:0,impact_g:2.5,brake_stop:5,brake_entry_kmh:250},Vo({steer_center_deg:0,manual_bump_mm:{FL:0,FR:0,RL:0,RR:0},pitch_deg:0,roll_deg:0,heave_mm:0,lateral_g:0,longitudinal_g:0,drs_pct:0,door_open_deg:0,decklid_open_deg:0,bonnet_open_deg:0,speed_kmh:250,exploded_ratio:0,brake_heat_override:0,whole_body_transform:{x:0,y:0,z:0,yaw_deg:0,pitch_deg:0,roll_deg:0}},620,e),Wn("hero",e),Pp(),Rt("reset"),eu("\u5DF2\u590D\u4F4D\u81F3\u6807\u51C6\u9759\u6001\u59FF\u6001\u4E0E\u9ED8\u8BA4 CAD \u5C3A\u5BF8 \xB7 BVH 0 \u7A7F\u6A21"),ts()}function Up(i,e={}){let t=i;if(i&&i.payload&&!i.targets){if(i.natural_language)t=zh(i.natural_language,R),t.command_id=i.command_id||t.command_id;else if(i.payload.joint_targets){let a=i.payload.joint_targets;t={schema_version:i.schema_version||"2.0",command_id:i.command_id,intent:"external_joint_targets",targets:{steer_center_deg:te(((a.fl_steer_knuckle_joint||0)+(a.fr_steer_knuckle_joint||0))*.5*(180/Math.PI),-Xe.limits.steer_center_max_deg,Xe.limits.steer_center_max_deg),drs_pct:a.drs_rear_wing_flap_joint!==void 0?te((1-a.drs_rear_wing_flap_joint/.314159)*100,0,100):R.drs_pct,door_open_deg:a.door_left_hinge_joint!==void 0?te(a.door_left_hinge_joint*(180/Math.PI),0,Xe.limits.door_max_deg):R.door_open_deg,decklid_open_deg:a.rear_decklid_hinge_joint!==void 0?te(a.rear_decklid_hinge_joint*(180/Math.PI),0,Xe.limits.decklid_max_deg):R.decklid_open_deg},overlays:{},parametric:{},sim_targets:{}}}}let n=!!e.instant;if(ic=t,R.mfg_preview.mode!=="off"&&fn("off"),t.reset_all)return lu({instant:n}),{ok:!0,command:t,liveState:ts()};if(t.mode&&(R.interaction_mode=t.mode),t.overlays)for(let[a,l]of Object.entries(t.overlays))a in R.overlays&&(R.overlays[a]=!!l);if(t.parametric)for(let[a,l]of Object.entries(t.parametric)){let c=Cr.find(h=>h.key===a);c&&Number.isFinite(l)&&(R.parametric[a]=te(l,c.min,c.max))}t.sim_targets&&(t.sim_targets.speed_kmh!==void 0&&(R.sim.speed_kmh=te(t.sim_targets.speed_kmh,120,300)),t.sim_targets.lat_g!==void 0&&(R.sim.lat_g=te(t.sim_targets.lat_g,0,2.2)),t.sim_targets.impact_g!==void 0&&(R.sim.impact_g=te(t.sim_targets.impact_g,1,6.5))),t.targets?.skin_peeled!==void 0&&(R.skin_peeled=!!t.targets.skin_peeled),t.targets?.section_plane&&ns(t.targets.section_plane.axis,t.targets.section_plane.pos),t.targets?.lateral_g!==void 0&&(R.sim.lat_g=te(Math.abs(t.targets.lateral_g),0,2.2));let s={...t.targets||{}};delete s.skin_peeled,delete s.section_plane,s.exploded_ratio!==void 0&&(R.assembly.active=!1),Vo(s,e.durationMs??340,n),t.camera_hint&&!e.keepCamera&&Wn(t.camera_hint,n),Rt("nl_command"),Tt(0);let r=t.clamped_notes?.length?` \xB7 \u9650\u4F4D: ${t.clamped_notes.join("; ")}`:"",o=t.intent!=="unrecognized_noop";return eu(o?`\u5DF2\u6267\u884C [${t.intent}]${t.is_relative?" \xB7 \u76F8\u5BF9\u53E0\u52A0":""}${r}`:`\u672A\u8BC6\u522B\u6307\u4EE4\uFF1A${t.source_text}`),k("json-signal")&&(k("json-signal").textContent=JSON.stringify(t,null,2)),{ok:o,command:t,liveState:ts()}}function tc(i,e={}){let t=zh(i,R);return Up(t,e)}v1();Rp();document.querySelectorAll(".paint-dot").forEach(i=>i.addEventListener("click",()=>su(+i.dataset.paint)));document.querySelectorAll("[data-mode]").forEach(i=>i.addEventListener("click",()=>Np(i.dataset.mode)));document.querySelectorAll("[data-cam]").forEach(i=>i.addEventListener("click",()=>Wn(i.dataset.cam)));document.querySelectorAll("[data-workspace]").forEach(i=>i.addEventListener("click",()=>wp(i.dataset.workspace)));ru(window.innerWidth>820);k("btn-drawer").addEventListener("click",()=>ru(k("drawer").classList.contains("collapsed")));k("btn-mode-section").addEventListener("click",()=>{R.section_plane.axis==="off"?ns("x",.25,1):ns("off",0,1)});k("btn-mode-avatar").addEventListener("click",()=>ks("skeleton",!R.overlays.skeleton));k("btn-explode-close").addEventListener("click",()=>{R.interaction_mode="orbit",R.assembly.active=!1,Vo({exploded_ratio:0},520,!1),Rt("user_ui"),Tt(0)});k("nl-toast-close").addEventListener("click",()=>k("nl-toast").classList.add("hidden"));document.querySelectorAll("[data-clip]").forEach(i=>{i.addEventListener("click",()=>ns(i.dataset.clip))});k("sl-clip-pos").addEventListener("input",i=>{R.section_plane.axis!=="off"&&ns(R.section_plane.axis,+i.target.value)});k("btn-clip-flip").addEventListener("click",()=>{R.section_plane.axis!=="off"&&ns(R.section_plane.axis,R.section_plane.pos,-R.section_plane.flip)});k("sl-steer").addEventListener("input",i=>{rs(),R.steer_center_deg=+i.target.value,Rt("user_ui"),Tt(0)});k("sl-drs").addEventListener("input",i=>{rs(),R.drs_pct=+i.target.value,Rt("user_ui"),Tt(0)});k("sl-door").addEventListener("input",i=>{rs(),R.door_open_deg=+i.target.value,Rt("user_ui"),Tt(0)});k("sl-decklid").addEventListener("input",i=>{rs(),R.decklid_open_deg=+i.target.value,Rt("user_ui"),Tt(0)});k("sl-bonnet").addEventListener("input",i=>{rs(),R.bonnet_open_deg=+i.target.value,Rt("user_ui"),Tt(0)});k("sl-explode").addEventListener("input",i=>{rs(),R.assembly.active=!1,R.exploded_ratio=+i.target.value/100,R.exploded_ratio>.01&&(R.interaction_mode="explode"),Rt("user_ui"),Tt(0)});k("part-search").addEventListener("input",i=>{R.part_filter=i.target.value,Rp()});k("ov-skeleton").addEventListener("click",()=>ks("skeleton",!R.overlays.skeleton));k("ov-skeleton-sim").addEventListener("click",()=>ks("skeleton",!R.overlays.skeleton));k("ov-aero").addEventListener("click",()=>ks("aero",!R.overlays.aero));k("ov-thermal").addEventListener("click",()=>ks("thermal",!R.overlays.thermal));k("ov-fea").addEventListener("click",()=>ks("fea",!R.overlays.fea));k("ly-peel").addEventListener("click",()=>{R.skin_peeled=!R.skin_peeled,Rt("user_ui"),Tt(0)});for(let[i,e]of[["ly-glass","glass"],["ly-aero","aero"],["ly-powertrain","powertrain"],["ly-susp","susp"],["ly-wheels","wheels"]])k(i).addEventListener("click",()=>{R.layers[e]=!R.layers[e],Rt("user_ui"),Tt(0)});k("btn-reset-top").addEventListener("click",()=>lu());k("btn-param-reset").addEventListener("click",()=>Cp());k("pb-close").addEventListener("click",Ns);k("nl-json-details").addEventListener("toggle",()=>{k("nl-json-details").open&&(k("json-signal").textContent=JSON.stringify(ic,null,2))});k("sl-sim-speed").addEventListener("input",i=>Us("speed_kmh",+i.target.value));k("sl-sim-drs").addEventListener("input",i=>Us("drs",+i.target.value));k("sl-sim-latg").addEventListener("input",i=>Us("lat_g",+i.target.value));k("sl-sim-impact").addEventListener("input",i=>Us("impact_g",+i.target.value));k("sl-sim-stop").addEventListener("input",i=>Us("brake_stop",+i.target.value));k("sl-sim-entry").addEventListener("input",i=>Us("brake_entry_kmh",+i.target.value));k("sim-scenario-sel").addEventListener("change",i=>{R.sim_playback.scenario=i.target.value,R.sim_playback.tRatio=0,Bo()});k("btn-sim-play").addEventListener("click",()=>sc(R.sim_playback.playing?"pause":"play"));k("btn-sim-pause").addEventListener("click",()=>sc("pause"));k("btn-sim-reset").addEventListener("click",()=>sc("reset"));k("btn-g19-modal").addEventListener("click",()=>zo(!0));k("btn-g19-close").addEventListener("click",()=>zo(!1));k("g19-modal").addEventListener("click",i=>{i.target===k("g19-modal")&&zo(!1)});window.addEventListener("keydown",i=>{i.key==="Escape"&&zo(!1)});k("btn-asm-prev").addEventListener("click",()=>{Dr("pause"),is(R.assembly.step-1)});k("btn-asm-next").addEventListener("click",()=>{Dr("pause"),is(R.assembly.step+1)});k("btn-asm-play").addEventListener("click",()=>Dr(R.assembly.playing?"pause":"play"));k("sl-asm-step").addEventListener("input",i=>{Dr("pause"),is(+i.target.value)});document.querySelectorAll("[data-mfg-mode]").forEach(i=>{i.addEventListener("click",()=>fn(i.dataset.mfgMode))});k("sel-print-job").addEventListener("change",i=>fn("print",i.target.value,R.mfg_preview.print_layer_ratio));k("sl-print-layer").addEventListener("input",i=>{R.mfg_preview.print_layer_ratio=te(+i.target.value/100,.02,1),rc(),on=!0});k("sel-cnc-job").addEventListener("change",i=>fn("cnc",i.target.value));document.querySelectorAll("[data-bom-cat]").forEach(i=>{i.addEventListener("click",()=>{R.bom_filter.cat=i.dataset.bomCat,document.querySelectorAll("[data-bom-cat]").forEach(e=>e.classList.toggle("active",e===i)),au()})});k("bom-search").addEventListener("input",i=>{R.bom_filter.q=i.target.value,au()});k("nl-form").addEventListener("submit",i=>{i.preventDefault();let e=k("nl-input").value.trim();e&&tc(e)});document.querySelectorAll(".ce-nl-chip, .nl-preset").forEach(i=>{i.addEventListener("click",()=>{let e=i.dataset.nl;k("nl-input").value=e,tc(e)})});tp().then(({sim:i,mfg:e})=>{wn=i,zt=e,i.source==="sim_bundle_live"?(R.solver_status={aero:"live_solver",fea:"live_solver",thermal:"live_solver",dynamics:"live_solver"},R.solver_aero={cd_closed:i.aero.cd_closed,cd_open:i.aero.cd_open,cl_closed:i.aero.cl_closed,cl_open:i.aero.cl_open,front_balance_closed:i.aero.front_balance_closed/100,front_balance_open:i.aero.front_balance_open/100},k("tag-sim-src").textContent="LIVE SOLVER DATA",k("tag-sim-src").className="ce-badge ok ce-num"):(k("tag-sim-src").textContent="CALIBRATED",k("tag-sim-src").className="ce-badge fb ce-num"),(i.aero.surface_points||i.aero.streamlines_closed)&&_p.applySolverData({surface_points:i.aero.surface_points,streamlines_closed:i.aero.streamlines_closed,streamlines_open:i.aero.streamlines_open}),i.fea.points&&xp.applySolverData({peak_von_mises_mpa:i.fea.baseline_vm_mpa_at_2p5g,points:i.fea.points}),e.source==="mfg_bundle_live"?(k("tag-mfg-src").textContent="LIVE G-CODE / CNC",k("tag-mfg-src").className="ce-badge ok ce-num"):(k("tag-mfg-src").textContent="CALIBRATED",k("tag-mfg-src").className="ce-badge fb ce-num"),yp.resetCache(),Ip(),Bo(),Tt(0)});function kp(){dn.aspect=window.innerWidth/Math.max(1,window.innerHeight),nu(tu),tn.setPixelRatio(Math.min(2,window.devicePixelRatio||1,2400/Math.max(1,window.innerWidth))),tn.setSize(window.innerWidth,window.innerHeight),on=!0}window.addEventListener("resize",kp);ht.addEventListener("change",()=>{iu(),on=!0});ht.addEventListener("start",()=>{Pr=null});var cp=performance.now();function Op(i){let e=Math.min(.05,Math.max(.001,(i-cp)/1e3));cp=i;let t=!1;A1(i)&&(t=!0),M1(e)&&(t=!0),R.assembly.playing&&zt&&(R.assembly.timer+=e,R.assembly.timer>=2.2&&(R.assembly.timer=0,R.assembly.step<zt.assembly_steps.length?is(R.assembly.step+1):Dr("pause")),t=!0);let n=!1;for(let r of Object.keys(R.assembly.curWeights))if(Math.abs(R.assembly.curWeights[r]-R.assembly.targetWeights[r])>.002){n=!0;break}if(n&&(t=!0),Pr){let r=Pr,o=te((i-r.start)/r.dur,0,1),a=o*o*(3-2*o);ht.target.lerpVectors(r.t0,r.t1,a),nu(r.f0+(r.f1-r.f0)*a);let l=r.r0+(r.r1-r.r0)*a,c=r.pol0+(r.pol1-r.pol0)*a,h=r.a0+r.diff*a;dn.position.setFromSphericalCoords(l,c,h).add(ht.target),o>=1&&(Pr=null),t=!0}let s=!!(R.overlays.aero||R.overlays.thermal||R.overlays.fea||R.mfg_preview.mode!=="off");(t||s)&&(Tt(e),on=!0),ht.update(),iu(),on&&(up(dn,!0),bp(),on=!1),requestAnimationFrame(Op)}var hp=new URLSearchParams(window.location.search);(hp.get("clean")==="1"||hp.get("clean")==="true")&&Tp(!0);kp();Ip();su(0);Wn("hero",!0);Tt(0);up(dn,!0);requestAnimationFrame(Op);window.CANTUS_ENG={execNaturalLanguage:tc,execNL:tc,applyControlSignal:Up,getLiveState:ts,getState:ts,setMode:Np,setOverlay:ks,setSectionPlane:ns,setExploded:(i,e=!0)=>{R.assembly.active=!1;let t=te(Number(i),0,1);return R.interaction_mode=t>.01?"explode":"orbit",Vo({exploded_ratio:t},580,e),Rt("api"),ts()},setActiveTab:wp,setSimParam:Us,simPlayback:sc,setParametricDim:Ep,getParametricDims:ou,resetParametricDims:Cp,setAssemblyStep:is,assemblyPlayback:Dr,setMfgPreview:fn,dragMechanism:E1,setCameraPreset:Wn,setSkinPeeled:i=>(R.skin_peeled=!!i,Rt("api"),Tt(0),ts()),setPaint:su,selectPart:i=>{let e=Sn.getObjectByName(i);return e&&e.isMesh?(Qh(e),!0):!1},clearSelection:Ns,setCleanMode:Tp,openG19AuditModal:zo,reset:lu,getLastControlSignal:()=>ic,getSceneStats:()=>{let i=0,e=0;return Sn.traverse(t=>{if(!t.isMesh||!t.geometry)return;i++;let n=t.geometry;e+=(n.index?n.index.count:n.attributes.position.count)/3}),{meshes:i,triangles:Math.round(e),three_revision:"180",solver_status:{...R.solver_status}}},_debug:{scene:Lr,camera:dn,controls:ht,renderer:tn,carRoot:Sn,state:R}};})();
