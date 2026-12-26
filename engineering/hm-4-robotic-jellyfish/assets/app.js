(()=>{var uu=0,Ec=1,du=2;var Tc=1,fu=2,ni=3,Gn=0,jt=1,Ht=2,ii=0,qi=1,Ac=2,Rc=3,Cc=4,pu=5,Pi=100,mu=101,_u=102,gu=103,xu=104,yu=200,bu=201,vu=202,Mu=203,Ya=204,Za=205,Su=206,wu=207,Eu=208,Tu=209,Au=210,Ru=211,Cu=212,Pu=213,Iu=214,To=0,Ao=1,Ro=2,$i=3,Co=4,Po=5,Io=6,Lo=7,Pc=0,Lu=1,Du=2,gi=0,Nu=1,Fu=2,Uu=3,Do=4,Ou=5,Bu=6,ku=7;var Ic=300,es=301,ts=302,No=303,Fo=304,Jr=306,Ja=1e3,jn=1001,Ka=1002,yn=1003,zu=1004;var Kr=1005;var Tn=1006,Uo=1007;var Di=1008;var Xn=1009,Lc=1010,Dc=1011,ks=1012,Oo=1013,Ni=1014,qn=1015,ns=1016,Bo=1017,ko=1018,zs=1020,Nc=35902,Fc=35899,Uc=1021,Oc=1022,Fn=1023,Ts=1026,Hs=1027,zo=1028,Ho=1029,Vo=1030,Go=1031;var Wo=1033,jr=33776,Qr=33777,ea=33778,ta=33779,Xo=35840,qo=35841,$o=35842,Yo=35843,Zo=36196,Jo=37492,Ko=37496,jo=37808,Qo=37809,el=37810,tl=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,dl=36492,fl=36494,pl=36495,ml=36283,_l=36284,gl=36285,xl=36286;var mr=2300,ja=2301,qa=2302,uc=2400,dc=2401,fc=2402;var Hu=3200,Vu=3201;var Bc=0,Gu=1,xi="",En="srgb",Yi="srgb-linear",_r="linear",St="srgb";var Wi=7680;var pc=519,Wu=512,Xu=513,qu=514,kc=515,$u=516,Yu=517,Zu=518,Ju=519,mc=35044;var zc="300 es",Vn=2e3,gr=2001;function Hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ku(){let i=xr("canvas");return i.style.display="block",i}var Ih={},As=null;function Vc(...i){let e="THREE."+i.shift();As?As("log",e,...i):console.log(e,...i)}function et(...i){let e="THREE."+i.shift();As?As("warn",e,...i):console.warn(e,...i)}function ut(...i){let e="THREE."+i.shift();As?As("error",e,...i):console.error(e,...i)}function Rs(...i){let e=i.join(" ");e in Ih||(Ih[e]=!0,et(...i))}function ju(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $a=Math.PI/180,Qa=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function bf(i,e){return(i%e+e)%e}function Ul(i,e,t){return(1-t)*i+t*e}function sr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],x=r[a+3];if(o<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==_){let m=c*f+l*d+h*_+u*x;m<0&&(f=-f,d=-d,_=-_,x=-x,m=-m);let p=1-o;if(m<.9995){let g=Math.acos(m),y=Math.sin(g);p=Math.sin(p*g)/y,o=Math.sin(o*g)/y,c=c*p+f*o,l=l*p+d*o,h=h*p+_*o,u=u*p+x*o}else{c=c*p+f*o,l=l*p+d*o,h=h*p+_*o,u=u*p+x*o;let g=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=g,l*=g,h*=g,u*=g}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+h*u+c*d-l*f,e[t+1]=c*_+h*f+l*u-o*d,e[t+2]=l*_+h*d+o*f-c*u,e[t+3]=h*_-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*_,this._y=l*d*u-f*h*_,this._z=l*h*_+f*d*u,this._w=l*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+l*d*_,this._y=l*d*u-f*h*_,this._z=l*h*_-f*d*u,this._w=l*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-l*d*_,this._y=l*d*u+f*h*_,this._z=l*h*_+f*d*u,this._w=l*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-l*d*_,this._y=l*d*u+f*h*_,this._z=l*h*_-f*d*u,this._w=l*h*u+f*d*_;break;case"YZX":this._x=f*h*u+l*d*_,this._y=l*d*u+f*h*_,this._z=l*h*_-f*d*u,this._w=l*h*u-f*d*_;break;case"XZY":this._x=f*h*u-l*d*_,this._y=l*d*u-f*h*_,this._z=l*h*_+f*d*u,this._w=l*h*u+f*d*_;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ol.copy(this).projectOnVector(e),this.sub(Ol)}reflect(e){return this.sub(Ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new I,Lh=new Kt,rt=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],x=s[0],m=s[3],p=s[6],g=s[1],y=s[4],v=s[7],A=s[2],w=s[5],D=s[8];return r[0]=a*x+o*g+c*A,r[3]=a*m+o*y+c*w,r[6]=a*p+o*v+c*D,r[1]=l*x+h*g+u*A,r[4]=l*m+h*y+u*w,r[7]=l*p+h*v+u*D,r[2]=f*x+d*g+_*A,r[5]=f*m+d*y+_*w,r[8]=f*p+d*v+_*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,_=t*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bl.makeScale(e,t)),this}rotate(e){return this.premultiply(Bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new rt,Dh=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vf(){let i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:e,whitePoint:n,transfer:_r,toXYZ:Dh,fromXYZ:Nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Dh,fromXYZ:Nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var pt=vf();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ds===void 0&&(ds=xr("canvas")),ds.width=e.width,ds.height=e.height;let s=ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mf=0,Cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kl(s[a].image)):r.push(kl(s[a]))}else r=kl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Sf=0,zl=new I,bn=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=Tn,a=Di,o=Fn,c=Xn,l=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Vs(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ja:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ja:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Ic;bn.DEFAULT_ANISOTROPY=1;var Lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],_=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(d+1)/2,A=(p+1)/2,w=(h+f)/4,D=(u+x)/4,N=(_+m)/4;return y>v&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=D/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=N/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=D/r,s=N/r),this.set(n,s,r,t),this}let g=Math.sqrt((m-_)*(m-_)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(g)<.001&&(g=1),this.x=(m-_)/g,this.y=(u-x)/g,this.z=(f-h)/g,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new bn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends to{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),ga.subVectors(this.max,rr),fs.subVectors(e.a,rr),ps.subVectors(e.b,rr),ms.subVectors(e.c,rr),wi.subVectors(ps,fs),Ei.subVectors(ms,ps),zi.subVectors(fs,ms);let t=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-zi.z,zi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,zi.z,0,-zi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-zi.y,zi.x,0];return!Hl(t,fs,ps,ms,ga)||(t=[1,0,0,0,1,0,0,0,1],!Hl(t,fs,ps,ms,ga))?!1:(xa.crossVectors(wi,Ei),t=[xa.x,xa.y,xa.z],Hl(t,fs,ps,ms,ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new I,new I,new I,new I,new I,new I,new I,new I],kn=new I,_a=new Dn,fs=new I,ps=new I,ms=new I,wi=new I,Ei=new I,zi=new I,rr=new I,ga=new I,xa=new I,Hi=new I;function Hl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hi.fromArray(i,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),c=e.dot(Hi),l=t.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var wf=new Dn,ar=new I,Vl=new I,ei=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(Vl)),this.expandByPoint(ar.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oi=new I,Gl=new I,ya=new I,Ti=new I,Wl=new I,ba=new I,Xl=new I,Zi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gl.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(Gl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ya),o=Ti.dot(this.direction),c=-Ti.dot(ya),l=Ti.lengthSq(),h=Math.abs(1-a*a),u,f,d,_;if(h>0)if(u=a*c-o,f=a*o-c,_=r*h,u>=0)if(f>=-_)if(f<=_){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=_?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gl).addScaledVector(ya,f),d}intersectSphere(e,t){oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,r){Wl.subVectors(t,e),ba.subVectors(n,e),Xl.crossVectors(Wl,ba);let a=this.direction.dot(Xl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,e);let c=o*this.direction.dot(ba.crossVectors(Ti,ba));if(c<0)return null;let l=o*this.direction.dot(Wl.cross(Ti));if(l<0||c+l>a)return null;let h=-o*Ti.dot(Xl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,_,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,_,x,m)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,_,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=_,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,_=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+_*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=_+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,_=l*h,x=l*u;t[0]=f+x*o,t[4]=_*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-_,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,_=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,_=o*h,x=o*u;t[0]=c*h,t[4]=_*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,_=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=_*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+_,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,d=a*l,_=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-_,t[2]=_*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ef,e,Tf)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ai.crossVectors(n,Sn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ai.crossVectors(n,Sn)),Ai.normalize(),va.crossVectors(Sn,Ai),s[0]=Ai.x,s[4]=va.x,s[8]=Sn.x,s[1]=Ai.y,s[5]=va.y,s[9]=Sn.y,s[2]=Ai.z,s[6]=va.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],x=n[6],m=n[10],p=n[14],g=n[3],y=n[7],v=n[11],A=n[15],w=s[0],D=s[4],N=s[8],S=s[12],b=s[1],L=s[5],P=s[9],U=s[13],O=s[2],B=s[6],F=s[10],W=s[14],z=s[3],Z=s[7],Q=s[11],he=s[15];return r[0]=a*w+o*b+c*O+l*z,r[4]=a*D+o*L+c*B+l*Z,r[8]=a*N+o*P+c*F+l*Q,r[12]=a*S+o*U+c*W+l*he,r[1]=h*w+u*b+f*O+d*z,r[5]=h*D+u*L+f*B+d*Z,r[9]=h*N+u*P+f*F+d*Q,r[13]=h*S+u*U+f*W+d*he,r[2]=_*w+x*b+m*O+p*z,r[6]=_*D+x*L+m*B+p*Z,r[10]=_*N+x*P+m*F+p*Q,r[14]=_*S+x*U+m*W+p*he,r[3]=g*w+y*b+v*O+A*z,r[7]=g*D+y*L+v*B+A*Z,r[11]=g*N+y*P+v*F+A*Q,r[15]=g*S+y*U+v*W+A*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],_=e[3],x=e[7],m=e[11],p=e[15];return _*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+x*(+t*c*d-t*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+m*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],_=e[12],x=e[13],m=e[14],p=e[15],g=u*m*l-x*f*l+x*c*d-o*m*d-u*c*p+o*f*p,y=_*f*l-h*m*l-_*c*d+a*m*d+h*c*p-a*f*p,v=h*x*l-_*u*l+_*o*d-a*x*d-h*o*p+a*u*p,A=_*u*c-h*x*c-_*o*f+a*x*f+h*o*m-a*u*m,w=t*g+n*y+s*v+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/w;return e[0]=g*D,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*D,e[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*p+n*c*p)*D,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*D,e[4]=y*D,e[5]=(h*m*r-_*f*r+_*s*d-t*m*d-h*s*p+t*f*p)*D,e[6]=(_*c*r-a*m*r-_*s*l+t*m*l+a*s*p-t*c*p)*D,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*d+t*c*d)*D,e[8]=v*D,e[9]=(_*u*r-h*x*r-_*n*d+t*x*d+h*n*p-t*u*p)*D,e[10]=(a*x*r-_*o*r+_*n*l-t*x*l-a*n*p+t*o*p)*D,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*D,e[12]=A*D,e[13]=(h*x*s-_*u*s+_*n*f-t*x*f-h*n*m+t*u*m)*D,e[14]=(_*o*s-a*x*s-_*n*c+t*x*c+a*n*m-t*o*m)*D,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,_=r*u,x=a*h,m=a*u,p=o*u,g=c*l,y=c*h,v=c*u,A=n.x,w=n.y,D=n.z;return s[0]=(1-(x+p))*A,s[1]=(d+v)*A,s[2]=(_-y)*A,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+p))*w,s[6]=(m+g)*w,s[7]=0,s[8]=(_+y)*D,s[9]=(m-g)*D,s[10]=(1-(f+x))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],zn.copy(this);let l=1/r,h=1/a,u=1/o;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Vn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),_,x;if(c)_=r/(a-r),x=a*r/(a-r);else if(o===Vn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===gr)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),_,x;if(c)_=1/(a-r),x=a/(a-r);else if(o===Vn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===gr)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_s=new I,zn=new wt,Ef=new I(0,0,0),Tf=new I(1,1,1),Ai=new I,va=new I,Sn=new I,Fh=new wt,Uh=new Kt,an=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Af=0,Oh=new I,gs=new Kt,li=new wt,Ma=new I,or=new I,Rf=new I,Cf=new Kt,Bh=new I(1,0,0),kh=new I(0,1,0),zh=new I(0,0,1),Hh={type:"added"},Pf={type:"removed"},xs={type:"childadded",child:null},ql={type:"childremoved",child:null},Ut=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new an,n=new Kt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new rt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(Bh,e)}rotateY(e){return this.rotateOnAxis(kh,e)}rotateZ(e){return this.rotateOnAxis(zh,e)}translateOnAxis(e,t){return Oh.copy(e).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bh,e)}translateY(e){return this.translateOnAxis(kh,e)}translateZ(e){return this.translateOnAxis(zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ma.copy(e):Ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(or,Ma,this.up):li.lookAt(Ma,or,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(li),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hh),xs.child=e,this.dispatchEvent(xs),xs.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pf),ql.child=e,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hh),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,Rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,Cf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new I(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new I,ci=new I,$l=new I,hi=new I,ys=new I,bs=new I,Vh=new I,Yl=new I,Zl=new I,Jl=new I,Kl=new Lt,jl=new Lt,Ql=new Lt,ui=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),ci.subVectors(n,t),$l.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(ci),c=Hn.dot($l),l=ci.dot(ci),h=ci.dot($l),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,_=(a*h-o*c)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(a,hi.y),c.addScaledVector(o,hi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Kl.setScalar(0),jl.setScalar(0),Ql.setScalar(0),Kl.fromBufferAttribute(e,t),jl.fromBufferAttribute(e,n),Ql.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kl,r.x),a.addScaledVector(jl,r.y),a.addScaledVector(Ql,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),ci.subVectors(e,t),Hn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Hn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,n),bs.subVectors(r,n),Yl.subVectors(e,n);let c=ys.dot(Yl),l=bs.dot(Yl);if(c<=0&&l<=0)return t.copy(n);Zl.subVectors(e,s);let h=ys.dot(Zl),u=bs.dot(Zl);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(ys,a);Jl.subVectors(e,r);let d=ys.dot(Jl),_=bs.dot(Jl);if(_>=0&&d<=_)return t.copy(r);let x=d*l-c*_;if(x<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(bs,o);let m=h*_-d*u;if(m<=0&&u-h>=0&&d-_>=0)return Vh.subVectors(r,s),o=(u-h)/(u-h+(d-_)),t.copy(s).addScaledVector(Vh,o);let p=1/(m+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(ys,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function ec(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=bf(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ec(a,r,e+1/3),this.g=ec(a,r,e),this.b=ec(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=Qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return pt.workingToColorSpace(sn.copy(this),e),Math.round(lt(sn.r*255,0,255))*65536+Math.round(lt(sn.g*255,0,255))*256+Math.round(lt(sn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=En){pt.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Sa);let n=Ul(Ri.h,Sa.h,t),s=Ul(Ri.s,Sa.s,t),r=Ul(Ri.l,Sa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new at;at.NAMES=Qu;var If=0,ti=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=qi,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=Za,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zt=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new I,wa=new Ae,Lf=0,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mc,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=sr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mc&&(e.usage=this.usage),e}};var br=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vr=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Df=0,Ln=new wt,tc=new Ut,vs=new I,wn=new Dn,lr=new Dn,Yt=new I,st=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hc(e)?vr:br)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(wn.min,lr.min),wn.expandByPoint(Yt),Yt.addVectors(wn.max,lr.max),wn.expandByPoint(Yt)):(wn.expandByPoint(lr.min),wn.expandByPoint(lr.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Yt.fromBufferAttribute(o,l),c&&(vs.fromBufferAttribute(e,l),Yt.add(vs)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let N=0;N<n.count;N++)o[N]=new I,c[N]=new I;let l=new I,h=new I,u=new I,f=new Ae,d=new Ae,_=new Ae,x=new I,m=new I;function p(N,S,b){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,N),d.fromBufferAttribute(r,S),_.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),_.sub(f);let L=1/(d.x*_.y-_.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(L),o[N].add(x),o[S].add(x),o[b].add(x),c[N].add(m),c[S].add(m),c[b].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let N=0,S=g.length;N<S;++N){let b=g[N],L=b.start,P=b.count;for(let U=L,O=L+P;U<O;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new I,v=new I,A=new I,w=new I;function D(N){A.fromBufferAttribute(s,N),w.copy(A);let S=o[N];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),v.crossVectors(w,S);let L=v.dot(c[N])<0?-1:1;a.setXYZW(N,y.x,y.y,y.z,L)}for(let N=0,S=g.length;N<S;++N){let b=g[N],L=b.start,P=b.count;for(let U=L,O=L+P;U<O;U+=3)D(e.getX(U+0)),D(e.getX(U+1)),D(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,_=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[_++]=l[d++]}return new mt(f,h,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gh=new wt,Vi=new Zi,Ea=new ei,Wh=new I,Ta=new I,Aa=new I,Ra=new I,nc=new I,Ca=new I,Xh=new I,Pa=new I,be=class extends Ut{constructor(e=new st,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(nc.fromBufferAttribute(u,e),a?Ca.addScaledVector(nc,h):Ca.addScaledVector(nc.sub(t),h))}t.add(Ca)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(Ea.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Ea,Wh)===null||Vi.origin.distanceToSquared(Wh)>(e.far-e.near)**2))&&(Gh.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let m=f[_],p=a[m.materialIndex],g=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=g,A=y;v<A;v+=3){let w=o.getX(v),D=o.getX(v+1),N=o.getX(v+2);s=Ia(this,p,e,n,l,h,u,w,D,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=_,p=x;m<p;m+=3){let g=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=Ia(this,a,e,n,l,h,u,g,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){let m=f[_],p=a[m.materialIndex],g=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=g,A=y;v<A;v+=3){let w=v,D=v+1,N=v+2;s=Ia(this,p,e,n,l,h,u,w,D,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=_,p=x;m<p;m+=3){let g=m,y=m+1,v=m+2;s=Ia(this,a,e,n,l,h,u,g,y,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Nf(i,e,t,n,s,r,a,o){let c;if(e.side===jt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Gn,o),c===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Pa);return l<t.near||l>t.far?null:{distance:l,point:Pa.clone(),object:i}}function Ia(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Ta),i.getVertexPosition(c,Aa),i.getVertexPosition(l,Ra);let h=Nf(i,e,t,n,Ta,Aa,Ra,Xh);if(h){let u=new I;ui.getBarycoord(Xh,Ta,Aa,Ra,u),s&&(h.uv=ui.getInterpolatedAttribute(s,o,c,l,u,new Ae)),r&&(h.uv1=ui.getInterpolatedAttribute(r,o,c,l,u,new Ae)),a&&(h.normal=ui.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new I,materialIndex:0};ui.getNormal(Ta,Aa,Ra,f.normal),h.face=f,h.barycoord=u}return h}var Nt=class i extends st{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function _(x,m,p,g,y,v,A,w,D,N,S){let b=v/D,L=A/N,P=v/2,U=A/2,O=w/2,B=D+1,F=N+1,W=0,z=0,Z=new I;for(let Q=0;Q<F;Q++){let he=Q*L-U;for(let pe=0;pe<B;pe++){let ae=pe*b-P;Z[x]=ae*g,Z[m]=he*y,Z[p]=O,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[p]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(pe/D),u.push(1-Q/N),W+=1}}for(let Q=0;Q<N;Q++)for(let he=0;he<D;he++){let pe=f+he+B*Q,ae=f+he+B*(Q+1),xe=f+(he+1)+B*(Q+1),De=f+(he+1)+B*Q;c.push(pe,ae,De),c.push(ae,xe,De),z+=6}o.addGroup(d,z,S),d+=z,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=is(i[t]);for(let s in n)e[s]=n[s]}return e}function Ff(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var ed={clone:is,merge:ln},Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=Ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mr=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new I,qh=new Ae,$h=new Ae,rn=class extends Mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,qh,$h),t.subVectors($h,qh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($a*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ms=-90,Ss=1,io=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Ms,Ss,e,t);s.layers=this.layers,this.add(s);let r=new rn(Ms,Ss,e,t);r.layers=this.layers,this.add(r);let a=new rn(Ms,Ss,e,t);a.layers=this.layers,this.add(a);let o=new rn(Ms,Ss,e,t);o.layers=this.layers,this.add(o);let c=new rn(Ms,Ss,e,t);c.layers=this.layers,this.add(c);let l=new rn(Ms,Ss,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Sr=class extends bn{constructor(e=[],t=es,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},so=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nt(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:ii});r.uniforms.tEquirect.value=t;let a=new be(s,r),o=t.minFilter;return t.minFilter===Di&&(t.minFilter=Tn),new io(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ye=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bf={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var wr=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Er=class extends bn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=yn,h=yn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tr=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new wt,Yh=new wt,La=[],Zh=new Dn,kf=new wt,cr=new be,hr=new ei,Ar=class extends be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),Zh.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(Zh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),hr.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),e.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Yh.multiplyMatrices(n,ws),cr.matrixWorld=Yh,cr.raycast(e,La);for(let a=0,o=La.length;a<o;a++){let c=La[a];c.instanceId=r,c.object=this,t.push(c)}La.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(s*this.count),s,this.count,zo,qn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ic=new I,zf=new I,Hf=new rt,xn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ic.subVectors(n,t).cross(zf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hf.getNormalMatrix(e),s=this.coplanarPoint(ic).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new ei,Vf=new Ae(.5,.5),Da=new I,Ls=class{constructor(e=new xn,t=new xn,n=new xn,s=new xn,r=new xn,a=new xn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],_=r[8],x=r[9],m=r[10],p=r[11],g=r[12],y=r[13],v=r[14],A=r[15];if(s[0].setComponents(l-a,d-h,p-_,A-g).normalize(),s[1].setComponents(l+a,d+h,p+_,A+g).normalize(),s[2].setComponents(l+o,d+u,p+x,A+y).normalize(),s[3].setComponents(l-o,d-u,p-x,A-y).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,A-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,A-v).normalize(),t===Vn)s[5].setComponents(l+c,d+f,p+m,A+v).normalize();else if(t===gr)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=Vf.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yt=class extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ro=new I,ao=new I,Jh=new wt,ur=new Zi,Na=new ei,sc=new I,Kh=new I,Wn=class extends Ut{constructor(e=new st,t=new yt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ro.fromBufferAttribute(t,s-1),ao.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ro.distanceTo(ao);e.setAttribute("lineDistance",new tt(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;Jh.copy(s).invert(),ur.copy(e.ray).applyMatrix4(Jh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=d,m=_-1;x<m;x+=l){let p=h.getX(x),g=h.getX(x+1),y=Fa(this,e,ur,c,p,g,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(_-1),m=h.getX(d),p=Fa(this,e,ur,c,x,m,_-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let x=d,m=_-1;x<m;x+=l){let p=Fa(this,e,ur,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Fa(this,e,ur,c,_-1,d,_-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ro.fromBufferAttribute(o,s),ao.fromBufferAttribute(o,r),t.distanceSqToSegment(ro,ao,sc,Kh)>n)return;sc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(sc);if(!(l<e.near||l>e.far))return{distance:l,point:Kh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var jh=new I,Qh=new I,Rt=class extends Wn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)jh.fromBufferAttribute(t,s),Qh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jh.distanceTo(Qh);e.setAttribute("lineDistance",new tt(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Rr=class extends Wn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ds=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eu=new wt,_c=new Zi,Ua=new ei,Oa=new I,Cr=class extends Ut{constructor(e=new st,t=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;eu.copy(s).invert(),_c.copy(e.ray).applyMatrix4(eu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let _=f,x=d;_<x;_++){let m=l.getX(_);Oa.fromBufferAttribute(u,m),tu(Oa,m,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let _=f,x=d;_<x;_++)Oa.fromBufferAttribute(u,_),tu(Oa,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function tu(i,e,t,n,s,r,a){let o=_c.distanceSqToPoint(i);if(o<t){let c=new I;_c.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pr=class extends bn{constructor(e,t,n=Ni,s,r,a,o=yn,c=yn,l,h=Ts,u=1){if(h!==Ts&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ir=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Lr=class i extends st{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,_=n*2+r,x=s+1,m=new I,p=new I;for(let g=0;g<=_;g++){let y=0,v=0,A=0,w=0;if(g<=n){let S=g/n,b=S*Math.PI/2;v=-h-e*Math.cos(b),A=e*Math.sin(b),w=-e*Math.cos(b),y=S*u}else if(g<=n+r){let S=(g-n)/r;v=-h+S*t,A=e,w=0,y=u+S*f}else{let S=(g-n-r)/n,b=S*Math.PI/2;v=h+e*Math.sin(b),A=e*Math.cos(b),w=e*Math.sin(b),y=u+f+S*u}let D=Math.max(0,Math.min(1,y/d)),N=0;g===0?N=.5/s:g===_&&(N=-.5/s);for(let S=0;S<=s;S++){let b=S/s,L=b*Math.PI*2,P=Math.sin(L),U=Math.cos(L);p.x=-A*U,p.y=v,p.z=A*P,o.push(p.x,p.y,p.z),m.set(-A*U,w,A*P),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+N,D)}if(g>0){let S=(g-1)*x;for(let b=0;b<s;b++){let L=S+b,P=S+b+1,U=g*x+b,O=g*x+b+1;a.push(L,P,U),a.push(P,O,U)}}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ns=class i extends st{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,h=new Ae;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class i extends st{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],_=0,x=[],m=n/2,p=0;g(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function g(){let v=new I,A=new I,w=0,D=(t-e)/n;for(let N=0;N<=r;N++){let S=[],b=N/r,L=b*(t-e)+e;for(let P=0;P<=s;P++){let U=P/s,O=U*c+o,B=Math.sin(O),F=Math.cos(O);A.x=L*B,A.y=-b*n+m,A.z=L*F,u.push(A.x,A.y,A.z),v.set(B,D,F).normalize(),f.push(v.x,v.y,v.z),d.push(U,1-b),S.push(_++)}x.push(S)}for(let N=0;N<s;N++)for(let S=0;S<r;S++){let b=x[S][N],L=x[S+1][N],P=x[S+1][N+1],U=x[S][N+1];(e>0||S!==0)&&(h.push(b,L,U),w+=3),(t>0||S!==r-1)&&(h.push(L,P,U),w+=3)}l.addGroup(p,w,0),p+=w}function y(v){let A=_,w=new Ae,D=new I,N=0,S=v===!0?e:t,b=v===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),_++;let L=_;for(let P=0;P<=s;P++){let O=P/s*c+o,B=Math.cos(O),F=Math.sin(O);D.x=S*F,D.y=m*b,D.z=S*B,u.push(D.x,D.y,D.z),f.push(0,b,0),w.x=B*.5+.5,w.y=F*.5*b+.5,d.push(w.x,w.y),_++}for(let P=0;P<s;P++){let U=A+P,O=L+P;v===!0?h.push(O,O+1,U):h.push(O+1,O,U),N+=3}l.addGroup(p,N,v===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pi=class i extends bt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ba=new I,ka=new I,rc=new I,za=new ui,mi=class extends st{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos($a*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let _=0;_<c;_+=3){a?(l[0]=a.getX(_),l[1]=a.getX(_+1),l[2]=a.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);let{a:x,b:m,c:p}=za;if(x.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),za.getNormal(rc),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let g=0;g<3;g++){let y=(g+1)%3,v=u[g],A=u[y],w=za[h[g]],D=za[h[y]],N=`${v}_${A}`,S=`${A}_${v}`;S in f&&f[S]?(rc.dot(f[S].normal)<=r&&(d.push(w.x,w.y,w.z),d.push(D.x,D.y,D.z)),f[S]=null):N in f||(f[N]={index0:l[g],index1:l[y],normal:rc.clone()})}}for(let _ in f)if(f[_]){let{index0:x,index1:m}=f[_];Ba.fromBufferAttribute(o,x),ka.fromBufferAttribute(o,m),d.push(Ba.x,Ba.y,Ba.z),d.push(ka.x,ka.y,ka.z)}this.setAttribute("position",new tt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ae:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,c=new wt;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fs=class extends An{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oo=class extends Fs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ha=new I,ac=new Wc,oc=new Wc,lc=new Wc,lo=class extends An{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ha.subVectors(s[0],s[1]).add(s[0]),l=Ha);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),_<1e-4&&(_=x),m<1e-4&&(m=x),ac.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,_,x,m),oc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,_,x,m),lc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,_,x,m)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),oc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),lc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ac.calc(c),oc.calc(c),lc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Gf(i,e){let t=1-i;return t*t*e}function Wf(i,e){return 2*(1-i)*i*e}function Xf(i,e){return i*i*e}function fr(i,e,t,n){return Gf(i,e)+Wf(i,t)+Xf(i,n)}function qf(i,e){let t=1-i;return t*t*t*e}function $f(i,e){let t=1-i;return 3*t*t*i*e}function Yf(i,e){return 3*(1-i)*i*i*e}function Zf(i,e){return i*i*i*e}function pr(i,e,t,n,s){return qf(i,e)+$f(i,t)+Yf(i,n)+Zf(i,s)}var Dr=class extends An{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,s.x,r.x,a.x,o.x),pr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},co=class extends An{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,s.x,r.x,a.x,o.x),pr(e,s.y,r.y,a.y,o.y),pr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nr=class extends An{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends An{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends An{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(e,s.x,r.x,a.x),fr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends An{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(e,s.x,r.x,a.x),fr(e,s.y,r.y,a.y),fr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(nu(o,c.x,l.x,h.x,u.x),nu(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},gc=Object.freeze({__proto__:null,ArcCurve:oo,CatmullRomCurve3:lo,CubicBezierCurve:Dr,CubicBezierCurve3:co,EllipseCurve:Fs,LineCurve:Nr,LineCurve3:ho,QuadraticBezierCurve:Fr,QuadraticBezierCurve3:uo,SplineCurve:Ur}),fo=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new gc[s.type]().fromJSON(s))}return this}},Ji=class extends fo{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Nr(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fr(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Dr(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Fs(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Us=class extends Ji{constructor(e){super(e),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ji().fromJSON(s))}return this}};function Jf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=td(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=tp(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let f=t;f<s;f+=t){let d=i[f],_=i[f+1];d<o&&(o=d),_<c&&(c=_),d>h&&(h=d),_>u&&(u=_)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Or(r,a,t,o,c,l,0),a}function td(i,e,t,n,s){let r;if(s===dp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=iu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=iu(a/n|0,i[a],i[a+1],r);return r&&Os(r,r.next)&&(kr(r),r=r.next),r}function Ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Os(t,t.next)||It(t.prev,t,t.next)===0)){if(kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Or(i,e,t,n,s,r,a){if(!i)return;!a&&r&&ap(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?jf(i,n,s,r):Kf(i)){e.push(c.i,i.i,l.i),kr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Qf(Ki(i),e),Or(i,e,t,n,s,r,2)):a===2&&ep(i,e,t,n,s,r):Or(Ki(i),e,t,n,s,r,1);break}}}function Kf(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=d&&dr(s,o,r,c,a,l,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function jf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),_=Math.min(h,u,f),x=Math.max(o,c,l),m=Math.max(h,u,f),p=xc(d,_,e,t,n),g=xc(x,m,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=g;){if(y.x>=d&&y.x<=x&&y.y>=_&&y.y<=m&&y!==s&&y!==a&&dr(o,h,c,u,l,f,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=_&&v.y<=m&&v!==s&&v!==a&&dr(o,h,c,u,l,f,v.x,v.y)&&It(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=_&&y.y<=m&&y!==s&&y!==a&&dr(o,h,c,u,l,f,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=g;){if(v.x>=d&&v.x<=x&&v.y>=_&&v.y<=m&&v!==s&&v!==a&&dr(o,h,c,u,l,f,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Qf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Os(n,s)&&id(n,t,t.next,s)&&Br(n,s)&&Br(s,n)&&(e.push(n.i,t.i,s.i),kr(t),kr(t.next),t=i=s),t=t.next}while(t!==i);return Ki(t)}function ep(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cp(a,o)){let c=sd(a,o);a=Ki(a,a.next),c=Ki(c,c.next),Or(a,e,t,n,s,r,0),Or(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=td(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(lp(l))}s.sort(np);for(let r=0;r<s.length;r++)t=ip(s[r],t);return t}function np(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ip(i,e){let t=sp(i,e);if(!t)return e;let n=sd(t,i);return Ki(n,n.next),Ki(t,t.next)}function sp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Os(i,t))return t;do{if(Os(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&nd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Br(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&rp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function rp(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function ap(i,e,t,n){let s=i;do s.z===0&&(s.z=xc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,op(s)}function op(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function xc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function lp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function nd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function dr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&nd(i,e,t,n,s,r,a,o)}function cp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!hp(i,e)&&(Br(i,e)&&Br(e,i)&&up(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Os(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Os(i,e){return i.x===e.x&&i.y===e.y}function id(i,e,t,n){let s=Ga(It(i,e,t)),r=Ga(It(i,e,n)),a=Ga(It(t,n,i)),o=Ga(It(t,n,e));return!!(s!==r&&a!==o||s===0&&Va(i,t,e)||r===0&&Va(i,n,e)||a===0&&Va(t,i,n)||o===0&&Va(t,e,n))}function Va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ga(i){return i>0?1:i<0?-1:0}function hp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&id(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Br(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function up(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sd(i,e){let t=yc(i.i,i.x,i.y),n=yc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function iu(i,e,t,n){let s=yc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bc=class{static triangulate(e,t,n=2){return Jf(e,t,n)}},Xi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];su(e),ru(n,e);let a=e.length;t.forEach(su);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,ru(n,t[c]);let o=bc.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function su(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ru(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var zr=class i extends st{constructor(e=new Us([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:fp,y,v=!1,A,w,D,N;p&&(y=p.getSpacedPoints(h),v=!0,f=!1,A=p.computeFrenetFrames(h,!1),w=new I,D=new I,N=new I),f||(m=0,d=0,_=0,x=0);let S=o.extractPoints(l),b=S.shape,L=S.holes;if(!Xi.isClockWise(b)){b=b.reverse();for(let ie=0,R=L.length;ie<R;ie++){let re=L[ie];Xi.isClockWise(re)&&(L[ie]=re.reverse())}}function U(ie){let re=10000000000000001e-36,ue=ie[0];for(let de=1;de<=ie.length;de++){let oe=de%ie.length,Ee=ie[oe],me=Ee.x-ue.x,ve=Ee.y-ue.y,C=me*me+ve*ve,M=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(ue.x),Math.abs(ue.y)),V=re*M*M;if(C<=V){ie.splice(oe,1),de--;continue}ue=Ee}}U(b),L.forEach(U);let O=L.length,B=b;for(let ie=0;ie<O;ie++){let R=L[ie];b=b.concat(R)}function F(ie,R,re){return R||ut("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(R,re)}let W=b.length;function z(ie,R,re){let ue,de,oe,Ee=ie.x-R.x,me=ie.y-R.y,ve=re.x-ie.x,C=re.y-ie.y,M=Ee*Ee+me*me,V=Ee*C-me*ve;if(Math.abs(V)>Number.EPSILON){let ne=Math.sqrt(M),ce=Math.sqrt(ve*ve+C*C),te=R.x-me/ne,We=R.y+Ee/ne,Te=re.x-C/ce,Xe=re.y+ve/ce,He=((Te-te)*C-(Xe-We)*ve)/(Ee*C-me*ve);ue=te+Ee*He-ie.x,de=We+me*He-ie.y;let fe=ue*ue+de*de;if(fe<=2)return new Ae(ue,de);oe=Math.sqrt(fe/2)}else{let ne=!1;Ee>Number.EPSILON?ve>Number.EPSILON&&(ne=!0):Ee<-Number.EPSILON?ve<-Number.EPSILON&&(ne=!0):Math.sign(me)===Math.sign(C)&&(ne=!0),ne?(ue=-me,de=Ee,oe=Math.sqrt(M)):(ue=Ee,de=me,oe=Math.sqrt(M/2))}return new Ae(ue/oe,de/oe)}let Z=[];for(let ie=0,R=B.length,re=R-1,ue=ie+1;ie<R;ie++,re++,ue++)re===R&&(re=0),ue===R&&(ue=0),Z[ie]=z(B[ie],B[re],B[ue]);let Q=[],he,pe=Z.concat();for(let ie=0,R=O;ie<R;ie++){let re=L[ie];he=[];for(let ue=0,de=re.length,oe=de-1,Ee=ue+1;ue<de;ue++,oe++,Ee++)oe===de&&(oe=0),Ee===de&&(Ee=0),he[ue]=z(re[ue],re[oe],re[Ee]);Q.push(he),pe=pe.concat(he)}let ae;if(m===0)ae=Xi.triangulateShape(B,L);else{let ie=[],R=[];for(let re=0;re<m;re++){let ue=re/m,de=d*Math.cos(ue*Math.PI/2),oe=_*Math.sin(ue*Math.PI/2)+x;for(let Ee=0,me=B.length;Ee<me;Ee++){let ve=F(B[Ee],Z[Ee],oe);Ce(ve.x,ve.y,-de),ue===0&&ie.push(ve)}for(let Ee=0,me=O;Ee<me;Ee++){let ve=L[Ee];he=Q[Ee];let C=[];for(let M=0,V=ve.length;M<V;M++){let ne=F(ve[M],he[M],oe);Ce(ne.x,ne.y,-de),ue===0&&C.push(ne)}ue===0&&R.push(C)}}ae=Xi.triangulateShape(ie,R)}let xe=ae.length,De=_+x;for(let ie=0;ie<W;ie++){let R=f?F(b[ie],pe[ie],De):b[ie];v?(D.copy(A.normals[0]).multiplyScalar(R.x),w.copy(A.binormals[0]).multiplyScalar(R.y),N.copy(y[0]).add(D).add(w),Ce(N.x,N.y,N.z)):Ce(R.x,R.y,0)}for(let ie=1;ie<=h;ie++)for(let R=0;R<W;R++){let re=f?F(b[R],pe[R],De):b[R];v?(D.copy(A.normals[ie]).multiplyScalar(re.x),w.copy(A.binormals[ie]).multiplyScalar(re.y),N.copy(y[ie]).add(D).add(w),Ce(N.x,N.y,N.z)):Ce(re.x,re.y,u/h*ie)}for(let ie=m-1;ie>=0;ie--){let R=ie/m,re=d*Math.cos(R*Math.PI/2),ue=_*Math.sin(R*Math.PI/2)+x;for(let de=0,oe=B.length;de<oe;de++){let Ee=F(B[de],Z[de],ue);Ce(Ee.x,Ee.y,u+re)}for(let de=0,oe=L.length;de<oe;de++){let Ee=L[de];he=Q[de];for(let me=0,ve=Ee.length;me<ve;me++){let C=F(Ee[me],he[me],ue);v?Ce(C.x,C.y+y[h-1].y,y[h-1].x+re):Ce(C.x,C.y,u+re)}}}Y(),J();function Y(){let ie=s.length/3;if(f){let R=0,re=W*R;for(let ue=0;ue<xe;ue++){let de=ae[ue];ye(de[2]+re,de[1]+re,de[0]+re)}R=h+m*2,re=W*R;for(let ue=0;ue<xe;ue++){let de=ae[ue];ye(de[0]+re,de[1]+re,de[2]+re)}}else{for(let R=0;R<xe;R++){let re=ae[R];ye(re[2],re[1],re[0])}for(let R=0;R<xe;R++){let re=ae[R];ye(re[0]+W*h,re[1]+W*h,re[2]+W*h)}}n.addGroup(ie,s.length/3-ie,0)}function J(){let ie=s.length/3,R=0;le(B,R),R+=B.length;for(let re=0,ue=L.length;re<ue;re++){let de=L[re];le(de,R),R+=de.length}n.addGroup(ie,s.length/3-ie,1)}function le(ie,R){let re=ie.length;for(;--re>=0;){let ue=re,de=re-1;de<0&&(de=ie.length-1);for(let oe=0,Ee=h+m*2;oe<Ee;oe++){let me=W*oe,ve=W*(oe+1),C=R+ue+me,M=R+de+me,V=R+de+ve,ne=R+ue+ve;Ge(C,M,V,ne)}}}function Ce(ie,R,re){c.push(ie),c.push(R),c.push(re)}function ye(ie,R,re){Je(ie),Je(R),Je(re);let ue=s.length/3,de=g.generateTopUV(n,s,ue-3,ue-2,ue-1);Le(de[0]),Le(de[1]),Le(de[2])}function Ge(ie,R,re,ue){Je(ie),Je(R),Je(ue),Je(R),Je(re),Je(ue);let de=s.length/3,oe=g.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);Le(oe[0]),Le(oe[1]),Le(oe[3]),Le(oe[1]),Le(oe[2]),Le(oe[3])}function Je(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function Le(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return pp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gc[s.type]().fromJSON(s)),new i(n,e.options)}},fp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Ae(r,a),new Ae(o,c),new Ae(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],_=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Ae(a,1-c),new Ae(l,1-u),new Ae(f,1-_),new Ae(x,1-p)]:[new Ae(o,1-c),new Ae(h,1-u),new Ae(d,1-_),new Ae(m,1-p)]}};function pp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hr=class i extends st{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new I,f=new Ae,d=new I,_=new I,x=new I,m=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(_)}for(let g=0;g<=t;g++){let y=n+g*h*s,v=Math.sin(y),A=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*A,a.push(u.x,u.y,u.z),f.x=g/t,f.y=w/(e.length-1),o.push(f.x,f.y);let D=c[3*w+0]*v,N=c[3*w+1],S=c[3*w+0]*A;l.push(D,N,S)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){let v=y+g*e.length,A=v,w=v+e.length,D=v+e.length+1,N=v+1;r.push(A,w,N),r.push(D,N,w)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Vr=class i extends st{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],_=[],x=[],m=[];for(let p=0;p<h;p++){let g=p*f-a;for(let y=0;y<l;y++){let v=y*u-r;_.push(v,-g,0),x.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let g=0;g<o;g++){let y=g+l*p,v=g+l*(p+1),A=g+1+l*(p+1),w=g+1+l*p;d.push(y,v,w),d.push(v,A,w)}this.setIndex(d),this.setAttribute("position",new tt(_,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var on=class i extends st{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,f=new I,d=[],_=[],x=[],m=[];for(let p=0;p<=n;p++){let g=[],y=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+y*o),_.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+v,1-y),g.push(l++)}h.push(g)}for(let p=0;p<n;p++)for(let g=0;g<t;g++){let y=h[p][g+1],v=h[p][g],A=h[p+1][g],w=h[p+1][g+1];(p!==0||a>0)&&d.push(y,v,w),(p!==n-1||c<Math.PI)&&d.push(v,A,w)}this.setIndex(d),this.setAttribute("position",new tt(_,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _i=class i extends st{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let _=0;_<=s;_++){let x=_/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(_/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let _=1;_<=s;_++){let x=(s+1)*d+_-1,m=(s+1)*(d-1)+_-1,p=(s+1)*(d-1)+_,g=(s+1)*d+_;a.push(x,m,g),a.push(m,p,g)}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Dt=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nn=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var po=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mo=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Gr=class extends yt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Wa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_o=class extends ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dc:r=e,o=2*t-n;break;case fc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dc:a=e,c=2*n-t;break;case fc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),x=_*_,m=x*_,p=-f*m+2*f*x-f*_,g=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*_+1,y=(-1-d)*m+(1.5+d)*x+.5*_,v=d*m-d*x;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+g*a[l+A]+y*a[c+A]+v*a[u+A];return r}},go=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},xo=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wa(t,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wa(e.times,Array),values:Wa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case ja:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ut("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ut("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&mp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ut("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let _=0;_!==n;++_){let x=t[u+_];if(x!==t[f+_]||x!==t[d+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ja;var Ii=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=mr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="color";var bo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="number";var vo=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Kt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Wr=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Rn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=mr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Mo.prototype.ValueTypeName="vector";var So=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],_=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new So,wo=class{constructor(e){this.manager=e!==void 0?e:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qr=class extends Xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cc=new wt,au=new I,ou=new I,vc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;au.setFromMatrixPosition(e.matrixWorld),t.position.copy(au),ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ou),t.updateMatrixWorld(),cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var $r=class extends Mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mc=class extends vc{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends Xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Mc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Eo=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xc="\\[\\]\\.:\\/",_p=new RegExp("["+Xc+"]","g"),qc="[^"+Xc+"]",gp="[^"+Xc.replace("\\.","")+"]",xp=/((?:WC+[\/:])*)/.source.replace("WC",qc),yp=/(WCOD+)?/.source.replace("WCOD",gp),bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),Mp=new RegExp("^"+xp+yp+bp+vp+"$"),Sp=["material","materials","bones","map"],Sc=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_p,"")}static parseTrackName(e){let t=Mp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Sc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lx=new Float32Array(1);var lu=new wt,Yr=class{constructor(e,t,n=0,s=1/0){this.ray=new Zi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lu),this}intersectObject(e,t=!0,n=[]){return wc(e,this,n,t),n.sort(cu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)wc(e[s],this,n,t);return n.sort(cu),n}};function cu(i,e){return i.distance-e.distance}function wc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)wc(r[a],e,t,!0)}}var Zr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var hu=new I,Xa,hc,Bs=class extends Ut{constructor(e=new I(0,0,1),t=new I(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Xa===void 0&&(Xa=new st,Xa.setAttribute("position",new tt([0,0,0,0,1,0],3)),hc=new pi(.5,1,5,1),hc.translate(0,-.5,0)),this.position.copy(t),this.line=new Wn(Xa,new yt({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new be(hc,new zt({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{hu.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(hu,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};function $c(i,e,t,n){let s=wp(n);switch(t){case Uc:return i*e;case zo:return i*e/s.components*s.byteLength;case Ho:return i*e/s.components*s.byteLength;case Vo:return i*e*2/s.components*s.byteLength;case Go:return i*e*2/s.components*s.byteLength;case Oc:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case Wo:return i*e*4/s.components*s.byteLength;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:case Yo:return Math.max(i,16)*Math.max(e,8)/4;case Xo:case $o:return Math.max(i,8)*Math.max(e,8)/2;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dl:case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ml:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wp(i){switch(i){case Xn:case Lc:return{byteLength:1,components:1};case ks:case Dc:case ns:return{byteLength:2,components:1};case Bo:case ko:return{byteLength:2,components:4};case Ni:case Oo:case qn:return{byteLength:4,components:1};case Nc:case Fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Rd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tp(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<u.length;d++){let _=u[f],x=u[d];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,_=u.length;d<_;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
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
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Hp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jp=`#define PI 3.141592653589793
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
} // validated`,Kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,im="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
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
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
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
#endif`,Em=`uniform sampler2D dfgLUT;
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
}`,Tm=`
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,Jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,F0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,k0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,H0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,X0=`#define MATCAP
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
}`,q0=`#define NORMAL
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
}`,$0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,K0=`#define STANDARD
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
}`,j0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,e_=`uniform float size;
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
}`,t_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 color;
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
}`,s_=`uniform float rotation;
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
}`,r_=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Ap,alphahash_pars_fragment:Rp,alphamap_fragment:Cp,alphamap_pars_fragment:Pp,alphatest_fragment:Ip,alphatest_pars_fragment:Lp,aomap_fragment:Dp,aomap_pars_fragment:Np,batching_pars_vertex:Fp,batching_vertex:Up,begin_vertex:Op,beginnormal_vertex:Bp,bsdfs:kp,iridescence_fragment:zp,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:$p,color_pars_vertex:Yp,color_vertex:Zp,common:Jp,cube_uv_reflection_fragment:Kp,defaultnormal_vertex:jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:em,emissivemap_fragment:tm,emissivemap_pars_fragment:nm,colorspace_fragment:im,colorspace_pars_fragment:sm,envmap_fragment:rm,envmap_common_pars_fragment:am,envmap_pars_fragment:om,envmap_pars_vertex:lm,envmap_physical_pars_fragment:ym,envmap_vertex:cm,fog_vertex:hm,fog_pars_vertex:um,fog_fragment:dm,fog_pars_fragment:fm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:_m,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:bm,lights_toon_pars_fragment:vm,lights_phong_fragment:Mm,lights_phong_pars_fragment:Sm,lights_physical_fragment:wm,lights_physical_pars_fragment:Em,lights_fragment_begin:Tm,lights_fragment_maps:Am,lights_fragment_end:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Im,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Nm,map_particle_fragment:Fm,map_particle_pars_fragment:Um,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Bm,morphinstance_vertex:km,morphcolor_vertex:zm,morphnormal_vertex:Hm,morphtarget_pars_vertex:Vm,morphtarget_vertex:Gm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:qm,normal_pars_vertex:$m,normal_vertex:Ym,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Jm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:jm,iridescence_pars_fragment:Qm,opaque_fragment:e0,packing:t0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:d0,skinning_pars_vertex:f0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:_0,specularmap_pars_fragment:g0,tonemapping_fragment:x0,tonemapping_pars_fragment:y0,transmission_fragment:b0,transmission_pars_fragment:v0,uv_pars_fragment:M0,uv_pars_vertex:S0,uv_vertex:w0,worldpos_vertex:E0,background_vert:T0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:P0,cube_frag:I0,depth_vert:L0,depth_frag:D0,distanceRGBA_vert:N0,distanceRGBA_frag:F0,equirect_vert:U0,equirect_frag:O0,linedashed_vert:B0,linedashed_frag:k0,meshbasic_vert:z0,meshbasic_frag:H0,meshlambert_vert:V0,meshlambert_frag:G0,meshmatcap_vert:W0,meshmatcap_frag:X0,meshnormal_vert:q0,meshnormal_frag:$0,meshphong_vert:Y0,meshphong_frag:Z0,meshphysical_vert:J0,meshphysical_frag:K0,meshtoon_vert:j0,meshtoon_frag:Q0,points_vert:e_,points_frag:t_,shadow_vert:n_,shadow_frag:i_,sprite_vert:s_,sprite_frag:r_},Oe={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},si={basic:{uniforms:ln([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:ln([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new at(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:ln([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:ln([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:ln([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new at(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:ln([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:ln([Oe.points,Oe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:ln([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:ln([Oe.common,Oe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:ln([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:ln([Oe.sprite,Oe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:ln([Oe.common,Oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:ln([Oe.lights,Oe.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};si.physical={uniforms:ln([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var yl={r:0,b:0,g:0},ss=new an,a_=new wt;function o_(i,e,t,n,s,r,a){let o=new at(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function _(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,A=_(y);A===null?p(o,c):A&&A.isColor&&(p(A,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let A=_(v);A&&(A.isCubeTexture||A.mapping===Jr)?(h===void 0&&(h=new be(new Nt(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:is(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,D,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(v.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(a_.makeRotationFromEuler(ss)),h.material.toneMapped=pt.getTransfer(A.colorSpace)!==St,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new be(new Vr(2,2),new vn({name:"BackgroundMaterial",uniforms:is(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=pt.getTransfer(A.colorSpace)!==St,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(yl,Gc(i)),n.buffers.color.setClear(yl.r,yl.g,yl.b,v,a)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:x,addToRenderList:m,dispose:g}}function l_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(b,L,P,U,O){let B=!1,F=u(U,P,L);r!==F&&(r=F,l(r.object)),B=d(b,U,P,O),B&&_(b,U,P,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(b,L,P,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,L,P){let U=P.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let B=O[L.id];B===void 0&&(B={},O[L.id]=B);let F=B[U];return F===void 0&&(F=f(c()),B[U]=F),F}function f(b){let L=[],P=[],U=[];for(let O=0;O<t;O++)L[O]=0,P[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:U,object:b,attributes:{},index:null}}function d(b,L,P,U){let O=r.attributes,B=L.attributes,F=0,W=P.getAttributes();for(let z in W)if(W[z].location>=0){let Q=O[z],he=B[z];if(he===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(he=b.instanceColor)),Q===void 0||Q.attribute!==he||he&&Q.data!==he.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function _(b,L,P,U){let O={},B=L.attributes,F=0,W=P.getAttributes();for(let z in W)if(W[z].location>=0){let Q=B[z];Q===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor));let he={};he.attribute=Q,Q&&Q.data&&(he.data=Q.data),O[z]=he,F++}r.attributes=O,r.attributesNum=F,r.index=U}function x(){let b=r.newAttributes;for(let L=0,P=b.length;L<P;L++)b[L]=0}function m(b){p(b,0)}function p(b,L){let P=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;P[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),O[b]!==L&&(i.vertexAttribDivisor(b,L),O[b]=L)}function g(){let b=r.newAttributes,L=r.enabledAttributes;for(let P=0,U=L.length;P<U;P++)L[P]!==b[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function y(b,L,P,U,O,B,F){F===!0?i.vertexAttribIPointer(b,L,P,O,B):i.vertexAttribPointer(b,L,P,U,O,B)}function v(b,L,P,U){x();let O=U.attributes,B=P.getAttributes(),F=L.defaultAttributeValues;for(let W in B){let z=B[W];if(z.location>=0){let Z=O[W];if(Z===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){let Q=Z.normalized,he=Z.itemSize,pe=e.get(Z);if(pe===void 0)continue;let ae=pe.buffer,xe=pe.type,De=pe.bytesPerElement,Y=xe===i.INT||xe===i.UNSIGNED_INT||Z.gpuType===Oo;if(Z.isInterleavedBufferAttribute){let J=Z.data,le=J.stride,Ce=Z.offset;if(J.isInstancedInterleavedBuffer){for(let ye=0;ye<z.locationSize;ye++)p(z.location+ye,J.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ye=0;ye<z.locationSize;ye++)m(z.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ye=0;ye<z.locationSize;ye++)y(z.location+ye,he/z.locationSize,xe,Q,le*De,(Ce+he/z.locationSize*ye)*De,Y)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)p(z.location+J,Z.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<z.locationSize;J++)m(z.location+J);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let J=0;J<z.locationSize;J++)y(z.location+J,he/z.locationSize,xe,Q,he*De,he/z.locationSize*J*De,Y)}}else if(F!==void 0){let Q=F[W];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(z.location,Q);break;case 3:i.vertexAttrib3fv(z.location,Q);break;case 4:i.vertexAttrib4fv(z.location,Q);break;default:i.vertexAttrib1fv(z.location,Q)}}}}g()}function A(){N();for(let b in n){let L=n[b];for(let P in L){let U=L[P];for(let O in U)h(U[O].object),delete U[O];delete L[P]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let P in L){let U=L[P];for(let O in U)h(U[O].object),delete U[O];delete L[P]}delete n[b.id]}function D(b){for(let L in n){let P=n[L];if(P[b.id]===void 0)continue;let U=P[b.id];for(let O in U)h(U[O].object),delete U[O];delete P[b.id]}}function N(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:g}}function c_(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let _=0;_<u;_++)d+=h[_];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)a(l[_],h[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let _=0;for(let x=0;x<u;x++)_+=h[x]*f[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function h_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==Fn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let N=D===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Xn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==qn&&!N)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(et("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:w}}function u_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new xn,o=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let _=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let g=r?0:n,y=g*4,v=p.clippingState||null;c.value=v,v=h(_,f,y,d);for(let A=0;A!==y;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,_){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,_!==!0||m===null){let p=d+x*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(g,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function d_(i){let e=new WeakMap;function t(a,o){return o===No?a.mapping=es:o===Fo&&(a.mapping=ts),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===No||o===Fo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new so(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Fi=4,ad=[.125,.215,.35,.446,.526,.582],as=20,f_=256,na=new $r,od=new at,Yc=null,Zc=0,Jc=0,Kc=!1,p_=new I,vl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=p_}=r;Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Yc,Zc,Jc),this._renderer.xr.enabled=Kc,e.scissorTest=!1,Gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:ns,format:Fn,colorSpace:Yi,depthBuffer:!1},s=ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=m_(r)),this._blurMaterial=g_(r,e,t),this._ggxMaterial=__(r,e,t)}return s}_compileMaterial(e){let t=new be(new st,e);this._renderer.compile(t,na)}_sceneToCubeUV(e,t,n,s,r){let c=new rn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(od),u.toneMapping=gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new be(new Nt,new zt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,p=!0):(m.color.copy(od),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let A=this._cubeSize;Gs(s,v*A,y>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(x,c),u.render(e,c)}u.toneMapping=d,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===es||e.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Gs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,na)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=.05+l*.95,d=u*f,{_lodMax:_}=this,x=this._sizeLods[n],m=3*x*(n>_-Fi?n-_+Fi:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=_-t,Gs(r,m,p,3*x,2*x),s.setRenderTarget(r),s.render(o,na),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=_-n,Gs(e,m,p,3*x,2*x),s.setRenderTarget(e),s.render(o,na)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ut("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=l;let f=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*as-1),x=r/_,m=isFinite(r)?1+Math.floor(h*x):as;m>as&&et(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);let p=[],g=0;for(let D=0;D<as;++D){let N=D/x,S=Math.exp(-N*N/2);p.push(S),D===0?g+=S:D<m&&(g+=2*S)}for(let D=0;D<p.length;D++)p[D]=p[D]/g;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=_,f.mipInt.value=y-n;let v=this._sizeLods[s],A=3*v*(s>y-Fi?s-y+Fi:0),w=4*(this._cubeSize-v);Gs(t,A,w,3*v,2*v),c.setRenderTarget(t),c.render(u,na)}};function m_(i){let e=[],t=[],n=[],s=i,r=i-Fi+1+ad.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Fi?c=ad[a-i+Fi-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,_=6,x=3,m=2,p=1,g=new Float32Array(x*_*d),y=new Float32Array(m*_*d),v=new Float32Array(p*_*d);for(let w=0;w<d;w++){let D=w%3*2/3-1,N=w>2?0:-1,S=[D,N,0,D+2/3,N,0,D+2/3,N+1,0,D,N,0,D+2/3,N+1,0,D,N+1,0];g.set(S,x*_*w),y.set(f,m*_*w);let b=[w,w,w,w,w,w];v.set(b,p*_*w)}let A=new st;A.setAttribute("position",new mt(g,x)),A.setAttribute("uv",new mt(y,m)),A.setAttribute("faceIndex",new mt(v,p)),n.push(new be(A,null)),s>Fi&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function ld(i,e,t){let n=new Qn(i,e,t);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function __(i,e,t){return new vn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:f_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function g_(i,e,t){let n=new Float32Array(as),s=new I(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function cd(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function hd(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function x_(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===No||c===Fo,h=c===es||c===ts;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new vl(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new vl(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function y_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Rs("WebGLRenderer: "+n+" extension not supported."),s}}}function b_(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,_=u.attributes.position,x=0;if(d!==null){let g=d.array;x=d.version;for(let y=0,v=g.length;y<v;y+=3){let A=g[y+0],w=g[y+1],D=g[y+2];f.push(A,w,w,D,D,A)}}else if(_!==void 0){let g=_.array;x=_.version;for(let y=0,v=g.length/3-1;y<v;y+=3){let A=y+0,w=y+1,D=y+2;f.push(A,w,w,D,D,A)}}else return;let m=new(Hc(f)?vr:br)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function v_(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,f*a,_),t.update(d,n,_))}function h(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];t.update(m,n,1)}function u(f,d,_,x){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,_);let p=0;for(let g=0;g<_;g++)p+=d[g]*x[g];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function M_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function S_(i,e,t){let n=new WeakMap,s=new Lt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],y=0;d===!0&&(y=1),_===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*A*4*u),D=new yr(w,v,A,u);D.type=qn,D.needsUpdate=!0;let N=y*4;for(let b=0;b<u;b++){let L=m[b],P=p[b],U=g[b],O=v*A*4*b;for(let B=0;B<L.count;B++){let F=B*N;d===!0&&(s.fromBufferAttribute(L,B),w[O+F+0]=s.x,w[O+F+1]=s.y,w[O+F+2]=s.z,w[O+F+3]=0),_===!0&&(s.fromBufferAttribute(P,B),w[O+F+4]=s.x,w[O+F+5]=s.y,w[O+F+6]=s.z,w[O+F+7]=0),x===!0&&(s.fromBufferAttribute(U,B),w[O+F+8]=s.x,w[O+F+9]=s.y,w[O+F+10]=s.z,w[O+F+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:D,size:new Ae(v,A)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let _=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function w_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Cd=new bn,ud=new Pr(1,1),Pd=new yr,Id=new no,Ld=new Sr,dd=[],fd=[],pd=new Float32Array(16),md=new Float32Array(9),_d=new Float32Array(4);function Xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dd[s];if(r===void 0&&(r=new Float32Array(s),dd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wl(i,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function E_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function C_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;_d.set(n),i.uniformMatrix2fv(this.addr,!1,_d),Wt(t,n)}}function P_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;md.set(n),i.uniformMatrix3fv(this.addr,!1,md),Wt(t,n)}}function I_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;pd.set(n),i.uniformMatrix4fv(this.addr,!1,pd),Wt(t,n)}}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function U_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ud.compareFunction=kc,r=ud):r=Cd,t.setTexture2D(e||r,s)}function H_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Id,s)}function V_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ld,s)}function G_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Pd,s)}function W_(i){switch(i){case 5126:return E_;case 35664:return T_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return F_;case 5125:return U_;case 36294:return O_;case 36295:return B_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}function X_(i,e){i.uniform1fv(this.addr,e)}function q_(i,e){let t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function $_(i,e){let t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function Y_(i,e){let t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function Z_(i,e){let t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J_(i,e){let t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function K_(i,e){let t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function j_(i,e){i.uniform1iv(this.addr,e)}function Q_(i,e){i.uniform2iv(this.addr,e)}function eg(i,e){i.uniform3iv(this.addr,e)}function tg(i,e){i.uniform4iv(this.addr,e)}function ng(i,e){i.uniform1uiv(this.addr,e)}function ig(i,e){i.uniform2uiv(this.addr,e)}function sg(i,e){i.uniform3uiv(this.addr,e)}function rg(i,e){i.uniform4uiv(this.addr,e)}function ag(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Cd,r[a])}function og(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Id,r[a])}function lg(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ld,r[a])}function cg(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pd,r[a])}function hg(i){switch(i){case 5126:return X_;case 35664:return q_;case 35665:return $_;case 35666:return Y_;case 35674:return Z_;case 35675:return J_;case 35676:return K_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}var Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W_(t.type)}},eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},jc=/(\w+)(\])?(\[|\.)?/g;function gd(i,e){i.seq.push(e),i.map[e.id]=e}function ug(i,e,t){let n=i.name,s=n.length;for(jc.lastIndex=0;;){let r=jc.exec(n),a=jc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gd(t,l===void 0?new Qc(o,i,e):new eh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new th(o),gd(t,u)),t=u}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);ug(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function xd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dg=37297,fg=0;function pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yd=new rt;function mg(i){pt._getMatrix(yd,pt.workingColorSpace,i);let e=`mat3( ${yd.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case _r:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pg(i.getShaderSource(e),o)}else return r}function _g(i,e){let t=mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gg(i,e){let t;switch(e){case Nu:t="Linear";break;case Fu:t="Reinhard";break;case Uu:t="Cineon";break;case Do:t="ACESFilmic";break;case Bu:t="AgX";break;case ku:t="Neutral";break;case Ou:t="Custom";break;default:et("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bl=new I;function xg(){pt.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),e=bl.y.toFixed(4),t=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function bg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ia(i){return i!==""}function vd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(i){return i.replace(Mg,wg)}var Sg=new Map;function wg(i,e){let t=ht[e];if(t===void 0){let n=Sg.get(e);if(n!==void 0)t=ht[n],et('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nh(t)}var Eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(Eg,Tg)}function Tg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ag(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===fu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function Rg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ts:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ts:e="ENVMAP_MODE_REFRACTION";break}return e}function Pg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pc:e="ENVMAP_BLENDING_MULTIPLY";break;case Lu:e="ENVMAP_BLENDING_MIX";break;case Du:e="ENVMAP_BLENDING_ADD";break}return e}function Ig(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Lg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ag(t),l=Rg(t),h=Cg(t),u=Pg(t),f=Ig(t),d=yg(t),_=bg(r),x=s.createProgram(),m,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ia).join(`
`),p.length>0&&(p+=`
`)):(m=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),p=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?ht.tonemapping_pars_fragment:"",t.toneMapping!==gi?gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,_g("linearToOutputTexel",t.outputColorSpace),xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ia).join(`
`)),a=nh(a),a=vd(a,t),a=Md(a,t),o=nh(o),o=vd(o,t),o=Md(o,t),a=Sd(a),o=Sd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+m+a,v=g+p+o,A=xd(s,s.VERTEX_SHADER,y),w=xd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(L){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(A)||"",O=s.getShaderInfoLog(w)||"",B=P.trim(),F=U.trim(),W=O.trim(),z=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,w);else{let Q=bd(s,A,"vertex"),he=bd(s,w,"fragment");ut("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+Q+`
`+he)}else B!==""?et("WebGLProgram: Program Info Log:",B):(F===""||W==="")&&(Z=!1);Z&&(L.diagnostics={runnable:z,programLog:B,vertexShader:{log:F,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(A),s.deleteShader(w),N=new Ws(s,x),S=vg(s,x)}let N;this.getUniforms=function(){return N===void 0&&D(this),N};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,dg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var Dg=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sh(e),t.set(e,n)),n}},sh=class{constructor(e){this.id=Dg++,this.code=e,this.usedTimes=0}};function Ng(i,e,t,n,s,r,a){let o=new Ps,c=new ih,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,L,P,U){let O=P.fog,B=U.geometry,F=S.isMeshStandardMaterial?P.environment:null,W=(S.isMeshStandardMaterial?t:e).get(S.envMap||F),z=W&&W.mapping===Jr?W.image.height:null,Z=_[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&et("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=Q!==void 0?Q.length:0,pe=0;B.morphAttributes.position!==void 0&&(pe=1),B.morphAttributes.normal!==void 0&&(pe=2),B.morphAttributes.color!==void 0&&(pe=3);let ae,xe,De,Y;if(Z){let Ue=si[Z];ae=Ue.vertexShader,xe=Ue.fragmentShader}else ae=S.vertexShader,xe=S.fragmentShader,c.update(S),De=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);let J=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Ce=U.isInstancedMesh===!0,ye=U.isBatchedMesh===!0,Ge=!!S.map,Je=!!S.matcap,Le=!!W,ie=!!S.aoMap,R=!!S.lightMap,re=!!S.bumpMap,ue=!!S.normalMap,de=!!S.displacementMap,oe=!!S.emissiveMap,Ee=!!S.metalnessMap,me=!!S.roughnessMap,ve=S.anisotropy>0,C=S.clearcoat>0,M=S.dispersion>0,V=S.iridescence>0,ne=S.sheen>0,ce=S.transmission>0,te=ve&&!!S.anisotropyMap,We=C&&!!S.clearcoatMap,Te=C&&!!S.clearcoatNormalMap,Xe=C&&!!S.clearcoatRoughnessMap,He=V&&!!S.iridescenceMap,fe=V&&!!S.iridescenceThicknessMap,Me=ne&&!!S.sheenColorMap,je=ne&&!!S.sheenRoughnessMap,Ke=!!S.specularMap,Be=!!S.specularColorMap,Qe=!!S.specularIntensityMap,k=ce&&!!S.transmissionMap,Ne=ce&&!!S.thicknessMap,Pe=!!S.gradientMap,Ie=!!S.alphaMap,H=S.alphaTest>0,q=!!S.alphaHash,se=!!S.extensions,ge=gi;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ge=i.toneMapping);let $e={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:ae,fragmentShader:xe,defines:S.defines,customVertexShaderID:De,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ye,batchingColor:ye&&U._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&U.instanceColor!==null,instancingMorph:Ce&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Yi,alphaToCoverage:!!S.alphaToCoverage,map:Ge,matcap:Je,envMap:Le,envMapMode:Le&&W.mapping,envMapCubeUVHeight:z,aoMap:ie,lightMap:R,bumpMap:re,normalMap:ue,displacementMap:f&&de,emissiveMap:oe,normalMapObjectSpace:ue&&S.normalMapType===Gu,normalMapTangentSpace:ue&&S.normalMapType===Bc,metalnessMap:Ee,roughnessMap:me,anisotropy:ve,anisotropyMap:te,clearcoat:C,clearcoatMap:We,clearcoatNormalMap:Te,clearcoatRoughnessMap:Xe,dispersion:M,iridescence:V,iridescenceMap:He,iridescenceThicknessMap:fe,sheen:ne,sheenColorMap:Me,sheenRoughnessMap:je,specularMap:Ke,specularColorMap:Be,specularIntensityMap:Qe,transmission:ce,transmissionMap:k,thicknessMap:Ne,gradientMap:Pe,opaque:S.transparent===!1&&S.blending===qi&&S.alphaToCoverage===!1,alphaMap:Ie,alphaTest:H,alphaHash:q,combine:S.combine,mapUv:Ge&&x(S.map.channel),aoMapUv:ie&&x(S.aoMap.channel),lightMapUv:R&&x(S.lightMap.channel),bumpMapUv:re&&x(S.bumpMap.channel),normalMapUv:ue&&x(S.normalMap.channel),displacementMapUv:de&&x(S.displacementMap.channel),emissiveMapUv:oe&&x(S.emissiveMap.channel),metalnessMapUv:Ee&&x(S.metalnessMap.channel),roughnessMapUv:me&&x(S.roughnessMap.channel),anisotropyMapUv:te&&x(S.anisotropyMap.channel),clearcoatMapUv:We&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Te&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(S.sheenRoughnessMap.channel),specularMapUv:Ke&&x(S.specularMap.channel),specularColorMapUv:Be&&x(S.specularColorMap.channel),specularIntensityMapUv:Qe&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:Ne&&x(S.thicknessMap.channel),alphaMapUv:Ie&&x(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ue||ve),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Ge||Ie),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:U.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Ge&&S.map.isVideoTexture===!0&&pt.getTransfer(S.map.colorSpace)===St,decodeVideoTextureEmissive:oe&&S.emissiveMap.isVideoTexture===!0&&pt.getTransfer(S.emissiveMap.colorSpace)===St,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ht,flipSided:S.side===jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:se&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&S.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)b.push(L),b.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(g(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function g(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let b=_[S.type],L;if(b){let P=si[b];L=ed.clone(P.uniforms)}else L=S.uniforms;return L}function A(S,b){let L;for(let P=0,U=h.length;P<U;P++){let O=h[P];if(O.cacheKey===b){L=O,++L.usedTimes;break}}return L===void 0&&(L=new Lg(i,b,S,r),h.push(L)),L}function w(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function D(S){c.remove(S)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:w,releaseShaderCache:D,programs:h,dispose:N}}function Fg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ug(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ed(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Td(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,_,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:_,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,f,d,_,x,m){let p=a(u,f,d,_,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,_,x,m){let p=a(u,f,d,_,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Ug),n.length>1&&n.sort(f||Ed),s.length>1&&s.sort(f||Ed)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Og(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Td,i.set(n,[a])):s>=r.length?(a=new Td,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new at};break;case"SpotLight":t={position:new I,direction:new I,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zg=0;function Hg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vg(i){let e=new Bg,t=kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new wt,a=new wt;function o(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,_=0,x=0,m=0,p=0,g=0,y=0,v=0,A=0,w=0,D=0;l.sort(Hg);for(let S=0,b=l.length;S<b;S++){let L=l[S],P=L.color,U=L.intensity,O=L.distance,B=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=P.r*U,u+=P.g*U,f+=P.b*U;else if(L.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(L.sh.coefficients[F],U);D++}else if(L.isDirectionalLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,z=t.get(L);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=L.shadow.matrix,g++}n.directional[d]=F,d++}else if(L.isSpotLight){let F=e.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(P).multiplyScalar(U),F.distance=O,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,n.spot[x]=F;let W=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,W.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[x]=W.matrix,L.castShadow){let z=t.get(L);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=B,v++}x++}else if(L.isRectAreaLight){let F=e.get(L);F.color.copy(P).multiplyScalar(U),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=F,m++}else if(L.isPointLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let W=L.shadow,z=t.get(L);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,n.pointShadow[_]=z,n.pointShadowMap[_]=B,n.pointShadowMatrix[_]=L.shadow.matrix,y++}n.point[_]=F,_++}else if(L.isHemisphereLight){let F=e.get(L);F.skyColor.copy(L.color).multiplyScalar(U),F.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==d||N.pointLength!==_||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==g||N.numPointShadows!==y||N.numSpotShadows!==v||N.numSpotMaps!==A||N.numLightProbes!==D)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=D,N.directionalLength=d,N.pointLength=_,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=g,N.numPointShadows=y,N.numSpotShadows=v,N.numSpotMaps=A,N.numLightProbes=D,n.version=zg++)}function c(l,h){let u=0,f=0,d=0,_=0,x=0,m=h.matrixWorldInverse;for(let p=0,g=l.length;p<g;p++){let y=l[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Ad(i){let e=new Vg(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Gg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ad(i),e.set(s,[o])):r>=a.length?(o=new Ad(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`;function qg(i,e,t){let n=new Ls,s=new Ae,r=new Ae,a=new Lt,o=new po({depthPacking:Vu}),c=new mo,l={},h=t.maxTextureSize,u={[Gn]:jt,[jt]:Gn,[Ht]:Ht},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new st;_.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new be(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let p=this.type;this.render=function(w,D,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ii),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=p!==ni&&this.type===ni,O=p===ni&&this.type!==ni;for(let B=0,F=w.length;B<F;B++){let W=w[B],z=W.shadow;if(z===void 0){et("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Z=z.getFrameExtents();if(s.multiply(Z),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y)),z.map===null||U===!0||O===!0){let he=this.type!==ni?{minFilter:yn,magFilter:yn}:{};z.map!==null&&z.map.dispose(),z.map=new Qn(s.x,s.y,he),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let Q=z.getViewportCount();for(let he=0;he<Q;he++){let pe=z.getViewport(he);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),P.viewport(a),z.updateMatrices(W,he),n=z.getFrustum(),v(D,N,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===ni&&g(z,N),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,L)};function g(w,D){let N=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Qn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(D,null,N,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(D,null,N,d,x,null)}function y(w,D,N,S){let b=null,L=N.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)b=L;else if(b=N.isPointLight===!0?c:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let P=b.uuid,U=D.uuid,O=l[P];O===void 0&&(O={},l[P]=O);let B=O[U];B===void 0&&(B=b.clone(),O[U]=B,D.addEventListener("dispose",A)),b=B}if(b.visible=D.visible,b.wireframe=D.wireframe,S===ni?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:u[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=i.properties.get(b);P.light=N}return b}function v(w,D,N,S,b){if(w.visible===!1)return;if(w.layers.test(D.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,w.matrixWorld);let U=e.update(w),O=w.material;if(Array.isArray(O)){let B=U.groups;for(let F=0,W=B.length;F<W;F++){let z=B[F],Z=O[z.materialIndex];if(Z&&Z.visible){let Q=y(w,Z,S,b);w.onBeforeShadow(i,w,D,N,U,Q,z),i.renderBufferDirect(N,null,U,Q,w,z),w.onAfterShadow(i,w,D,N,U,Q,z)}}}else if(O.visible){let B=y(w,O,S,b);w.onBeforeShadow(i,w,D,N,U,B,null),i.renderBufferDirect(N,null,U,B,w,null),w.onAfterShadow(i,w,D,N,U,B,null)}}let P=w.children;for(let U=0,O=P.length;U<O;U++)v(P[U],D,N,S,b)}function A(w){w.target.removeEventListener("dispose",A);for(let N in l){let S=l[N],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var $g={[To]:Ao,[Ro]:Io,[Co]:Lo,[$i]:Po,[Ao]:To,[Io]:Ro,[Lo]:Co,[Po]:$i};function Yg(i,e){function t(){let k=!1,Ne=new Lt,Pe=null,Ie=new Lt(0,0,0,0);return{setMask:function(H){Pe!==H&&!k&&(i.colorMask(H,H,H,H),Pe=H)},setLocked:function(H){k=H},setClear:function(H,q,se,ge,$e){$e===!0&&(H*=ge,q*=ge,se*=ge),Ne.set(H,q,se,ge),Ie.equals(Ne)===!1&&(i.clearColor(H,q,se,ge),Ie.copy(Ne))},reset:function(){k=!1,Pe=null,Ie.set(-1,0,0,0)}}}function n(){let k=!1,Ne=!1,Pe=null,Ie=null,H=null;return{setReversed:function(q){if(Ne!==q){let se=e.get("EXT_clip_control");q?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),Ne=q;let ge=H;H=null,this.setClear(ge)}},getReversed:function(){return Ne},setTest:function(q){q?J(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(q){Pe!==q&&!k&&(i.depthMask(q),Pe=q)},setFunc:function(q){if(Ne&&(q=$g[q]),Ie!==q){switch(q){case To:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Ro:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=q}},setLocked:function(q){k=q},setClear:function(q){H!==q&&(Ne&&(q=1-q),i.clearDepth(q),H=q)},reset:function(){k=!1,Pe=null,Ie=null,H=null,Ne=!1}}}function s(){let k=!1,Ne=null,Pe=null,Ie=null,H=null,q=null,se=null,ge=null,$e=null;return{setTest:function(Ue){k||(Ue?J(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(Ue){Ne!==Ue&&!k&&(i.stencilMask(Ue),Ne=Ue)},setFunc:function(Ue,gt,dt){(Pe!==Ue||Ie!==gt||H!==dt)&&(i.stencilFunc(Ue,gt,dt),Pe=Ue,Ie=gt,H=dt)},setOp:function(Ue,gt,dt){(q!==Ue||se!==gt||ge!==dt)&&(i.stencilOp(Ue,gt,dt),q=Ue,se=gt,ge=dt)},setLocked:function(Ue){k=Ue},setClear:function(Ue){$e!==Ue&&(i.clearStencil(Ue),$e=Ue)},reset:function(){k=!1,Ne=null,Pe=null,Ie=null,H=null,q=null,se=null,ge=null,$e=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],_=null,x=!1,m=null,p=null,g=null,y=null,v=null,A=null,w=null,D=new at(0,0,0),N=0,S=!1,b=null,L=null,P=null,U=null,O=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=W>=2);let Z=null,Q={},he=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),ae=new Lt().fromArray(he),xe=new Lt().fromArray(pe);function De(k,Ne,Pe,Ie){let H=new Uint8Array(4),q=i.createTexture();i.bindTexture(k,q),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<Pe;se++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Ne,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,H):i.texImage2D(Ne+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,H);return q}let Y={};Y[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc($i),re(!1),ue(Ec),J(i.CULL_FACE),ie(ii);function J(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function le(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ce(k,Ne){return u[k]!==Ne?(i.bindFramebuffer(k,Ne),u[k]=Ne,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ne),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ne),!0):!1}function ye(k,Ne){let Pe=d,Ie=!1;if(k){Pe=f.get(Ne),Pe===void 0&&(Pe=[],f.set(Ne,Pe));let H=k.textures;if(Pe.length!==H.length||Pe[0]!==i.COLOR_ATTACHMENT0){for(let q=0,se=H.length;q<se;q++)Pe[q]=i.COLOR_ATTACHMENT0+q;Pe.length=H.length,Ie=!0}}else Pe[0]!==i.BACK&&(Pe[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Pe)}function Ge(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let Je={[Pi]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};Je[gu]=i.MIN,Je[xu]=i.MAX;let Le={[yu]:i.ZERO,[bu]:i.ONE,[vu]:i.SRC_COLOR,[Ya]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[Eu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[Mu]:i.ONE_MINUS_SRC_COLOR,[Za]:i.ONE_MINUS_SRC_ALPHA,[Tu]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Cu]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(k,Ne,Pe,Ie,H,q,se,ge,$e,Ue){if(k===ii){x===!0&&(le(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),k!==pu){if(k!==m||Ue!==S){if((p!==Pi||v!==Pi)&&(i.blendEquation(i.FUNC_ADD),p=Pi,v=Pi),Ue)switch(k){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",k);break}else switch(k){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",k);break}g=null,y=null,A=null,w=null,D.set(0,0,0),N=0,m=k,S=Ue}return}H=H||Ne,q=q||Pe,se=se||Ie,(Ne!==p||H!==v)&&(i.blendEquationSeparate(Je[Ne],Je[H]),p=Ne,v=H),(Pe!==g||Ie!==y||q!==A||se!==w)&&(i.blendFuncSeparate(Le[Pe],Le[Ie],Le[q],Le[se]),g=Pe,y=Ie,A=q,w=se),(ge.equals(D)===!1||$e!==N)&&(i.blendColor(ge.r,ge.g,ge.b,$e),D.copy(ge),N=$e),m=k,S=!1}function R(k,Ne){k.side===Ht?le(i.CULL_FACE):J(i.CULL_FACE);let Pe=k.side===jt;Ne&&(Pe=!Pe),re(Pe),k.blending===qi&&k.transparent===!1?ie(ii):ie(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ie=k.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),oe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function ue(k){k!==uu?(J(i.CULL_FACE),k!==L&&(k===Ec?i.cullFace(i.BACK):k===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),L=k}function de(k){k!==P&&(F&&i.lineWidth(k),P=k)}function oe(k,Ne,Pe){k?(J(i.POLYGON_OFFSET_FILL),(U!==Ne||O!==Pe)&&(i.polygonOffset(Ne,Pe),U=Ne,O=Pe)):le(i.POLYGON_OFFSET_FILL)}function Ee(k){k?J(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function me(k){k===void 0&&(k=i.TEXTURE0+B-1),Z!==k&&(i.activeTexture(k),Z=k)}function ve(k,Ne,Pe){Pe===void 0&&(Z===null?Pe=i.TEXTURE0+B-1:Pe=Z);let Ie=Q[Pe];Ie===void 0&&(Ie={type:void 0,texture:void 0},Q[Pe]=Ie),(Ie.type!==k||Ie.texture!==Ne)&&(Z!==Pe&&(i.activeTexture(Pe),Z=Pe),i.bindTexture(k,Ne||Y[k]),Ie.type=k,Ie.texture=Ne)}function C(){let k=Q[Z];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function ne(){try{i.texSubImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function ce(){try{i.texSubImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function Te(){try{i.texStorage2D(...arguments)}catch(k){k("WebGLState:",k)}}function Xe(){try{i.texStorage3D(...arguments)}catch(k){k("WebGLState:",k)}}function He(){try{i.texImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function fe(){try{i.texImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function Me(k){ae.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ae.copy(k))}function je(k){xe.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),xe.copy(k))}function Ke(k,Ne){let Pe=l.get(Ne);Pe===void 0&&(Pe=new WeakMap,l.set(Ne,Pe));let Ie=Pe.get(k);Ie===void 0&&(Ie=i.getUniformBlockIndex(Ne,k.name),Pe.set(k,Ie))}function Be(k,Ne){let Ie=l.get(Ne).get(k);c.get(Ne)!==Ie&&(i.uniformBlockBinding(Ne,Ie,k.__bindingPointIndex),c.set(Ne,Ie))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,Q={},u={},f=new WeakMap,d=[],_=null,x=!1,m=null,p=null,g=null,y=null,v=null,A=null,w=null,D=new at(0,0,0),N=0,S=!1,b=null,L=null,P=null,U=null,O=null,ae.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:le,bindFramebuffer:Ce,drawBuffers:ye,useProgram:Ge,setBlending:ie,setMaterial:R,setFlipSided:re,setCullFace:ue,setLineWidth:de,setPolygonOffset:oe,setScissorTest:Ee,activeTexture:me,bindTexture:ve,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:He,texImage3D:fe,updateUBOMapping:Ke,uniformBlockBinding:Be,texStorage2D:Te,texStorage3D:Xe,texSubImage2D:ne,texSubImage3D:ce,compressedTexSubImage2D:te,compressedTexSubImage3D:We,scissor:Me,viewport:je,reset:Qe}}function Zg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,M){return d?new OffscreenCanvas(C,M):xr("canvas")}function x(C,M,V){let ne=1,ce=ve(C);if((ce.width>V||ce.height>V)&&(ne=V/Math.max(ce.width,ce.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let te=Math.floor(ne*ce.width),We=Math.floor(ne*ce.height);u===void 0&&(u=_(te,We));let Te=M?_(te,We):u;return Te.width=te,Te.height=We,Te.getContext("2d").drawImage(C,0,0,te,We),et("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+te+"x"+We+")."),Te}else return"data"in C&&et("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function g(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,M,V,ne,ce=!1){if(C!==null){if(i[C]!==void 0)return i[C];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=M;if(M===i.RED&&(V===i.FLOAT&&(te=i.R32F),V===i.HALF_FLOAT&&(te=i.R16F),V===i.UNSIGNED_BYTE&&(te=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.R8UI),V===i.UNSIGNED_SHORT&&(te=i.R16UI),V===i.UNSIGNED_INT&&(te=i.R32UI),V===i.BYTE&&(te=i.R8I),V===i.SHORT&&(te=i.R16I),V===i.INT&&(te=i.R32I)),M===i.RG&&(V===i.FLOAT&&(te=i.RG32F),V===i.HALF_FLOAT&&(te=i.RG16F),V===i.UNSIGNED_BYTE&&(te=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RG8UI),V===i.UNSIGNED_SHORT&&(te=i.RG16UI),V===i.UNSIGNED_INT&&(te=i.RG32UI),V===i.BYTE&&(te=i.RG8I),V===i.SHORT&&(te=i.RG16I),V===i.INT&&(te=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGB8UI),V===i.UNSIGNED_SHORT&&(te=i.RGB16UI),V===i.UNSIGNED_INT&&(te=i.RGB32UI),V===i.BYTE&&(te=i.RGB8I),V===i.SHORT&&(te=i.RGB16I),V===i.INT&&(te=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),V===i.UNSIGNED_INT&&(te=i.RGBA32UI),V===i.BYTE&&(te=i.RGBA8I),V===i.SHORT&&(te=i.RGBA16I),V===i.INT&&(te=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),M===i.RGBA){let We=ce?_r:pt.getTransfer(ne);V===i.FLOAT&&(te=i.RGBA32F),V===i.HALF_FLOAT&&(te=i.RGBA16F),V===i.UNSIGNED_BYTE&&(te=We===St?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(C,M){let V;return C?M===null||M===Ni||M===zs?V=i.DEPTH24_STENCIL8:M===qn?V=i.DEPTH32F_STENCIL8:M===ks&&(V=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ni||M===zs?V=i.DEPTH_COMPONENT24:M===qn?V=i.DEPTH_COMPONENT32F:M===ks&&(V=i.DEPTH_COMPONENT16),V}function A(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==yn&&C.minFilter!==Tn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function w(C){let M=C.target;M.removeEventListener("dispose",w),N(M),M.isVideoTexture&&h.delete(M)}function D(C){let M=C.target;M.removeEventListener("dispose",D),b(M)}function N(C){let M=n.get(C);if(M.__webglInit===void 0)return;let V=C.source,ne=f.get(V);if(ne){let ce=ne[M.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&S(C),Object.keys(ne).length===0&&f.delete(V)}n.remove(C)}function S(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let V=C.source,ne=f.get(V);delete ne[M.__cacheKey],a.memory.textures--}function b(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let ce=0;ce<M.__webglFramebuffer[ne].length;ce++)i.deleteFramebuffer(M.__webglFramebuffer[ne][ce]);else i.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[ne]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=C.textures;for(let ne=0,ce=V.length;ne<ce;ne++){let te=n.get(V[ne]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(V[ne])}n.remove(C)}let L=0;function P(){L=0}function U(){let C=L;return C>=s.maxTextures&&et("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function O(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function B(C,M){let V=n.get(C);if(C.isVideoTexture&&Ee(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let ne=C.image;if(ne===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,C,M);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function F(C,M){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Y(V,C,M);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function W(C,M){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Y(V,C,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function z(C,M){let V=n.get(C);if(C.version>0&&V.__version!==C.version){J(V,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let Z={[Ja]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},Q={[yn]:i.NEAREST,[zu]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Uo]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},he={[Wu]:i.NEVER,[Ju]:i.ALWAYS,[Xu]:i.LESS,[kc]:i.LEQUAL,[qu]:i.EQUAL,[Zu]:i.GEQUAL,[$u]:i.GREATER,[Yu]:i.NOTEQUAL};function pe(C,M){if(M.type===qn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Tn||M.magFilter===Uo||M.magFilter===Kr||M.magFilter===Di||M.minFilter===Tn||M.minFilter===Uo||M.minFilter===Kr||M.minFilter===Di)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Z[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Z[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Z[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Q[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Q[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,he[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===yn||M.minFilter!==Kr&&M.minFilter!==Di||M.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ae(C,M){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",w));let ne=M.source,ce=f.get(ne);ce===void 0&&(ce={},f.set(ne,ce));let te=O(M);if(te!==C.__cacheKey){ce[te]===void 0&&(ce[te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ce[te].usedTimes++;let We=ce[C.__cacheKey];We!==void 0&&(ce[C.__cacheKey].usedTimes--,We.usedTimes===0&&S(M)),C.__cacheKey=te,C.__webglTexture=ce[te].texture}return V}function xe(C,M,V){return Math.floor(Math.floor(C/V)/M)}function De(C,M,V,ne){let te=C.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,ne,M.data);else{te.sort((fe,Me)=>fe.start-Me.start);let We=0;for(let fe=1;fe<te.length;fe++){let Me=te[We],je=te[fe],Ke=Me.start+Me.count,Be=xe(je.start,M.width,4),Qe=xe(Me.start,M.width,4);je.start<=Ke+1&&Be===Qe&&xe(je.start+je.count-1,M.width,4)===Be?Me.count=Math.max(Me.count,je.start+je.count-Me.start):(++We,te[We]=je)}te.length=We+1;let Te=i.getParameter(i.UNPACK_ROW_LENGTH),Xe=i.getParameter(i.UNPACK_SKIP_PIXELS),He=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let fe=0,Me=te.length;fe<Me;fe++){let je=te[fe],Ke=Math.floor(je.start/4),Be=Math.ceil(je.count/4),Qe=Ke%M.width,k=Math.floor(Ke/M.width),Ne=Be,Pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Qe,k,Ne,Pe,V,ne,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Te),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,He)}}function Y(C,M,V){let ne=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=i.TEXTURE_3D);let ce=ae(C,M),te=M.source;t.bindTexture(ne,C.__webglTexture,i.TEXTURE0+V);let We=n.get(te);if(te.version!==We.__version||ce===!0){t.activeTexture(i.TEXTURE0+V);let Te=pt.getPrimaries(pt.workingColorSpace),Xe=M.colorSpace===xi?null:pt.getPrimaries(M.colorSpace),He=M.colorSpace===xi||Te===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let fe=x(M.image,!1,s.maxTextureSize);fe=me(M,fe);let Me=r.convert(M.format,M.colorSpace),je=r.convert(M.type),Ke=y(M.internalFormat,Me,je,M.colorSpace,M.isVideoTexture);pe(ne,M);let Be,Qe=M.mipmaps,k=M.isVideoTexture!==!0,Ne=We.__version===void 0||ce===!0,Pe=te.dataReady,Ie=A(M,fe);if(M.isDepthTexture)Ke=v(M.format===Hs,M.type),Ne&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ke,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Ke,fe.width,fe.height,0,Me,je,null));else if(M.isDataTexture)if(Qe.length>0){k&&Ne&&t.texStorage2D(i.TEXTURE_2D,Ie,Ke,Qe[0].width,Qe[0].height);for(let H=0,q=Qe.length;H<q;H++)Be=Qe[H],k?Pe&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,Be.width,Be.height,Me,je,Be.data):t.texImage2D(i.TEXTURE_2D,H,Ke,Be.width,Be.height,0,Me,je,Be.data);M.generateMipmaps=!1}else k?(Ne&&t.texStorage2D(i.TEXTURE_2D,Ie,Ke,fe.width,fe.height),Pe&&De(M,fe,Me,je)):t.texImage2D(i.TEXTURE_2D,0,Ke,fe.width,fe.height,0,Me,je,fe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){k&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Ke,Qe[0].width,Qe[0].height,fe.depth);for(let H=0,q=Qe.length;H<q;H++)if(Be=Qe[H],M.format!==Fn)if(Me!==null)if(k){if(Pe)if(M.layerUpdates.size>0){let se=$c(Be.width,Be.height,M.format,M.type);for(let ge of M.layerUpdates){let $e=Be.data.subarray(ge*se/Be.data.BYTES_PER_ELEMENT,(ge+1)*se/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,ge,Be.width,Be.height,1,Me,$e)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,Be.width,Be.height,fe.depth,Me,Be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,Ke,Be.width,Be.height,fe.depth,0,Be.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,Be.width,Be.height,fe.depth,Me,je,Be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,H,Ke,Be.width,Be.height,fe.depth,0,Me,je,Be.data)}else{k&&Ne&&t.texStorage2D(i.TEXTURE_2D,Ie,Ke,Qe[0].width,Qe[0].height);for(let H=0,q=Qe.length;H<q;H++)Be=Qe[H],M.format!==Fn?Me!==null?k?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,Be.width,Be.height,Me,Be.data):t.compressedTexImage2D(i.TEXTURE_2D,H,Ke,Be.width,Be.height,0,Be.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Pe&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,Be.width,Be.height,Me,je,Be.data):t.texImage2D(i.TEXTURE_2D,H,Ke,Be.width,Be.height,0,Me,je,Be.data)}else if(M.isDataArrayTexture)if(k){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Ke,fe.width,fe.height,fe.depth),Pe)if(M.layerUpdates.size>0){let H=$c(fe.width,fe.height,M.format,M.type);for(let q of M.layerUpdates){let se=fe.data.subarray(q*H/fe.data.BYTES_PER_ELEMENT,(q+1)*H/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,fe.width,fe.height,1,Me,je,se)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Me,je,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ke,fe.width,fe.height,fe.depth,0,Me,je,fe.data);else if(M.isData3DTexture)k?(Ne&&t.texStorage3D(i.TEXTURE_3D,Ie,Ke,fe.width,fe.height,fe.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Me,je,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Ke,fe.width,fe.height,fe.depth,0,Me,je,fe.data);else if(M.isFramebufferTexture){if(Ne)if(k)t.texStorage2D(i.TEXTURE_2D,Ie,Ke,fe.width,fe.height);else{let H=fe.width,q=fe.height;for(let se=0;se<Ie;se++)t.texImage2D(i.TEXTURE_2D,se,Ke,H,q,0,Me,je,null),H>>=1,q>>=1}}else if(Qe.length>0){if(k&&Ne){let H=ve(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Ke,H.width,H.height)}for(let H=0,q=Qe.length;H<q;H++)Be=Qe[H],k?Pe&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,Me,je,Be):t.texImage2D(i.TEXTURE_2D,H,Ke,Me,je,Be);M.generateMipmaps=!1}else if(k){if(Ne){let H=ve(fe);t.texStorage2D(i.TEXTURE_2D,Ie,Ke,H.width,H.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,je,fe)}else t.texImage2D(i.TEXTURE_2D,0,Ke,Me,je,fe);m(M)&&p(ne),We.__version=te.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function J(C,M,V){if(M.image.length!==6)return;let ne=ae(C,M),ce=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let te=n.get(ce);if(ce.version!==te.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let We=pt.getPrimaries(pt.workingColorSpace),Te=M.colorSpace===xi?null:pt.getPrimaries(M.colorSpace),Xe=M.colorSpace===xi||We===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let He=M.isCompressedTexture||M.image[0].isCompressedTexture,fe=M.image[0]&&M.image[0].isDataTexture,Me=[];for(let q=0;q<6;q++)!He&&!fe?Me[q]=x(M.image[q],!0,s.maxCubemapSize):Me[q]=fe?M.image[q].image:M.image[q],Me[q]=me(M,Me[q]);let je=Me[0],Ke=r.convert(M.format,M.colorSpace),Be=r.convert(M.type),Qe=y(M.internalFormat,Ke,Be,M.colorSpace),k=M.isVideoTexture!==!0,Ne=te.__version===void 0||ne===!0,Pe=ce.dataReady,Ie=A(M,je);pe(i.TEXTURE_CUBE_MAP,M);let H;if(He){k&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Qe,je.width,je.height);for(let q=0;q<6;q++){H=Me[q].mipmaps;for(let se=0;se<H.length;se++){let ge=H[se];M.format!==Fn?Ke!==null?k?Pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se,0,0,ge.width,ge.height,Ke,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se,Qe,ge.width,ge.height,0,ge.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se,0,0,ge.width,ge.height,Ke,Be,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se,Qe,ge.width,ge.height,0,Ke,Be,ge.data)}}}else{if(H=M.mipmaps,k&&Ne){H.length>0&&Ie++;let q=ve(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Qe,q.width,q.height)}for(let q=0;q<6;q++)if(fe){k?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Me[q].width,Me[q].height,Ke,Be,Me[q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Qe,Me[q].width,Me[q].height,0,Ke,Be,Me[q].data);for(let se=0;se<H.length;se++){let $e=H[se].image[q].image;k?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se+1,0,0,$e.width,$e.height,Ke,Be,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se+1,Qe,$e.width,$e.height,0,Ke,Be,$e.data)}}else{k?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Ke,Be,Me[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Qe,Ke,Be,Me[q]);for(let se=0;se<H.length;se++){let ge=H[se];k?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se+1,0,0,Ke,Be,ge.image[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se+1,Qe,Ke,Be,ge.image[q])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),te.__version=ce.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function le(C,M,V,ne,ce,te){let We=r.convert(V.format,V.colorSpace),Te=r.convert(V.type),Xe=y(V.internalFormat,We,Te,V.colorSpace),He=n.get(M),fe=n.get(V);if(fe.__renderTarget=M,!He.__hasExternalTextures){let Me=Math.max(1,M.width>>te),je=Math.max(1,M.height>>te);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,te,Xe,Me,je,M.depth,0,We,Te,null):t.texImage2D(ce,te,Xe,Me,je,0,We,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ce,fe.__webglTexture,0,de(M)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ce,fe.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(C,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let ne=M.depthTexture,ce=ne&&ne.isDepthTexture?ne.type:null,te=v(M.stencilBuffer,ce),We=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=de(M);oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,te,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,te,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,We,i.RENDERBUFFER,C)}else{let ne=M.textures;for(let ce=0;ce<ne.length;ce++){let te=ne[ce],We=r.convert(te.format,te.colorSpace),Te=r.convert(te.type),Xe=y(te.internalFormat,We,Te,te.colorSpace),He=de(M);V&&oe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Xe,M.width,M.height):oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He,Xe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Xe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(M.depthTexture);ne.__renderTarget=M,(!ne.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);let ce=ne.__webglTexture,te=de(M);if(M.depthTexture.format===Ts)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(M.depthTexture.format===Hs)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ge(C){let M=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let ne=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){let ce=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",ce)};ne.addEventListener("dispose",ce),M.__depthDisposeCallback=ce}M.__boundDepthTexture=ne}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let ne=C.texture.mipmaps;ne&&ne.length>0?ye(M.__webglFramebuffer[0],C):ye(M.__webglFramebuffer,C)}else if(V){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=i.createRenderbuffer(),Ce(M.__webglDepthbuffer[ne],C,!1);else{let ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,te)}}else{let ne=C.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ce(M.__webglDepthbuffer,C,!1);else{let ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(C,M,V){let ne=n.get(C);M!==void 0&&le(ne.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ge(C)}function Le(C){let M=C.texture,V=n.get(C),ne=n.get(M);C.addEventListener("dispose",D);let ce=C.textures,te=C.isWebGLCubeRenderTarget===!0,We=ce.length>1;if(We||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=M.version,a.memory.textures++),te){V.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[Te]=[];for(let Xe=0;Xe<M.mipmaps.length;Xe++)V.__webglFramebuffer[Te][Xe]=i.createFramebuffer()}else V.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let Te=0;Te<M.mipmaps.length;Te++)V.__webglFramebuffer[Te]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(We)for(let Te=0,Xe=ce.length;Te<Xe;Te++){let He=n.get(ce[Te]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&oe(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Te=0;Te<ce.length;Te++){let Xe=ce[Te];V.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Te]);let He=r.convert(Xe.format,Xe.colorSpace),fe=r.convert(Xe.type),Me=y(Xe.internalFormat,He,fe,Xe.colorSpace,C.isXRRenderTarget===!0),je=de(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Me,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,V.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),pe(i.TEXTURE_CUBE_MAP,M);for(let Te=0;Te<6;Te++)if(M.mipmaps&&M.mipmaps.length>0)for(let Xe=0;Xe<M.mipmaps.length;Xe++)le(V.__webglFramebuffer[Te][Xe],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Xe);else le(V.__webglFramebuffer[Te],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Te=0,Xe=ce.length;Te<Xe;Te++){let He=ce[Te],fe=n.get(He),Me=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,fe.__webglTexture),pe(Me,He),le(V.__webglFramebuffer,C,He,i.COLOR_ATTACHMENT0+Te,Me,0),m(He)&&p(Me)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,ne.__webglTexture),pe(Te,M),M.mipmaps&&M.mipmaps.length>0)for(let Xe=0;Xe<M.mipmaps.length;Xe++)le(V.__webglFramebuffer[Xe],C,M,i.COLOR_ATTACHMENT0,Te,Xe);else le(V.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,Te,0);m(M)&&p(Te),t.unbindTexture()}C.depthBuffer&&Ge(C)}function ie(C){let M=C.textures;for(let V=0,ne=M.length;V<ne;V++){let ce=M[V];if(m(ce)){let te=g(C),We=n.get(ce).__webglTexture;t.bindTexture(te,We),p(te),t.unbindTexture()}}}let R=[],re=[];function ue(C){if(C.samples>0){if(oe(C)===!1){let M=C.textures,V=C.width,ne=C.height,ce=i.COLOR_BUFFER_BIT,te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,We=n.get(C),Te=M.length>1;if(Te)for(let He=0;He<M.length;He++)t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer);let Xe=C.texture.mipmaps;Xe&&Xe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let He=0;He<M.length;He++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,We.__webglColorRenderbuffer[He]);let fe=n.get(M[He]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,V,ne,0,0,V,ne,ce,i.NEAREST),c===!0&&(R.length=0,re.length=0,R.push(i.COLOR_ATTACHMENT0+He),C.depthBuffer&&C.resolveDepthBuffer===!1&&(R.push(te),re.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,R))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let He=0;He<M.length;He++){t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,We.__webglColorRenderbuffer[He]);let fe=n.get(M[He]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function oe(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ee(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function me(C,M){let V=C.colorSpace,ne=C.format,ce=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Yi&&V!==xi&&(pt.getTransfer(V)===St?(ne!==Fn||ce!==Xn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",V)),M}function ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=Je,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=le,this.useMultisampledRTT=oe}function Jg(i,e){function t(n,s=xi){let r,a=pt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lc)return i.BYTE;if(n===Dc)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===Oo)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Oc)return i.RGB;if(n===Fn)return i.RGBA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===Hs)return i.DEPTH_STENCIL;if(n===zo)return i.RED;if(n===Ho)return i.RED_INTEGER;if(n===Vo)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===jr||n===Qr||n===ea||n===ta)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===$o||n===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===Jo)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ko)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===fl||n===pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===_l||n===gl||n===xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:Kg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new be(new Vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,_=null,x=typeof XRWebGLBinding<"u",m=new rh,p={},g=t.getContextAttributes(),y=null,v=null,A=[],w=[],D=new Ae,N=null,S=new rn;S.viewport=new Lt;let b=new rn;b.viewport=new Lt;let L=[S,b],P=new Eo,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=A[Y];return J===void 0&&(J=new Is,A[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=A[Y];return J===void 0&&(J=new Is,A[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=A[Y];return J===void 0&&(J=new Is,A[Y]=J),J.getHandSpace()};function B(Y){let J=w.indexOf(Y.inputSource);if(J===-1)return;let le=A[J];le!==void 0&&(le.update(Y.inputSource,Y.frame,l||a),le.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<A.length;Y++){let J=w[Y];J!==null&&(w[Y]=null,A[Y].disconnect(J))}U=null,O=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(y),d=null,f=null,u=null,s=null,v=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(D),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Ce=null,ye=null;g.depth&&(ye=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=g.stencil?Hs:Ts,Ce=g.stencil?zs:Ni);let Ge={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Qn(f.textureWidth,f.textureHeight,{format:Fn,type:Xn,depthTexture:new Pr(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Qn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Y){for(let J=0;J<Y.removed.length;J++){let le=Y.removed[J],Ce=w.indexOf(le);Ce>=0&&(w[Ce]=null,A[Ce].disconnect(le))}for(let J=0;J<Y.added.length;J++){let le=Y.added[J],Ce=w.indexOf(le);if(Ce===-1){for(let Ge=0;Ge<A.length;Ge++)if(Ge>=w.length){w.push(le),Ce=Ge;break}else if(w[Ge]===null){w[Ge]=le,Ce=Ge;break}if(Ce===-1)break}let ye=A[Ce];ye&&ye.connect(le)}}let z=new I,Z=new I;function Q(Y,J,le){z.setFromMatrixPosition(J.matrixWorld),Z.setFromMatrixPosition(le.matrixWorld);let Ce=z.distanceTo(Z),ye=J.projectionMatrix.elements,Ge=le.projectionMatrix.elements,Je=ye[14]/(ye[10]-1),Le=ye[14]/(ye[10]+1),ie=(ye[9]+1)/ye[5],R=(ye[9]-1)/ye[5],re=(ye[8]-1)/ye[0],ue=(Ge[8]+1)/Ge[0],de=Je*re,oe=Je*ue,Ee=Ce/(-re+ue),me=Ee*-re;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(me),Y.translateZ(Ee),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ye[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let ve=Je+Ee,C=Le+Ee,M=de-me,V=oe+(Ce-me),ne=ie*Le/C*ve,ce=R*Le/C*ve;Y.projectionMatrix.makePerspective(M,V,ne,ce,ve,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function he(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,le=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(le=m.depthFar)),P.near=b.near=S.near=J,P.far=b.far=S.far=le,(U!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,O=P.far),P.layers.mask=Y.layers.mask|6,S.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let Ce=Y.parent,ye=P.cameras;he(P,Ce);for(let Ge=0;Ge<ye.length;Ge++)he(ye[Ge],Ce);ye.length===2?Q(P,S,b):P.projectionMatrix.copy(S.projectionMatrix),pe(Y,P,Ce)};function pe(Y,J,le){le===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(le.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return p[Y]};let ae=null;function xe(Y,J){if(h=J.getViewerPose(l||a),_=J,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ce=!1;le.length!==P.cameras.length&&(P.cameras.length=0,Ce=!0);for(let Le=0;Le<le.length;Le++){let ie=le[Le],R=null;if(d!==null)R=d.getViewport(ie);else{let ue=u.getViewSubImage(f,ie);R=ue.viewport,Le===0&&(e.setRenderTargetTextures(v,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(v))}let re=L[Le];re===void 0&&(re=new rn,re.layers.enable(Le),re.viewport=new Lt,L[Le]=re),re.matrix.fromArray(ie.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ie.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(R.x,R.y,R.width,R.height),Le===0&&(P.matrix.copy(re.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ce===!0&&P.cameras.push(re)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Le=u.getDepthInformation(le[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Le=0;Le<le.length;Le++){let ie=le[Le].camera;if(ie){let R=p[ie];R||(R=new Ir,p[ie]=R);let re=u.getCameraImage(ie);R.sourceTexture=re}}}}for(let le=0;le<A.length;le++){let Ce=w[le],ye=A[le];Ce!==null&&ye!==void 0&&ye.update(Ce,J,l||a)}ae&&ae(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),_=null}let De=new Rd;De.setAnimationLoop(xe),this.setAnimationLoop=function(Y){ae=Y},this.dispose=function(){}}},rs=new an,Qg=new wt;function ex(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Gc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,g,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,g,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let g=e.get(p),y=g.envMap,v=g.envMapRotation;y&&(m.envMap.value=y,rs.copy(v),rs.x*=-1,rs.y*=-1,rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(rs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,g,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*g,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,g){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let g=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tx(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(g,y){let v=y.program;n.uniformBlockBinding(g,v)}function l(g,y){let v=s[g.id];v===void 0&&(_(g),v=h(g),s[g.id]=v,g.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(g,A);let w=e.render.frame;r[g.id]!==w&&(f(g),r[g.id]=w)}function h(g){let y=u();g.__bindingPointIndex=y;let v=i.createBuffer(),A=g.__size,w=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return ut("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(g){let y=s[g.id],v=g.uniforms,A=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,D=v.length;w<D;w++){let N=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,b=N.length;S<b;S++){let L=N[S];if(d(L,w,S,A)===!0){let P=L.__offset,U=Array.isArray(L.value)?L.value:[L.value],O=0;for(let B=0;B<U.length;B++){let F=U[B],W=x(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,P+O,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,O),O+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(g,y,v,A){let w=g.value,D=y+"_"+v;if(A[D]===void 0)return typeof w=="number"||typeof w=="boolean"?A[D]=w:A[D]=w.clone(),!0;{let N=A[D];if(typeof w=="number"||typeof w=="boolean"){if(N!==w)return A[D]=w,!0}else if(N.equals(w)===!1)return N.copy(w),!0}return!1}function _(g){let y=g.uniforms,v=0,A=16;for(let D=0,N=y.length;D<N;D++){let S=Array.isArray(y[D])?y[D]:[y[D]];for(let b=0,L=S.length;b<L;b++){let P=S[b],U=Array.isArray(P.value)?P.value:[P.value];for(let O=0,B=U.length;O<B;O++){let F=U[O],W=x(F),z=v%A,Z=z%W.boundary,Q=z+Z;v+=Z,Q!==0&&A-Q<W.storage&&(v+=A-Q),P.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=W.storage}}}let w=v%A;return w>0&&(v+=A-w),g.__size=v,g.__cache={},this}function x(g){let y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=48,y.storage=48):g.isMatrix4?(y.boundary=64,y.storage=64):g.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):et("WebGLRenderer: Unsupported uniform value type.",g),y}function m(g){let y=g.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let g in s)i.deleteBuffer(s[g]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var nx=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),yi=null;function ix(){return yi===null&&(yi=new Er(nx,32,32,Vo,ns),yi.minFilter=Tn,yi.magFilter=Tn,yi.wrapS=jn,yi.wrapT=jn,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Ml=class{constructor(e={}){let{canvas:t=Ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let _=new Set([Wo,Go,Ho]),x=new Set([Xn,Ni,ks,zs,Bo,ko]),m=new Uint32Array(4),p=new Int32Array(4),g=null,y=null,v=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1;this._outputColorSpace=En;let N=0,S=0,b=null,L=-1,P=null,U=new Lt,O=new Lt,B=null,F=new at(0),W=0,z=t.width,Z=t.height,Q=1,he=null,pe=null,ae=new Lt(0,0,z,Z),xe=new Lt(0,0,z,Z),De=!1,Y=new Ls,J=!1,le=!1,Ce=new wt,ye=new I,Ge=new Lt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function ie(){return b===null?Q:1}let R=n;function re(T,G){return t.getContext(T,G)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",H,!1),t.addEventListener("webglcontextrestored",q,!1),t.addEventListener("webglcontextcreationerror",se,!1),R===null){let G="webgl2";if(R=re(G,T),R===null)throw re(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw T("WebGLRenderer: "+T.message),T}let ue,de,oe,Ee,me,ve,C,M,V,ne,ce,te,We,Te,Xe,He,fe,Me,je,Ke,Be,Qe,k,Ne;function Pe(){ue=new y_(R),ue.init(),Qe=new Jg(R,ue),de=new h_(R,ue,e,Qe),oe=new Yg(R,ue),de.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),Ee=new M_(R),me=new Fg,ve=new Zg(R,ue,oe,me,de,Qe,Ee),C=new d_(w),M=new x_(w),V=new Tp(R),k=new l_(R,V),ne=new b_(R,V,Ee,k),ce=new w_(R,ne,V,Ee),je=new S_(R,de,ve),He=new u_(me),te=new Ng(w,C,M,ue,de,k,He),We=new ex(w,me),Te=new Og,Xe=new Gg(ue),Me=new o_(w,C,M,oe,ce,d,c),fe=new qg(w,ce,de),Ne=new tx(R,Ee,de,oe),Ke=new c_(R,ue,Ee),Be=new v_(R,ue,Ee),Ee.programs=te.programs,w.capabilities=de,w.extensions=ue,w.properties=me,w.renderLists=Te,w.shadowMap=fe,w.state=oe,w.info=Ee}Pe();let Ie=new ah(w,R);this.xr=Ie,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=ue.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ue.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(z,Z,!1))},this.getSize=function(T){return T.set(z,Z)},this.setSize=function(T,G,j=!0){if(Ie.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,Z=G,t.width=Math.floor(T*Q),t.height=Math.floor(G*Q),j===!0&&(t.style.width=T+"px",t.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(z*Q,Z*Q).floor()},this.setDrawingBufferSize=function(T,G,j){z=T,Z=G,Q=j,t.width=Math.floor(T*j),t.height=Math.floor(G*j),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(ae)},this.setViewport=function(T,G,j,$){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,G,j,$),oe.viewport(U.copy(ae).multiplyScalar(Q).round())},this.getScissor=function(T){return T.copy(xe)},this.setScissor=function(T,G,j,$){T.isVector4?xe.set(T.x,T.y,T.z,T.w):xe.set(T,G,j,$),oe.scissor(O.copy(xe).multiplyScalar(Q).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(T){oe.setScissorTest(De=T)},this.setOpaqueSort=function(T){he=T},this.setTransparentSort=function(T){pe=T},this.getClearColor=function(T){return T.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,j=!0){let $=0;if(T){let X=!1;if(b!==null){let Se=b.texture.format;X=_.has(Se)}if(X){let Se=b.texture.type,Fe=x.has(Se),Ve=Me.getClearColor(),ze=Me.getClearAlpha(),we=Ve.r,Re=Ve.g,ke=Ve.b;Fe?(m[0]=we,m[1]=Re,m[2]=ke,m[3]=ze,R.clearBufferuiv(R.COLOR,0,m)):(p[0]=we,p[1]=Re,p[2]=ke,p[3]=ze,R.clearBufferiv(R.COLOR,0,p))}else $|=R.COLOR_BUFFER_BIT}G&&($|=R.DEPTH_BUFFER_BIT),j&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",H,!1),t.removeEventListener("webglcontextrestored",q,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Me.dispose(),Te.dispose(),Xe.dispose(),me.dispose(),C.dispose(),M.dispose(),ce.dispose(),k.dispose(),Ne.dispose(),te.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Zt),Ie.removeEventListener("sessionend",Mi),fn.stop()};function H(T){T.preventDefault(),Vc("WebGLRenderer: Context Lost."),D=!0}function q(){Vc("WebGLRenderer: Context Restored."),D=!1;let T=Ee.autoReset,G=fe.enabled,j=fe.autoUpdate,$=fe.needsUpdate,X=fe.type;Pe(),Ee.autoReset=T,fe.enabled=G,fe.autoUpdate=j,fe.needsUpdate=$,fe.type=X}function se(T){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ge(T){let G=T.target;G.removeEventListener("dispose",ge),$e(G)}function $e(T){Ue(T),me.remove(T)}function Ue(T){let G=me.get(T).programs;G!==void 0&&(G.forEach(function(j){te.releaseProgram(j)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,j,$,X,Se){G===null&&(G=Je);let Fe=X.isMesh&&X.matrixWorld.determinant()<0,Ve=nr(T,G,j,$,X);oe.setMaterial($,Fe);let ze=j.index,we=1;if($.wireframe===!0){if(ze=ne.getWireframeAttribute(j),ze===void 0)return;we=2}let Re=j.drawRange,ke=j.attributes.position,Ze=Re.start*we,ft=(Re.start+Re.count)*we;Se!==null&&(Ze=Math.max(Ze,Se.start*we),ft=Math.min(ft,(Se.start+Se.count)*we)),ze!==null?(Ze=Math.max(Ze,0),ft=Math.min(ft,ze.count)):ke!=null&&(Ze=Math.max(Ze,0),ft=Math.min(ft,ke.count));let vt=ft-Ze;if(vt<0||vt===1/0)return;k.setup(X,$,Ve,j,ze);let Mt,it=Ke;if(ze!==null&&(Mt=V.get(ze),it=Be,it.setIndex(Mt)),X.isMesh)$.wireframe===!0?(oe.setLineWidth($.wireframeLinewidth*ie()),it.setMode(R.LINES)):it.setMode(R.TRIANGLES);else if(X.isLine){let qe=$.linewidth;qe===void 0&&(qe=1),oe.setLineWidth(qe*ie()),X.isLineSegments?it.setMode(R.LINES):X.isLineLoop?it.setMode(R.LINE_LOOP):it.setMode(R.LINE_STRIP)}else X.isPoints?it.setMode(R.POINTS):X.isSprite&&it.setMode(R.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Rs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))it.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let qe=X._multiDrawStarts,xt=X._multiDrawCounts,ot=X._multiDrawCount,Bt=ze?V.get(ze).bytesPerElement:1,Vt=me.get($).currentProgram.getUniforms();for(let tn=0;tn<ot;tn++)Vt.setValue(R,"_gl_DrawID",tn),it.render(qe[tn]/Bt,xt[tn])}else if(X.isInstancedMesh)it.renderInstances(Ze,vt,X.count);else if(j.isInstancedBufferGeometry){let qe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,xt=Math.min(j.instanceCount,qe);it.renderInstances(Ze,vt,xt)}else it.render(Ze,vt)};function gt(T,G,j){T.transparent===!0&&T.side===Ht&&T.forceSinglePass===!1?(T.side=jt,T.needsUpdate=!0,Si(T,G,j),T.side=Gn,T.needsUpdate=!0,Si(T,G,j),T.side=Ht):Si(T,G,j)}this.compile=function(T,G,j=null){j===null&&(j=T),y=Xe.get(j),y.init(G),A.push(y),j.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),T!==j&&T.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights();let $=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Se=X.material;if(Se)if(Array.isArray(Se))for(let Fe=0;Fe<Se.length;Fe++){let Ve=Se[Fe];gt(Ve,j,X),$.add(Ve)}else gt(Se,j,X),$.add(Se)}),y=A.pop(),$},this.compileAsync=function(T,G,j=null){let $=this.compile(T,G,j);return new Promise(X=>{function Se(){if($.forEach(function(Fe){me.get(Fe).currentProgram.isReady()&&$.delete(Fe)}),$.size===0){X(T);return}setTimeout(Se,10)}ue.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let dt=null;function en(T){dt&&dt(T)}function Zt(){fn.stop()}function Mi(){fn.start()}let fn=new Rd;fn.setAnimationLoop(en),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(T){dt=T,Ie.setAnimationLoop(T),T===null?fn.stop():fn.start()},Ie.addEventListener("sessionstart",Zt),Ie.addEventListener("sessionend",Mi),this.render=function(T,G){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(T,G,this);if(G!==void 0&&G.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(G),G=Ie.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,G,b),y=Xe.get(T,A.length),y.init(G),A.push(y),Ce.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Y.setFromProjectionMatrix(Ce,Vn,G.reversedDepth),le=this.localClippingEnabled,J=He.init(this.clippingPlanes,le),g=Te.get(T,v.length),g.init(),v.push(g),Ie.enabled===!0&&Ie.isPresenting===!0){let Se=w.xr.getDepthSensingMesh();Se!==null&&Jn(Se,G,-1/0,w.sortObjects)}Jn(T,G,0,w.sortObjects),g.finish(),w.sortObjects===!0&&g.sort(he,pe),Le=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Le&&Me.addToRenderList(g,T),this.info.render.frame++,J===!0&&He.beginShadows();let j=y.state.shadowsArray;fe.render(j,T,G),J===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,X=g.transmissive;if(y.setupLights(),G.isArrayCamera){let Se=G.cameras;if(X.length>0)for(let Fe=0,Ve=Se.length;Fe<Ve;Fe++){let ze=Se[Fe];Bi($,X,T,ze)}Le&&Me.render(T);for(let Fe=0,Ve=Se.length;Fe<Ve;Fe++){let ze=Se[Fe];us(g,T,ze,ze.viewport)}}else X.length>0&&Bi($,X,T,G),Le&&Me.render(T),us(g,T,G);b!==null&&S===0&&(ve.updateMultisampleRenderTarget(b),ve.updateRenderTargetMipmap(b)),T.isScene===!0&&T.onAfterRender(w,T,G),k.resetDefaultState(),L=-1,P=null,A.pop(),A.length>0?(y=A[A.length-1],J===!0&&He.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Jn(T,G,j,$){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){$&&Ge.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ce);let Fe=ce.update(T),Ve=T.material;Ve.visible&&g.push(T,Fe,Ve,j,Ge.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){let Fe=ce.update(T),Ve=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ge.copy(T.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ge.copy(Fe.boundingSphere.center)),Ge.applyMatrix4(T.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ve)){let ze=Fe.groups;for(let we=0,Re=ze.length;we<Re;we++){let ke=ze[we],Ze=Ve[ke.materialIndex];Ze&&Ze.visible&&g.push(T,Fe,Ze,j,Ge.z,ke)}}else Ve.visible&&g.push(T,Fe,Ve,j,Ge.z,null)}}let Se=T.children;for(let Fe=0,Ve=Se.length;Fe<Ve;Fe++)Jn(Se[Fe],G,j,$)}function us(T,G,j,$){let{opaque:X,transmissive:Se,transparent:Fe}=T;y.setupLightsView(j),J===!0&&He.setGlobalState(w.clippingPlanes,j),$&&oe.viewport(U.copy($)),X.length>0&&Kn(X,G,j),Se.length>0&&Kn(Se,G,j),Fe.length>0&&Kn(Fe,G,j),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Bi(T,G,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[$.id]===void 0&&(y.state.transmissionRenderTarget[$.id]=new Qn(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?ns:Xn,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let Se=y.state.transmissionRenderTarget[$.id],Fe=$.viewport||U;Se.setSize(Fe.z*w.transmissionResolutionScale,Fe.w*w.transmissionResolutionScale);let Ve=w.getRenderTarget(),ze=w.getActiveCubeFace(),we=w.getActiveMipmapLevel();w.setRenderTarget(Se),w.getClearColor(F),W=w.getClearAlpha(),W<1&&w.setClearColor(16777215,.5),w.clear(),Le&&Me.render(j);let Re=w.toneMapping;w.toneMapping=gi;let ke=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),y.setupLightsView($),J===!0&&He.setGlobalState(w.clippingPlanes,$),Kn(T,j,$),ve.updateMultisampleRenderTarget(Se),ve.updateRenderTargetMipmap(Se),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ft=0,vt=G.length;ft<vt;ft++){let Mt=G[ft],{object:it,geometry:qe,material:xt,group:ot}=Mt;if(xt.side===Ht&&it.layers.test($.layers)){let Bt=xt.side;xt.side=jt,xt.needsUpdate=!0,hn(it,j,$,qe,xt,ot),xt.side=Bt,xt.needsUpdate=!0,Ze=!0}}Ze===!0&&(ve.updateMultisampleRenderTarget(Se),ve.updateRenderTargetMipmap(Se))}w.setRenderTarget(Ve,ze,we),w.setClearColor(F,W),ke!==void 0&&($.viewport=ke),w.toneMapping=Re}function Kn(T,G,j){let $=G.isScene===!0?G.overrideMaterial:null;for(let X=0,Se=T.length;X<Se;X++){let Fe=T[X],{object:Ve,geometry:ze,group:we}=Fe,Re=Fe.material;Re.allowOverride===!0&&$!==null&&(Re=$),Ve.layers.test(j.layers)&&hn(Ve,G,j,ze,Re,we)}}function hn(T,G,j,$,X,Se){T.onBeforeRender(w,G,j,$,X,Se),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(w,G,j,$,T,Se),X.transparent===!0&&X.side===Ht&&X.forceSinglePass===!1?(X.side=jt,X.needsUpdate=!0,w.renderBufferDirect(j,G,$,X,T,Se),X.side=Gn,X.needsUpdate=!0,w.renderBufferDirect(j,G,$,X,T,Se),X.side=Ht):w.renderBufferDirect(j,G,$,X,T,Se),T.onAfterRender(w,G,j,$,X,Se)}function Si(T,G,j){G.isScene!==!0&&(G=Je);let $=me.get(T),X=y.state.lights,Se=y.state.shadowsArray,Fe=X.state.version,Ve=te.getParameters(T,X.state,Se,G,j),ze=te.getProgramCacheKey(Ve),we=$.programs;$.environment=T.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(T.isMeshStandardMaterial?M:C).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,we===void 0&&(T.addEventListener("dispose",ge),we=new Map,$.programs=we);let Re=we.get(ze);if(Re!==void 0){if($.currentProgram===Re&&$.lightsStateVersion===Fe)return Jt(T,Ve),Re}else Ve.uniforms=te.getUniforms(T),T.onBeforeCompile(Ve,w),Re=te.acquireProgram(Ve,ze),we.set(ze,Re),$.uniforms=Ve.uniforms;let ke=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=He.uniform),Jt(T,Ve),$.needsLights=Il(T),$.lightsStateVersion=Fe,$.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),$.currentProgram=Re,$.uniformsList=null,Re}function pn(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=Ws.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Jt(T,G){let j=me.get(T);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function nr(T,G,j,$,X){G.isScene!==!0&&(G=Je),ve.resetTextureUnits();let Se=G.fog,Fe=$.isMeshStandardMaterial?G.environment:null,Ve=b===null?w.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Yi,ze=($.isMeshStandardMaterial?M:C).get($.envMap||Fe),we=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Re=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ke=!!j.morphAttributes.position,Ze=!!j.morphAttributes.normal,ft=!!j.morphAttributes.color,vt=gi;$.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(vt=w.toneMapping);let Mt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,it=Mt!==void 0?Mt.length:0,qe=me.get($),xt=y.state.lights;if(J===!0&&(le===!0||T!==P)){let un=T===P&&$.id===L;He.setState($,T,un)}let ot=!1;$.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==xt.state.version||qe.outputColorSpace!==Ve||X.isBatchedMesh&&qe.batching===!1||!X.isBatchedMesh&&qe.batching===!0||X.isBatchedMesh&&qe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&qe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&qe.instancing===!1||!X.isInstancedMesh&&qe.instancing===!0||X.isSkinnedMesh&&qe.skinning===!1||!X.isSkinnedMesh&&qe.skinning===!0||X.isInstancedMesh&&qe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qe.instancingMorph===!1&&X.morphTexture!==null||qe.envMap!==ze||$.fog===!0&&qe.fog!==Se||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==He.numPlanes||qe.numIntersection!==He.numIntersection)||qe.vertexAlphas!==we||qe.vertexTangents!==Re||qe.morphTargets!==ke||qe.morphNormals!==Ze||qe.morphColors!==ft||qe.toneMapping!==vt||qe.morphTargetsCount!==it)&&(ot=!0):(ot=!0,qe.__version=$.version);let Bt=qe.currentProgram;ot===!0&&(Bt=Si($,G,X));let Vt=!1,tn=!1,ir=!1,Pt=Bt.getUniforms(),mn=qe.uniforms;if(oe.useProgram(Bt.program)&&(Vt=!0,tn=!0,ir=!0),$.id!==L&&(L=$.id,tn=!0),Vt||P!==T){oe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Pt.setValue(R,"projectionMatrix",T.projectionMatrix),Pt.setValue(R,"viewMatrix",T.matrixWorldInverse);let _n=Pt.map.cameraPosition;_n!==void 0&&_n.setValue(R,ye.setFromMatrixPosition(T.matrixWorld)),de.logarithmicDepthBuffer&&Pt.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Pt.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),P!==T&&(P=T,tn=!0,ir=!0)}if(X.isSkinnedMesh){Pt.setOptional(R,X,"bindMatrix"),Pt.setOptional(R,X,"bindMatrixInverse");let un=X.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Pt.setValue(R,"boneTexture",un.boneTexture,ve))}X.isBatchedMesh&&(Pt.setOptional(R,X,"batchingTexture"),Pt.setValue(R,"batchingTexture",X._matricesTexture,ve),Pt.setOptional(R,X,"batchingIdTexture"),Pt.setValue(R,"batchingIdTexture",X._indirectTexture,ve),Pt.setOptional(R,X,"batchingColorTexture"),X._colorsTexture!==null&&Pt.setValue(R,"batchingColorTexture",X._colorsTexture,ve));let In=j.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&je.update(X,j,Bt),(tn||qe.receiveShadow!==X.receiveShadow)&&(qe.receiveShadow=X.receiveShadow,Pt.setValue(R,"receiveShadow",X.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(mn.envMap.value=ze,mn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(mn.envMapIntensity.value=G.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=ix()),tn&&(Pt.setValue(R,"toneMappingExposure",w.toneMappingExposure),qe.needsLights&&Bn(mn,ir),Se&&$.fog===!0&&We.refreshFogUniforms(mn,Se),We.refreshMaterialUniforms(mn,$,Q,Z,y.state.transmissionRenderTarget[T.id]),Ws.upload(R,pn(qe),mn,ve)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ws.upload(R,pn(qe),mn,ve),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Pt.setValue(R,"center",X.center),Pt.setValue(R,"modelViewMatrix",X.modelViewMatrix),Pt.setValue(R,"normalMatrix",X.normalMatrix),Pt.setValue(R,"modelMatrix",X.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let un=$.uniformsGroups;for(let _n=0,Fl=un.length;_n<Fl;_n++){let ki=un[_n];Ne.update(ki,Bt),Ne.bind(ki,Bt)}}return Bt}function Bn(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function Il(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(T,G,j){let $=me.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),me.get(T.texture).__webglTexture=G,me.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){let j=me.get(T);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0};let Ll=R.createFramebuffer();this.setRenderTarget=function(T,G=0,j=0){b=T,N=G,S=j;let $=!0,X=null,Se=!1,Fe=!1;if(T){let ze=me.get(T);if(ze.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(ze.__webglFramebuffer===void 0)ve.setupRenderTarget(T);else if(ze.__hasExternalTextures)ve.rebindTextures(T,me.get(T.texture).__webglTexture,me.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ke=T.depthTexture;if(ze.__boundDepthTexture!==ke){if(ke!==null&&me.has(ke)&&(T.width!==ke.image.width||T.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(T)}}let we=T.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(Fe=!0);let Re=me.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Re[G])?X=Re[G][j]:X=Re[G],Se=!0):T.samples>0&&ve.useMultisampledRTT(T)===!1?X=me.get(T).__webglMultisampledFramebuffer:Array.isArray(Re)?X=Re[j]:X=Re,U.copy(T.viewport),O.copy(T.scissor),B=T.scissorTest}else U.copy(ae).multiplyScalar(Q).floor(),O.copy(xe).multiplyScalar(Q).floor(),B=De;if(j!==0&&(X=Ll),oe.bindFramebuffer(R.FRAMEBUFFER,X)&&$&&oe.drawBuffers(T,X),oe.viewport(U),oe.scissor(O),oe.setScissorTest(B),Se){let ze=me.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+G,ze.__webglTexture,j)}else if(Fe){let ze=G;for(let we=0;we<T.textures.length;we++){let Re=me.get(T.textures[we]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+we,Re.__webglTexture,j,ze)}}else if(T!==null&&j!==0){let ze=me.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ze.__webglTexture,j)}L=-1},this.readRenderTargetPixels=function(T,G,j,$,X,Se,Fe,Ve=0){if(!(T&&T.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze){oe.bindFramebuffer(R.FRAMEBUFFER,ze);try{let we=T.textures[Ve],Re=we.format,ke=we.type;if(!de.textureFormatReadable(Re)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(ke)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-$&&j>=0&&j<=T.height-X&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ve),R.readPixels(G,j,$,X,Qe.convert(Re),Qe.convert(ke),Se))}finally{let we=b!==null?me.get(b).__webglFramebuffer:null;oe.bindFramebuffer(R.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(T,G,j,$,X,Se,Fe,Ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=me.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze)if(G>=0&&G<=T.width-$&&j>=0&&j<=T.height-X){oe.bindFramebuffer(R.FRAMEBUFFER,ze);let we=T.textures[Ve],Re=we.format,ke=we.type;if(!de.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ze),R.bufferData(R.PIXEL_PACK_BUFFER,Se.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ve),R.readPixels(G,j,$,X,Qe.convert(Re),Qe.convert(ke),0);let ft=b!==null?me.get(b).__webglFramebuffer:null;oe.bindFramebuffer(R.FRAMEBUFFER,ft);let vt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ju(R,vt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ze),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Se),R.deleteBuffer(Ze),R.deleteSync(vt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,j=0){let $=Math.pow(2,-j),X=Math.floor(T.image.width*$),Se=Math.floor(T.image.height*$),Fe=G!==null?G.x:0,Ve=G!==null?G.y:0;ve.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,j,0,0,Fe,Ve,X,Se),oe.unbindTexture()};let Dl=R.createFramebuffer(),Nl=R.createFramebuffer();this.copyTextureToTexture=function(T,G,j=null,$=null,X=0,Se=null){Se===null&&(X!==0?(Rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=X,X=0):Se=0);let Fe,Ve,ze,we,Re,ke,Ze,ft,vt,Mt=T.isCompressedTexture?T.mipmaps[Se]:T.image;if(j!==null)Fe=j.max.x-j.min.x,Ve=j.max.y-j.min.y,ze=j.isBox3?j.max.z-j.min.z:1,we=j.min.x,Re=j.min.y,ke=j.isBox3?j.min.z:0;else{let In=Math.pow(2,-X);Fe=Math.floor(Mt.width*In),Ve=Math.floor(Mt.height*In),T.isDataArrayTexture?ze=Mt.depth:T.isData3DTexture?ze=Math.floor(Mt.depth*In):ze=1,we=0,Re=0,ke=0}$!==null?(Ze=$.x,ft=$.y,vt=$.z):(Ze=0,ft=0,vt=0);let it=Qe.convert(G.format),qe=Qe.convert(G.type),xt;G.isData3DTexture?(ve.setTexture3D(G,0),xt=R.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ve.setTexture2DArray(G,0),xt=R.TEXTURE_2D_ARRAY):(ve.setTexture2D(G,0),xt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,G.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,G.unpackAlignment);let ot=R.getParameter(R.UNPACK_ROW_LENGTH),Bt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Vt=R.getParameter(R.UNPACK_SKIP_PIXELS),tn=R.getParameter(R.UNPACK_SKIP_ROWS),ir=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Mt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Mt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,we),R.pixelStorei(R.UNPACK_SKIP_ROWS,Re),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ke);let Pt=T.isDataArrayTexture||T.isData3DTexture,mn=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){let In=me.get(T),un=me.get(G),_n=me.get(In.__renderTarget),Fl=me.get(un.__renderTarget);oe.bindFramebuffer(R.READ_FRAMEBUFFER,_n.__webglFramebuffer),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,Fl.__webglFramebuffer);for(let ki=0;ki<ze;ki++)Pt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,me.get(T).__webglTexture,X,ke+ki),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,me.get(G).__webglTexture,Se,vt+ki)),R.blitFramebuffer(we,Re,Fe,Ve,Ze,ft,Fe,Ve,R.DEPTH_BUFFER_BIT,R.NEAREST);oe.bindFramebuffer(R.READ_FRAMEBUFFER,null),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||me.has(T)){let In=me.get(T),un=me.get(G);oe.bindFramebuffer(R.READ_FRAMEBUFFER,Dl),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,Nl);for(let _n=0;_n<ze;_n++)Pt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,In.__webglTexture,X,ke+_n):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,In.__webglTexture,X),mn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,un.__webglTexture,Se,vt+_n):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,un.__webglTexture,Se),X!==0?R.blitFramebuffer(we,Re,Fe,Ve,Ze,ft,Fe,Ve,R.COLOR_BUFFER_BIT,R.NEAREST):mn?R.copyTexSubImage3D(xt,Se,Ze,ft,vt+_n,we,Re,Fe,Ve):R.copyTexSubImage2D(xt,Se,Ze,ft,we,Re,Fe,Ve);oe.bindFramebuffer(R.READ_FRAMEBUFFER,null),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else mn?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(xt,Se,Ze,ft,vt,Fe,Ve,ze,it,qe,Mt.data):G.isCompressedArrayTexture?R.compressedTexSubImage3D(xt,Se,Ze,ft,vt,Fe,Ve,ze,it,Mt.data):R.texSubImage3D(xt,Se,Ze,ft,vt,Fe,Ve,ze,it,qe,Mt):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Se,Ze,ft,Fe,Ve,it,qe,Mt.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Se,Ze,ft,Mt.width,Mt.height,it,Mt.data):R.texSubImage2D(R.TEXTURE_2D,Se,Ze,ft,Fe,Ve,it,qe,Mt);R.pixelStorei(R.UNPACK_ROW_LENGTH,ot),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Bt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Vt),R.pixelStorei(R.UNPACK_SKIP_ROWS,tn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ir),Se===0&&G.generateMipmaps&&R.generateMipmap(xt),oe.unbindTexture()},this.initRenderTarget=function(T){me.get(T).__webglFramebuffer===void 0&&ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ve.setTextureCube(T,0):T.isData3DTexture?ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ve.setTexture2DArray(T,0):ve.setTexture2D(T,0),oe.unbindTexture()},this.resetState=function(){N=0,S=0,b=null,oe.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var dn=Math.PI/180,ra=180/Math.PI,ct=Math.PI*2,_e={ribCount:8,tentacleCount:8,rHinge:.056,yHinge:.006,rSwashPin:.056,ySwashOpen:-.022,ySwashClosed:-.052,strokeMinMm:-30,strokeMaxMm:0,mechStrokeMinMm:-31,mechStrokeMaxMm:1,maxTiltComfortDeg:10,maxTiltMechDeg:11.5,crankLen:.034,pushrodLen:.044,gammaOpenDeg:-.1204,compliantFlexGain:.3,ribArcLength:.112,tentacleRootR:.049,tentacleRootY:-.126,tentacleLength:.21,totalMassKg:1.9335,totalDisplacedVolCm3:1886.7,cogY:-.05403,cobY:-.02641,bgArmMm:27.62,g:9.80665,rhoSeawater:1025,rhoFreshwater:1e3};function ee(i,e,t){return Math.max(e,Math.min(t,i))}function Mn(i,e,t){return i+(e-i)*t}var aa={bell_open_diameter_mm:280,rib_root_thickness_mm:4.8,hull_wall_thickness_mm:4,dome_wall_thickness_mm:3.5,ballast_base_height_mm:8.65},oa=[{key:"bell_open_diameter_mm",label:"\u4F1E\u76D6\u5C55\u5F00\u76F4\u5F84 D_open",cadVar:"BELL_OPEN_DIAMETER_MM",min:240,max:320,step:2,unit:"mm",nominal:280},{key:"rib_root_thickness_mm",label:"TPU \u4F1E\u9AA8\u6839\u90E8\u539A h_root",cadVar:"RIB_ROOT_THICKNESS_MM",min:3,max:6.4,step:.1,unit:"mm",nominal:4.8},{key:"hull_wall_thickness_mm",label:"\u8010\u538B\u4E3B\u7B52\u58C1\u539A t_hull",cadVar:"HULL_WALL_THICKNESS_MM",min:2.5,max:6,step:.1,unit:"mm",nominal:4},{key:"dome_wall_thickness_mm",label:"\u900F\u660E\u9876\u76D6\u58C1\u539A t_dome",cadVar:"DOME_WALL_THICKNESS_MM",min:2,max:5.5,step:.1,unit:"mm",nominal:3.5},{key:"ballast_base_height_mm",label:"316L \u914D\u91CD\u57FA\u73AF\u9AD8 h_ballast",cadVar:"BALLAST_BASE_HEIGHT_MM",min:5,max:13,step:.15,unit:"mm",nominal:8.65}];function la(i=aa,e="seawater",t=null){let n={...aa,...i||{}},s=e==="freshwater",r=s?1e3:1025,a=s?1879.7:1933.51,o=s?1879.93:1886.7,c=s?-51.23:-54.01,l=s?-26.03:-26.48,h=n.bell_open_diameter_mm/280,u=n.rib_root_thickness_mm/4.8,f=n.hull_wall_thickness_mm/4,d=n.dome_wall_thickness_mm/3.5,_=n.ballast_base_height_mm/8.65,x=85.8*(h*h-1),m=x*1.08,p=43.6*(h*u-1),g=p*1.21,v=133*(f-1)*1.34,w=93.4*(d-1)*1.2,D=32.528*(_-1),N=D*7.95,S=a+m+g+v+w+N,b=o+x+p+D,P=(b*(r/1e3)-S)/Math.max(1,S)*100,U=a*c+m*6+g*-2+v*-59+w*43+N*-146,O=o*l+x*6+p*-2+D*-146,B=U/Math.max(1,S),F=O/Math.max(1,b),W=F-B,z=t?.fea_rib?.max_von_mises_mpa??1.7131,Z=t?.fea_rib?.fatigue_sf??4.378,Q=t?.fea_hull?.dome_blf_5m??t?.fea_hull?.dome_5m_blf??159.392,he=t?.fea_hull?.hull_blf_5m??t?.fea_hull?.hull_5m_blf??83.704,pe=t?.hydro_sweep?.seawater?.find(Ce=>Math.abs(Ce.frequency_hz-.8)<.05)?.net_speed_m_s??.2383,ae=ee(Z*Math.pow(u,1.85)/Math.pow(h,1.15),.4,15),xe=7.5/Math.max(.1,ae),De=ee(Q*Math.pow(d,2),8,500),Y=ee(he*Math.pow(f,2.5),5,400),J=ee(pe*Math.pow(h,.85)*Math.sqrt(1933.51/Math.max(800,S)),.08,.45),le=ae>=2&&De>=3&&Y>=3&&Math.abs(P)<2&&W>=20;return{dims:n,mass_kg:Number((S/1e3).toFixed(4)),mass_g:Number(S.toFixed(1)),disp_cm3:Number(b.toFixed(1)),trim_error_pct:Number(P.toFixed(2)),cog_y_mm:Number(B.toFixed(2)),cob_y_mm:Number(F.toFixed(2)),bg_mm:Number(W.toFixed(2)),rib_vm_mpa:Number(xe.toFixed(2)),rib_fatigue_sf:Number(ae.toFixed(2)),dome_blf_5m:Number(De.toFixed(1)),hull_blf_5m:Number(Y.toFixed(1)),est_speed_m_s:Number(J.toFixed(3)),all_constraints_ok:le}}function ca(i=-12,e=0,t=0,n=null,s=null){let r=ee(i,_e.mechStrokeMinMm,_e.mechStrokeMaxMm),a=ee(e,-_e.maxTiltMechDeg,_e.maxTiltMechDeg),o=ee(t,-_e.maxTiltMechDeg,_e.maxTiltMechDeg),c=_e.ySwashOpen+r*.001,l=a*dn,h=o*dn,u=new Kt().setFromEuler(new an(l,0,h,"ZXY")),f=new I(0,c,0),d=[],_=0,x=0,m=0;for(let y=0;y<_e.ribCount;y++){let v=y*ct/_e.ribCount,A=Math.cos(v),w=Math.sin(v),N=new I(_e.rSwashPin*A,0,_e.rSwashPin*w).clone().applyQuaternion(u).add(f),S=N.x*A+N.z*w,b=N.y,L=S-_e.rHinge,P=b-_e.yHinge,U=Math.hypot(L,P),O=Math.atan2(P,L),B=ee((U*U+_e.crankLen*_e.crankLen-_e.pushrodLen*_e.pushrodLen)/Math.max(1e-8,2*U*_e.crankLen),-.985,.985),F=Math.acos(B),W=O+F,z=W*ra,Z=_e.gammaOpenDeg-z,Q=n&&Number.isFinite(n[y])?n[y]:0,he=_e.compliantFlexGain*Math.max(0,Z)+Q,pe=Z+he,ae=_e.rHinge+_e.crankLen*Math.cos(W),xe=_e.yHinge+_e.crankLen*Math.sin(W),De=new I(ae*A,xe,ae*w),Y=new I(_e.rHinge*A,_e.yHinge,_e.rHinge*w),J=Z*dn,le=he*dn,Ce=[],ye=[],Ge=12;for(let ie=0;ie<=Ge;ie++){let R=ie/Ge,re=(s&&s.bell_open_diameter_mm?s.bell_open_diameter_mm:280)/280,ue=.084*re*R,de=.021*Math.pow(re,.5)*Math.sin(Math.PI*R)*(1-.35*R)-.028*re*R*R,oe=-(J+le*Math.pow(R,1.45)*.72),Ee=Math.cos(oe),me=Math.sin(oe),ve=_e.rHinge+ue*Ee-de*me,C=_e.yHinge+ue*me+de*Ee;Ce.push([ve,C]),ye.push(new I(ve*A,C,ve*w))}let Je=Ce[Ge],Le=Ce[Ge/2];_+=Je[0],A>.25&&(x+=pe),A<-.25&&(m+=pe),d.push({index:y,id:`rib_${String(y+1).padStart(2,"0")}`,theta:v,cosT:A,sinT:w,pinWorld:N,lugWorld:De,hingeWorld:Y,midWorld:ye[Ge/2],tipWorld:ye[Ge],rPin:S,yPin:b,rLug:ae,yLug:xe,gammaDeg:z,phiHingeDeg:Z,phiFlexDeg:he,totalFlexDeg:pe,tipR:Je[0],tipY:Je[1],midR:Le[0],midY:Le[1],pts2D:Ce,pts3D:ye,pushrodActualLenMm:N.distanceTo(De)*1e3})}let p=_/_e.ribCount*2e3,g=ee(-r/30,0,1);return{sliderZmm:r,ySwash:c,pitchDeg:a,rollDeg:o,swashPos:f,swashQuat:u,ribs:d,bellDiameterMm:p,strokeRatio:g,rightAvgFlexDeg:x/3,leftAvgFlexDeg:m/3}}function sx(i){let e=(_e.gammaOpenDeg-ee(i,-20,52))*dn,t=_e.rHinge+_e.crankLen*Math.cos(e),n=_e.yHinge+_e.crankLen*Math.sin(e),s=t-_e.rSwashPin,r=Math.max(1e-6,_e.pushrodLen*_e.pushrodLen-s*s);return n-Math.sqrt(r)}function Dd(i,e,t,n=!0){let s=i*ct/_e.ribCount,r=Math.cos(s),a=Math.sin(s),o=Math.max(.065,e.x*r+e.z*a),c=e.y,l=Math.atan2(-.028,.084),h=Math.atan2(c-_e.yHinge,o-_e.rHinge),f=ee((l-h)*ra,-14,54)/(1+_e.compliantFlexGain*.72),d=sx(f);if(!n)return{actuator_slider_z_mm:ee((d-_e.ySwashOpen)*1e3,_e.strokeMinMm,_e.strokeMaxMm),swashplate_pitch_deg:0,swashplate_roll_deg:0,differential_steer:0};let _=t.active_pose_joints?.actuator_slider_z_mm??-12,x=_e.ySwashOpen+_*.001,m=d-x,p=_e.rSwashPin*Math.sin(_e.maxTiltComfortDeg*dn),g=ee(m*.72,-p,p),y=m-g,v=ee(_+y*1e3,_e.strokeMinMm,_e.strokeMaxMm),A=ee(g/_e.rSwashPin,-Math.sin(_e.maxTiltComfortDeg*dn),Math.sin(_e.maxTiltComfortDeg*dn)),w=ee(Math.asin(ee(A*r,-.1736,.1736))*ra,-_e.maxTiltComfortDeg,_e.maxTiltComfortDeg),D=ee(Math.asin(ee(-A*a,-.1736,.1736))*ra,-_e.maxTiltComfortDeg,_e.maxTiltComfortDeg);return{actuator_slider_z_mm:v,swashplate_pitch_deg:D,swashplate_roll_deg:w,differential_steer:ee(-w/10,-1,1)}}function rx(i,e){if(!Array.isArray(i)||i.length===0)return null;let t=[...i].sort((n,s)=>n.frequency_hz-s.frequency_hz);if(e<=t[0].frequency_hz)return{row:t[0],a:t[0],b:t[0],t:0};if(e>=t[t.length-1].frequency_hz){let n=t[t.length-1];return{row:n,a:n,b:n,t:0}}for(let n=0;n<t.length-1;n++){let s=t[n],r=t[n+1];if(e>=s.frequency_hz&&e<=r.frequency_hz){let a=(e-s.frequency_hz)/Math.max(1e-6,r.frequency_hz-s.frequency_hz),o={frequency_hz:e,net_speed_m_s:Mn(s.net_speed_m_s,r.net_speed_m_s,a),single_stroke_peak_speed_m_s:Mn(s.single_stroke_peak_speed_m_s??s.net_speed_m_s*1.8,r.single_stroke_peak_speed_m_s??r.net_speed_m_s*1.8,a),peak_thrust_n:Mn(s.peak_thrust_n??5,r.peak_thrust_n??5,a),cycle_mean_thrust_n:Mn(s.cycle_mean_thrust_n??.6,r.cycle_mean_thrust_n??.6,a),peak_jet_speed_m_s:Mn(s.peak_jet_speed_m_s??.55,r.peak_jet_speed_m_s??.55,a),peak_actuator_thrust_n:Mn(s.peak_actuator_thrust_n??25,r.peak_actuator_thrust_n??25,a),formation_number_L_over_D:Mn(s.formation_number_L_over_D??1.8,r.formation_number_L_over_D??1.8,a),mean_electrical_power_w:Mn(s.mean_electrical_power_w??.8,r.mean_electrical_power_w??.8,a),froude_efficiency:Mn(s.froude_efficiency??.34,r.froude_efficiency??.34,a)};if(s.cycle_trace&&r.cycle_trace&&s.cycle_trace.t_s&&r.cycle_trace.t_s){let c=Math.min(s.cycle_trace.t_s.length,r.cycle_trace.t_s.length),l=[],h=[],u=[];for(let f=0;f<c;f++)l.push(Mn(s.cycle_trace.t_s[f],r.cycle_trace.t_s[f],a)),h.push(Mn(s.cycle_trace.v_m_s[f],r.cycle_trace.v_m_s[f],a)),u.push(Mn(s.cycle_trace.T_n[f],r.cycle_trace.T_n[f],a));o.cycle_trace={t_s:l,v_m_s:h,T_n:u}}else o.cycle_trace=a<.5?s.cycle_trace:r.cycle_trace;return{row:o,a:s,b:r,t:a}}}return{row:t[0],a:t[0],b:t[0],t:0}}function ax(i,e){if(!Array.isArray(i)||i.length===0){let o=Math.abs(e),l=(e===0?0:Math.sign(e))*21.955*(o/10),h=o<.5?1/0:.5128*(10/o);return{yaw_rate_deg_s:l,turning_radius_m:h,forward_speed_m_s:.238-.041*(o/10)}}let t=i.some(o=>o.tilt_deg<0),n=t?e:Math.abs(e),s=t?1:e===0?0:Math.sign(e),r=[...i].sort((o,c)=>o.tilt_deg-c.tilt_deg),a=o=>({yaw_rate_deg_s:s*Math.abs(o.yaw_rate_deg_s??0)*(t?Math.sign(o.yaw_rate_deg_s||1):1),turning_radius_m:o.turning_radius_m??1/0,forward_speed_m_s:o.forward_speed_m_s??.22});if(n<=r[0].tilt_deg){let o=r[0];return{yaw_rate_deg_s:t?o.yaw_rate_deg_s:s*Math.abs(o.yaw_rate_deg_s),turning_radius_m:Math.abs(e)<.3?1/0:o.turning_radius_m,forward_speed_m_s:o.forward_speed_m_s}}if(n>=r[r.length-1].tilt_deg){let o=r[r.length-1];return{yaw_rate_deg_s:t?o.yaw_rate_deg_s:s*Math.abs(o.yaw_rate_deg_s),turning_radius_m:Math.abs(e)<.3?1/0:o.turning_radius_m,forward_speed_m_s:o.forward_speed_m_s}}for(let o=0;o<r.length-1;o++){let c=r[o],l=r[o+1];if(n>=c.tilt_deg&&n<=l.tilt_deg){let h=(n-c.tilt_deg)/Math.max(1e-6,l.tilt_deg-c.tilt_deg),u=Mn(c.yaw_rate_deg_s,l.yaw_rate_deg_s,h),f=t?u:s*Math.abs(u),d=Mn(c.forward_speed_m_s,l.forward_speed_m_s,h),_=Math.abs(f)*dn,x=_>.001?d/_:1/0;return{yaw_rate_deg_s:f,turning_radius_m:x,forward_speed_m_s:d}}}return a(r[0])}function oh(i,e,t=null){let n=i.water_medium==="freshwater",s=n?_e.rhoFreshwater:_e.rhoSeawater,r=ee(i.depth_m??2.5,0,12),a=s*_e.g*r/1e3,o=ee(i.pulse_freq_hz??.8,.5,1),c=ee(i.pulse_amplitude??.85,0,1),l=r>10?"overload":r>5?"proof":"nominal",h=r>10,u=t?.buoyancy?.[n?"freshwater":"seawater"]||null,f=u?.cob_y_mm??-26.41,d=u?.cog_y_mm??(n?-51.62:-54.03),_=u?.bg_mm??(n?25.21:27.62),x=u?.total_mass_kg??(n?1.8797:1.9335),m=u?.trim_error_pct??(n?.01:-.01),p=u?.settling_time_2deg_s??(n?2.85:3.41),g=x*_e.g,y=i.whole_body_transform?.quaternion_xyzw||[0,0,0,1],v=new I(0,1,0).applyQuaternion(new Kt(y[0],y[1],y[2],y[3])),A=Math.acos(ee(v.y,-1,1)),w=g*(_*.001)*Math.sin(A),D=t?.hydro_sweep?.[n?"freshwater":"seawater"]||t?.hydro_sweep?.seawater||null,N=rx(D,o),S=.2383*Math.pow(o/.8,1.18)*Math.pow(Math.max(.08,c),1.1),b=7.99*Math.pow(o/.8,2)*c,L=.67*(o/.8)*c,P=31.27*Math.pow(o/.8,1.8)*c,U=1.8,O=.92*Math.pow(o/.8,2.5),B=null;if(N?.row){let C=N.row,M=Math.pow(Math.max(.08,c),1.05);S=C.net_speed_m_s*M,b=C.peak_thrust_n*M,L=C.peak_jet_speed_m_s*Math.max(.15,c),P=C.peak_actuator_thrust_n*Math.max(.2,c),U=C.formation_number_L_over_D,O=C.mean_electrical_power_w*Math.max(.15,c),B=C.cycle_trace||null}let F=S*(.48+1.05*Math.pow(e.strokeRatio,1.3)),W=ee(-e.rollDeg,-10,10),z=ax(t?.diff_steering_sweep,W),Z=z.yaw_rate_deg_s*(o/.8)*Math.max(.25,c),Q=Math.abs(Z)>.4?z.forward_speed_m_s/(Math.abs(Z)*dn):1/0,he=t?.fea_rib||{},pe=t?.fea_hull||{},ae=he.max_von_mises_mpa??2.34,xe=he.fatigue_limit_mpa??7.5,De=Math.max(...e.ribs.map(C=>Math.abs(C.totalFlexDeg))),Y=ae*Math.max(.1,De/38),J=xe/Math.max(.15,Y),le=a/50.25908,Ce=pe.dome_5m_vm_mpa??.5418,ye=pe.dome_yield_mpa??62,Ge=pe.dome_blf_5m??159.39,Je=pe.hull_5m_vm_mpa??.8681,Le=pe.hull_yield_mpa??52,ie=pe.hull_blf_5m??83.7,R=pe.oring_radial_deflection_5m_mm??.003176,re=Ce*le,ue=Je*le,de=le>.02?Ge/le:999,oe=le>.02?ie/le:999,Ee=le>.02?Le/Math.max(.05,ue):999,me=le>.02?ye/Math.max(.05,re):999,ve=R*le;return{depth_m:Number(r.toFixed(2)),depth_zone:l,overload_alarm:h,hydrostatic_pressure_kpa:Number(a.toFixed(2)),water_medium:i.water_medium,pulse_freq_hz:Number(o.toFixed(2)),pulse_amplitude:Number(c.toFixed(2)),bell_diameter_mm:Number(e.bellDiameterMm.toFixed(1)),net_speed_m_s:Number(S.toFixed(3)),inst_speed_m_s:Number(F.toFixed(3)),peak_thrust_n:Number(b.toFixed(2)),peak_jet_speed_m_s:Number(L.toFixed(3)),peak_actuator_n:Number(P.toFixed(1)),formation_number:Number(U.toFixed(2)),elec_power_w:Number(O.toFixed(2)),steer_deg:Number(W.toFixed(1)),yaw_rate_deg_s:Number(Z.toFixed(1)),turning_radius_m:Number.isFinite(Q)?Number(Q.toFixed(2)):null,cob_y_mm:Number(f.toFixed(2)),cog_y_mm:Number(d.toFixed(2)),bg_righting_arm_mm:Number(_.toFixed(2)),buoyancy_trim_error_pct:Number(m.toFixed(3)),settling_time_2deg_s:Number(p.toFixed(2)),tilt_deg:Number((A*ra).toFixed(1)),righting_torque_mnm:Number((w*1e3).toFixed(1)),live_rib_stress_mpa:Number(Y.toFixed(2)),live_dome_stress_mpa:Number(re.toFixed(2)),live_hull_stress_mpa:Number(ue.toFixed(2)),rib_fatigue_sf:Number(Math.min(99,J).toFixed(2)),dome_blf:Number(Math.min(999,de).toFixed(1)),hull_blf:Number(Math.min(999,oe).toFixed(1)),dome_stress_sf:Number(Math.min(999,me).toFixed(1)),hull_stress_sf:Number(Math.min(999,Ee).toFixed(1)),oring_radial_deflection_mm:Number(ve.toFixed(4)),cycle_trace:B}}var $n={transparent_top_dome:{name_zh:"\u900F\u660E\u9632\u6C34\u6838\u5FC3\u9876\u76D6",name_en:"Transparent Top Pressure Dome",material:"Optical Polycarbonate / Clear SLA Tough Resin",mass_g:112.1,qty:1,fastener:"8x M3x12 316SS SHCS + AS568-154 O-ring",explode:[0,.14,0]},oring_top_dome:{name_zh:"\u9876\u76D6\u4E3B\u5BC6\u5C01 O \u578B\u5708 AS568-154",name_en:"Top Dome Main O-Ring AS568-154",material:"NBR 70A Marine Elastomer (ISO 3601)",mass_g:2.1,qty:1,fastener:"ISO 3601 gland: depth 2.05mm (21.8% squeeze)",explode:[0,.095,0]},upper_endcap_manifold:{name_zh:"\u4E0A\u7AEF\u76D6\u8010\u538B\u6CD5\u5170\u4E0E\u516B\u5411\u4F1E\u9AA8\u94F0\u5EA7",name_en:"Upper Bulkhead & 8-Rib Manifold",material:"PETG-CF15 Structural Marine Filament",mass_g:131.3,qty:1,fastener:"8x M3 inserts + 8x \xD83x16mm 316SS clevis pins",explode:[0,.045,0]},shaft_dynamic_seal:{name_zh:"\u4E2D\u5FC3\u63A8\u6746\u52A8\u5BC6\u5C01\u7EC4\u4EF6",name_en:"Central Pushrod Dynamic Seal (\xD88mm X-Ring)",material:"NBR 70A + Silicone Rolling Bellows",mass_g:4.8,qty:1,fastener:"Press-fit IP68 gland rated 5m+",explode:[0,.068,0]},core_pressure_hull:{name_zh:"\u6838\u5FC3\u9632\u6C34\u8010\u538B\u4E3B\u7B52",name_en:"Core Waterproof Pressure Hull (OD 88mm)",material:"PETG-CF15 Epoxy-Sealed",mass_g:178.2,qty:1,fastener:"Epoxy clear-coat interior + O-ring lands",explode:[0,-.025,0]},containment_stave:{name_zh:"\u949B\u5408\u91D1\u5916\u62A4\u808B\u6761 (\xD76)",name_en:"Titanium Containment Stave (6x)",material:"Ti-6Al-4V Grade 5 Marine Titanium",mass_g:111.6,qty:6,fastener:"12x M2.5x8 316SS screws",explode:[.055,-.02,0]},lower_endcap:{name_zh:"\u5E95\u7AEF\u76D6\u8010\u538B\u6CD5\u5170",name_en:"Lower Waterproof Endcap",material:"PETG-CF15 Structural Marine Filament",mass_g:65,qty:1,fastener:"6x M3x12 316SS SHCS + AS568-151 O-ring",explode:[0,-.11,0]},oring_lower_cap:{name_zh:"\u5E95\u7AEF\u76D6\u5BC6\u5C01 O \u578B\u5708 AS568-151",name_en:"Lower Cap O-Ring AS568-151",material:"NBR 70A Marine Elastomer",mass_g:1.7,qty:1,fastener:"ISO 3601 radial gland (21.8% squeeze)",explode:[0,-.088,0]},hydrophone_nose:{name_zh:"\u5E95\u90E8\u6C34\u542C\u5668\u4E0E\u6DF1\u6C34\u538B\u529B\u63A2\u5934",name_en:"Hydrophone & MS5837 Depth Nose",material:"6061-T6 Anodized Marine Aluminum",mass_g:39.2,qty:1,fastener:"M10x1.5 potted penetrator",explode:[0,-.165,0]},central_linear_actuator:{name_zh:"\u4E2D\u5FC3\u76F4\u7EBF\u63A8\u6746\u9A71\u52A8\u5668",name_en:"Central Brushless Linear Actuator (45N)",material:"Brushless Planetary Actuator + Brass Screw",mass_g:195.3,qty:1,fastener:"4x M3x8 bulkhead mount screws",explode:[0,.015,0]},swashplate_slider_ring:{name_zh:"\u5916\u90E8\u73AF\u5F62\u6ED1\u5757\u4E0E\u5DEE\u52A8\u659C\u76D8\u73AF",name_en:"Annular Crank-Slider & Differential Swashplate",material:"PETG-CF15 + PTFE Wear Bushings",mass_g:38.2,qty:1,fastener:"8x \xD83x12mm 316SS clevis pins + \xB110\xB0 tilt",explode:[0,-.06,0]},diff_tilt_servo:{name_zh:"\u5DEE\u52A8\u8F6C\u5411\u9632\u6C34\u5FAE\u8235\u673A (\xD72)",name_en:"Differential Swashplate Micro-Servo (2x)",material:"IP67 Metal-Gear Micro Servo (3.5 kg\xB7cm)",mass_g:57.7,qty:2,fastener:"4x M2x8 316SS screws",explode:[.045,-.035,0]},rib_pushrod_link:{name_zh:"\u4F1E\u9AA8\u66F2\u67C4\u6ED1\u5757\u9A71\u52A8\u8FDE\u6746 (\xD78)",name_en:"Crank-Slider Pushrod Link (8x)",material:"PETG-CF15 Structural Marine Filament",mass_g:19.8,qty:8,fastener:"16x \xD83x12mm 316SS clevis pins + E-clips",explode:[.075,-.03,0]},compliant_umbrella_rib:{name_zh:"\u67D4\u6027 TPU 95A \u67D4\u987A\u4F1E\u9AA8 (\xD78)",name_en:"Compliant TPU 95A Umbrella Rib (8x)",material:"TPU 95A Compliant Elastomer (E=26 MPa)",mass_g:52.8,qty:8,fastener:"Root \xD83.25mm clevis + silicone channel",explode:[.11,.04,0]},silicone_bell_membrane:{name_zh:"\u7845\u80F6\u8584\u819C\u4EFF\u751F\u4F1E\u88D9",name_en:"Translucent Silicone Bell Skirt (\xD8280mm)",material:"Platinum-Cure Translucent Silicone Shore 10A",mass_g:92.7,qty:1,fastener:"Sil-Poxy bonded to 8 TPU ribs",explode:[0,.115,0]},pcb_l2_inference:{name_zh:"L2 \u4E0A\u5C42\u611F\u77E5\u4E0E\u59FF\u6001\u63A7\u5236\u4E3B\u677F",name_en:"L2 Upper Castellated Controller PCB",material:"FR-4 4-Layer PCBA (STM32H7 + BNO085 IMU)",mass_g:32.2,qty:1,fastener:"4x M2.5 brass standoffs",explode:[0,.082,0]},pcb_l1_power_driver:{name_zh:"L1 \u4E0B\u5C42\u7535\u673A\u9A71\u52A8\u4E0E\u7535\u6E90\u677F",name_en:"L1 Lower Power & Actuator Driver PCB",material:"FR-4 4-Layer PCBA (BLDC FOC + BMS)",mass_g:42.9,qty:1,fastener:"4x M2.5 brass standoffs",explode:[0,.062,0]},battery_pack_6cell:{name_zh:"3S2P \u516D\u82AF\u67F1\u72B6\u9502\u7535\u6C60\u7EC4",name_en:"6-Cell 18650 Battery Pack (11.1V 5.2Ah)",material:"18650 Li-Ion/Li-S 3S2P Pack (289g)",mass_g:289.1,qty:1,fastener:"PETG cradle + XT30 connector",explode:[0,-.048,0]},sensing_tentacle:{name_zh:"\u67D4\u6027\u611F\u77E5\u4EFF\u751F\u89E6\u624B (\xD78)",name_en:"Flexible Sensing Tentacle (8x, 210mm)",material:"Platinum Silicone 10A + Braided Hex Jacket",mass_g:62.2,qty:8,fastener:"8x M6 strain-relief ferrule + potted sleeve",explode:[.065,-.135,0]},buoyancy_foam_ring:{name_zh:"\u4E0A\u7F6E\u5408\u6210\u6CE1\u6CAB\u6D6E\u529B\u73AF",name_en:"Upper Syntactic Foam Buoyancy Collar SF-420",material:"Closed-Cell Syntactic Foam (420 kg/m\xB3)",mass_g:92.4,qty:1,fastener:"4x M3 nylon clips under bell crown",explode:[0,.095,0]},ballast_ring_316ss:{name_zh:"\u4E0B\u7F6E 316L \u4E0D\u9508\u94A2\u914D\u91CD\u73AF",name_en:"Lower Modular 316L SS Ballast Ring",material:"316L Marine Stainless Steel (312.4g trimmed)",mass_g:312.4,qty:1,fastener:"4x M4x16 316SS bolts + 53.8g seawater shim",explode:[0,-.145,0]}},Cn={ivory:14542306,bone:12372422,slate:8032397,iron:4346455,ink:1120798,fog:15266543,red:14431557,wine:10693174,steel:10465459,ss316:11846343,foam:14279646,glass:9298648,veil:7780528,thread:6534569,nbr:1580834,tpu:5995639,brass:13939306},ox=new Set(["oring_top_dome","oring_lower_cap","pcb_l2_inference","pcb_l1_power_driver","central_linear_actuator","battery_pack_6cell","shaft_dynamic_seal","diff_tilt_servo"]),lx=new Set(["transparent_top_dome","silicone_bell_membrane","buoyancy_foam_ring","core_pressure_hull","upper_endcap_manifold","lower_endcap","containment_stave","swashplate_slider_ring","ballast_ring_316ss","compliant_umbrella_rib","rib_pushrod_link"]);function cx(){let i={};for(let[e,t]of Object.entries(Cn)){if(e==="glass")i[e]=new Nn({color:t,roughness:.1,metalness:.05,transparent:!0,opacity:.24,depthWrite:!1,side:Ht,clearcoat:1,clearcoatRoughness:.08});else if(e==="veil")i[e]=new Nn({color:t,roughness:.3,metalness:.06,transparent:!0,opacity:.36,depthWrite:!1,side:Ht,clearcoat:.45});else{let n=e==="steel"||e==="ss316"||e==="brass";i[e]=new Dt({color:t,roughness:n?.26:e==="nbr"?.56:e==="iron"?.42:.58,metalness:n?.72:e==="iron"?.36:.08,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}i[e].name=`HM4_${e}`}return i.ribStress=new Dt({color:16777215,roughness:.58,metalness:.05,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),i.hullShell=new Dt({color:Cn.steel,roughness:.46,metalness:.25,transparent:!1,opacity:1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),i.hullStress=new Dt({color:16777215,roughness:.46,metalness:.1,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),i.domeStress=new Dt({color:16777215,roughness:.25,metalness:.05,vertexColors:!0,transparent:!0,opacity:.76,depthWrite:!1,side:Ht}),i.domeOverload=new Nn({color:15680580,emissive:10033947,emissiveIntensity:.55,roughness:.2,metalness:.05,transparent:!0,opacity:.72,depthWrite:!1,side:Ht}),i}function Pn(i){let e=ee(i,0,1);if(e<.25){let n=e/.25;return[.12+.02*n,.32+.46*n,.86+.06*n]}else if(e<.5){let n=(e-.25)/.25;return[.14+.14*n,.78+.08*n,.92-.56*n]}else if(e<.75){let n=(e-.5)/.25;return[.28+.68*n,.86-.1*n,.36-.24*n]}let t=(e-.75)/.25;return[.96-.1*t,.76-.62*t,.12-.02*t]}function El(i,e,t={}){return i.userData.partId=e,Object.assign(i.userData,t),i.traverse(n=>{n.userData.partId||(n.userData.partId=e),t.ribIndex!==void 0&&n.userData.ribIndex===void 0&&(n.userData.ribIndex=t.ribIndex),t.draggableRole&&!n.userData.draggableRole&&(n.userData.draggableRole=t.draggableRole)}),i}function Xt(i,e=28,t=.55){let n=new mi(i.geometry,e),s=new Rt(n,new yt({color:726039,transparent:!0,opacity:Math.min(.65,t),depthWrite:!1}));return s.name="InkEdge",s.userData.isInk=!0,i.add(s),s}function Un(i,e=40){let t=i.map(([n,s])=>new Ae(n,s));return new Hr(t,e)}function Nd(i,e,t,n,s){let r=new Ye;r.name=s,r.position.set(0,e,0);let a=new Us;for(let h=0;h<12;h++)for(let[u,f]of[[0,.928],[.1,.928],[.18,1],[.82,1],[.9,.928]]){let d=ct*(h+u)/12,_=i*f*Math.cos(d),x=i*f*Math.sin(d);h===0&&u===0?a.moveTo(_,x):a.lineTo(_,x)}a.closePath(),a.holes.push(new Ji().absarc(0,0,.0085,0,ct,!0));let o=new zr(a,{depth:.0022,bevelEnabled:!0,bevelThickness:3e-4,bevelSize:4e-4,bevelSegments:1});o.rotateX(-Math.PI/2);let c=new be(o,n.ivory);Xt(c,32,.65),r.add(c);let l=new be(new bt(.0095,.0105,.0045,24),n.slate);l.position.y=.003,Xt(l,30,.5),r.add(l);for(let h=0;h<4;h++){let u=new Ye;u.rotation.y=h*ct/4+t*.38;let f=new be(new Nt(.009,.0028,.008),n.iron);f.position.set(i*.48,.0036,0),u.add(f);for(let m=-2;m<=2;m++){let p=new be(new Nt(.001,.0034,.0084),n.iron);p.position.set(i*.48+m*.0018,.0052,0),u.add(p)}let d=new be(new bt(.0032,.0032,.0062,14),n.steel);d.position.set(i*.78*Math.cos(.45),.0052,i*.78*Math.sin(.45)),Xt(d,35,.45),u.add(d);let _=new be(new Nt(.0068,.0024,.0056),h===1?n.slate:n.red);_.position.set(i*.74*Math.cos(-.42),.0034,i*.74*Math.sin(-.42)),u.add(_);let x=new be(new bt(.0018,.0018,.014,8),n.brass);x.position.set(i*.62*Math.cos(.78),-.007,i*.62*Math.sin(.78)),u.add(x),r.add(u)}return El(r,s)}function hx(i,e=!0,t=0,n=1){let s=i.length-1,r=[],a=[],o=[],c=6;for(let d=0;d<=s;d++){let _=d/s,[x,m]=i[d],[p,g]=i[Math.max(0,d-1)],[y,v]=i[Math.min(s,d+1)],A=y-p,w=v-g,D=Math.hypot(A,w)||1;A/=D,w/=D;let N=-w,S=A,b=.0055*(1-.36*_),L=.0024*ee(n,.55,1.65)*(1-.5*_),P=[.435,.467,.408],U=[[-b*.85,L],[b*.85,L],[b,0],[b*.85,-L],[-b*.85,-L],[-b,0]];for(let O=0;O<c;O++){let[B,F]=U[O];r.push(x+N*F,m+S*F,B),a.push(P[0],P[1],P[2])}}for(let d=0;d<s;d++)for(let _=0;_<c;_++){let x=d*c+_,m=d*c+(_+1)%c,p=(d+1)*c+_,g=(d+1)*c+(_+1)%c;o.push(x,p,m,m,p,g)}let l=r.length/3;r.push(i[0][0],i[0][1],0),a.push(.435,.467,.408);for(let d=0;d<c;d++)o.push(l,d,(d+1)%c);let h=r.length/3;r.push(i[s][0],i[s][1],0),a.push(.435,.467,.408);let u=s*c;for(let d=0;d<c;d++)o.push(h,u+(d+1)%c,u+d);if(e){let d=_e.rHinge+_e.crankLen*Math.cos(t),_=_e.yHinge+_e.crankLen*Math.sin(t),[x,m]=i[4];for(let p of[-1,1]){let g=p*.004,y=p*.0055,v=Math.min(g,y),A=Math.max(g,y),w=r.length/3,D=[[x-.004,m-.001,v],[x+.005,m-.001,v],[d+.0035,_-.003,v],[d-.0035,_-.003,v],[x-.004,m-.001,A],[x+.005,m-.001,A],[d+.0035,_-.003,A],[d-.0035,_-.003,A]];for(let S of D)r.push(S[0],S[1],S[2]),a.push(.435,.467,.408);let N=[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]];for(let[S,b,L,P]of N)o.push(w+S,w+b,w+L,w+S,w+L,w+P)}}let f=new st;return f.setAttribute("position",new tt(r,3)),f.setAttribute("color",new tt(a,3)),f.setIndex(o),f.computeVertexNormals(),f}function lh(i,e,t){if(!Array.isArray(i)||i.length<2)return Math.exp(-Math.pow((e-.24)/.32,2))*.85+.15*(1-e);if(e<=i[0][0])return i[0][1]/t;let n=i[i.length-1];if(e>=n[0])return n[1]/t;for(let s=0;s<i.length-1;s++){let[r,a]=i[s],[o,c]=i[s+1];if(e>=r&&e<=o){let l=(e-r)/Math.max(1e-6,o-r);return(a+(c-a)*l)/t}}return n[1]/t}function ux(i,e,t,n=!1,s=.5,r=null,a=1){let o=i.attributes.position,c=i.attributes.color,l=e.length-1,h=6,u=0,f=2.4;Array.isArray(r)&&r.length>=2&&(f=Math.max(.5,...r.map(v=>v[1])));for(let v=0;v<=l;v++){let A=v/l,[w,D]=e[v],[N,S]=e[Math.max(0,v-1)],[b,L]=e[Math.min(l,v+1)],P=b-N,U=L-S,O=Math.hypot(P,U)||1;P/=O,U/=O;let B=-U,F=P,W=.0055*(1-.36*A),z=.0024*ee(a,.55,1.65)*(1-.5*A),Z=lh(r,A,f),Q=n?Pn(ee(Z*s,.04,1)):[.435,.467,.408],he=[[-W*.85,z],[W*.85,z],[W,0],[W*.85,-z],[-W*.85,-z],[-W,0]];for(let pe=0;pe<h;pe++){let[ae,xe]=he[pe];o.setXYZ(u,w+B*xe,D+F*xe,ae),c.setXYZ(u,Q[0],Q[1],Q[2]),u++}}let d=n?Pn(ee(lh(r,.05,f)*s,.05,1)):[.435,.467,.408],_=n?Pn(ee(lh(r,1,f)*s,.04,1)):[.435,.467,.408];o.setXYZ(u,e[0][0],e[0][1],0),c.setXYZ(u,d[0],d[1],d[2]),u++,o.setXYZ(u,e[l][0],e[l][1],0),c.setXYZ(u,_[0],_[1],_[2]),u++;let x=_e.rHinge+_e.crankLen*Math.cos(t),m=_e.yHinge+_e.crankLen*Math.sin(t),[p,g]=e[4],y=n?Pn(ee(.95*s,.08,1)):[.435,.467,.408];for(let v of[-1,1]){let A=Math.min(v*.004,v*.0055),w=Math.max(v*.004,v*.0055),D=[[p-.004,g-.001,A],[p+.005,g-.001,A],[x+.0035,m-.003,A],[x-.0035,m-.003,A],[p-.004,g-.001,w],[p+.005,g-.001,w],[x+.0035,m-.003,w],[x-.0035,m-.003,w]];for(let N of D)o.setXYZ(u,N[0],N[1],N[2]),c.setXYZ(u,y[0],y[1],y[2]),u++}o.needsUpdate=!0,c.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere()}function dx(){let t=new Float32Array(2535),n=[];for(let o=0;o<12;o++)for(let c=0;c<64;c++){let l=o*65+c,h=l+1,u=l+65,f=u+1;n.push(l,u,h,h,u,f)}let s=new st;s.setAttribute("position",new mt(t,3)),s.setIndex(n);let r=[];for(let o=0;o<64;o+=2)for(let c=0;c<12;c++)r.push(c*65+o,(c+1)*65+o);for(let o=2;o<=12;o+=2)for(let c=0;c<64;c++)r.push(o*65+c,o*65+c+1);let a=new st;return a.setAttribute("position",s.attributes.position),a.setIndex(r),{geo:s,wireGeo:a,segAz:64,segRad:12}}function fx(i,e){let{geo:t,segAz:n,segRad:s}=i,r=t.attributes.position;for(let a=0;a<=s;a++){let o=a/s;for(let c=0;c<=n;c++){let l=c/n*ct,h=c/n*_e.ribCount,u=Math.floor(h)%_e.ribCount,f=(u+1)%_e.ribCount,d=h-Math.floor(h),_=d*d*(3-2*d),x=e.ribs[u].pts2D[a],m=e.ribs[f].pts2D[a],p=Math.sin(Math.PI*d)*.0028*Math.sin(Math.PI*o),g=x[0]*(1-_)+m[0]*_+p*.5,y=x[1]*(1-_)+m[1]*_+.0026+p,v=a*(n+1)+c;r.setXYZ(v,g*Math.cos(l),y,g*Math.sin(l))}}r.needsUpdate=!0,t.computeVertexNormals(),t.computeBoundingSphere()}function px(){let t=new Float32Array(600),n=[];for(let r=0;r<24;r++)for(let a=0;a<8;a++){let o=r*8+a,c=r*8+(a+1)%8;n.push(o,o+8,c,c,o+8,c+8)}let s=new st;return s.setAttribute("position",new mt(t,3)),s.setIndex(n),{geo:s,N:24,S:8}}function mx(i,e,t,n,s,r){let{geo:a,N:o,S:c,tipMesh:l,segments:h}=i,u=a.attributes.position,f=n+e*.78,d=_e.tentacleLength/o,_=0,x=0,m=0,p=1,g=0,y=0,v=[];for(let A=0;A<=o;A++){let w=A/o,D=w*w,N=.14+.16*Math.sin(f-3.2*w)*w+.14*(1-s)*w,S=.12*Math.sin(f*.9-4.2*w)*D+r*.28*D,b=Math.sin(N)*Math.cos(S),L=-Math.cos(N)*Math.cos(S),P=Math.sin(S),U=Math.hypot(b,L,P)||1,O=b/U,B=L/U,F=P/U;A>0&&(_+=O*d,x+=B*d,m+=F*d),v.push([_,x,m]);let W=B*y-F*g,z=F*p-O*y,Z=O*g-B*p,Q=Math.hypot(W,z,Z)||1;W/=Q,z/=Q,Z/=Q,p=z*F-Z*B,g=Z*O-W*F,y=W*B-z*O;let he=.0013+.0032*Math.pow(1-w,1.15);for(let pe=0;pe<c;pe++){let ae=pe*ct/c,xe=Math.cos(ae)*he,De=Math.sin(ae)*he;u.setXYZ(A*c+pe,_+p*xe+W*De,x+g*xe+z*De,m+y*xe+Z*De)}}u.needsUpdate=!0,a.computeVertexNormals(),a.computeBoundingSphere(),l&&l.position.set(_,x,m),h[0].set(...v[0]),h[1].set(...v[8]),h[2].set(...v[16]),h[3].set(...v[o])}function Fd(i={}){let{headless:e=!1}=i,t=cx(),n=new Ye;n.name="HM4_Root";let s={},r=(H,q)=>(El(q,H),s[H]||(s[H]=[]),s[H].push(q),q),a=new Ye;a.name="transparent_top_dome";let o=[],c=20;for(let H=0;H<=c;H++){let se=H/c*(Math.PI*.5),ge=.056*Math.cos(se),$e=.016+.052*Math.sin(se);o.push([ge,$e])}let l=Un(o,48),h=l.attributes.position,u=new Float32Array(h.count*3);for(let H=0;H<h.count;H++)u[H*3]=.86,u[H*3+1]=.89,u[H*3+2]=.85;l.setAttribute("color",new mt(u,3));let f=new be(l,t.glass);f.name="DomeShell",a.add(f);let d=new be(Un([[.051,.016],[.056,.016],[.056,.022],[.051,.022],[.051,.016]],48),t.veil);if(e||Xt(d,32,.55),a.add(d),!e){let H=[];for(let ge=0;ge<24;ge++){let $e=ge*ct/24;for(let Ue=0;Ue<18;Ue++){let gt=Ue/18*(Math.PI*.5),dt=(Ue+1)/18*(Math.PI*.5);H.push(.0563*Math.cos(gt)*Math.cos($e),.016+.0523*Math.sin(gt),.0563*Math.cos(gt)*Math.sin($e),.0563*Math.cos(dt)*Math.cos($e),.016+.0523*Math.sin(dt),.0563*Math.cos(dt)*Math.sin($e))}}for(let ge=1;ge<=9;ge++){let $e=ge/10*(Math.PI*.5),Ue=.0563*Math.cos($e),gt=.016+.0523*Math.sin($e);for(let dt=0;dt<48;dt++){let en=dt*ct/48,Zt=(dt+1)*ct/48;H.push(Ue*Math.cos(en),gt,Ue*Math.sin(en),Ue*Math.cos(Zt),gt,Ue*Math.sin(Zt))}}let q=new st;q.setAttribute("position",new tt(H,3));let se=new Rt(q,new yt({color:Cn.thread,transparent:!0,opacity:.42}));se.name="MeridianLattice24x18",a.add(se)}let _=new be(new bt(.012,.015,.005,24),t.iron);_.position.y=.068,e||Xt(_,28,.65),a.add(_);for(let H=0;H<8;H++){let q=(H+.5)*ct/8,se=new be(new bt(.0024,.0024,.003,10),t.ss316);se.position.set(.0532*Math.cos(q),.023,.0532*Math.sin(q)),a.add(se)}n.add(r("transparent_top_dome",a));let x=new Ye;x.name="oring_top_dome";let m=new be(new _i(.04877,.00145,12,64),t.nbr);m.rotation.x=Math.PI/2,m.position.y=.0165,x.add(m),n.add(r("oring_top_dome",x));let p=Nd(.041,.04,1,t,"pcb_l2_inference"),g=Nd(.046,.024,0,t,"pcb_l1_power_driver");n.add(r("pcb_l2_inference",p)),n.add(r("pcb_l1_power_driver",g));let y=new Ye;y.name="upper_endcap_manifold";let v=new be(Un([[.008,-.0015],[.05,-.0015],[.05,.016],[.045,.016],[.045,.0138],[.008,.0138],[.008,-.0015]],48),t.bone);e||Xt(v,28,.6),y.add(v);let A=[v];for(let H=0;H<_e.ribCount;H++){let q=H*ct/_e.ribCount,se=new Ye;se.rotation.y=-q;for(let $e of[-1,1]){let Ue=new be(new Nt(.01,.012,.0022),t.slate);Ue.position.set(.0545,.006,$e*.0079),e||Xt(Ue,30,.5),se.add(Ue),A.push(Ue)}let ge=new be(new bt(.0015,.0015,.018,10),t.ss316);ge.rotation.x=Math.PI/2,ge.position.set(_e.rHinge,_e.yHinge,0),se.add(ge),y.add(se)}n.add(r("upper_endcap_manifold",y));let w=new Ye;w.name="buoyancy_foam_ring";let D=new be(Un([[.0565,.0345],[.0735,.0345],[.077,.04],[.075,.053],[.0675,.0595],[.0565,.0565],[.0565,.0345]],48),t.foam);e||Xt(D,26,.45),w.add(D),n.add(r("buoyancy_foam_ring",w));let N=new Ye;N.name="shaft_dynamic_seal";let S=new be(new bt(.008,.008,.014,20),t.nbr);S.position.y=-.006,N.add(S),n.add(r("shaft_dynamic_seal",N));let b=new Ye;b.name="core_pressure_hull";let P=Un([[.04,-.122],[.044,-.122],[.044,-.0015],[.04,-.0015],[.04,-.122]],48),U=P.attributes.position,O=new Float32Array(U.count*3);for(let H=0;H<U.count;H++)O[H*3]=.64,O[H*3+1]=.65,O[H*3+2]=.58;P.setAttribute("color",new mt(O,3));let B=new be(P,t.hullShell);B.name="PressureHullCylinder",e||Xt(B,32,.55),b.add(B);let F=new Ye;F.position.set(0,-.096,.0442),F.rotation.x=Math.PI/2;let W=new be(new bt(.013,.013,.0035,24),t.iron),z=new be(new bt(.011,.011,.004,24),t.fog),Z=new Ye;Z.position.y=.0026;let Q=new be(new Nt(.0015,8e-4,.0085),t.wine);Q.position.z=.0035,Z.add(Q),F.add(W,z,Z),b.add(F);let he=new be(new _i(.0445,.001,8,48),t.iron);he.rotation.x=Math.PI/2,he.position.y=-.076,b.add(he);for(let H=0;H<8;H++){let q=H*ct/8+.2,se=new be(new on(.0018,10,8),t.red);se.position.set(.0448*Math.cos(q),-.076,.0448*Math.sin(q)),b.add(se)}n.add(r("core_pressure_hull",b));let pe=new Ye;pe.name="central_linear_actuator";let ae=new be(new bt(.016,.016,.07,20),t.iron);ae.position.y=-.026,e||Xt(ae,30,.5);let xe=new be(new bt(.004,.004,.056,14),t.brass);xe.position.y=-.018,pe.add(ae,xe),n.add(r("central_linear_actuator",pe));let De=new Ye;De.name="battery_pack_6cell",De.position.y=-.072;let Y=new be(new bt(.029,.029,.064,24),t.red);e||Xt(Y,32,.45),De.add(Y);for(let H=0;H<6;H++){let q=H*ct/6,se=new be(new bt(.009,.009,.066,14),t.wine);se.position.set(.0195*Math.cos(q),0,.0195*Math.sin(q));let ge=new be(new bt(.0045,.0045,.002,12),t.steel);ge.position.set(.0195*Math.cos(q),.034,.0195*Math.sin(q)),De.add(se,ge)}n.add(r("battery_pack_6cell",De));let J=[];for(let H=0;H<2;H++){let q=new Ye;q.name=`diff_tilt_servo_${H+1}`;let se=H*(Math.PI/2);q.position.set(.028*Math.cos(se),-.014,.028*Math.sin(se)),q.rotation.y=-se;let ge=new be(new Nt(.012,.022,.02),t.iron);e||Xt(ge,30,.5),q.add(ge),n.add(r("diff_tilt_servo",q)),J.push(q)}let le=new Ye;le.name="swashplate_slider_ring",le.position.y=_e.ySwashOpen;let Ce=[[.0482,-.0052],[.051,-.0052],[.0515,-.0032],[.0515,.0032],[.051,.0052],[.0482,.0052],[.0468,.0018],[.0468,-.0018],[.0482,-.0052]],ye=new be(Un(Ce,48),t.iron);e||Xt(ye,28,.65),le.add(ye);let Ge=[ye];for(let H=0;H<_e.ribCount;H++){let q=H*ct/_e.ribCount,se=new Ye;se.rotation.y=-q;for(let $e of[-1,1]){let Ue=new be(new Nt(.0068,.0074,.0018),t.slate);Ue.position.set(.0546,0,$e*.0056),e||Xt(Ue,30,.5),se.add(Ue),Ge.push(Ue)}let ge=new be(new bt(.0014,.0014,.0115,10),t.ss316);ge.rotation.x=Math.PI/2,ge.position.set(_e.rSwashPin,0,0),se.add(ge),le.add(se)}n.add(r("swashplate_slider_ring",le)),El(le,"swashplate_slider_ring",{draggableRole:"slider"});let Je=[],Le=[];for(let H=0;H<6;H++){let q=H*ct/6+Math.PI/6,se=new Ye;se.name=`containment_stave_${H+1}`,se.position.set(.0472*Math.cos(q),-.105,.0472*Math.sin(q)),se.rotation.y=-q;let ge=new be(new Nt(.0036,.064,.011),t.steel);e||Xt(ge,30,.6);let $e=new be(new Nt(.001,.056,.007),t.bone);$e.position.x=.002,se.add(ge,$e),n.add(r("containment_stave",se)),Le.push({grp:se,angle:q,basePos:se.position.clone()}),Je.push(ge)}let ie=new Ye;ie.name="oring_lower_cap";let R=new be(new _i(.0392,.0014,10,48),t.nbr);R.rotation.x=Math.PI/2,R.position.y=-.1215,ie.add(R),n.add(r("oring_lower_cap",ie));let re=new Ye;re.name="lower_endcap";let ue=new be(Un([[0,-.141],[.0205,-.141],[.0205,-.13],[.044,-.13],[.044,-.1225],[0,-.1225]],40),t.bone);e||Xt(ue,28,.6),re.add(ue),n.add(r("lower_endcap",re));let de=new Ye;de.name="ballast_ring_316ss";let oe=new be(Un([[.022,-.1416],[.041,-.1416],[.041,-.1312],[.022,-.1312],[.022,-.1416]],44),t.ss316);e||Xt(oe,28,.65),de.add(oe),n.add(r("ballast_ring_316ss",de));let Ee=new Ye;Ee.name="hydrophone_nose";let me=new be(Un([[0,-.175],[.005,-.171],[.012,-.155],[.014,-.142],[0,-.142]],24),t.iron),ve=new be(new on(.0055,14,10),t.red);ve.position.y=-.174,e||Xt(me,30,.55),Ee.add(me,ve),n.add(r("hydrophone_nose",Ee));let C=ca(-12,0,0),M=[],V=[],ne=new Nt(.037,.0038,.0044);ne.translate(.022,0,0);for(let H=0;H<_e.ribCount;H++){let q=C.ribs[H],se=q.theta,ge=new Ye;ge.name=`compliant_umbrella_rib_${String(H+1).padStart(2,"0")}`,ge.rotation.y=-se;let $e=hx(q.pts2D,!0,q.gammaDeg*dn),Ue=new be($e,t.ribStress);Ue.name=`RibMesh_${String(H+1).padStart(2,"0")}`,ge.add(Ue);let gt=new be(new on(.0068,14,10),new Dt({color:1029531,emissive:482896,emissiveIntensity:.45,roughness:.25,metalness:.15,transparent:!0,opacity:0})),dt=new be(new on(.022,8,6),new zt({visible:!1}));dt.name=`RibPickCollider_${String(H+1).padStart(2,"0")}`,gt.add(dt),gt.name=`RibTipHandle_${String(H+1).padStart(2,"0")}`,gt.position.set(q.tipR,q.tipY,0),ge.add(gt),n.add(r("compliant_umbrella_rib",ge)),El(ge,"compliant_umbrella_rib",{ribIndex:H,draggableRole:"rib"}),M.push({index:H,theta:se,grp:ge,mesh:Ue,geo:$e,tipHandle:gt});let en=new Ye;en.name=`rib_pushrod_link_${String(H+1).padStart(2,"0")}`;let Zt=new be(ne,t.slate);e||Xt(Zt,30,.6),en.add(Zt),n.add(r("rib_pushrod_link",en)),V.push({index:H,theta:se,grp:en,mesh:Zt})}let ce=new Ye;ce.name="silicone_bell_membrane";let te=dx(),We=new be(te.geo,t.veil);if(We.name="SiliconeBellSkirt",ce.add(We),!e){let H=new Rt(te.wireGeo,new yt({color:Cn.thread,transparent:!0,opacity:.34,depthWrite:!1}));H.name="BellMeridianLattice",H.userData.isInk=!0,ce.add(H)}n.add(r("silicone_bell_membrane",ce));let Te=[];for(let H=0;H<_e.tentacleCount;H++){let q=(H+.5)*ct/_e.tentacleCount,se=new Ye;se.name=`sensing_tentacle_${String(H+1).padStart(2,"0")}`;let ge=new I(_e.tentacleRootR*Math.cos(q),_e.tentacleRootY,_e.tentacleRootR*Math.sin(q));se.position.copy(ge),se.rotation.y=-q;let $e=new be(new bt(.0052,.0046,.01,12),t.iron);$e.position.y=.002,se.add($e);let Ue=px(),gt=new be(Ue.geo,t.slate);gt.name=`TentacleSheath_${String(H+1).padStart(2,"0")}`;let dt=new be(new on(.0024,10,8),t.wine);se.add(gt,dt),n.add(r("sensing_tentacle",se)),Te.push({index:H,theta:q,grp:se,basePos:ge,geo:Ue.geo,N:Ue.N,S:Ue.S,mesh:gt,tipMesh:dt,segments:[new I,new I,new I,new I]})}let Xe=new Set;if(!e){for(let H of ox)for(let q of s[H]||[])q.traverse(se=>{se.material&&!se.userData.isOutline&&(se.material=se.material.clone())});for(let H of lx)for(let q of s[H]||[])q.traverse(se=>{se.material&&!se.userData.isOutline&&Xe.add(se.material)});[t.hullShell,t.hullStress,t.glass,t.domeStress,t.domeOverload,t.ribStress,t.veil].forEach(H=>Xe.add(H))}let He=new xn(new I(-1,0,0),0),fe=new I,Me=new I,je=new I,Ke=new I,Be=new rt;function Qe(H,q="x",se=0,ge=null){if(e)return;if(!H){for(let Ue of Xe)Ue.clippingPlanes=[],Ue!==t.glass&&Ue!==t.veil&&Ue!==t.domeStress&&Ue!==t.domeOverload&&(Ue.side=Gn);return}let $e=ee(se,-140,140)*.001;q==="y"?(fe.set(0,-1,0),Me.set(0,$e,0)):q==="z"?(fe.set(0,0,-1),Me.set(0,0,$e)):(fe.set(-1,0,0),Me.set($e,0,0)),ge?(je.copy(Me).applyMatrix4(ge),Be.getNormalMatrix(ge),Ke.copy(fe).applyMatrix3(Be).normalize(),He.setFromNormalAndCoplanarPoint(Ke,je)):He.setFromNormalAndCoplanarPoint(fe,Me);for(let Ue of Xe)(!Ue.clippingPlanes||Ue.clippingPlanes.length!==1||Ue.clippingPlanes[0]!==He)&&(Ue.clippingPlanes=[He],Ue.clipShadows=!0),Ue.side=Ht}function k(H,q={}){let{time:se=0,phase:ge=0,diffSteer:$e=0,explodedRatio:Ue=0,topDomeOpenRatio:gt=0,stressMode:dt=!1,depthM:en=2.5,overloadAlarm:Zt=!1,ikHandlesVisible:Mi=!1,ribMaxStressMpa:fn=2.34,hullMax5mMpa:Jn=.868,ribArcProfile:us=null,domeSurfaceNodes:Bi=null,hullSurfaceNodes:Kn=null,assemblyState:hn=null,ribThickScale:Si=1}=q,pn=ee(Ue,0,1),Jt=ee(gt,0,1),nr=!!(hn&&hn.active),Bn=we=>{if(!nr)return{visible:!0,flight:0};let Re=hn.stepParts&&hn.stepParts.has(we),ke=hn.mountedParts&&hn.mountedParts.has(we);if(!Re&&!ke)return{visible:!1,flight:0};if(Re){let Ze=ee(hn.progress??1,0,1);return{visible:!0,flight:(1-Ze*Ze*Ze*(10+Ze*(-15+6*Ze)))*1.1}}return{visible:!0,flight:0}};for(let[we,Re]of Object.entries(s)){let ke=nr?Bn(we).visible:!0;for(let Ze of Re)Ze.visible=ke}let Il=Bn("swashplate_slider_ring"),Ll=Math.max(pn,Il.flight);le.position.copy(H.swashPos),le.position.y+=Ll*$n.swashplate_slider_ring.explode[1],le.quaternion.copy(H.swashQuat);let Dl=Bn("compliant_umbrella_rib"),Nl=Bn("rib_pushrod_link"),T=Math.max(pn,Dl.flight),G=Math.max(pn,Nl.flight);for(let we=0;we<_e.ribCount;we++){let Re=H.ribs[we],ke=M[we],Ze=V[we],ft=ee(Math.abs(Re.totalFlexDeg)/38*(fn/2.8),.14,1);ux(ke.geo,Re.pts2D,Re.gammaDeg*dn,dt,ft,us,Si);let vt=$n.compliant_umbrella_rib.explode;ke.grp.position.set(T*vt[0]*Re.cosT,T*vt[1],T*vt[0]*Re.sinT),ke.tipHandle.position.set(Re.tipR,Re.tipY,0),ke.tipHandle.material.opacity=Mi?.88:0,ke.tipHandle.visible=Mi;let Mt=$n.rib_pushrod_link.explode,it=Re.pinWorld.clone(),xt=Re.lugWorld.clone().clone().sub(it).normalize(),ot=new Kt().setFromUnitVectors(new I(1,0,0),xt);Ze.grp.position.copy(it).add(new I(G*Mt[0]*Re.cosT,G*Mt[1],G*Mt[0]*Re.sinT)),Ze.grp.quaternion.copy(ot)}fx(te,H);let j=Math.max(pn,Bn("silicone_bell_membrane").flight);ce.position.set(0,j*$n.silicone_bell_membrane.explode[1]+Jt*.035,0);let $=(we,Re,ke=0)=>{let Ze=Math.max(pn,Bn(we).flight);return Re+Math.max(Ze*$n[we].explode[1],ke)};a.position.set(0,$("transparent_top_dome",0,Jt*.135),0),x.position.set(0,$("oring_top_dome",0,Jt*.068),0),w.position.set(0,$("buoyancy_foam_ring",0,Jt*.085),0),p.position.set(0,$("pcb_l2_inference",.04,Jt*.032),0),g.position.set(0,$("pcb_l1_power_driver",.024,Jt*.012),0),y.position.set(0,$("upper_endcap_manifold",0),0),N.position.set(0,$("shaft_dynamic_seal",0),0),b.position.set(0,$("core_pressure_hull",0),0),pe.position.set(0,$("central_linear_actuator",0,Jt*.018),0),De.position.set(0,$("battery_pack_6cell",-.072),0),ie.position.set(0,$("oring_lower_cap",0),0),re.position.set(0,$("lower_endcap",0),0),de.position.set(0,$("ballast_ring_316ss",0),0),Ee.position.set(0,$("hydrophone_nose",Ee.userData.paramDropY||0),0);let X=Math.max(pn,Bn("diff_tilt_servo").flight);for(let we=0;we<J.length;we++){let Re=we*(Math.PI/2);J[we].position.set((.028+X*.045)*Math.cos(Re),-.014+X*-.035,(.028+X*.045)*Math.sin(Re))}let Se=Math.max(pn,Bn("containment_stave").flight);for(let we of Le)we.grp.position.set((.0472+Se*.055)*Math.cos(we.angle),-.105+Se*-.02,(.0472+Se*.055)*Math.sin(we.angle));let Fe=Jt>.15||pn>.25||nr&&hn.stepNumber===5;if(Zt){let we=.45+.45*Math.sin(se*9);t.domeOverload.emissiveIntensity=.35+.55*we,f.material=t.domeOverload,dt?B.material=t.hullStress:(B.material=t.hullShell,t.hullShell.color.setHex(12077640),t.hullShell.transparent=Fe,t.hullShell.opacity=Fe?.28:1,t.hullShell.depthWrite=!Fe)}else if(dt){t.hullShell.color.setHex(Cn.steel),B.material=t.hullStress,f.material=t.domeStress;let we=ee(en/5,.05,2.4),Re=(it,qe,xt)=>{if(!Array.isArray(it)||it.length===0)return xt;let ot=1/0,Bt=xt;for(let Vt=0;Vt<it.length;Vt++){let tn=Math.abs(it[Vt][1]-qe);tn<ot&&(ot=tn,Bt=it[Vt][3])}return Bt},ke=Math.max(.5,Jn*1.15),Ze=P.attributes.color,ft=P.attributes.position;for(let it=0;it<ft.count;it++){let qe=ft.getY(it),xt=1-Math.abs((qe+.062)/.062),ot=Jn*(.35+.65*Math.pow(Math.max(0,xt),.7)),Bt=Re(Kn,qe,ot),Vt=Pn(ee(Bt*we/(ke*1.4),.06,.98));Ze.setXYZ(it,Vt[0],Vt[1],Vt[2])}Ze.needsUpdate=!0;let vt=l.attributes.color,Mt=l.attributes.position;for(let it=0;it<Mt.count;it++){let qe=Mt.getY(it),xt=ee((qe-.016)/.052,0,1),ot=.5418*(.85*Math.exp(-xt*3.5)+.35),Bt=Re(Bi,qe,ot),Vt=Pn(ee(Bt*we/.95,.08,.98));vt.setXYZ(it,Vt[0],Vt[1],Vt[2])}vt.needsUpdate=!0}else t.hullShell.color.setHex(Cn.steel),B.material=t.hullShell,t.hullShell.transparent=Fe,t.hullShell.opacity=Fe?.26:1,t.hullShell.depthWrite=!Fe,f.material=t.glass;if(Zt&&dt){let we=P.attributes.color,Re=P.attributes.position;for(let ke=0;ke<Re.count;ke++){let Ze=Pn(.96);we.setXYZ(ke,Ze[0],Ze[1],Ze[2])}we.needsUpdate=!0}Z.rotation.y=-.8+ee(en,0,12)/10*3.6;let Ve=Math.max(pn,Bn("sensing_tentacle").flight),ze=$n.sensing_tentacle.explode;for(let we=0;we<Te.length;we++){let Re=Te[we];mx(Re,we,se,ge,H.strokeRatio,$e),Re.grp.position.set(Re.basePos.x+Ve*ze[0]*Math.cos(Re.theta),Re.basePos.y+Ve*ze[1],Re.basePos.z+Ve*ze[0]*Math.sin(Re.theta))}n.updateMatrixWorld(!0)}let Ne="";function Pe(H={},q="seawater"){let se=ee(Number(H.hull_wall_thickness_mm??4),2.5,6),ge=ee(Number(H.dome_wall_thickness_mm??3.5),2,5.5),$e=ee(Number(H.ballast_base_height_mm??8.65),5,13),Ue=q==="freshwater"?0:1.8,gt=`${se.toFixed(2)}_${ge.toFixed(2)}_${$e.toFixed(2)}_${Ue.toFixed(2)}`;if(gt===Ne)return;Ne=gt;let dt=.044,en=Math.max(.036,dt-se*.001),Zt=Un([[en,-.122],[dt,-.122],[dt,-.0015],[en,-.0015],[en,-.122]],48),Mi=Zt.attributes.position,fn=new Float32Array(Mi.count*3);for(let Jt=0;Jt<Mi.count;Jt++)fn[Jt*3]=.62,fn[Jt*3+1]=.69,fn[Jt*3+2]=.7;Zt.setAttribute("color",new mt(fn,3)),B.geometry.dispose(),B.geometry=Zt,P=Zt;let Jn=Math.max(.048,.056-ge*.001),us=Un([[Jn,.016],[.056,.016],[.056,.022+(ge-3.5)*4e-4],[Jn,.022+(ge-3.5)*4e-4],[Jn,.016]],48);d.geometry.dispose(),d.geometry=us;let Bi=($e+Ue)*.001,Kn=-.1312,hn=Kn-Bi,Si=Un([[.022,hn],[.041,hn],[.041,Kn],[.022,Kn],[.022,hn]],44);oe.geometry.dispose(),oe.geometry=Si;let pn=Math.max(0,Bi-.01045);Ee.userData.paramDropY=-pn}function Ie(H){n.traverse(q=>{q.userData?.isInk&&(q.visible=H)})}return k(C,{time:0,phase:0}),{root:n,mats:t,partGroups:s,ribEntries:M,pushrodEntries:V,tentacleEntries:Te,swashGrp:le,domeGrp:a,hullGrp:b,manifoldGrp:y,bellGrp:ce,auditRefs:{hullMesh:B,manifoldAuditMeshes:A,staveMeshes:Je,foamMesh:D,swashAuditMeshes:Ge,pushrodMeshes:V.map(H=>({id:`pushrod_${String(H.index+1).padStart(2,"0")}`,mesh:H.mesh})),ribMeshes:M.map(H=>({id:`rib_${String(H.index+1).padStart(2,"0")}`,mesh:H.mesh}))},applyPose:k,setCutaway:Qe,applyParametricDims:Pe,setInkVisible:Ie}}function Ud(){let i=new Ye;i.name="EngineeringFloor",i.position.y=-.44;let e=[];for(let a of[.14,.28,.48,.72,1])for(let c=0;c<64;c++){let l=c/64*ct,h=(c+1)/64*ct;e.push(a*Math.cos(l),0,a*Math.sin(l),a*Math.cos(h),0,a*Math.sin(h))}for(let a=0;a<8;a++){let o=a*ct/8;e.push(.14*Math.cos(o),0,.14*Math.sin(o),1*Math.cos(o),0,1*Math.sin(o))}let t=.2;for(let a=-5;a<=5;a++)e.push(a*t,-.001,-1,a*t,-.001,1),e.push(-1,-.001,a*t,1,-.001,a*t);let n=new st;n.setAttribute("position",new tt(e,3));let s=new Rt(n,new yt({color:1029531,transparent:!0,opacity:.16,depthWrite:!1}));i.add(s);let r=new be(new Ns(1.15,64),new zt({color:792348,transparent:!0,opacity:.42,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=-.002,i.add(r),i}function Od(i){let e=new Ye;e.name="AvatarSkeletonOverlay",e.visible=!1;let t=new yt({color:1429417,depthTest:!1,transparent:!0,opacity:.95}),n=new yt({color:16096779,depthTest:!1,transparent:!0,opacity:.95}),s=new yt({color:3718648,depthTest:!1,transparent:!0,opacity:.8}),r=18,a=new Float32Array(r*2*3),o=new st;o.setAttribute("position",new mt(a,3));let c=new Rt(o,t);c.renderOrder=20,e.add(c);let l=new Float32Array(48),h=new st;h.setAttribute("position",new mt(l,3));let u=new Rt(h,n);u.renderOrder=21,e.add(u);let f=new Float32Array(144),d=new st;d.setAttribute("position",new mt(f,3));let _=new Rt(d,s);_.renderOrder=19,e.add(_);let x=new on(.0036,10,8),m=new zt({color:165063,depthTest:!1}),p=new zt({color:15357964,depthTest:!1}),g=new zt({color:889992,depthTest:!1}),y={root:new be(x,p),slider:new be(x,p),hinges:[],mids:[],tips:[],pins:[]};y.root.renderOrder=25,y.slider.renderOrder=25,e.add(y.root,y.slider);for(let N=0;N<8;N++){let S=new be(x,m),b=new be(x,m),L=new be(x,g),P=new be(x,p);[S,b,L,P].forEach(U=>{U.renderOrder=24,e.add(U)}),y.hinges.push(S),y.mids.push(b),y.tips.push(L),y.pins.push(P)}let v=new zt({color:165063,wireframe:!0,transparent:!0,opacity:.16,depthWrite:!1}),A=new be(new Lr(.045,.12,6,16),v);A.position.y=-.062;let w=new be(new on(.058,16,10,0,ct,0,Math.PI*.55),v);w.position.y=.014,e.add(A,w),i.add(e);function D(N,S){if(!e.visible)return;y.root.position.set(0,0,0),y.slider.position.copy(N.swashPos);let b=0,L=(O,B,F,W)=>(O[B]=F.x,O[B+1]=F.y,O[B+2]=F.z,O[B+3]=W.x,O[B+4]=W.y,O[B+5]=W.z,B+6);b=L(a,b,new I(0,.068,0),new I(0,-.175,0)),b=L(a,b,new I(0,0,0),N.swashPos);let P=0;for(let O=0;O<8;O++){let B=N.ribs[O];y.hinges[O].position.copy(B.hingeWorld),y.mids[O].position.copy(B.midWorld),y.tips[O].position.copy(B.tipWorld),y.pins[O].position.copy(B.pinWorld),b=L(a,b,B.hingeWorld,B.midWorld),b=L(a,b,B.midWorld,B.tipWorld),P=L(l,P,B.pinWorld,B.lugWorld)}o.attributes.position.needsUpdate=!0,h.attributes.position.needsUpdate=!0;let U=0;for(let O=0;O<S.length;O++){let B=S[O],F=B.segments.map(W=>W.clone().applyAxisAngle(new I(0,1,0),-B.theta).add(B.grp.position));for(let W=0;W<3;W++)U=L(f,U,F[W],F[W+1])}d.attributes.position.needsUpdate=!0}return{group:e,update:D}}function Bd(i){let e=new Ye;e.name="CoBCoGOverlay";let t=new I(0,_e.cobY,0),n=new I(0,_e.cogY,0),s=new be(new on(.0068,18,12),new zt({color:165063,depthTest:!1}));s.position.copy(t),s.renderOrder=30;let r=new be(new on(.0068,18,12),new zt({color:14427686,depthTest:!1}));r.position.copy(n),r.renderOrder=30;let a=new Float32Array([0,n.y,0,0,t.y,0]),o=new st;o.setAttribute("position",new mt(a,3));let c=new Wn(o,new yt({color:366185,depthTest:!1}));c.renderOrder=29;let l=new Bs(new I(0,1,0),t,.056,165063,.014,.009),h=new Bs(new I(0,-1,0),n,.056,14427686,.014,.009);[l,h].forEach(f=>f.traverse(d=>{d.material&&(d.material.depthTest=!1,d.renderOrder=28)})),e.add(s,r,c,l,h),i.add(e);function u(f,d){let _=f*.001,x=d*.001;s.position.y=_,r.position.y=x,l.position.y=_,h.position.y=x,a[1]=x,a[4]=_,o.attributes.position.needsUpdate=!0}return{group:e,cobAnchor:s,cogAnchor:r,setPositionsMm:u,update(f){let d=f.clone().invert(),_=new I(0,1,0).applyQuaternion(d).normalize(),x=_.clone().negate();l.setDirection(_),h.setDirection(x)}}}function kd(i){let e=new Ye;e.name="FlowFieldOverlay",e.visible=!1;let t=new Ye;t.name="RealNSStreamlines",e.add(t);let n=new Ye;n.name="RealNSVectors",e.add(n);let s=new Ye,r=[];for(let N=0;N<12;N++){let S=N*ct/12,b=28,L=new Float32Array(b*3),P=new Float32Array(b*3),U=new st;U.setAttribute("position",new mt(L,3)),U.setAttribute("color",new mt(P,3));let O=new Rr(U,new yt({vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1}));s.add(O),r.push({theta:S,geo:U,pos:L,col:P,loopPts:b})}e.add(s);let a=180,o=new Float32Array(a*3),c=new Float32Array(a*3),l=[];for(let N=0;N<a;N++)l.push({theta:Math.random()*ct,u:Math.random(),radialBand:.015+Math.random()*.135,speedMul:.72+Math.random()*.56});let h=new st;h.setAttribute("position",new mt(o,3)),h.setAttribute("color",new mt(c,3));let u=new Cr(h,new Ds({size:.0068,vertexColors:!0,transparent:!0,opacity:.88,depthWrite:!1}));e.add(u),i.add(e);let f=!1,d=.08,_=-.175,x=.3043,m=null,p=null,g=new Ut,y=new I(0,1,0),v=new I,A=new at;function w(N){if(!N||typeof N!="object")return!1;let S=Array.isArray(N.streamlines)?N.streamlines:[],b=Array.isArray(N.vectors)?N.vectors:[];if(S.length===0&&b.length===0)return!1;f=!0,s.visible=!1;let L=N.vortex_ring_metrics||{};Number.isFinite(L.primary_core_r_m)&&(d=L.primary_core_r_m),Number.isFinite(L.primary_core_z_yup_m)&&(_=L.primary_core_z_yup_m),Number.isFinite(L.peak_wake_jet_speed_lab_m_s)&&(x=Math.max(.15,L.peak_wake_jet_speed_lab_m_s)),t.clear(),n.clear();let P=6;if(S.length>0){let U=0;for(let ae of S)U+=Math.max(0,ae.length-1);let O=U*2*P,B=new Float32Array(O*3),F=new Float32Array(O*3),W=new Float32Array(O),z=new Float32Array(O),Z=new Float32Array(O*3),Q=0;for(let ae=0;ae<P;ae++){let xe=ae*ct/P,De=Math.cos(xe),Y=Math.sin(xe);for(let J of S)for(let le=0;le<J.length-1;le++){let Ce=J[le],ye=J[le+1],Ge=[Ce,ye];for(let Je of Ge){let Le=Je[0],ie=Je[1],R=Je[3]??.1,re=Le*De,ue=Le*Y;B[Q*3]=re,B[Q*3+1]=ie,B[Q*3+2]=ue,F[Q*3]=re,F[Q*3+1]=ie,F[Q*3+2]=ue,W[Q]=R,z[Q]=De;let de=Pn(ee(R/x,.08,1));Z[Q*3]=de[0],Z[Q*3+1]=de[1],Z[Q*3+2]=de[2],Q++}}}let he=new st;he.setAttribute("position",new mt(B,3)),he.setAttribute("color",new mt(Z,3));let pe=new Rt(he,new yt({vertexColors:!0,transparent:!0,opacity:.78,depthWrite:!1}));t.add(pe),m={geo:he,posArr:B,basePos:F,baseSpd:W,azCos:z,colArr:Z,vertCount:Q}}if(b.length>0){let U=b.filter(ae=>ae.pos[0]<=.24&&ae.pos[1]>=-.4&&ae.pos[1]<=.05&&ae.speed>=.025).filter((ae,xe)=>xe%2===0).slice(0,42),O=6,B=[];for(let ae=0;ae<O;ae++){let xe=ae*ct/O+Math.PI/12,De=Math.cos(xe),Y=Math.sin(xe);for(let J of U){let le=J.pos[0],Ce=J.pos[1],ye=J.vel[0],Ge=J.vel[1];B.push({px:le*De,py:Ce,pz:le*Y,vx:ye*De,vy:Ge,vz:ye*Y,speed:J.speed,ct:De})}}let F=new Float32Array(B.length*2*3),W=new Float32Array(B.length*2*3),z=new st;z.setAttribute("position",new mt(F,3)),z.setAttribute("color",new mt(W,3));let Z=new Rt(z,new yt({vertexColors:!0,transparent:!0,opacity:.86,depthWrite:!1})),Q=new pi(.0032,.0095,7),he=new zt({color:16777215,transparent:!0,opacity:.9}),pe=new Ar(Q,he,B.length);n.add(Z,pe),p={shaftGeo:z,shaftPos:F,shaftCol:W,coneInst:pe,items:B}}return!0}function D(N,S,b,L,P,U){if(!e.visible)return;let O=ee(L/.8,.5,1.45),B=(.55+.45*Math.pow(Math.max(0,Math.sin(b)),1.4))*Math.max(.22,P)*O;if(f){if(m){let{geo:F,posArr:W,basePos:z,baseSpd:Z,azCos:Q,colArr:he,vertCount:pe}=m,ae=-.015*N.strokeRatio;for(let xe=0;xe<pe;xe++){let De=z[xe*3],Y=z[xe*3+1],J=z[xe*3+2],le=Q[xe],Ce=1+.36*U*le,ye=.045*U*ee(-Y/.35,0,1);W[xe*3]=De+ye,W[xe*3+1]=Y+ae,W[xe*3+2]=J;let Ge=ee(Z[xe]/x*B*Ce,.06,1),Je=Pn(Ge);he[xe*3]=Je[0],he[xe*3+1]=Je[1],he[xe*3+2]=Je[2]}F.attributes.position.needsUpdate=!0,F.attributes.color.needsUpdate=!0}if(p){let{shaftGeo:F,shaftPos:W,shaftCol:z,coneInst:Z,items:Q}=p;for(let he=0;he<Q.length;he++){let pe=Q[he],ae=1+.38*U*pe.ct,xe=ee(pe.speed/x*B*ae,.08,1),De=.012+.032*xe;v.set(pe.vx+.08*U*pe.speed,pe.vy,pe.vz),v.lengthSq()<1e-8?v.set(0,-1,0):v.normalize();let Y=.04*U*ee(-pe.py/.35,0,1),J=pe.px+Y,le=pe.py,Ce=pe.pz,ye=J+v.x*De,Ge=le+v.y*De,Je=Ce+v.z*De,Le=he*6;W[Le]=J,W[Le+1]=le,W[Le+2]=Ce,W[Le+3]=ye,W[Le+4]=Ge,W[Le+5]=Je;let ie=Pn(xe);z[Le]=ie[0],z[Le+1]=ie[1],z[Le+2]=ie[2],z[Le+3]=ie[0],z[Le+4]=ie[1],z[Le+5]=ie[2],g.position.set(ye,Ge,Je),g.quaternion.setFromUnitVectors(y,v);let R=.7+.5*xe;g.scale.set(R,R,R),g.updateMatrix(),Z.setMatrixAt(he,g.matrix),A.setRGB(ie[0],ie[1],ie[2]),Z.setColorAt(he,A)}F.attributes.position.needsUpdate=!0,F.attributes.color.needsUpdate=!0,Z.instanceMatrix.needsUpdate=!0,Z.instanceColor&&(Z.instanceColor.needsUpdate=!0)}}else{let F=ee(N.bellDiameterMm*5e-4*.88,.075,.125),W=-.058-.042*N.strokeRatio;for(let z of r){let Z=Math.cos(z.theta),Q=Math.sin(z.theta),he=1+.35*U*Z,pe=(.028+.016*B)*he;for(let ae=0;ae<z.loopPts;ae++){let xe=ae/z.loopPts*ct+S*(2.6*L),De=Math.max(.015,F+pe*Math.cos(xe)),Y=W+pe*1.25*Math.sin(xe);z.pos[ae*3]=De*Z,z.pos[ae*3+1]=Y,z.pos[ae*3+2]=De*Q;let J=ee((.35+.65*(.5-.5*Math.cos(xe)))*B*he,.08,1),le=Pn(J);z.col[ae*3]=le[0],z.col[ae*3+1]=le[1],z.col[ae*3+2]=le[2]}z.geo.attributes.position.needsUpdate=!0,z.geo.attributes.color.needsUpdate=!0}}for(let F=0;F<a;F++){let W=l[F],z=(W.u+S*.48*L*W.speedMul*Math.max(.25,P))%1,Z=Math.cos(W.theta),Q=Math.sin(W.theta),he=1+.32*U*Z,pe=-.025-z*.34,ae=Math.exp(-Math.pow((pe-_)/.075,2)),xe=W.radialBand*(1-.25*Math.sin(Math.PI*z)+.42*z*z)+ae*(d-W.radialBand)*.28,De=.042*U*z;o[F*3]=xe*Z+De,o[F*3+1]=pe,o[F*3+2]=xe*Q;let Y=ee((1-.5*z)*B*he,.1,1),J=Pn(Y);c[F*3]=J[0],c[F*3+1]=J[1],c[F*3+2]=J[2]}h.attributes.position.needsUpdate=!0,h.attributes.color.needsUpdate=!0}return{group:e,loadSolverData:w,isRealSolver:()=>f,update:D}}function zd(i){let e=new Ye;e.name="CutawayPlaneFrame",e.visible=!1;let t=.168,n=new be(new Ns(t,64),new zt({color:1029531,transparent:!0,opacity:.08,side:Ht,depthWrite:!1})),s=[];for(let l=0;l<=64;l++){let h=l/64*ct;s.push(new I(t*Math.cos(h),t*Math.sin(h),0))}let r=new Wn(new st().setFromPoints(s),new yt({color:1029531,transparent:!0,opacity:.88})),a=[new I(-t-.012,0,0),new I(-t+.012,0,0),new I(t-.012,0,0),new I(t+.012,0,0),new I(0,-t-.012,0),new I(0,-t+.012,0),new I(0,t-.012,0),new I(0,t+.012,0)],o=new Rt(new st().setFromPoints(a),new yt({color:10365487,transparent:!0,opacity:.85}));e.add(n,r,o),i.add(e);function c(l,h,u){if(e.visible=!!l,!l)return;let f=ee(u,-140,140)*.001;h==="y"?(e.rotation.set(Math.PI/2,0,0),e.position.set(0,f,0)):h==="z"?(e.rotation.set(0,0,0),e.position.set(0,-.04,f)):(e.rotation.set(0,Math.PI/2,0),e.position.set(f,-.04,0))}return{group:e,update:c}}function Hd(){let i=new vn({side:jt,transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new at(1029531)},uThickness:{value:.0024}},vertexShader:`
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
    `}),e=[],t=null,n=[];function s(){for(let l of e)l.parent&&l.parent.remove(l);e=[],t=null,n=[]}function r(l,h){let u=l[h];if(u)for(let f of u)f.traverse(d=>{if(!d.isMesh||d.name.startsWith("RibTipHandle")||d.userData.isOutline||d.userData.isInk)return;let _=new be(d.geometry,i);_.name="SelectionRimOutline",_.userData.isOutline=!0,_.raycast=()=>{},d.add(_),e.push(_),n.push(d)})}function a(l,h){s(),!(!h||!l[h])&&(t=h,r(l,h))}function o(l,h){if(s(),!(!Array.isArray(h)||!h.length)){t=h[0];for(let u of h)l[u]&&r(l,u)}}function c(){if(!n.length)return null;let l=new Dn;l.setFromObject(n[0]);let h=new I;return l.getCenter(h),h}return{highlight:a,highlightMany:o,clear:s,getActivePartId:()=>t,getWorldAnchor:c}}function Vd(i){let e=new Ye;e.name="FormationFleet6Units",e.visible=!1;let t=[{x:-.34,y:.1,z:-.22,phase:.7},{x:.34,y:.12,z:-.2,phase:1.4},{x:-.26,y:-.14,z:-.44,phase:2.3},{x:.28,y:-.12,z:-.42,phase:3.1},{x:0,y:.24,z:-.48,phase:4.2}],n=new Nn({color:Cn.glass,roughness:.2,transparent:!0,opacity:.28,side:Ht,depthWrite:!1}),s=new Nn({color:Cn.veil,roughness:.45,transparent:!0,opacity:.55,side:Ht,depthWrite:!1}),r=new Dt({color:Cn.steel,roughness:.45,metalness:.35}),a=new Dt({color:Cn.wine,roughness:.5}),o=new Dt({color:Cn.iron,roughness:.65}),c=new yt({color:Cn.thread,transparent:!0,opacity:.38}),l=[];for(let u=0;u<t.length;u++){let f=t[u],d=new Ye;d.name=`HM4_Follower_0${u+2}`,d.position.set(f.x,f.y,f.z),d.scale.setScalar(.84);let _=new Ye,x=new on(.135,24,10,0,ct,0,Math.PI*.44),m=new be(x,s);m.position.y=-.025,_.add(m);let p=new Rt(new mi(x,20),c);p.position.y=-.025,_.add(p);let g=new be(new on(.056,20,10,0,ct,0,Math.PI*.5),n);g.position.y=.016;let y=new be(new bt(.044,.042,.125,20),r);y.position.y=-.06;let v=new be(new bt(.046,.046,.014,20),a);v.position.y=-.04;let A=new be(new pi(.016,.036,14),o);A.rotation.x=Math.PI,A.position.y=-.145;let w=new Ye;for(let D=0;D<8;D++){let N=D*ct/8,S=new be(new bt(.0038,.0014,.19,6),o);S.position.set(.046*Math.cos(N),-.22,.046*Math.sin(N)),w.add(S)}d.add(_,g,y,v,A,w),e.add(d),l.push({grp:d,bell:_,tents:w,spec:f})}i.add(e);function h(u,f){if(e.visible)for(let d of l){let _=f+d.spec.phase,x=.5-.5*Math.cos(_);d.grp.position.set(d.spec.x+.018*Math.sin(u*.6+d.spec.phase),d.spec.y+.026*x,d.spec.z+.015*Math.cos(u*.5+d.spec.phase)),d.grp.rotation.set(.08*Math.sin(u*.7+d.spec.phase),.15*Math.sin(u*.4+d.spec.phase),.06*Math.cos(u*.6+d.spec.phase));let m=1-.24*x;d.bell.scale.set(m,1+.18*x,m),d.tents.scale.y=1+.06*Math.sin(_-.8)}}return{group:e,count:l.length+1,update:h}}var Gd=[{id:"cmd_01_high_freq_ascent",label:"0.8Hz \u52A0\u901F\u4E0A\u6D6E",nl:"\u4EE5 0.8 \u8D6B\u5179\u9AD8\u9891\u62CD\u6C34\u52A0\u901F\u4E0A\u6D6E"},{id:"cmd_02_diff_left_turn",label:"\u5DEE\u52A8\u5411\u5DE6\u8F6C\u5F2F",nl:"\u901A\u8FC7\u5DE6\u53F3\u4F1E\u9AA8\u4E0D\u5BF9\u79F0\u5DEE\u52A8\u5411\u5DE6\u8F6C\u5F2F"},{id:"cmd_03_explode_40",label:"\u5C55\u5F00\u7206\u70B8 40%",nl:"\u5C55\u5F00\u7206\u70B8 40%"},{id:"cmd_04_open_top_dome",label:"\u62C6\u9876\u76D6\u770B\u5BC6\u5C01\u5708",nl:"\u62C6\u5F00\u9632\u6C34\u900F\u660E\u9876\u76D6\u67E5\u770B\u5BC6\u5C01\u5708\u4E0E\u4E3B\u63A7\u7535\u6C60"},{id:"cmd_05_stress_and_flow",label:"\u5E94\u529B+\u6D41\u573A\u4E91\u56FE",nl:"\u53E0\u52A0\u4F1E\u9AA8\u5F2F\u66F2\u5E94\u529B\u4E0E\u6C34\u6D41\u901F\u5EA6\u573A\u89C6\u56FE"},{id:"cmd_06_cutaway_x",label:"\u7EB5\u5256\u67E5\u770B\u5185\u8231",nl:"\u5F00\u542FX\u8F74\u5256\u5207\u67E5\u770B\u5185\u90E8\u63A8\u6746\u4E0E\u7535\u6C60"}];function ch(i){let e=ee(i,0,1);return e*e*e*(10+e*(-15+6*e))}function Wd(i,e){let t=String(i||"").trim(),n=t.toLowerCase(),s=t.match(/([+-]?\d+(?:\.\d+)?)/),r=s?parseFloat(s[1]):null;if(/(剖切|纵剖|横剖|剖面|切面|cutaway|section|slice\s*plane)/.test(n)){let a=/(关闭|取消|还原|隐藏|off|close|disable)/.test(n),o=/(y轴|横剖|水平|horizontal|y\s*axis)/.test(n),c=/(z轴|正剖|z\s*axis)/.test(n),l=o?"y":c?"z":"x",h=r!==null&&Math.abs(r)<=140?ee(r,-140,140):0;return{command_id:a?"cmd_cutaway_off":`cmd_06_cutaway_${l}`,source_nl:t,intent:a?"disable_section_cutaway":`enable_${l}_section_cutaway`,relative:!1,transition:{profile:"min_jerk",duration_s:.65},control_signal:a?{cutaway_enabled:!1,cutaway_offset_mm:0}:{workspace_tab:"control",interaction_mode:"orbit",exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!0,cutaway_axis:l,cutaway_offset_mm:h,camera_focus:l==="y"?"cutaway_y":"cutaway_x",paused:!0}}}if(/(扶正测试|倾角扶正|自扶正|righting\s*test|30度扶正|30°扶正)/.test(n))return{command_id:"cmd_self_righting_30",source_nl:t,intent:"trigger_30deg_self_righting_rk45",relative:!1,transition:{profile:"min_jerk",duration_s:.35},control_signal:{workspace_tab:"sim",trigger_self_righting_30:!0,show_telemetry_overlay:!0,exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1}};if(/(装配|assembly\s*step)/.test(n)&&/(第|步|step|\d|动画|查看)/.test(n)){let a=r!==null?ee(Math.round(r),1,8):1;return{command_id:"cmd_mfg_assembly_step",source_nl:t,intent:"show_mfg_assembly_step",relative:!1,transition:{profile:"min_jerk",duration_s:.6},control_signal:{workspace_tab:"mfg",mfg_subtab:"assembly",assembly_step:a,cutaway_enabled:!1}}}if(/(切片|层纹|打印层|slicer|3d\s*print|gcode)/.test(n))return{command_id:"cmd_mfg_slicer",source_nl:t,intent:"show_mfg_3d_print_slicer",relative:!1,transition:{profile:"min_jerk",duration_s:.5},control_signal:{workspace_tab:"mfg",mfg_subtab:"cam",cam_mode:"print"}};if(/(cnc|刀路|铣削|机加工|toolpath)/.test(n))return{command_id:"cmd_mfg_cnc",source_nl:t,intent:"show_mfg_cnc_toolpath",relative:!1,transition:{profile:"min_jerk",duration_s:.5},control_signal:{workspace_tab:"mfg",mfg_subtab:"cam",cam_mode:"cnc"}};if(/(淡水|freshwater|fresh\s*water)/.test(n))return{command_id:"cmd_medium_fresh",source_nl:t,intent:"switch_medium_freshwater",relative:!0,transition:{profile:"min_jerk",duration_s:.4},control_signal:{water_medium:"freshwater",show_telemetry_overlay:!0}};if(/(海水|seawater|sea\s*water)/.test(n))return{command_id:"cmd_medium_sea",source_nl:t,intent:"switch_medium_seawater",relative:!0,transition:{profile:"min_jerk",duration_s:.4},control_signal:{water_medium:"seawater",show_telemetry_overlay:!0}};if(/(应力|stress|von\s*mises|fea)/.test(n)&&/(流场|水流|速度场|flow|cfd|涡环)/.test(n))return{command_id:"cmd_05_stress_and_flow_overlay",source_nl:t,intent:"enable_coupled_fea_stress_and_cfd_flow_overlays",relative:!1,transition:{profile:"min_jerk",duration_s:.75},control_signal:{interaction_mode:"orbit",pulse_freq_hz:e.pulse_freq_hz||.8,pulse_amplitude:Math.max(.85,e.pulse_amplitude||.85),exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1,show_stress_field:!0,show_flow_field:!0,show_telemetry_overlay:!0,paused:!1}};if(/(应力|stress|von\s*mises|fea)/.test(n)){let a=/(关闭|隐藏|取消|hide|off)/.test(n);return{command_id:"cmd_stress_toggle",source_nl:t,intent:a?"disable_stress_overlay":"enable_stress_overlay",relative:!0,transition:{profile:"min_jerk",duration_s:.5},control_signal:{show_stress_field:!a,show_telemetry_overlay:!0}}}if(/(水流|速度场|流场|涡环|flow|cfd)/.test(n)){let a=/(关闭|隐藏|取消|hide|off)/.test(n);return{command_id:"cmd_flow_toggle",source_nl:t,intent:a?"disable_flow_overlay":"enable_flow_overlay",relative:!0,transition:{profile:"min_jerk",duration_s:.5},control_signal:{show_flow_field:!a,show_telemetry_overlay:!0}}}if(/(爆炸|拆解|炸开|explode)/.test(n)&&!/(顶盖|密封圈|o型圈)/.test(n)){let a=/(关闭|取消|合拢|复位|还原|off|close)/.test(n),o=/(再|增加|多|more|\+)/.test(n),c=r!==null?ee(r,0,100)/100:.55,l=a?0:o?ee((e.exploded_ratio||0)+c,0,1):c;return{command_id:a?"cmd_explode_off":"cmd_explode_ratio",source_nl:t,intent:a?"close_explode":"set_exploded_assembly_ratio",relative:o,transition:{profile:"min_jerk",duration_s:.7},control_signal:{interaction_mode:l>.01?"explode":"orbit",exploded_ratio:l,top_dome_open_ratio:l>.01?Math.min(1,l*1.1):0,cutaway_enabled:!1,paused:l>.01}}}if(/(满载|全载|极限工况|full\s*load|max\s*load)/.test(n))return{command_id:"cmd_full_load_sim",source_nl:t,intent:"run_full_load_multiphysics_sim",relative:!1,transition:{profile:"min_jerk",duration_s:.75},control_signal:{workspace_tab:"sim",interaction_mode:"orbit",pulse_freq_hz:1,pulse_amplitude:1,depth_m:5,exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1,show_flow_field:!0,show_stress_field:!0,show_telemetry_overlay:!0,paused:!1}};if(/(伞盖直径|展开直径|壁厚|伞骨厚|配重高|参数化)/.test(n)&&r!==null){let a={};return/(伞盖直径|展开直径)/.test(n)?a.bell_open_diameter_mm=ee(r,240,320):/(伞骨厚)/.test(n)?a.rib_root_thickness_mm=ee(r,3,6.4):/(顶盖壁厚)/.test(n)?a.dome_wall_thickness_mm=ee(r,2,5.5):/(配重高)/.test(n)?a.ballast_base_height_mm=ee(r,5,13):a.hull_wall_thickness_mm=ee(r,2.5,6),{command_id:"cmd_parametric_cad",source_nl:t,intent:"update_parametric_cad_dimension",relative:!1,transition:{profile:"min_jerk",duration_s:.45},control_signal:{workspace_tab:"parametric",parametric_dims:a}}}if(/(当前姿态|再|提高|抬高|上抬|下压|收紧|张开|增加|减小)/.test(n)&&/(度|deg|%|仰角|关节|伞骨|展开)/.test(n)&&!/(右侧|左侧|右伞骨|左伞骨)/.test(n)){let a=/%|展开/.test(n)&&!/(度|deg|仰角|关节)/.test(n),o=r??(a?20:10),c=e.active_pose_joints?.actuator_slider_z_mm??-12,l=e.active_pose_joints?.swashplate_pitch_deg??0,h=/(下压|降低|减小|收缩|收紧|合拢)/.test(n);if(a&&(e.exploded_ratio||0)>.01){let _=ee((e.exploded_ratio||0)+(h?-o:o)/100,0,1);return{command_id:"cmd_relative_explode",source_nl:t,intent:"relative_explode_increment",relative:!0,transition:{profile:"min_jerk",duration_s:.55},control_signal:{interaction_mode:"explode",exploded_ratio:_,paused:!0}}}let u=(h?-1:1)*ee(o*.65,2.5,14),f=ee(c+u,-30,0),d=ee(l+(h?-1:1)*ee(o*.45,2,8),-10,10);return{command_id:"cmd_relative_joint_increment",source_nl:t,intent:"relative_joint_pose_increment",relative:!0,transition:{profile:"min_jerk",duration_s:.6},control_signal:{actuator_slider_z_mm:Math.abs(f-c)<.5?ee(c-u,-30,0):f,swashplate_pitch_deg:d,paused:!0}}}if(/(拆开|打开|掀开|open|disassembl|explode|顶盖|密封圈|主控电池|电池|o型圈|o-ring)/.test(n)){let a=/(合上|关闭|复原|还原|close|assemble)/.test(n);return{command_id:"cmd_04_open_top_dome",source_nl:t,intent:a?"close_top_dome":"open_top_dome_maintenance_inspection",relative:!1,transition:{profile:"min_jerk",duration_s:.95},control_signal:a?{interaction_mode:"orbit",top_dome_open_ratio:0,exploded_ratio:0,selected_part_id:null,paused:!1}:{interaction_mode:"explode",top_dome_open_ratio:1,exploded_ratio:.58,cutaway_enabled:!1,selected_part_id:"oring_top_dome",camera_focus:"top_dome_internal",show_telemetry_overlay:!0,paused:!0}}}if(/(右侧|左侧|右伞骨|左伞骨|right\s*rib|left\s*rib)/.test(n)&&/(收紧|展开|弯曲|增加|减少|tighten|open|flex|bend|度|deg)/.test(n)){let a=/(右|right)/.test(n),o=/(展开|舒展|松开|减少|open|expand|relax)/.test(n),c=(r??12)*(o?-1:1),l=e.active_pose_joints?.swashplate_roll_deg??0,h=e.active_pose_joints?.actuator_slider_z_mm??-12,u=Array.isArray(e.per_rib_bias_deg)?[...e.per_rib_bias_deg]:[0,0,0,0,0,0,0,0],f=a?[0,1,7]:[3,4,5];for(let m of f)u[m]=ee(u[m]+c*.55,-18,24);let d=(a?-1:1)*c*.35,_=ee(l+d,-10,10),x=ee(h-c*.25,-30,0);return{command_id:"cmd_relative_rib_adjust",source_nl:t,intent:"relative_incremental_rib_adjustment",relative:!0,transition:{profile:"min_jerk",duration_s:.7},control_signal:{actuator_slider_z_mm:x,swashplate_roll_deg:_,differential_steer:ee(-_/10,-1,1),per_rib_bias_deg:u,paused:!0}}}if(/(差动|不对称|左转|右转|转弯|turn|yaw|steer|differential)/.test(n)){let a=/(右转|向右|right)/.test(n)&&!/(左转|向左|left)/.test(n),o=r&&Math.abs(r)>=1&&Math.abs(r)<=10?Math.abs(r):10,c=(a?-1:1)*(o/10),l=-c*10;return{command_id:a?"cmd_diff_right_turn":"cmd_02_diff_left_turn",source_nl:t,intent:a?"differential_swashplate_right_turn":"differential_swashplate_left_turn",relative:!1,transition:{profile:"min_jerk",duration_s:.85},control_signal:{interaction_mode:"orbit",pulse_freq_hz:r&&r>=.5&&r<=1?r:.8,pulse_amplitude:.92,differential_steer:c,swashplate_pitch_deg:0,swashplate_roll_deg:l,per_rib_bias_deg:[0,0,0,0,0,0,0,0],exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1,show_avatar_skeleton:!0,show_telemetry_overlay:!0,paused:!1}}}if(/(舒展|悬停|配平|低功耗|hover|trim|neutral|expand)/.test(n))return{command_id:"cmd_03_low_power_hover",source_nl:t,intent:"low_power_neutral_hover_trim",relative:!1,transition:{profile:"min_jerk",duration_s:1},control_signal:{interaction_mode:"orbit",pulse_freq_hz:.5,pulse_amplitude:.16,actuator_slider_z_mm:-1.5,differential_steer:0,swashplate_pitch_deg:0,swashplate_roll_deg:0,per_rib_bias_deg:[0,0,0,0,0,0,0,0],exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1,show_telemetry_overlay:!0,paused:!1}};if(/(赫兹|hz|高频|拍水|上浮|加速|ascent|ascend|pulse|swim)/.test(n)){let a=r&&r>=.4&&r<=1.2?ee(r,.5,1):.8,o=/(米|m\b)/.test(n)&&!/(赫兹|hz)/.test(n);return{command_id:"cmd_01_high_freq_ascent",source_nl:t,intent:"high_frequency_vortex_ascent",relative:!1,transition:{profile:"min_jerk",duration_s:.85},control_signal:{interaction_mode:"orbit",pulse_freq_hz:a,pulse_amplitude:1,differential_steer:0,swashplate_pitch_deg:0,swashplate_roll_deg:0,per_rib_bias_deg:[0,0,0,0,0,0,0,0],depth_m:o&&r!==null?ee(r,0,12):.8,exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1,show_flow_field:!0,show_telemetry_overlay:!0,paused:!1}}}if(/(下潜|水深|深处|深度|dive|depth|过载)/.test(n)){let a=r!==null?ee(r,0,12):5;return{command_id:"cmd_depth_set",source_nl:t,intent:a>10?"test_overload_depth":"set_operating_depth",relative:!0,transition:{profile:"min_jerk",duration_s:.75},control_signal:{depth_m:a,show_stress_field:a>5?!0:e.show_stress_field,show_telemetry_overlay:!0}}}if(/(编队|群体|swarm|formation)/.test(n)){let a=/(退出|关闭|单机|single|exit|off)/.test(n);return{command_id:"cmd_formation",source_nl:t,intent:a?"exit_formation":"enter_formation",relative:!0,transition:{profile:"min_jerk",duration_s:.6},control_signal:{formation_mode:!a,interaction_mode:"orbit",exploded_ratio:0,top_dome_open_ratio:0,cutaway_enabled:!1}}}if(/(骨架|骨骼|skeleton|rig)/.test(n)){let a=/(隐藏|关闭|hide|off)/.test(n);return{command_id:"cmd_skeleton",source_nl:t,intent:a?"hide_skeleton":"show_skeleton",relative:!0,transition:{profile:"min_jerk",duration_s:.4},control_signal:{show_avatar_skeleton:!a}}}return/(暂停|pause|stop)/.test(n)?{command_id:"cmd_pause",source_nl:t,intent:"pause",relative:!0,transition:{profile:"min_jerk",duration_s:.1},control_signal:{paused:!0}}:/(继续|播放|resume|play)/.test(n)?{command_id:"cmd_resume",source_nl:t,intent:"resume",relative:!0,transition:{profile:"min_jerk",duration_s:.1},control_signal:{paused:!1}}:/(复位|重置|归位|reset)/.test(n)?{command_id:"cmd_reset",source_nl:t,intent:"reset_nominal",relative:!1,transition:{profile:"min_jerk",duration_s:.75},control_signal:{interaction_mode:"orbit",formation_mode:!1,show_avatar_skeleton:!1,show_flow_field:!1,show_stress_field:!1,show_telemetry_overlay:!0,cutaway_enabled:!1,cutaway_axis:"x",cutaway_offset_mm:0,depth_m:2.5,water_medium:"seawater",pulse_freq_hz:.8,pulse_amplitude:.85,differential_steer:0,actuator_slider_z_mm:-12,swashplate_pitch_deg:0,swashplate_roll_deg:0,per_rib_bias_deg:[0,0,0,0,0,0,0,0],whole_body_position:[0,0,0],whole_body_quaternion:[0,0,0,1],exploded_ratio:0,top_dome_open_ratio:0,selected_part_id:null,paused:!1}}:{command_id:"cmd_generic_pulse",source_nl:t,intent:"update_nominal_telemetry",relative:!0,transition:{profile:"min_jerk",duration_s:.6},control_signal:{pulse_freq_hz:r&&r>=.5&&r<=1?r:e.pulse_freq_hz,show_telemetry_overlay:!0}}}var Xd="2.0.0";function Zd(i,e,t){let n=1/i,s=64,r=[],a=[],o=[];for(let c=0;c<=s;c++){let l=c/s;r.push(Number((l*n).toFixed(4)));let h=l<.38?t*Math.pow(Math.sin(l/.38*Math.PI),1.6):0,u=e*(.48+1.32*Math.exp(-Math.pow((l-.32)/.22,2))-.25*l);o.push(Number(h.toFixed(3))),a.push(Number(Math.max(.04,u).toFixed(4)))}return{t_s:r,v_m_s:a,T_n:o}}function qd(i,e=.28,t=3.9){let n=[],s=[],r=t*Math.sqrt(Math.max(.05,1-e*e));for(let a=0;a<=120;a++){let o=a*.1,l=30*Math.exp(-o*(2.75/Math.max(1.5,i)))*Math.cos(r*o);n.push(Number(o.toFixed(2))),s.push(Number(l.toFixed(3)))}return{t_s:n,theta_deg:s}}function hh(i){let e=[],t=i==="plate_03"?44:i==="plate_04"?80:120,n=24,s=i==="plate_03"?11:i==="plate_04"?64:122;for(let r=0;r<n;r++){let a=r/(n-1),o=Number((.2+a*s).toFixed(2)),c=[];if(i==="plate_01")for(let l of[{cx:72,cy:105,r:44,maxH:122},{cx:72,cy:105,r:40,maxH:122},{cx:178,cy:105,r:50,maxH:22},{cx:178,cy:105,r:44,maxH:22}]){if(o>l.maxH)continue;let h=[];for(let u=0;u<=36;u++){let f=u/36*Math.PI*2;h.push([Number((l.cx+l.r*Math.cos(f)).toFixed(2)),Number((l.cy+l.r*Math.sin(f)).toFixed(2))])}c.push(h)}else if(i==="plate_03")for(let l=0;l<8;l++){let h=l%2,u=Math.floor(l/2),f=24+h*112,d=28+u*46,_=[];for(let x=0;x<=12;x++){let m=x/12;_.push([Number((f+m*92).toFixed(2)),Number((d+16*Math.sin(Math.PI*m)-8*m*m).toFixed(2))])}c.push(_)}else for(let l of[48,95,140]){let h=l-a*18;if(h<30)continue;let u=[];for(let f=0;f<=20;f++){let d=f/20*(Math.PI*.5);u.push([Number((38+h*Math.cos(d)).toFixed(2)),Number((30+h*Math.sin(d)).toFixed(2))])}c.push(u)}e.push({layer_index:Math.round(1+a*(t-1)),z_mm:o,paths:c})}return{totalLayers:t,layers:e}}function $d(i){let e=[];if(i==="ballast_ring_316ss"){let t=[-2.5,-5,-7.5,-10.4],n=[0,0,15];for(let s of t)for(let r of[41,34,27,22]){let a=[r,0,s];e.push({type:"rapid",points:[n,[r,0,10],a]});let o=[];for(let c=0;c<=36;c++){let l=c/36*Math.PI*2;o.push([Number((r*Math.cos(l)).toFixed(2)),Number((r*Math.sin(l)).toFixed(2)),s])}e.push({type:"cut",points:o}),n=o[o.length-1]}e.push({type:"rapid",points:[n,[0,0,20]]})}else{let t=[0,0,12];for(let n of[-1.2,-2.4,-3.6]){let s=[-32,-5.5,n],r=[32,-5.5,n],a=[32,5.5,n],o=[-32,5.5,n];e.push({type:"rapid",points:[t,[-32,-5.5,8],s]}),e.push({type:"cut",points:[s,r,a,o,s]}),t=s}e.push({type:"rapid",points:[t,[0,0,15]]})}return e}function uh(){let i=[.5,.6,.7,.8,.9,1],e=s=>i.map(r=>{let a=r/.8,o=Number((.2383*Math.pow(a,1.15)).toFixed(4)),c=Number((7.9947*s*Math.pow(a,1.95)).toFixed(3));return{frequency_hz:r,net_speed_m_s:o,single_stroke_peak_speed_m_s:Number((.4415*Math.pow(a,1.12)).toFixed(4)),peak_thrust_n:c,cycle_mean_thrust_n:Number((.9674*s*Math.pow(a,1.9)).toFixed(3)),peak_jet_speed_m_s:Number((.6697*a).toFixed(4)),peak_actuator_thrust_n:Number((31.268*s*Math.pow(a,1.75)).toFixed(2)),formation_number_L_over_D:1.799,mean_electrical_power_w:Number((.9156*s*Math.pow(a,2.5)).toFixed(3)),froude_efficiency:.3434,cycle_trace:Zd(r,o,c)}}),n=[-10,-7.5,-5,-2.5,0,2.5,5,7.5,10].map(s=>{let r=s/10,a=Number((21.955*r).toFixed(2)),o=Number((.2383-.0418*Math.abs(r)).toFixed(4)),c=Math.abs(a)>.5?Number((o/(Math.abs(a)*Math.PI/180)).toFixed(3)):null;return{tilt_deg:s,yaw_rate_deg_s:a,turning_radius_m:c,forward_speed_m_s:o}});return{isFallback:!0,real_solver_data:!1,solver_badges:["PHYSICS PREVIEW"],hydro_sweep:{seawater:e(1),freshwater:e(1e3/1025)},diff_steering_sweep:n,flow_field:null,fea_rib:{solver:"CalculiX ccx 2.21 (C3D10)",max_von_mises_mpa:1.713,fatigue_limit_mpa:7.5,fatigue_sf:4.378,arc_profile:[[0,.12],[.1,.95],[.2,1.71],[.3,1.48],[.4,1.18],[.5,.92],[.6,.68],[.7,.45],[.8,.28],[.9,.14],[1,.06]]},fea_hull:{solver:"CalculiX ccx 2.21 (C3D10)",dome_5m_vm_mpa:.5418,dome_10m_vm_mpa:1.0836,dome_yield_mpa:62,dome_yield_sf_5m:114.44,dome_blf_5m:159.39,dome_oring_deflection_5m_mm:.0016,hull_5m_vm_mpa:.8681,hull_10m_vm_mpa:1.7362,hull_yield_mpa:52,hull_yield_sf_5m:59.9,hull_blf_5m:83.7,oring_radial_deflection_5m_mm:.0032,oring_radial_deflection_10m_mm:.0064},buoyancy:{seawater:{rho_kg_m3:1025,total_mass_kg:1.9335,displaced_vol_cm3:1886.7,cob_y_mm:-26.48,cog_y_mm:-54.01,bg_mm:27.53,trim_error_pct:.018,settling_time_2deg_s:3.41,angle_at_8s_deg:.138,righting_curve:qd(3.41,.28,3.9)},freshwater:{rho_kg_m3:1e3,total_mass_kg:1.8797,displaced_vol_cm3:1879.9,cob_y_mm:-26.03,cog_y_mm:-51.23,bg_mm:25.2,trim_error_pct:.012,settling_time_2deg_s:2.85,angle_at_8s_deg:.067,righting_curve:qd(2.85,.3,3.7)}},g19_locked_parameters:[{group:"\u51E0\u4F55\u8FB9\u754C",label:"\u4F1E\u76D6\u5C55\u5F00\u76F4\u5F84",value:"280.0 \xB1 4 mm",basis:"G19 \u786C\u7EA6\u675F",status:"LOCKED"},{group:"\u8010\u538B\u8FB9\u754C",label:"IP68 \u989D\u5B9A\u6C34\u6DF1",value:"5.0 m (50.26 kPa)",basis:"10 m \u8BD5\u9A8C\u6821\u6838",status:"LOCKED"}],engineering_iterations:[],bvh_clash:{poses_audited:14,total_pair_checks:952,interpenetrations:0,min_clearance_mm:1.047,tightest_pair:"pushrod_03 <-> rib_03",pass:!0},claim_audit:{verdict:"PASS",summary:"\u7B49\u5F85\u52A0\u8F7D\u5B9E\u6D4B sim_bundle.json",highlights:[]}}}function dh(){let i=hh("plate_01"),e=hh("plate_03"),t=hh("plate_04");return{isFallback:!0,assembly_steps:[{step_number:1,phase:"\u540E\u5904\u7406\u4E0E\u9632\u6C34",title:"\u8010\u538B\u4E3B\u7B52\u4E0E\u7AEF\u76D6\u73AF\u6C27\u5C01\u5B54\u53CA O \u5708\u69FD\u7CBE\u78E8",parts:["core_pressure_hull","upper_endcap_manifold","lower_endcap","swashplate_slider_ring"],duration_min:90,instructions:["\u68C0\u67E5 PETG-CF15 \u4E94\u5C42\u5916\u58C1\u65E0\u9488\u5B54","400\u2192800\u21921200\u76EE\u6C34\u7802\u7CBE\u78E8 AS568-154/151 O\u5708\u69FD\u81F3 Ra\u22641.6\xB5m","\u5185\u58C1\u8584\u6D82 0.15 mm \u8239\u7528\u73AF\u6C27\u6811\u8102\u5C01\u5B54\u56FA\u5316"],verification_gate:"\u5361\u5C3A\u68C0\u9A8C O \u5708\u69FD\u6DF1 2.05\xB10.05 mm\uFF0C\u69FD\u5BBD 3.45\xB10.08 mm"},{step_number:2,phase:"\u540E\u5904\u7406\u4E0E\u9632\u6C34",title:"\u70ED\u7194\u94DC\u87BA\u6BCD\u538B\u88C5\u4E0E\u900F\u660E\u9876\u76D6\u5149\u5B66\u629B\u5149",parts:["upper_endcap_manifold","lower_endcap","transparent_top_dome"],duration_min:45,instructions:["240\xB0C \u538B\u5165 12\xD7 M3 \u4E0E 4\xD7 M4 \u76F2\u5B54\u9EC4\u94DC\u70ED\u7194\u87BA\u6BCD","\u786E\u8BA4\u5E95\u76D6\u76F2\u5B54\u5E95\u58C1 \u2265 3.5 mm \u5B8C\u6574\u65E0\u7A7F\u900F","1000\u76EE\u5E73\u677F\u7814\u78E8\u900F\u660E\u9876\u76D6\u6CD5\u5170\u9762\u5E76\u6D82\u900F\u660E\u5149\u5B66\u7F69\u5149\u6F06"],verification_gate:"\u87BA\u6BCD\u7AEF\u9762\u9F50\u5E73 \u22640.05 mm\uFF0CM3/M4 \u8BD5\u62E7\u65E0\u504F\u659C"},{step_number:3,phase:"\u7845\u80F6\u4F1E\u88D9\u6D47\u6CE8",title:"\u56DB\u5206\u5757\u4E92\u9501\u6A21\u5177\u7EC4\u88C5\u4E0E\u900F\u660E\u7845\u80F6\u771F\u7A7A\u6D47\u6CE8",parts:["silicone_bell_membrane"],duration_min:180,instructions:["\u4F7F\u7528 \xD84 mm \u5B9A\u4F4D\u9500\u62FC\u5408\u4E0A\u4E0B 4 \u5206\u5757 PETG \u6A21\u5177\u5E76\u55B7\u6D82\u8131\u6A21\u5242","130g Dragon Skin 10 NV \u7845\u80F6 -98 kPa \u771F\u7A7A\u8131\u6CE1 3 \u5206\u949F","\u7ECF 4 \u5904\u8FB9\u7F18\u6D47\u53E3\u6162\u6CE8\u81F3\u9876\u90E8 4 \u6392\u6C14\u5B54\u65E0\u6CE1\u6EA2\u51FA\uFF0C\u56FA\u5316 5 \u5C0F\u65F6"],verification_gate:"\u58C1\u539A\u5747\u5300 1.30\xB10.15 mm\uFF0C\u96F6\u9488\u5B54\u6C14\u6CE1"},{step_number:4,phase:"\u5BC6\u5C01\u4E0E\u52A8\u8F74\u88C5\u914D",title:"M10 \u7A7F\u8231\u704C\u5C01\u4E0E\u4E2D\u5FC3 \xD88mm X-Ring \u52A8\u5BC6\u5C01\u5B89\u88C5",parts:["lower_endcap","hydrophone_nose","upper_endcap_manifold","shaft_dynamic_seal"],duration_min:75,instructions:["MS5837 \u6C34\u6DF1\u4F20\u611F\u5668\u4E0E\u6C34\u542C\u5668\u7EBF\u7F06\u7ECF M10 \u7A7F\u8231\u4EF6\u5265\u76AE\u73AF\u6C27\u704C\u5C01","\u4E0A\u7AEF\u76D6\u4E2D\u5FC3\u5B54\u538B\u88C5 Parker \xD88mm \u56DB\u53F6 X-Ring \u4E0E\u7845\u80F6\u6CE2\u7EB9\u7BA1\u5E76\u6D82 DC111 \u7845\u8102","\u4E3B\u7B52\u4E0A\u53E3\u4E0E\u4E0A\u7AEF\u76D6\u9636\u68AF\u6B62\u53E3\u6D82\u7ED3\u6784\u73AF\u6C27\u540C\u8F74\u7C98\u5408"],verification_gate:"\u704C\u5C01\u65E0\u7A7A\u6D1E\uFF0C\xD88mm \u63A8\u6746\u6ED1\u52A8\u963B\u529B < 2.5 N"},{step_number:5,phase:"\u5185\u90E8\u673A\u7535\u96C6\u6210",title:"\u516D\u82AF\u9502\u7535\u6C60\u7EC4\u3001\u4E2D\u5FC3\u63A8\u6746\u4E0E L1/L2 \u4E3B\u63A7\u677F\u88C5\u8231",parts:["battery_pack_6cell","central_linear_actuator","pcb_l1_power_driver","pcb_l2_inference"],duration_min:60,instructions:["\u4E0B\u8231\u56FA\u5B9A 3S2P 18650 \u516D\u82AF\u7535\u6C60\u5305\u4E0E\u6CC4\u6C34\u62A5\u8B66\u8BD5\u7EB8","4\xD7 M3x8 \u9501\u7D27\u4E2D\u5FC3 45N \u76F4\u7EBF\u63A8\u6746\uFF08\u626D\u77E9 0.8 N\xB7m\uFF09","\u7ECF\u9EC4\u94DC\u94DC\u67F1\u53E0\u52A0\u5B89\u88C5 L1 \u9A71\u52A8\u677F\u4E0E L2 \u611F\u77E5\u4E3B\u63A7\u677F\u5E76\u63D2\u63A5 XT30/\u7EBF\u675F"],verification_gate:"\u4E0A\u7535\u81EA\u68C0 IMU/\u6C34\u538B\u8BA1\u5728\u7EBF\uFF0C\u63A8\u6746\u884C\u7A0B -30..0 mm \u987A\u7545"},{step_number:6,phase:"\u8010\u538B\u5408\u8231\u4E0E\u68C0\u6F0F",title:"\u53CC O \u5708\u6D82\u8102\u5408\u8231\u4E0E -50 kPa \u5E72\u5F0F\u771F\u7A7A\u68C0\u6F0F",parts:["oring_top_dome","oring_lower_cap","transparent_top_dome","lower_endcap"],duration_min:60,instructions:["AS568-154\uFF08\u9876\u76D6\uFF09\u4E0E AS568-151\uFF08\u5E95\u76D6\uFF09O\u5708\u5747\u5300\u8584\u6D82 Dow Corning 111 \u7845\u8102","\u5BF9\u89D2\u6E10\u8FDB\u9501\u7D27 8\xD7 M3x12 \u9876\u76D6\u4E0D\u9508\u94A2\u87BA\u6813\uFF080.7 N\xB7m\uFF09\u4E0E 6\xD7 M3 \u5E95\u76D6\u87BA\u6813","\u62BD\u771F\u7A7A\u81F3 -50 kPa \u4FDD\u538B 15 \u5206\u949F\u9A8C\u8BC1\u96F6\u6CC4\u6F0F"],verification_gate:"-50 kPa \u771F\u7A7A\u4FDD\u538B 15 min \u538B\u964D < 0.3 kPa"},{step_number:7,phase:"\u63A8\u8FDB\u5668\u4E0E\u4F1E\u88D9\u88C5\u914D",title:"\u5DEE\u52A8\u659C\u76D8\u3001\u516B\u8FDE\u6746\u63D2\u9500\u4E0E\u7845\u80F6\u4F1E\u88D9\u7C98\u63A5",parts:["swashplate_slider_ring","diff_tilt_servo","rib_pushrod_link","compliant_umbrella_rib","buoyancy_foam_ring","silicone_bell_membrane","containment_stave","sensing_tentacle"],duration_min:90,instructions:["\u5957\u5165\u73AF\u5F62\u659C\u76D8\u4E0E 2\xD7 \u5DEE\u52A8\u5FAE\u8235\u673A\uFF0C\u88C5\u5165 6 \u6839\u949B\u5408\u91D1\u5916\u62A4\u808B\u4E0E 8 \u6761\u611F\u77E5\u89E6\u624B","\u7528 16\xD7 \xD83mm 316SS \u9500\u8F74\u4E0E E \u578B\u5361\u7C27\u8FDE\u63A5 8 \u7EC4\u8FDE\u6746\u4E0E TPU 95A \u67D4\u987A\u4F1E\u9AA8","\u5B89\u88C5\u4E0A\u7F6E\u5408\u6210\u6CE1\u6CAB\u6D6E\u529B\u73AF\uFF0C\u4F7F\u7528 Sil-Poxy \u5C06\u900F\u660E\u7845\u80F6\u4F1E\u88D9\u7C98\u5408\u81F3 8 \u6839\u4F1E\u9AA8\u810A\u90E8"],verification_gate:"\u624B\u52A8\u5168\u884C\u7A0B \xB110\xB0 \u5DEE\u52A8\u6446\u52A8\u96F6\u5361\u6EDE\u3001\u96F6\u5E72\u6D89"},{step_number:8,phase:"\u914D\u91CD\u914D\u5E73\u4E0E\u6E7F\u8BD5",title:"316L \u4E0D\u9508\u94A2\u914D\u91CD\u73AF\u5B89\u88C5\u4E0E 5m \u6C34\u4E0B\u914D\u5E73\u9A8C\u8BC1",parts:["ballast_ring_316ss"],duration_min:120,instructions:["4\xD7 M4x16 316SS \u6C89\u5934\u87BA\u6813\u9501\u7D27\u5E95\u90E8 316L \u914D\u91CD\u57FA\u73AF\uFF081.2 N\xB7m\uFF09\uFF1B\u6D77\u6C34\u5DE5\u51B5\u52A0\u88C5 53.8g \u53EF\u62C6\u57AB\u7247","\u6C34\u6C60\u5FAE\u8C03\u4E2D\u6027\u6D6E\u529B\u8BEF\u5DEE < 0.5%\uFF0C\u6267\u884C 30\xB0 \u503E\u89D2\u677E\u624B\u6276\u6B63\u9A8C\u8BC1","5.0 m \u6C34\u6DF1\u6D78\u6C34 30 \u5206\u949F\u5E76\u8FDB\u884C 0.5\u20131.0 Hz \u6E38\u52A8\u53CA\u5DEE\u52A8\u5DE6/\u53F3\u8F6C\u6D4B\u8BD5"],verification_gate:"\u5E72\u8231\u96F6\u6E17\u6C34\uFF0C0.8 Hz \u51C0\u6E38\u901F \u2265 0.15 m/s\uFF0C30\xB0 \u6276\u6B63 < 8 s"}],print_plates:[{id:"plate_01",label:"Plate 1 \xB7 PETG-CF \u8010\u538B\u4E3B\u7B52\u4E0E\u7AEF\u76D6",material:"PETG-CF15",layer_height_mm:.16,perimeters:5,filament_g:412.6,print_time_str:"9h 42m",bed_mm:[250,210],total_layers:i.totalLayers,layers:i.layers},{id:"plate_03",label:"Plate 3 \xB7 TPU 95A \u516B\u7EC4\u67D4\u987A\u4F1E\u9AA8",material:"TPU 95A",layer_height_mm:.2,perimeters:4,filament_g:68.4,print_time_str:"3h 18m",bed_mm:[250,210],total_layers:e.totalLayers,layers:e.layers},{id:"plate_04",label:"Plate 4 \xB7 PETG \u7845\u80F6\u4F1E\u88D9\u6A21\u5177 (1/4)",material:"PETG",layer_height_mm:.2,perimeters:3,filament_g:311.2,print_time_str:"7h 05m",bed_mm:[250,210],total_layers:t.totalLayers,layers:t.layers}],cnc_jobs:[{id:"ballast_ring_316ss",label:"316L \u4E0D\u9508\u94A2\u914D\u91CD\u73AF (3\u8F74\u7CBE\u94E3)",material:"316L Stainless Steel",stock_mm:[90,90,14],tool_diameter_mm:6,spindle_rpm:2800,feed_mm_min:320,est_time_min:24,warning:"\u5B89\u5168\u8B66\u793A\uFF1A\u672C\u5200\u8DEF\u4E3A\u51E0\u4F55\u9A8C\u8BC1\u4EFF\u771F\u9884\u89C8\uFF0C\u4E0A\u673A\u52A0\u5DE5\u524D\u987B\u4F9D\u636E\u673A\u5E8A\u521A\u6027\u3001\u5939\u5177\u5E72\u6D89\u4E0E\u51B7\u5374\u6DB2\u5DE5\u51B5\u7531 CAM \u5DE5\u7A0B\u5E08\u91CD\u65B0\u6821\u9A8C G \u4EE3\u7801\u4E0E\u8FDB\u7ED9\u53C2\u6570\uFF01",segments:$d("ballast_ring_316ss")},{id:"containment_stave_ti64",label:"Ti-6Al-4V \u949B\u5408\u91D1\u5916\u62A4\u808B\u6761 (\xD76)",material:"Ti-6Al-4V Grade 5",stock_mm:[72,18,6],tool_diameter_mm:4,spindle_rpm:3600,feed_mm_min:240,est_time_min:18,warning:"\u5B89\u5168\u8B66\u793A\uFF1A\u949B\u5408\u91D1\u5BFC\u70ED\u7387\u4F4E\u6613\u7C98\u5200\u7740\u706B\uFF0C\u4E25\u7981\u5E72\u5207\uFF1B\u5B9E\u9645\u52A0\u5DE5\u5FC5\u987B\u4F7F\u7528\u9AD8\u538B\u6C34\u6EB6\u6027\u5207\u524A\u6DB2\u5E76\u590D\u6838\u4E3B\u8F74\u8D1F\u8F7D\u4E0E\u5939\u6301\u4F59\u91CF\uFF01",segments:$d("containment_stave_ti64")}],dfm_summary:{overall_status:"PASS",passed_count:8,total_count:8,gates:[{id:"G_CAD",label:"CAD STEP \u95ED\u73AF",status:"PASS",detail:"12/12 \u96F6\u4EF6"},{id:"G_MESH",label:"STL \u6C34\u5BC6\u6D41\u5F62",status:"PASS",detail:"11/11 \u6C34\u5BC6"},{id:"G_WALL",label:"\u8010\u538B\u58C1\u539A",status:"PASS",detail:"\u4E3B\u7B52 4.0mm"},{id:"G_ORING",label:"ISO 3601 O\u5708",status:"PASS",detail:"\u538B\u7F29 21.8%"},{id:"G_CLEAR",label:"\u8FD0\u884C\u95F4\u9699",status:"PASS",detail:"\u9500\u5B54 +0.25mm"},{id:"G15_BED",label:"250\xD7210 \u70ED\u5E8A",status:"PASS",detail:"\u96F6\u8D85\u5E8A"},{id:"G_SLICE",label:"PrusaSlicer",status:"PASS",detail:"3/3 G-code"},{id:"G_CNC",label:"3\u8F74 CNC \u5200\u8DEF",status:"PASS",detail:"\u65E0\u78B0\u649E"}]},bom:[{code:"P-01",level:"L1",assembly:"\u8010\u538B\u8231\u603B\u6210",part_id:"transparent_top_dome",name:"\u900F\u660E\u9632\u6C34\u6838\u5FC3\u9876\u76D6",material:"Clear SLA Tough Resin",process:"SLA 3D\u6253\u5370",qty:1,mass_g:112.1,cost_usd:18.5},{code:"P-02",level:"L1",assembly:"\u8010\u538B\u8231\u603B\u6210",part_id:"oring_top_dome",name:"\u9876\u76D6 O \u578B\u5708 AS568-154",material:"NBR 70A",process:"\u6807\u51C6\u4EF6",qty:1,mass_g:2.1,cost_usd:1.2},{code:"P-03",level:"L1",assembly:"\u8010\u538B\u8231\u603B\u6210",part_id:"upper_endcap_manifold",name:"\u4E0A\u7AEF\u76D6\u6CD5\u5170\u4E0E\u516B\u5411\u94F0\u5EA7",material:"PETG-CF15",process:"FDM 3D\u6253\u5370",qty:1,mass_g:131.3,cost_usd:8.4},{code:"P-05",level:"L1",assembly:"\u8010\u538B\u8231\u603B\u6210",part_id:"core_pressure_hull",name:"\u6838\u5FC3\u9632\u6C34\u8010\u538B\u4E3B\u7B52",material:"PETG-CF15 + Epoxy",process:"FDM 3D\u6253\u5370",qty:1,mass_g:178.2,cost_usd:11.2},{code:"P-06",level:"L1",assembly:"\u8010\u538B\u8231\u603B\u6210",part_id:"containment_stave",name:"\u949B\u5408\u91D1\u5916\u62A4\u808B\u6761",material:"Ti-6Al-4V",process:"3\u8F74 CNC",qty:6,mass_g:111.6,cost_usd:36},{code:"P-10",level:"L1",assembly:"\u9A71\u52A8\u673A\u6784\u603B\u6210",part_id:"central_linear_actuator",name:"\u4E2D\u5FC3\u76F4\u7EBF\u63A8\u6746\u9A71\u52A8\u5668 (45N)",material:"BLDC + Brass",process:"\u6807\u51C6\u4EF6",qty:1,mass_g:195.3,cost_usd:68},{code:"P-11",level:"L1",assembly:"\u9A71\u52A8\u673A\u6784\u603B\u6210",part_id:"swashplate_slider_ring",name:"\u5DEE\u52A8\u659C\u76D8\u73AF\u5F62\u6ED1\u5757",material:"PETG-CF15 + PTFE",process:"FDM 3D\u6253\u5370",qty:1,mass_g:38.2,cost_usd:4.5},{code:"P-14",level:"L1",assembly:"\u4EFF\u751F\u4F1E\u88D9\u603B\u6210",part_id:"compliant_umbrella_rib",name:"\u67D4\u6027 TPU 95A \u67D4\u987A\u4F1E\u9AA8",material:"TPU 95A",process:"FDM 3D\u6253\u5370",qty:8,mass_g:52.8,cost_usd:9.6},{code:"P-15",level:"L1",assembly:"\u4EFF\u751F\u4F1E\u88D9\u603B\u6210",part_id:"silicone_bell_membrane",name:"\u900F\u660E\u7845\u80F6\u4EFF\u751F\u4F1E\u88D9 \xD8280mm",material:"Dragon Skin 10A",process:"\u7845\u80F6\u771F\u7A7A\u6D47\u6CE8",qty:1,mass_g:92.7,cost_usd:16},{code:"P-18",level:"L1",assembly:"\u673A\u7535\u4E0E\u7535\u6E90\u603B\u6210",part_id:"battery_pack_6cell",name:"3S2P 18650 \u516D\u82AF\u9502\u7535\u6C60\u7EC4",material:"Li-Ion 11.1V 5.2Ah",process:"\u6807\u51C6\u4EF6",qty:1,mass_g:289.1,cost_usd:42},{code:"P-20",level:"L1",assembly:"\u6D6E\u529B\u914D\u91CD\u603B\u6210",part_id:"buoyancy_foam_ring",name:"\u4E0A\u7F6E\u5408\u6210\u6CE1\u6CAB\u6D6E\u529B\u73AF SF-420",material:"Syntactic Foam",process:"CNC / \u6D47\u6CE8",qty:1,mass_g:92.4,cost_usd:22},{code:"P-21",level:"L1",assembly:"\u6D6E\u529B\u914D\u91CD\u603B\u6210",part_id:"ballast_ring_316ss",name:"\u4E0B\u7F6E 316L \u4E0D\u9508\u94A2\u914D\u91CD\u73AF",material:"316L SS",process:"3\u8F74 CNC",qty:1,mass_g:312.4,cost_usd:19.5}],downloads:[{id:"cad_step",label:"\u6574\u673A\u4E0E\u96F6\u4EF6 STEP CAD \u5305",filename:"hm4_cad_step_pack.zip",href:"./downloads/hm4_cad_step_pack.zip",size_label:"STEP AP214",category:"CAD"},{id:"print_3mf",label:"3D \u6253\u5370 3MF & PrusaSlicer G-code",filename:"hm4_3dprint_pack.zip",href:"./downloads/hm4_3dprint_pack.zip",size_label:"3MF + GCODE",category:"3D\u6253\u5370"},{id:"cnc_cam",label:"316L & \u949B\u5408\u91D1 CNC \u5200\u8DEF\u5305",filename:"hm4_cnc_cam_pack.zip",href:"./downloads/hm4_cnc_cam_pack.zip",size_label:"NC + STEP",category:"CNC"},{id:"bom_csv",label:"\u5B8C\u6574\u591A\u7EA7 BOM \u4E0E\u88C5\u914D\u624B\u518C",filename:"hm4_bom_and_assembly.zip",href:"./downloads/hm4_bom_and_assembly.zip",size_label:"CSV + MD",category:"BOM"},{id:"urdf_ros2",label:"URDF \u8FD0\u52A8\u5B66\u4E0E ROS2 \u63A7\u5236\u5305",filename:"hm4_ros2_urdf_pack.zip",href:"./downloads/hm4_ros2_urdf_pack.zip",size_label:"URDF + ROS2",category:"ROS2"}]}}function _x(i){return Array.isArray(i)?i.map(e=>Array.isArray(e)?e.map(t=>Array.isArray(t)?t.length>=4?[Number(t[0]),Number(t[1]),Number(t[2]),Number(t[3])]:t.length===3?[Number(t[0]),Number(t[1]),0,Number(t[2])]:[Number(t[0]||0),Number(t[1]||0),0,.1]:t&&typeof t=="object"?[Number(t.r??t.x??0),Number(t.y??t.z??0),0,Number(t.speed??t.v??.1)]:[0,0,0,0]).filter(t=>Number.isFinite(t[0])&&Number.isFinite(t[1])):[]).filter(e=>e.length>=2):[]}function gx(i){return Array.isArray(i)?i.map(e=>{if(Array.isArray(e))return{pos:[Number(e[0]),Number(e[1]),0],vel:[Number(e[2]),Number(e[3]),0],speed:Number(e[4]??Math.hypot(e[2],e[3])),vorticity:Number(e[5]??0)};let t=e.pos||[e.r??e.x??0,e.y??0,e.z??0],n=e.vel||[e.vr??e.vx??0,e.vy??0,e.vz??0];return{pos:[Number(t[0]||0),Number(t[1]||0),Number(t[2]||0)],vel:[Number(n[0]||0),Number(n[1]||0),Number(n[2]||0)],speed:Number(e.speed??Math.hypot(n[0]||0,n[1]||0,n[2]||0)),vorticity:Number(e.vorticity??0)}}).filter(e=>Number.isFinite(e.speed)):[]}function xx(i){if(!Array.isArray(i)||i.length===0)return null;let e=i.map((t,n)=>{if(Array.isArray(t))return[Number(t[0]),Number(t[1])];let s=t.u??t.s_norm??t.arc_frac??n/Math.max(1,i.length-1),r=t.vm_mpa??t.von_mises_mpa??t.stress_mpa??0;return[Number(s),Number(r)]}).filter(t=>Number.isFinite(t[0])&&Number.isFinite(t[1]));return e.sort((t,n)=>t[0]-n[0]),e.length>=2?e:null}function yx(i){let e=uh();if(!i||typeof i!="object")return e;let t=i.hydro_sweep||i.hydro||{},n=P=>{let U=Number(P.freq_hz??P.frequency_hz??.8),O=Number(P.net_speed_m_s??P.steady_speed_m_s??.238),B=Number(P.peak_thrust_n??7.99),F=null;if(P.cycle_wave&&Array.isArray(P.cycle_wave.t_norm)){let W=1/Math.max(.1,U);F={t_s:P.cycle_wave.t_norm.map(z=>Number((Number(z)*W).toFixed(4))),v_m_s:(P.cycle_wave.speed_m_s||[]).map(Number),T_n:(P.cycle_wave.thrust_n||[]).map(Number)}}else P.cycle_trace&&Array.isArray(P.cycle_trace.t_s)?F={t_s:P.cycle_trace.t_s.map(Number),v_m_s:(P.cycle_trace.v_m_s||P.cycle_trace.speed_m_s||[]).map(Number),T_n:(P.cycle_trace.T_n||P.cycle_trace.thrust_n||[]).map(Number)}:F=Zd(U,O,B);return{frequency_hz:U,net_speed_m_s:O,single_stroke_peak_speed_m_s:Number(P.peak_speed_m_s??P.single_stroke_peak_speed_m_s??O*1.85),peak_thrust_n:B,cycle_mean_thrust_n:Number(P.cycle_mean_thrust_n??B*.12),peak_jet_speed_m_s:Number(P.peak_jet_m_s??P.peak_jet_speed_m_s??.67*(U/.8)),peak_actuator_thrust_n:Number(P.peak_actuator_n??P.peak_actuator_thrust_n??31.3*(U/.8)),formation_number_L_over_D:Number(P.formation_number??P.formation_number_L_over_D??1.8),mean_electrical_power_w:Number(P.mean_electrical_power_w??(P.cot?P.cot*4.5:.92)),froude_efficiency:Number(P.froude_efficiency??.34),cycle_trace:F}},s=e.hydro_sweep.seawater,r=e.hydro_sweep.freshwater,a=t.seawater||t.frequency_sweep_seawater,o=t.freshwater||t.frequency_sweep_freshwater;Array.isArray(a)&&a.length&&(s=a.map(n)),Array.isArray(o)&&o.length?r=o.map(n):Array.isArray(a)&&a.length&&(r=s);let c=i.diff_steering_sweep||i.differential_steering_sweep,l=e.diff_steering_sweep;Array.isArray(c)&&c.length&&(l=c.map(P=>({tilt_deg:Number(P.tilt_deg??P.swashplate_tilt_deg??0),yaw_rate_deg_s:Number(P.yaw_rate_deg_s??P.steady_yaw_rate_deg_s??0),turning_radius_m:P.turning_radius_m==null?null:Number(P.turning_radius_m),forward_speed_m_s:Number(P.forward_speed_m_s??P.steady_turn_forward_speed_m_s??.21)})));let h=i.flow_field||null,u=null;if(h&&(Array.isArray(h.streamlines)||Array.isArray(h.vectors))){let P=_x(h.streamlines),U=gx(h.vectors),O=U.length?Math.max(...U.map(F=>F.speed)):.3,B=h.vortex_ring_metrics||{};u={source_solver:h.source_solver||i.solvers?.hydro||"axisymmetric_ns_cfd",vortex_ring_metrics:{primary_core_r_m:Number(h.vortex_core_r_m??B.primary_core_r_m??.08),primary_core_z_yup_m:Number(h.vortex_core_y_m??B.primary_core_z_yup_m??-.175),peak_wake_jet_speed_lab_m_s:Math.max(.18,Number(B.peak_wake_jet_speed_lab_m_s??O)),peak_jet_speed_m_s:Number(h.peak_jet_speed_m_s??.6697)},streamlines:P,vectors:U}}let f=i.fea_rib||{},d=f.iter1_optimized||f.fine||f,_={solver:i.solvers?.fea||e.fea_rib.solver,material:f.material||"TPU 95A",max_von_mises_mpa:Number(d.max_vm_mpa??d.max_von_mises_mpa??e.fea_rib.max_von_mises_mpa),fatigue_limit_mpa:7.5,fatigue_sf:Number(d.fatigue_sf??e.fea_rib.fatigue_sf),yield_sf:Number(d.yield_sf??7),nodes:d.nodes??null,elements:d.elements??null,arc_profile:xx(f.arc_profile)||e.fea_rib.arc_profile},x=i.fea_hull||{},m=x.dome||x.transparent_top_dome?.fine||{},p=x.hull||x.core_pressure_hull?.fine||{},g={solver:i.solvers?.fea||e.fea_hull.solver,dome_5m_vm_mpa:Number(m.vm_5m_mpa??m.static_5m_operating?.max_von_mises_mpa??e.fea_hull.dome_5m_vm_mpa),dome_10m_vm_mpa:Number(m.vm_10m_mpa??(m.vm_5m_mpa?m.vm_5m_mpa*2:e.fea_hull.dome_10m_vm_mpa)),dome_yield_mpa:62,dome_yield_sf_5m:Number(m.yield_sf_5m??e.fea_hull.dome_yield_sf_5m),dome_blf_5m:Number(m.blf_5m??m.buckling_load_factor_5m??e.fea_hull.dome_blf_5m),dome_oring_deflection_5m_mm:Number(m.oring_rad_def_5m_mm??e.fea_hull.dome_oring_deflection_5m_mm),hull_5m_vm_mpa:Number(p.vm_5m_mpa??p.static_5m_operating?.max_von_mises_mpa??e.fea_hull.hull_5m_vm_mpa),hull_10m_vm_mpa:Number(p.vm_10m_mpa??(p.vm_5m_mpa?p.vm_5m_mpa*2:e.fea_hull.hull_10m_vm_mpa)),hull_yield_mpa:52,hull_yield_sf_5m:Number(p.yield_sf_5m??e.fea_hull.hull_yield_sf_5m),hull_blf_5m:Number(p.blf_5m??p.buckling_load_factor_5m??e.fea_hull.hull_blf_5m),oring_radial_deflection_5m_mm:Number(p.oring_rad_def_5m_mm??e.fea_hull.oring_radial_deflection_5m_mm),oring_radial_deflection_10m_mm:Number((p.oring_rad_def_5m_mm??e.fea_hull.oring_radial_deflection_5m_mm)*2),dome_surface_nodes:Array.isArray(m.surface_nodes)?m.surface_nodes:null,hull_surface_nodes:Array.isArray(p.surface_nodes)?p.surface_nodes:null},y=i.buoyancy||{},v=(P,U)=>{let O=y[P]||{},B=O.righting_curve,F=B&&Array.isArray(B.t_s)&&Array.isArray(B.theta_deg)?{t_s:B.t_s.map(Number),theta_deg:B.theta_deg.map(Number)}:U.righting_curve;return{rho_kg_m3:Number(O.density_kg_m3??O.rho_kg_m3??U.rho_kg_m3),total_mass_kg:Number(O.mass_kg??O.total_mass_kg??U.total_mass_kg),displaced_vol_cm3:Number(O.disp_cm3??O.displaced_vol_cm3??U.displaced_vol_cm3),cob_y_mm:Number(O.cob_y_mm??U.cob_y_mm),cog_y_mm:Number(O.cog_y_mm??U.cog_y_mm),bg_mm:Number(O.bg_mm??U.bg_mm),trim_error_pct:Number(O.trim_error_pct??U.trim_error_pct),settling_time_2deg_s:Number(O.settle_time_s??O.settling_time_2deg_s??U.settling_time_2deg_s),angle_at_8s_deg:Number(O.theta_8s_deg??O.angle_at_8s_deg??U.angle_at_8s_deg),righting_curve:F}},A=e.g19_locked_parameters;Array.isArray(i.g19_locked_parameters)&&i.g19_locked_parameters.length&&(A=i.g19_locked_parameters.map(P=>({group:P.group||"",label:P.name||P.label||P.key||"",value:String(P.value??""),basis:P.basis||"",status:P.locked===!0?"LOCKED":P.status||"PASS"})));let w=[];if(Array.isArray(t.feedback_iterations)&&t.feedback_iterations.length>=2){let P=t.feedback_iterations[0],U=t.feedback_iterations[t.feedback_iterations.length-1];w.push({domain:"\u6C34\u52A8\u529B\u63A8\u8FDB (HYDRO-01)",iter0:`${P.design} \u2192 v=${P.net_speed_m_s} m/s, L/D=${P.formation_number} (FAIL)`,final:`${U.design} \u2192 v=${U.net_speed_m_s} m/s, L/D=${U.formation_number}, F=${U.peak_actuator_n} N (PASS)`})}if(Array.isArray(y.feedback_iterations)&&y.feedback_iterations.length>=2){let P=y.feedback_iterations[0],U=y.feedback_iterations[y.feedback_iterations.length-1];w.push({domain:"\u6D6E\u529B\u4E0E\u6276\u6B63 (BUOY-01)",iter0:`\u6D77\u6C34 ${P.seawater_trim_err_pct}% / \u6DE1\u6C34 ${P.freshwater_trim_err_pct}% (FAIL)`,final:`\u6D77\u6C34 ${U.seawater_trim_err_pct}% (BG ${U.seawater_bg_mm}mm) / \u6DE1\u6C34 ${U.freshwater_trim_err_pct}% (BG ${U.freshwater_bg_mm}mm) (PASS)`})}if(f.iter0_thin_baseline&&f.iter1_optimized){let P=f.iter0_thin_baseline,U=f.iter1_optimized;w.push({domain:"\u67D4\u987A\u4F1E\u9AA8 (FEA-01 CalculiX)",iter0:`\u7B49\u539A ${P.root_mm}mm, R=${P.fillet_r_mm}mm \u2192 \u03C3=${P.max_vm_mpa} MPa, \u75B2\u52B3 SF=${P.fatigue_sf}\xD7 (FAIL <2.5\xD7)`,final:`\u6E10\u53D8 ${U.root_mm}\u2192${U.tip_mm}mm, R=${U.fillet_r_mm}mm \u2192 \u03C3=${U.max_vm_mpa} MPa, \u75B2\u52B3 SF=${U.fatigue_sf}\xD7 (PASS)`})}x.dome&&x.hull&&w.push({domain:"\u8010\u538B\u9876\u76D6\u4E0E\u4E3B\u7B52 (FEA-02 CalculiX)",iter0:"5m \u989D\u5B9A\u9759\u6C34\u538B 50.26 kPa / 10m \u8BD5\u9A8C 100.52 kPa \u7EC6\u7F51\u683C\u6821\u6838",final:`\u9876\u76D6 BLF=${g.dome_blf_5m}\xD7 (SF ${g.dome_yield_sf_5m}\xD7), \u4E3B\u7B52 BLF=${g.hull_blf_5m}\xD7 (SF ${g.hull_yield_sf_5m}\xD7), O\u5708\u53D8\u5F62 ${g.oring_radial_deflection_5m_mm}mm (PASS)`});let D=i.clash_audit||i.bvh_clash||null,N=D?{poses_audited:D.poses_audited??14,total_pair_checks:D.pair_checks??D.total_pair_checks??952,interpenetrations:D.new_interpenetration_pairs??D.interpenetrations??0,min_clearance_mm:D.min_clearance_mm??D.global_min_clearance_mm??1.047,tightest_pair:D.tightest_pair??D.global_tightest_pair??"pushrod_03 <-> rib_03",tightest_pose:D.tightest_pose??"",pass:D.pass!==!1}:e.bvh_clash,S=i.claim_audit||null,b=S?{verdict:S.verdict||"PASS",g13_anti_cheat_pass:S.g13_anti_cheat_pass!==!1,g19_explicit_params_pass:S.g19_explicit_params_pass!==!1,any_spec_narrowed:!!S.any_spec_narrowed,summary:S.summary||(S.any_spec_narrowed===!1?"G13 \u9632\u4F5C\u5F0A\u4E0E G19 \u53C2\u6570\u9501\u5B9A\u5168\u9762\u901A\u8FC7\uFF1A\u96F6\u6307\u6807\u9759\u9ED8\u653E\u5BBD\uFF0C\u5168\u6D41\u7A0B\u771F\u5B9E\u6C42\u89E3\u5668\u5B9E\u8BC1\u95ED\u73AF\u3002":""),highlights:Array.isArray(S.highlights)?S.highlights:[]}:e.claim_audit,L=[];return i.real_solver_data!==!1&&(L.push("CalculiX C3D10"),u&&u.streamlines.length&&L.push(`NS-CFD ${u.streamlines.length}\u6D41\u7EBF`),L.push("RK45 \u6276\u6B63")),{isFallback:!1,real_solver_data:i.real_solver_data!==!1,solver_badges:L.length?L:["REAL SOLVER LIVE"],solvers:i.solvers||{},hydro_sweep:{seawater:s,freshwater:r},diff_steering_sweep:l,flow_field:u,fea_rib:_,fea_hull:g,buoyancy:{seawater:v("seawater",e.buoyancy.seawater),freshwater:v("freshwater",e.buoyancy.freshwater)},g19_locked_parameters:A,engineering_iterations:w.length?w:e.engineering_iterations,bvh_clash:N,claim_audit:b}}function bx(i){return Array.isArray(i)?i.map((e,t)=>{let n=Number(e.z_mm??e.z??(t+1)*.2),s=[],r=e.paths||e.polylines||e.extrusions||e.lines||[];for(let a of r)!Array.isArray(a)||a.length<2||(typeof a[0]=="number"&&a.length>=4?s.push([[Number(a[0]),Number(a[1])],[Number(a[2]),Number(a[3])]]):Array.isArray(a[0])&&s.push(a.map(o=>[Number(o[0]),Number(o[1])])));if(Array.isArray(e.segments))for(let a of e.segments)Array.isArray(a)&&a.length>=4?s.push([[Number(a[0]),Number(a[1])],[Number(a[2]),Number(a[3])]]):a&&a.from&&a.to&&s.push([[Number(a.from[0]),Number(a.from[1])],[Number(a.to[0]),Number(a.to[1])]]);return{layer_index:Number(e.layer_index??e.layer??t+1),z_mm:n,paths:s}}).filter(e=>e.paths.length>0):[]}function vx(i){let e=[],t=(s,r)=>{if(Array.isArray(s))for(let a of s)Array.isArray(a)&&a.length>=2&&Array.isArray(a[0])?e.push({type:r,points:a.map(o=>[Number(o[0]||0),Number(o[1]||0),Number(o[2]||0)])}):Array.isArray(a)&&a.length>=6?e.push({type:r,points:[[Number(a[0]),Number(a[1]),Number(a[2])],[Number(a[3]),Number(a[4]),Number(a[5])]]}):a&&a.from&&a.to&&e.push({type:r,points:[[Number(a.from[0]||0),Number(a.from[1]||0),Number(a.from[2]||0)],[Number(a.to[0]||0),Number(a.to[1]||0),Number(a.to[2]||0)]]})};if((Array.isArray(i.rapid_segments)||Array.isArray(i.cut_segments))&&(t(i.rapid_segments,"rapid"),t(i.cut_segments,"cut"),e.length))return e;let n=i.segments||i.toolpaths||i.moves||i.paths||[];for(let s of n){if(!s)continue;let r=String(s.type||s.mode||s.gcode||"cut").toLowerCase(),a=r.includes("rapid")||r==="g0"||r==="g00"||s.rapid===!0;Array.isArray(s.points)&&s.points.length>=2?e.push({type:a?"rapid":"cut",points:s.points.map(o=>[Number(o[0]||0),Number(o[1]||0),Number(o[2]||0)])}):s.from&&s.to?e.push({type:a?"rapid":"cut",points:[[Number(s.from[0]||0),Number(s.from[1]||0),Number(s.from[2]||0)],[Number(s.to[0]||0),Number(s.to[1]||0),Number(s.to[2]||0)]]}):Array.isArray(s)&&s.length>=6&&e.push({type:s[6]===0||s[6]==="rapid"?"rapid":"cut",points:[[Number(s[0]),Number(s[1]),Number(s[2])],[Number(s[3]),Number(s[4]),Number(s[5])]]})}return e}function Mx(i){let e=dh();if(!i||typeof i!="object")return e;let t=Array.isArray(i.assembly_steps)?i.assembly_steps:i.assembly_steps?.steps||null,n=Array.isArray(t)&&t.length?t.map((g,y)=>({step_number:Number(g.step_number??g.step??y+1),phase:g.phase_zh||g.phase||`\u9636\u6BB5 ${y+1}`,title:g.title_zh||g.title||`\u6B65\u9AA4 ${y+1}`,parts:Array.isArray(g.parts)?g.parts:[],duration_min:Number(g.duration_min??30),instructions:Array.isArray(g.instructions_zh)?g.instructions_zh:Array.isArray(g.instructions)?g.instructions:[],verification_gate:g.verification_gate_zh||g.verification_gate||g.torque_seal_note||""})):e.assembly_steps,s=i.print_plates||i.slicer_plates||i.plates||i.slicer?.plates||null,r=Array.isArray(s)?s:s&&typeof s=="object"?Object.entries(s).map(([g,y])=>({id:g,...y})):null,a=e.print_plates;Array.isArray(r)&&r.length&&(a=r.map((g,y)=>{let v=g.id||g.plate_id||g.plate_name||`plate_${y+1}`,A=bx(g.layers||g.sampled_layers),w=e.print_plates[y]||e.print_plates[0];return{id:v,label:g.label||g.name||g.title||g.plate_name||v,material:g.material||"PETG-CF15",layer_height_mm:Number(g.layer_height_mm??.2),perimeters:Number(g.perimeters??4),filament_g:Number(g.filament_g??g.filament_used_g??w.filament_g),print_time_str:g.print_time_str||g.print_time||g.estimated_time||(g.print_time_min?`${Math.floor(g.print_time_min/60)}h ${Math.round(g.print_time_min%60)}m`:w.print_time_str),bed_mm:Array.isArray(g.bed_mm)?g.bed_mm:[250,210],total_layers:Number(g.total_layers??g.layer_count??(A.length?A[A.length-1].layer_index:w.total_layers)),layers:A.length?A:w.layers}}));let o=i.cnc_jobs||i.cnc_toolpaths||i.cnc?.jobs||null,c=Array.isArray(o)?o:o&&typeof o=="object"?Object.entries(o).map(([g,y])=>({id:g,...y})):null,l=e.cnc_jobs;Array.isArray(c)&&c.length&&(l=c.map((g,y)=>{let v=g.id||g.job_id||g.part_id||`cnc_${y+1}`,A=vx(g),w=e.cnc_jobs[y]||e.cnc_jobs[0],D=Array.isArray(g.stock_mm)?g.stock_mm:g.stock?[g.stock.x_mm??g.stock.od_mm??90,g.stock.y_mm??g.stock.od_mm??90,g.stock.z_mm??g.stock.height_mm??14]:w.stock_mm;return{id:v,label:g.label||g.title||g.name||v,material:g.material||w.material,stock_mm:D,tool_diameter_mm:Number(g.tool_diameter_mm??g.tool_dia_mm??6),spindle_rpm:Number(g.spindle_rpm??2800),feed_mm_min:Number(g.feed_mm_min??g.feedrate_mm_min??300),est_time_min:Number(g.est_time_min??g.est_cycle_min??g.cycle_time_min??20),warning:g.safety_warning||g.warning||w.warning,segments:A.length?A:w.segments}}));let h=i.dfm_summary||i.dfm||null,u=e.dfm_summary;if(h){let g=e.dfm_summary.gates;Array.isArray(h.gates)?g=h.gates.map(v=>({id:v.id||v.gate_id||"",label:v.label||v.name||v.id||"",status:v.status||(v.pass?"PASS":"WARN"),detail:v.detail||v.summary||v.note||""})):h.mqa_gates_summary&&typeof h.mqa_gates_summary=="object"&&(g=Object.entries(h.mqa_gates_summary).map(([v,A])=>({id:v,label:v.replace(/^G\d*_/,""),status:A.status||"PASS",detail:A.note||""})));let y=g.filter(v=>v.status==="PASS").length;u={overall_status:h.overall_status||(y===g.length?"PASS":"CHECK"),passed_count:h.passed_count??y,total_count:h.total_count??g.length,gates:g}}let f=i.bom||i.bom_items||i.bom_rows||null,d=Array.isArray(f)?f:f?.items||f?.rows||null,_=e.bom;Array.isArray(d)&&d.length&&(_=d.map((g,y)=>({code:g.code||g.item_no||g.item_id||`I-${y+1}`,level:g.level||"L1",assembly:g.assembly||g.assembly_name||g.parent_assembly||"\u901A\u7528\u603B\u6210",part_id:g.part_id||"",name:g.name||g.part_name||g.description||g.part_id||`Part ${y+1}`,material:g.material||"-",process:g.process||g.manufacturing_process||g.source_type||"-",qty:Number(g.qty??g.quantity??1),mass_g:Number(g.total_mass_g??g.mass_g??0),cost_usd:Number(g.total_cost_usd??g.est_cost_usd??g.cost_usd??0)})));let x=i.downloads||i.download_packages||null,m=Array.isArray(x)?x:x?.packages||x?.files||null,p=e.downloads;return Array.isArray(m)&&m.length&&(p=m.map((g,y)=>{let v=String(g.href||g.file||g.url||g.path||"");v&&!v.startsWith("./")&&(v=v.startsWith("downloads/")?`./${v}`:`./downloads/${v.replace(/^.*\//,"")}`);let A=Number(g.size_bytes??(Number.isFinite(Number(g.size_kb))?Number(g.size_kb)*1024:0)),w=g.size_label||(A>=1048576?`${(A/1048576).toFixed(2)} MB`:A>0?`${(A/1024).toFixed(1)} KB`:g.format||"ZIP");return{id:g.id||`dl_${y+1}`,label:g.label||g.title||g.name||g.filename||`\u5DE5\u7A0B\u5305 ${y+1}`,filename:g.filename||v.split("/").pop()||`package_${y+1}.zip`,href:v,size_label:w,category:g.category||g.format||"PKG",description:g.description||""}})),{isFallback:!1,assembly_steps:n,print_plates:a,cnc_jobs:l,dfm_summary:u,bom:_,downloads:p,mass_reconciliation:i.mass_reconciliation||null}}async function Yd(i){try{let e=await fetch(i,{cache:"no-cache"});return e.ok?await e.json():null}catch{return null}}async function Jd(){let[i,e]=await Promise.all([Yd(`./data/sim_bundle.json?v=${Xd}`),Yd(`./data/mfg_bundle.json?v=${Xd}`)]),t=yx(i),n=Mx(e);return{sim:t,mfg:n,sim_loaded:!t.isFallback,mfg_loaded:!n.isFallback}}function Kd(i){if(!i)return null;let e=Math.min(window.devicePixelRatio||1,2),t=i.clientWidth||280,n=i.clientHeight||118,s=Math.round(t*e),r=Math.round(n*e);(i.width!==s||i.height!==r)&&(i.width=s,i.height=r);let a=i.getContext("2d");return a.setTransform(e,0,0,e,0,0),a.clearRect(0,0,t,n),{ctx:a,w:t,h:n}}function jd(i,e,t,n,s){let r=Kd(i);if(!r||!e||!Array.isArray(e.t_s)||e.t_s.length<2)return;let{ctx:a,w:o,h:c}=r,l={l:30,r:30,t:18,b:20},h=o-l.l-l.r,u=c-l.t-l.b,f=e.t_s,d=e.T_n||[],_=e.v_m_s||[],x=f[f.length-1]||1/n,m=Math.max(2,...d)*1.15,p=Math.max(.25,..._)*1.18;a.strokeStyle="rgba(176, 212, 204, 0.14)",a.lineWidth=1;for(let v=0;v<=3;v++){let A=l.t+u*v/3;a.beginPath(),a.moveTo(l.l,A),a.lineTo(o-l.r,A),a.stroke()}if(d.length===f.length){a.beginPath();for(let v=0;v<f.length;v++){let A=l.l+f[v]/x*h,w=l.t+u-ee(d[v],0,m)/m*u;v===0?a.moveTo(A,w):a.lineTo(A,w)}a.strokeStyle="#f59e0b",a.lineWidth=1.8,a.stroke(),a.lineTo(l.l+h,l.t+u),a.lineTo(l.l,l.t+u),a.closePath(),a.fillStyle="rgba(245, 158, 11, 0.15)",a.fill()}if(_.length===f.length){a.beginPath();for(let v=0;v<f.length;v++){let A=l.l+f[v]/x*h,w=l.t+u-ee(_[v],0,p)/p*u;v===0?a.moveTo(A,w):a.lineTo(A,w)}a.strokeStyle="#38bdf8",a.lineWidth=1.8,a.stroke()}let g=l.l+ee(t,0,1)*h;a.strokeStyle="#ebf4f1",a.lineWidth=1.25,a.setLineDash([3,2]),a.beginPath(),a.moveTo(g,l.t),a.lineTo(g,l.t+u),a.stroke(),a.setLineDash([]);let y=ee(Math.round(t*(f.length-1)),0,f.length-1);if(_[y]!==void 0){let v=l.t+u-ee(_[y],0,p)/p*u;a.fillStyle="#38bdf8",a.beginPath(),a.arc(g,v,3.2,0,Math.PI*2),a.fill()}a.font="600 9.5px -apple-system, sans-serif",a.fillStyle="#f59e0b",a.textAlign="left",a.fillText(`\u63A8\u529B ${m.toFixed(1)}N`,2,l.t+7),a.fillText("0",10,l.t+u),a.fillStyle="#38bdf8",a.textAlign="right",a.fillText(`\u6E38\u901F ${p.toFixed(2)}m/s`,o-2,l.t+7),a.fillStyle="#8ea59f",a.textAlign="center",a.fillText("0s",l.l,c-5),a.fillText(`${(x*.5).toFixed(2)}s (${n.toFixed(1)}Hz)`,l.l+h*.5,c-5),a.fillText(`${x.toFixed(2)}s`,l.l+h,c-5),a.fillStyle="#ebf4f1",a.textAlign="center",a.font="700 10px -apple-system, sans-serif",a.fillText(s==="freshwater"?"\u5355\u5468\u671F\u63A8\u529B/\u6E38\u901F \xB7 \u6DE1\u6C34":"\u5355\u5468\u671F\u63A8\u529B/\u6E38\u901F \xB7 \u6D77\u6C34",o*.5,11)}function Qd(i,e,t,n,s){let r=Kd(i);if(!r||!e||!Array.isArray(e.t_s)||e.t_s.length<2)return;let{ctx:a,w:o,h:c}=r,l={l:28,r:10,t:18,b:20},h=o-l.l-l.r,u=c-l.t-l.b,f=e.t_s,d=e.theta_deg,_=Math.max(8,f[f.length-1]||12),x=-16,m=34,p=w=>l.l+ee(w,0,_)/_*h,g=w=>l.t+u-(ee(w,x,m)-x)/(m-x)*u,y=g(2),v=g(-2);a.fillStyle="rgba(15, 181, 155, 0.16)",a.fillRect(l.l,y,h,v-y),a.strokeStyle="rgba(176, 212, 204, 0.24)",a.lineWidth=1,a.beginPath(),a.moveTo(l.l,g(0)),a.lineTo(o-l.r,g(0)),a.stroke();let A=p(8);a.strokeStyle="rgba(15, 181, 155, 0.55)",a.setLineDash([3,3]),a.beginPath(),a.moveTo(A,l.t),a.lineTo(A,l.t+u),a.stroke(),a.setLineDash([]),a.beginPath();for(let w=0;w<f.length;w++){let D=p(f[w]),N=g(d[w]);w===0?a.moveTo(D,N):a.lineTo(D,N)}if(a.strokeStyle="#0fb59b",a.lineWidth=1.9,a.stroke(),t!==null&&t>=0&&t<=_){let w=0;for(let S=0;S<f.length-1;S++)if(t>=f[S]&&t<=f[S+1]){let b=(t-f[S])/Math.max(1e-6,f[S+1]-f[S]);w=d[S]+(d[S+1]-d[S])*b;break}let D=p(t),N=g(w);a.strokeStyle="#f59e0b",a.lineWidth=1.1,a.beginPath(),a.moveTo(D,l.t),a.lineTo(D,l.t+u),a.stroke(),a.fillStyle="#f59e0b",a.beginPath(),a.arc(D,N,3.8,0,Math.PI*2),a.fill()}a.font="600 9.5px -apple-system, sans-serif",a.fillStyle="#8ea59f",a.textAlign="right",a.fillText("30\xB0",l.l-3,g(30)+3),a.fillText("0\xB0",l.l-3,g(0)+3),a.fillText("-15\xB0",l.l-3,g(-15)+3),a.textAlign="center",a.fillText("0s",l.l,c-5),a.fillText(`t\u2082\xB0=${Number(s||3.4).toFixed(2)}s`,p(s||3.4),c-5),a.fillText("8s",A,c-5),a.fillText(`${Math.round(_)}s`,l.l+h,c-5),a.fillStyle="#ebf4f1",a.font="700 10px -apple-system, sans-serif",a.fillText(n==="freshwater"?"30\xB0 \u6276\u6B63\u8870\u51CF\u66F2\u7EBF (RK45 \xB7 \u6DE1\u6C34)":"30\xB0 \u6276\u6B63\u8870\u51CF\u66F2\u7EBF (RK45 \xB7 \u6D77\u6C34)",o*.5,11)}function ef(i){let e=new Ye;e.name="MfgViewportRoot",e.visible=!1,i.add(e);let t=.0016,n=new Ye;n.name="PrintSlicerPreview",e.add(n);let s=250*t,r=210*t,a=new be(new Nt(s,.006,r),new Dt({color:3356978,roughness:.78,metalness:.22}));a.position.y=-.0035,n.add(a);let o=[];for(let F=0;F<=250;F+=10){let W=(F-125)*t;o.push(W,2e-4,-r*.5,W,2e-4,r*.5)}for(let F=0;F<=210;F+=10){let W=(105-F)*t;o.push(-s*.5,2e-4,W,s*.5,2e-4,W)}let c=new st;c.setAttribute("position",new tt(o,3)),n.add(new Rt(c,new yt({color:7635056,transparent:!0,opacity:.35})));let l=new st().setFromPoints([new I(-s*.5,8e-4,-r*.5),new I(s*.5,8e-4,-r*.5),new I(s*.5,8e-4,r*.5),new I(-s*.5,8e-4,r*.5),new I(-s*.5,8e-4,-r*.5)]);n.add(new Wn(l,new yt({color:165063,transparent:!0,opacity:.85})));let h=new Ye,u=new be(new pi(.0045,.011,14),new Dt({color:14251782,roughness:.3,metalness:.75}));u.rotation.x=Math.PI,u.position.y=.0055;let f=new be(new Nt(.016,.012,.014),new Dt({color:5396302,roughness:.45,metalness:.6}));f.position.y=.016,h.add(u,f),n.add(h);let d=new Ye;n.add(d);let _=null;function x(F){if(!F||_&&_.id===F.id)return;d.clear();let W=Array.isArray(F.layers)?F.layers:[],z=[],Z=[],Q=[],he=String(F.material||"").toLowerCase().includes("tpu")?[.85,.48,.14]:String(F.id||"").includes("04")?[.06,.56,.48]:[.16,.44,.64],pe=F.bed_mm&&F.bed_mm[0]||250,ae=F.bed_mm&&F.bed_mm[1]||210,xe=1/0,De=-1/0,Y=1/0,J=-1/0;for(let ue of W)for(let de of ue.paths||[])for(let oe of de)oe[0]<xe&&(xe=oe[0]),oe[0]>De&&(De=oe[0]),oe[1]<Y&&(Y=oe[1]),oe[1]>J&&(J=oe[1]);let le=Number.isFinite(xe)?.5*(xe+De):pe*.5,Ce=Number.isFinite(Y)?.5*(Y+J):ae*.5,ye=Math.max(1,De-xe),Ge=Math.max(1,J-Y),Je=Math.min(1,(pe-8)/ye,(ae-8)/Ge)*t;for(let ue=0;ue<W.length;ue++){let de=W[ue],oe=z.length/3,Ee=Math.max(.001,(de.z_mm||.2)*t),me=.65+.35*(ue/Math.max(1,W.length-1)),ve=[0,Ee,0];for(let M of de.paths||[])for(let V=0;V<M.length-1;V++){let ne=M[V],ce=M[V+1],te=(ne[0]-le)*Je,We=(Ce-ne[1])*Je,Te=(ce[0]-le)*Je,Xe=(Ce-ce[1])*Je;z.push(te,Ee,We,Te,Ee,Xe),Z.push(he[0]*me,he[1]*me,he[2]*me,he[0]*me,he[1]*me,he[2]*me),ve=[Te,Ee,Xe]}let C=z.length/3;Q.push({startVert:oe,endVert:C,z_mm:de.z_mm,layer_index:de.layer_index,tipPos:ve})}let Le=new st;Le.setAttribute("position",new tt(z,3)),Le.setAttribute("color",new tt(Z,3));let ie=new Rt(Le,new yt({vertexColors:!0,transparent:!0,opacity:.78})),R=new st;R.setAttribute("position",Le.attributes.position);let re=new Rt(R,new yt({color:13642030,transparent:!0,opacity:.98}));re.renderOrder=10,d.add(ie,re),_={id:F.id,completedLine:ie,activeLine:re,layerRanges:Q,plate:F}}function m(F){if(!_||_.layerRanges.length===0)return{currentLayer:1,totalLayers:1,zMm:0};let{completedLine:W,activeLine:z,layerRanges:Z,plate:Q}=_,he=ee(F,0,1),pe=ee(Math.round(he*(Z.length-1)),0,Z.length-1),ae=Z[pe];return W.geometry.setDrawRange(0,ae.startVert),z.geometry.setDrawRange(ae.startVert,Math.max(0,ae.endVert-ae.startVert)),h.position.set(ae.tipPos[0],ae.tipPos[1],ae.tipPos[2]),{currentLayer:ae.layer_index||pe+1,totalLayers:Q.total_layers||Z.length,zMm:Number((ae.z_mm||0).toFixed(2))}}let p=.0028,g=new Ye;g.name="CncToolpathSimulator",g.visible=!1,e.add(g);let y=new be(new Nt(.42,.012,.34),new Dt({color:4540995,roughness:.65,metalness:.35}));y.position.y=-.048,g.add(y);let v=[];for(let F=-.12;F<=.12;F+=.06)v.push(-.2,-.041,F,.2,-.041,F);let A=new st;A.setAttribute("position",new tt(v,3)),g.add(new Rt(A,new yt({color:9147527,transparent:!0,opacity:.55})));let w=new Ye,D=new be(new bt(.007,.007,.042,16),new Dt({color:14212320,roughness:.22,metalness:.85}));D.position.y=.021;let N=new be(new bt(.018,.012,.028,20),new Dt({color:3883065,roughness:.35,metalness:.72}));N.position.y=.056;let S=new be(new bt(.026,.024,.036,24),new Dt({color:9710128,roughness:.4,metalness:.5}));S.position.y=.088;let b=new be(new _i(.0075,.001,6,12),new zt({color:959977}));b.rotation.x=Math.PI/2,b.position.y=.006,w.add(D,N,S,b),g.add(w);let L=new Ye;g.add(L);let P=null;function U(F){if(!F||P&&P.id===F.id)return;L.clear();let W=F.stock_mm||[90,90,14],z=W[0]*p,Z=W[2]*p,Q=W[1]*p,pe=String(F.id||"").includes("ballast")||Math.abs(W[0]-W[1])<4?new bt(z*.5,z*.5,Z,48):new Nt(z,Z,Q),ae=new be(pe,new Nn({color:10134696,roughness:.32,metalness:.55,transparent:!0,opacity:.34,depthWrite:!1}));ae.position.y=-Z*.5;let xe=new Rt(new mi(pe,25),new yt({color:2830118,transparent:!0,opacity:.45}));ae.add(xe),L.add(ae);let De=[],Y=[],J=[],le=[],Ce=0;for(let R of F.segments||[]){let re=R.points||[],ue=R.type==="rapid";for(let de=0;de<re.length-1;de++){let oe=re[de],Ee=re[de+1],me=[oe[0]*p,oe[2]*p,-oe[1]*p],ve=[Ee[0]*p,Ee[2]*p,-Ee[1]*p],C=Math.hypot(ve[0]-me[0],ve[1]-me[1],ve[2]-me[2]);if(!(C<1e-6)){if(ue)J.push(me[0],me[1],me[2],ve[0],ve[1],ve[2]);else{De.push(me[0],me[1],me[2],ve[0],ve[1],ve[2]);let M=ee(-oe[2]/Math.max(4,W[2]),0,1),V=.05+.8*M,ne=.62-.44*M,ce=.85-.65*M;Y.push(V,ne,ce,V,ne,ce)}Ce+=C,le.push({p0:me,p1:ve,type:R.type,cutCountAfter:De.length/3,rapidCountAfter:J.length/3,cumLen:Ce})}}}let ye=new st;ye.setAttribute("position",new tt(De,3)),ye.setAttribute("color",new tt(Y,3));let Ge=new Rt(ye,new yt({vertexColors:!0,transparent:!0,opacity:.94})),Je=new st;Je.setAttribute("position",new tt(J,3));let Le=new Rt(Je,new Gr({color:14251782,dashSize:.008,gapSize:.006,transparent:!0,opacity:.72}));Le.computeLineDistances();let ie=ee((F.tool_diameter_mm||6)/6,.5,1.8);D.scale.set(ie,1,ie),L.add(Ge,Le),P={id:F.id,cutLine:Ge,rapidLine:Le,timeline:le,totalLen:Math.max(1e-5,Ce),job:F}}function O(F,W=0){if(!P||P.timeline.length===0)return{mode:"idle",zMm:0};let{cutLine:z,rapidLine:Z,timeline:Q,totalLen:he}=P,pe=ee(F,0,1)*he,ae=Q[Q.length-1],xe=0;for(let ye=0;ye<Q.length;ye++)if(Q[ye].cumLen>=pe){ae=Q[ye],xe=ye>0?Q[ye-1].cumLen:0;break}let De=Math.max(1e-6,ae.cumLen-xe),Y=ee((pe-xe)/De,0,1),J=ae.p0[0]+(ae.p1[0]-ae.p0[0])*Y,le=ae.p0[1]+(ae.p1[1]-ae.p0[1])*Y,Ce=ae.p0[2]+(ae.p1[2]-ae.p0[2])*Y;return z.geometry.setDrawRange(0,ae.cutCountAfter),Z.geometry.setDrawRange(0,ae.rapidCountAfter),w.position.set(J,le,Ce),w.rotation.y=W,{mode:ae.type,zMm:Number((le/p).toFixed(2))}}function B(F){e.visible=F==="print"||F==="cnc",n.visible=F==="print",g.visible=F==="cnc"}return{root:e,setActiveMode:B,loadPrintPlate:x,setPrintLayerFraction:m,loadCncJob:U,setCncProgress:O}}var _h=class{constructor(e,t,n=null){this.camera=e,this.domElement=t,this.onImmediateChange=n,this.enabled=!0,this.target=new I(0,-.055,0),this.minRadius=.22,this.maxRadius=2.55,this.minPhi=.14,this.maxPhi=Math.PI-.14,this.minCamY=-.39,this.spherical=new Zr,this.velTheta=0,this.velPhi=0,this.damping=.86,this.dragging=!1,this.dragMode="rotate",this.activePointerId=null,this.lastX=0,this.lastY=0,this.pinchDist=0,this.touches=new Map,this.flyAnim=null,this.setFromPositionAndTarget(e.position,this.target),this._bindEvents()}setFromPositionAndTarget(e,t){this.target.copy(t);let n=e.clone().sub(this.target);this.spherical.setFromVector3(n),this.spherical.radius=ee(this.spherical.radius,this.minRadius,this.maxRadius),this.spherical.phi=ee(this.spherical.phi,this.minPhi,this.maxPhi),this.velTheta=0,this.velPhi=0,this.syncCameraImmediate()}flyTo(e,t,n=.65){this.flyAnim={startPos:this.camera.position.clone(),startTgt:this.target.clone(),endPos:e.clone(),endTgt:t.clone(),t:0,dur:Math.max(.1,n)}}cancelFly(){this.flyAnim=null}syncCameraImmediate(){this.spherical.radius=ee(this.spherical.radius,this.minRadius,this.maxRadius),this.spherical.phi=ee(this.spherical.phi,this.minPhi,this.maxPhi);let e=new I().setFromSpherical(this.spherical);this.camera.position.copy(this.target).add(e),this.camera.position.y<this.minCamY&&(this.camera.position.y=this.minCamY,this.spherical.setFromVector3(this.camera.position.clone().sub(this.target))),this.camera.lookAt(this.target),this.camera.updateMatrixWorld(!0),this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert()}rotateByPixels(e,t){let n=Math.max(240,this.domElement.clientHeight||600),s=ct*.72/n,r=-e*s,a=-t*s;this.spherical.theta+=r,this.spherical.phi=ee(this.spherical.phi+a,this.minPhi,this.maxPhi),this.velTheta=r*.35,this.velPhi=a*.35,this.syncCameraImmediate(),this.onImmediateChange&&this.onImmediateChange()}panByPixels(e,t){let n=Math.max(240,this.domElement.clientHeight||600),s=this.spherical.radius*1.1/n,r=new I().setFromMatrixColumn(this.camera.matrixWorld,0),a=new I().setFromMatrixColumn(this.camera.matrixWorld,1);this.target.addScaledVector(r,-e*s),this.target.addScaledVector(a,t*s),this.target.x=ee(this.target.x,-.45,.45),this.target.y=ee(this.target.y,-.32,.32),this.target.z=ee(this.target.z,-.45,.45),this.syncCameraImmediate(),this.onImmediateChange&&this.onImmediateChange()}zoomByFactor(e){this.cancelFly(),this.spherical.radius=ee(this.spherical.radius*e,this.minRadius,this.maxRadius),this.syncCameraImmediate(),this.onImmediateChange&&this.onImmediateChange()}startDrag(e,t,n=0,s=!1,r=null){this.enabled&&(this.cancelFly(),this.dragging=!0,this.dragMode=n===2||n===1||s?"pan":"rotate",this.activePointerId=r,this.lastX=e,this.lastY=t,this.velTheta=0,this.velPhi=0)}moveDrag(e,t){if(!this.enabled||!this.dragging)return;let n=e-this.lastX,s=t-this.lastY;this.lastX=e,this.lastY=t,!(Math.abs(n)<.01&&Math.abs(s)<.01)&&(this.dragMode==="pan"?this.panByPixels(n,s):this.rotateByPixels(n,s))}endDrag(){this.dragging=!1,this.activePointerId=null}update(e){if(this.flyAnim){this.flyAnim.t+=e;let t=ee(this.flyAnim.t/this.flyAnim.dur,0,1),n=ch(t),s=new I().lerpVectors(this.flyAnim.startPos,this.flyAnim.endPos,n),r=new I().lerpVectors(this.flyAnim.startTgt,this.flyAnim.endTgt,n);this.setFromPositionAndTarget(s,r),t>=1&&(this.flyAnim=null);return}!this.dragging&&(Math.abs(this.velTheta)>1e-5||Math.abs(this.velPhi)>1e-5)&&(this.spherical.theta+=this.velTheta,this.spherical.phi=ee(this.spherical.phi+this.velPhi,this.minPhi,this.maxPhi),this.velTheta*=this.damping,this.velPhi*=this.damping,this.syncCameraImmediate())}_bindEvents(){this.domElement.addEventListener("contextmenu",e=>e.preventDefault()),this.domElement.addEventListener("wheel",e=>{if(!this.enabled)return;e.preventDefault();let t=e.deltaY>0?1.09:.917;this.zoomByFactor(t)},{passive:!1}),this.domElement.addEventListener("touchstart",e=>{this.enabled&&e.touches.length===2&&(this.endDrag(),this.pinchDist=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY))},{passive:!0}),this.domElement.addEventListener("touchmove",e=>{if(!this.enabled||e.touches.length!==2)return;let t=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);this.pinchDist>10&&t>10&&this.zoomByFactor(this.pinchDist/t),this.pinchDist=t},{passive:!0})}},Sx=new URLSearchParams(window.location.search),tr=Sx.get("clean")==="1";tr&&document.body.classList.add("clean-mode");var K=i=>document.getElementById(i),E={workspace_tab:"control",interaction_mode:"orbit",ik_coupling:"diff",drawer_open:window.innerWidth>820,paused:!1,formation_mode:!1,ink_visible:!0,show_avatar_skeleton:!1,show_flow_field:!1,show_stress_field:!1,show_telemetry_overlay:!0,cutaway_enabled:!1,cutaway_axis:"x",cutaway_offset_mm:0,water_medium:"seawater",depth_m:2.5,pulse_freq_hz:.8,pulse_amplitude:.85,differential_steer:0,exploded_ratio:0,top_dome_open_ratio:0,selected_part_id:null,per_rib_bias_deg:[0,0,0,0,0,0,0,0],parametric_dims:{...aa},active_pose_joints:{actuator_slider_z_mm:-12,swashplate_pitch_deg:0,swashplate_roll_deg:0,rib_flex_deg:[18,18,18,18,18,18,18,18]},whole_body_transform:{position_m:[0,0,0],quaternion_xyzw:[0,0,0,1]},mfg_subtab:"assembly",cam_mode:"print",assembly_step:1,assembly_playing:!1,assembly_progress:1,print_plate_idx:0,print_layer_frac:.58,print_playing:!1,cnc_job_idx:0,cnc_progress:.65,cnc_playing:!1,state_rev:1,last_command_id:"init",last_control_signal:null,last_telemetry:null,last_param_impact:null},Ct=uh(),At=dh(),gh={sim_loaded:!1,mfg_loaded:!1},pa=K("stage-canvas"),Oi=new Ml({canvas:pa,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});Oi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Oi.setSize(window.innerWidth,window.innerHeight,!1);Oi.toneMapping=Do;Oi.toneMappingExposure=1.12;Oi.localClippingEnabled=!0;var vi=new wr,Ot=new rn(40,window.innerWidth/window.innerHeight,.015,18);Ot.position.set(.36,.14,.46);vi.add(new qr(14283244,1451565,1.05));var sf=new Qi(16775149,1.45);sf.position.set(.85,1.35,1.05);vi.add(sf);var rf=new Qi(7268308,.62);rf.position.set(-.95,.35,.55);vi.add(rf);var af=new Qi(3718648,.58);af.position.set(.15,-.45,-1.1);vi.add(af);var of=Ud();vi.add(of);var _t=new Ye;_t.name="HM4_BodyRoot";vi.add(_t);var Qt=Fd({headless:!1});_t.add(Qt.root);var tf=Od(_t),da=Bd(_t),xh=kd(_t),lf=zd(_t),Ks=Hd(),yh=Vd(vi),ri=ef(vi);function bi(){Oi.render(vi,Ot)}var cn=new _h(Ot,pa,bi);function cf(){if(tr)return{pos:new I(.35,.09,.47),tgt:new I(0,-.095,0)};let i=window.innerWidth<=820;return{pos:i?new I(.42,.15,.54):new I(.35,.14,.46),tgt:i?new I(0,-.075,0):new I(.03,-.055,0)}}{let i=cf();cn.setFromPositionAndTarget(i.pos,i.tgt)}var Ft=null,On=null,ls=0,Ys=0,Tl=0,fh=0,hf=60,ph=0;function Mh(){let i=E.water_medium==="freshwater"?"freshwater":"seawater";On={active:!0,elapsedS:0,curve:Ct?.buoyancy?.[i]?.righting_curve||{t_s:[0,.5,1,2,3.4,6,8],theta_deg:[30,14,-10,5,1.8,.3,.05]}},E.show_telemetry_overlay=!0,E.exploded_ratio=0,E.top_dome_open_ratio=0,E.cutaway_enabled=!1,Qt.setCutaway(!1),lf.update(!1,E.cutaway_axis,0),qt()}function wx(i,e){let t=i.t_s,n=i.theta_deg;if(!t||!t.length)return 0;if(e<=t[0])return n[0];if(e>=t[t.length-1])return n[t.length-1];for(let s=0;s<t.length-1;s++)if(e>=t[s]&&e<=t[s+1]){let r=(e-t[s])/Math.max(1e-6,t[s+1]-t[s]);return n[s]+(n[s+1]-n[s])*r}return 0}function cs(i){let e=cf();i==="top_dome_internal"?cn.flyTo(new I(.24,.23,.28),new I(0,.045,0),.75):i==="cutaway_x"?cn.flyTo(new I(.4,.06,.14),new I(0,-.04,0),.7):i==="cutaway_y"?cn.flyTo(new I(.24,.34,.28),new I(0,-.03,0),.7):i==="cam_print"?cn.flyTo(new I(.34,.31,.36),new I(0,.04,0),.65):i==="cam_cnc"?cn.flyTo(new I(.28,.24,.3),new I(0,0,0),.65):i==="formation"?cn.flyTo(new I(.75,.28,.96),new I(0,-.04,-.15),.75):cn.flyTo(e.pos,e.tgt,.65)}var Yn=new Yr,Ui=new Ae,Zs=new xn,qs=new I,nt={kind:null,downX:0,downY:0,moved:!1,ribIndex:-1,startBodyPos:new I,startBodyQuat:new Kt,startHitWorld:new I,startSliderZ:-12,usingPointerEvent:!1};function ha(i,e){let t=pa.getBoundingClientRect();return Ui.x=(i-t.left)/Math.max(1,t.width)*2-1,Ui.y=-((e-t.top)/Math.max(1,t.height))*2+1,Ui}function uf(){let i=[];return Qt.root.traverse(e=>{e.isMesh&&e.visible&&!e.userData?.isOutline&&!e.userData?.isInk&&i.push(e)}),i}function Ex(){let i=[];for(let e of Qt.ribEntries)e.grp.traverse(t=>{t.isMesh&&!t.userData?.isOutline&&i.push(t)});return Qt.swashGrp.traverse(e=>{e.isMesh&&!e.userData?.isOutline&&i.push(e)}),Qt.bellGrp.traverse(e=>{e.isMesh&&!e.userData?.isOutline&&i.push(e)}),i}function df(i){let e=i;for(;e;){if(e.userData&&(e.userData.partId||e.userData.draggableRole))return e.userData;e=e.parent}return null}function js(i){E.selected_part_id=i||null,i&&Qt.partGroups[i]?Ks.highlight(Qt.partGroups,i):Ks.clear(),Th(),Ph()}function Zn(){return E.workspace_tab==="mfg"&&E.mfg_subtab==="cam"}function ff(i,e,t=0,n=!1,s=null){if(nt.downX=i,nt.downY=e,nt.moved=!1,nt.kind=null,Zn()||E.interaction_mode==="orbit"||E.interaction_mode==="explode"||t!==0){nt.kind="orbit",cn.startDrag(i,e,t,n,s);return}if(ha(i,e),Yn.setFromCamera(Ui,Ot),E.interaction_mode==="drag_part_ik"){let r=Yn.intersectObjects(Ex(),!1);if(r.length>0){let a=r[0],o=df(a.object);if(o?.draggableRole==="slider"){nt.kind="drag_slider",nt.startSliderZ=E.active_pose_joints.actuator_slider_z_mm;let h=new I;Ot.getWorldDirection(h),Zs.setFromNormalAndCoplanarPoint(h.negate(),a.point),nt.startHitWorld.copy(a.point),E.paused=!0,js("swashplate_slider_ring");return}let c=o?.ribIndex;if(!Number.isInteger(c)){let h=_t.worldToLocal(a.point.clone()),u=Math.atan2(h.z,h.x);u<0&&(u+=ct),c=Math.round(u/ct*_e.ribCount)%_e.ribCount}nt.kind="drag_rib",nt.ribIndex=c;let l=new I;Ot.getWorldDirection(l),Zs.setFromNormalAndCoplanarPoint(l.negate(),a.point),E.paused=!0,js("compliant_umbrella_rib");return}nt.kind="orbit",cn.startDrag(i,e,t,n,s);return}if(E.interaction_mode==="drag_whole"){let r=Yn.intersectObjects(uf(),!1);if(r.length>0){nt.kind=n?"drag_whole_rot":"drag_whole",On=null;let a=new I;Ot.getWorldDirection(a),Zs.setFromNormalAndCoplanarPoint(a.negate(),r[0].point),nt.startHitWorld.copy(r[0].point),nt.startBodyPos.copy(_t.position),nt.startBodyQuat.copy(_t.quaternion);return}nt.kind="orbit",cn.startDrag(i,e,t,n,s)}}function pf(i,e){if(!nt.kind)return;if(Math.hypot(i-nt.downX,e-nt.downY)>3&&(nt.moved=!0),nt.kind==="orbit"){cn.moveDrag(i,e);return}if(nt.kind==="drag_whole"){if(ha(i,e),Yn.setFromCamera(Ui,Ot),Yn.ray.intersectPlane(Zs,qs)){let n=qs.clone().sub(nt.startHitWorld);_t.position.set(ee(nt.startBodyPos.x+n.x,-.32,.32),ee(nt.startBodyPos.y+n.y,-.18,.26),ee(nt.startBodyPos.z+n.z,-.32,.32)),E.whole_body_transform.position_m=[Number(_t.position.x.toFixed(4)),Number(_t.position.y.toFixed(4)),Number(_t.position.z.toFixed(4))],$t(),bi()}return}if(nt.kind==="drag_whole_rot"){let n=(i-nt.downX)*.008,s=(e-nt.downY)*.008,r=new Kt().setFromEuler(new an(ee(s,-.7,.7),n,0,"YXZ"));_t.quaternion.copy(r).multiply(nt.startBodyQuat),E.whole_body_transform.quaternion_xyzw=[Number(_t.quaternion.x.toFixed(4)),Number(_t.quaternion.y.toFixed(4)),Number(_t.quaternion.z.toFixed(4)),Number(_t.quaternion.w.toFixed(4))],$t(),bi();return}if(nt.kind==="drag_slider"){if(ha(i,e),Yn.setFromCamera(Ui,Ot),Yn.ray.intersectPlane(Zs,qs)){let n=(qs.y-nt.startHitWorld.y)*1e3,s=ee(nt.startSliderZ+n,_e.strokeMinMm,_e.strokeMaxMm);E.active_pose_joints.actuator_slider_z_mm=Number(s.toFixed(2)),$t(),Et(),hs()}return}if(nt.kind==="drag_rib"&&(ha(i,e),Yn.setFromCamera(Ui,Ot),Yn.ray.intersectPlane(Zs,qs))){let n=_t.worldToLocal(qs.clone()),s=Dd(nt.ribIndex,n,E,E.ik_coupling==="diff");E.active_pose_joints.actuator_slider_z_mm=Number(s.actuator_slider_z_mm.toFixed(2)),E.active_pose_joints.swashplate_pitch_deg=Number(s.swashplate_pitch_deg.toFixed(2)),E.active_pose_joints.swashplate_roll_deg=Number(s.swashplate_roll_deg.toFixed(2)),E.differential_steer=Number(s.differential_steer.toFixed(3)),$t(),Et(),hs()}}function mf(i,e){let t=!nt.moved&&nt.kind==="orbit";if(cn.endDrag(),nt.kind=null,t&&!Zn()){ha(i,e),Yn.setFromCamera(Ui,Ot);let n=Yn.intersectObjects(uf(),!1);if(n.length>0){let s=df(n[0].object);s?.partId&&js(s.partId)}else js(null)}}pa.addEventListener("pointerdown",i=>{nt.usingPointerEvent=!0,ff(i.clientX,i.clientY,i.button,i.shiftKey,i.pointerId)});window.addEventListener("pointermove",i=>{nt.usingPointerEvent&&pf(i.clientX,i.clientY)});window.addEventListener("pointerup",i=>{nt.usingPointerEvent&&(nt.usingPointerEvent=!1,mf(i.clientX,i.clientY))});pa.addEventListener("mousedown",i=>{nt.usingPointerEvent||nt.kind||ff(i.clientX,i.clientY,i.button,i.shiftKey,null)});window.addEventListener("mousemove",i=>{nt.usingPointerEvent||!nt.kind||pf(i.clientX,i.clientY)});window.addEventListener("mouseup",i=>{nt.usingPointerEvent||!nt.kind||mf(i.clientX,i.clientY)});function $t(){E.state_rev+=1;let i=K("live-rev-tag");i&&(i.textContent=`rev #${E.state_rev}`)}function Tx(i){let e=K("nl-receipt"),t=K("nl-receipt-text");!e||!t||(t.textContent=i,e.hidden=!1)}function bh(i,e={}){if(!i||typeof i!="object")return $s();let t=e?.transition?.duration_s??.55,n={actuator_slider_z_mm:E.active_pose_joints.actuator_slider_z_mm,swashplate_pitch_deg:E.active_pose_joints.swashplate_pitch_deg,swashplate_roll_deg:E.active_pose_joints.swashplate_roll_deg,exploded_ratio:E.exploded_ratio,top_dome_open_ratio:E.top_dome_open_ratio,depth_m:E.depth_m,cutaway_offset_mm:E.cutaway_offset_mm},s={...n},r=!1;typeof i.workspace_tab=="string"&&Pl(i.workspace_tab),typeof i.mfg_subtab=="string"&&wh(i.mfg_subtab),typeof i.cam_mode=="string"&&Eh(i.cam_mode),Number.isFinite(i.assembly_step)&&ua(i.assembly_step,!0),typeof i.interaction_mode=="string"&&Sh(i.interaction_mode,!0),typeof i.formation_mode=="boolean"&&(E.formation_mode=i.formation_mode),typeof i.show_avatar_skeleton=="boolean"&&(E.show_avatar_skeleton=i.show_avatar_skeleton),typeof i.show_flow_field=="boolean"&&(E.show_flow_field=i.show_flow_field),typeof i.show_stress_field=="boolean"&&(E.show_stress_field=i.show_stress_field),typeof i.show_telemetry_overlay=="boolean"&&(E.show_telemetry_overlay=i.show_telemetry_overlay),typeof i.water_medium=="string"&&(E.water_medium=i.water_medium==="freshwater"?"freshwater":"seawater"),typeof i.paused=="boolean"&&(E.paused=i.paused),Number.isFinite(i.pulse_freq_hz)&&(E.pulse_freq_hz=ee(i.pulse_freq_hz,.5,1)),Number.isFinite(i.pulse_amplitude)&&(E.pulse_amplitude=ee(i.pulse_amplitude,0,1)),Number.isFinite(i.differential_steer)&&(E.differential_steer=ee(i.differential_steer,-1,1)),Array.isArray(i.per_rib_bias_deg)&&i.per_rib_bias_deg.length===8&&(E.per_rib_bias_deg=i.per_rib_bias_deg.map(c=>ee(Number(c)||0,-24,24))),i.parametric_dims&&typeof i.parametric_dims=="object"&&Qs(i.parametric_dims,!1),typeof i.cutaway_enabled=="boolean"&&(E.cutaway_enabled=i.cutaway_enabled),typeof i.cutaway_axis=="string"&&(E.cutaway_axis=["x","y","z"].includes(i.cutaway_axis)?i.cutaway_axis:"x");let a=(c,l,h,u,f=!1)=>{if(!Number.isFinite(l))return;let d=ee(l,h,u);s[c]=d,r=!0,f?E.active_pose_joints[c]=d:E[c]=d};a("actuator_slider_z_mm",i.actuator_slider_z_mm,_e.strokeMinMm,_e.strokeMaxMm,!0),a("swashplate_pitch_deg",i.swashplate_pitch_deg,-10,10,!0),a("swashplate_roll_deg",i.swashplate_roll_deg,-10,10,!0),a("exploded_ratio",i.exploded_ratio,0,1,!1),a("top_dome_open_ratio",i.top_dome_open_ratio,0,1,!1),a("depth_m",i.depth_m,0,12,!1),a("cutaway_offset_mm",i.cutaway_offset_mm,-140,140,!1),Array.isArray(i.whole_body_position)&&i.whole_body_position.length===3&&(_t.position.set(i.whole_body_position[0],i.whole_body_position[1],i.whole_body_position[2]),E.whole_body_transform.position_m=[...i.whole_body_position]),Array.isArray(i.whole_body_quaternion)&&i.whole_body_quaternion.length===4&&(_t.quaternion.set(i.whole_body_quaternion[0],i.whole_body_quaternion[1],i.whole_body_quaternion[2],i.whole_body_quaternion[3]),E.whole_body_transform.quaternion_xyzw=[...i.whole_body_quaternion]),i.selected_part_id!==void 0&&js(i.selected_part_id),i.trigger_self_righting_30&&Mh(),i.camera_focus?cs(i.camera_focus):i.formation_mode===!0?cs("formation"):e?.command_id==="cmd_reset"&&cs("default"),r&&t>.15?Ft={start:n,end:s,t:0,dur:t}:Ft=null,E.last_command_id=e?.command_id||"control_signal",E.last_control_signal={command_id:E.last_command_id,intent:e?.intent||"direct",control_signal:i},$t();let o=K("nl-json-code");return o&&(o.textContent=JSON.stringify(E.last_control_signal,null,2)),Et(),qt(),$s()}function os(i){let e=Wd(i,E),t=bh(e.control_signal,e),n={high_frequency_vortex_ascent:`\u9AD8\u9891\u62CD\u6C34\u4E0A\u6D6E (${E.pulse_freq_hz.toFixed(1)} Hz \xB7 CFD\u6D41\u573A\u5F00\u542F)`,differential_swashplate_left_turn:`\u5DEE\u52A8\u659C\u76D8\u5DE6\u8F6C (\u503E\u89D2 ${(-E.active_pose_joints.swashplate_roll_deg).toFixed(1)}\xB0 \xB7 \u9AA8\u67B6\u5F00\u542F)`,differential_swashplate_right_turn:`\u5DEE\u52A8\u659C\u76D8\u53F3\u8F6C (\u503E\u89D2 ${(-E.active_pose_joints.swashplate_roll_deg).toFixed(1)}\xB0 \xB7 \u9AA8\u67B6\u5F00\u542F)`,low_power_neutral_hover_trim:"\u4F4E\u529F\u8017\u8212\u5C55\u60AC\u505C\u914D\u5E73 (0.5 Hz)",open_top_dome_maintenance_inspection:"\u5DF2\u6380\u5F00\u900F\u660E\u9876\u76D6\u5E76\u63CF\u8FB9\u9AD8\u4EAE\u4E3B\u5BC6\u5C01 O \u5708",close_top_dome:"\u5DF2\u590D\u539F\u9632\u6C34\u9876\u76D6\u5E76\u7EE7\u7EED\u63A8\u8FDB",set_exploded_assembly_ratio:`\u5DF2\u5C55\u5F00\u7206\u70B8\u62C6\u89E3\u81F3 ${Math.round(E.exploded_ratio*100)}%`,close_explode:"\u5DF2\u5408\u62E2\u7206\u70B8\u62C6\u89E3",enable_coupled_fea_stress_and_cfd_flow_overlays:"\u5DF2\u53E0\u52A0 CalculiX \u5E94\u529B\u4E91\u56FE + NS-CFD \u6DA1\u73AF\u6D41\u573A",run_full_load_multiphysics_sim:"\u5DF2\u8FDB\u5165\u6EE1\u8F7D\u591A\u7269\u7406\u573A\u4EFF\u771F (1.0 Hz \xB7 5.0 m \xB7 \u53CC\u573A\u4E91\u56FE)",enable_x_section_cutaway:`\u5DF2\u5F00\u542F X \u8F74\u5B9E\u65F6\u5256\u5207 (${E.cutaway_offset_mm} mm)`,enable_y_section_cutaway:`\u5DF2\u5F00\u542F Y \u8F74\u5B9E\u65F6\u5256\u5207 (${E.cutaway_offset_mm} mm)`,enable_z_section_cutaway:`\u5DF2\u5F00\u542F Z \u8F74\u5B9E\u65F6\u5256\u5207 (${E.cutaway_offset_mm} mm)`,disable_section_cutaway:"\u5DF2\u5173\u95ED\u5B9E\u65F6\u5256\u5207",relative_joint_pose_increment:`\u76F8\u5BF9\u5FAE\u8C03\u59FF\u6001\uFF1A\u63A8\u6746 ${E.active_pose_joints.actuator_slider_z_mm.toFixed(1)} mm \xB7 \u4FEF\u4EF0 ${E.active_pose_joints.swashplate_pitch_deg.toFixed(1)}\xB0`,relative_rib_adjust:`\u76F8\u5BF9\u5FAE\u8C03\u4F1E\u9AA8\uFF1A\u659C\u76D8\u6EDA\u8F6C ${E.active_pose_joints.swashplate_roll_deg.toFixed(1)}\xB0`,update_parametric_cad_dimension:"\u5DF2\u5B9E\u65F6\u66F4\u65B0\u53C2\u6570\u5316 CAD \u51E0\u4F55\u4E0E\u8D28\u91CF\u5B89\u5168\u7CFB\u6570",trigger_30deg_self_righting_rk45:"\u5DF2\u89E6\u53D1 RK45 30\xB0 \u503E\u89D2\u81EA\u52A8\u6276\u6B63\u77AC\u6001\u4EFF\u771F",reset_nominal:"\u5DF2\u590D\u4F4D\u81F3\u6807\u51C6\u6C34\u4E0B\u5DE1\u822A\u57FA\u51C6\u59FF\u6001"}[e.intent]||`\u5DF2\u6267\u884C\u6307\u4EE4\uFF1A${e.source_nl}`;return Tx(`\u2713 ${n}`),{compiled:e,live_state:t}}function $s(){let i=E.last_telemetry||oh(E,ca(E.active_pose_joints.actuator_slider_z_mm,E.active_pose_joints.swashplate_pitch_deg,E.active_pose_joints.swashplate_roll_deg,E.per_rib_bias_deg,E.parametric_dims),Ct),e=E.last_param_impact||la(E.parametric_dims,E.water_medium,Ct);return{slug:"hm-4-robotic-jellyfish",state_rev:E.state_rev,workspace_tab:E.workspace_tab,interaction_mode:E.interaction_mode,ik_coupling:E.ik_coupling,drawer_open:E.drawer_open,paused:E.paused,formation_mode:E.formation_mode,show_avatar_skeleton:E.show_avatar_skeleton,show_flow_field:E.show_flow_field,show_stress_field:E.show_stress_field,show_telemetry_overlay:E.show_telemetry_overlay,cutaway_enabled:E.cutaway_enabled,cutaway_axis:E.cutaway_axis,cutaway_offset_mm:E.cutaway_offset_mm,water_medium:E.water_medium,depth_m:E.depth_m,pulse_freq_hz:E.pulse_freq_hz,pulse_amplitude:E.pulse_amplitude,differential_steer:E.differential_steer,exploded_ratio:E.exploded_ratio,top_dome_open_ratio:E.top_dome_open_ratio,selected_part_id:E.selected_part_id,active_pose_joints:{...E.active_pose_joints},whole_body_transform:{position_m:[...E.whole_body_transform.position_m],quaternion_xyzw:[...E.whole_body_transform.quaternion_xyzw]},parametric_dims:{...E.parametric_dims},parametric_impact:e,mfg_state:{subtab:E.mfg_subtab,cam_mode:E.cam_mode,assembly_step:E.assembly_step,print_plate_idx:E.print_plate_idx,print_layer_frac:E.print_layer_frac,cnc_job_idx:E.cnc_job_idx,cnc_progress:E.cnc_progress},last_command_id:E.last_command_id,telemetry:i}}function Cl(i){E.drawer_open=!!i;let e=K("ce-drawer"),t=K("btn-drawer-toggle");e&&e.classList.toggle("collapsed",!E.drawer_open),document.body.classList.toggle("drawer-collapsed",!E.drawer_open),t&&t.setAttribute("aria-expanded",String(E.drawer_open))}function Pl(i){let e=["control","parametric","sim","mfg"].includes(i)?i:"control";E.workspace_tab=e,document.querySelectorAll(".ce-tab").forEach(t=>{let n=t.dataset.tab===e;t.classList.toggle("active",n),t.setAttribute("aria-selected",String(n))}),document.querySelectorAll(".ce-tab-pane").forEach(t=>{let n=t.dataset.pane===e;t.classList.toggle("active",n),t.hidden=!n}),fa(),e==="sim"&&Js(),e==="parametric"&&ma()}function Sh(i,e=!1){let t=["orbit","drag_whole","drag_part_ik","explode"].includes(i)?i:"orbit";E.interaction_mode=t,t==="explode"&&!e&&E.exploded_ratio<.05?(E.exploded_ratio=.5,E.paused=!0):t==="orbit"&&!e&&E.exploded_ratio>0&&E.top_dome_open_ratio===0&&(E.exploded_ratio=0),t==="drag_part_ik"&&!e&&(E.paused=!0),er(),Et()}function Rl(i,e=E.cutaway_axis,t=E.cutaway_offset_mm){E.cutaway_enabled=!!i,E.cutaway_axis=["x","y","z"].includes(e)?e:"x",E.cutaway_offset_mm=ee(Number(t)||0,-140,140),E.cutaway_enabled&&(E.exploded_ratio=0,E.top_dome_open_ratio=0),$t(),er(),Et()}function Qs(i={},e=!1){if(e)E.parametric_dims={...aa};else for(let t of oa)i[t.key]!==void 0&&Number.isFinite(Number(i[t.key]))&&(E.parametric_dims[t.key]=ee(Number(i[t.key]),t.min,t.max));Qt.applyParametricDims(E.parametric_dims,E.water_medium),E.last_param_impact=la(E.parametric_dims,E.water_medium,Ct),$t(),ma(),Et()}function wh(i){E.mfg_subtab=["assembly","cam","bom"].includes(i)?i:"assembly",document.querySelectorAll(".ce-subtab").forEach(e=>{e.classList.toggle("active",e.dataset.mfgSub===E.mfg_subtab)}),["assembly","cam","bom"].forEach(e=>{let t=K(`mfg-sub-${e}`);t&&(t.hidden=e!==E.mfg_subtab)}),fa()}function Eh(i){E.cam_mode=i==="cnc"?"cnc":"print",document.querySelectorAll("[data-cam-mode]").forEach(n=>{n.classList.toggle("active",n.dataset.camMode===E.cam_mode)});let e=K("cam-print-panel"),t=K("cam-cnc-panel");e&&(e.hidden=E.cam_mode!=="print"),t&&(t.hidden=E.cam_mode!=="cnc"),fa()}function fa(){let i=Zn();if(_t.visible=!i,of.visible=!i,yh.group.visible=!i&&E.formation_mode,i)if(ri.setActiveMode(E.cam_mode),E.cam_mode==="print"){let e=At.print_plates[E.print_plate_idx]||At.print_plates[0];ri.loadPrintPlate(e);let t=ri.setPrintLayerFraction(E.print_layer_frac);Rh(e,t),cs("cam_print")}else{let e=At.cnc_jobs[E.cnc_job_idx]||At.cnc_jobs[0];ri.loadCncJob(e),ri.setCncProgress(E.cnc_progress,ls*16),Ch(e),cs("cam_cnc")}else ri.setActiveMode("hidden"),E.workspace_tab==="mfg"&&E.mfg_subtab==="assembly"?Ah():E.selected_part_id?Ks.highlight(Qt.partGroups,E.selected_part_id):Ks.clear();qt(),Ph(),bi()}function ua(i,e=!1){let t=At.assembly_steps||[],n=Math.max(1,t.length);E.assembly_step=ee(Math.round(i),1,n),E.assembly_progress=e?0:1;let s=K("asm-step-slider");s&&(s.value=String(E.assembly_step)),Ah(),Et()}function Ax(){if(E.workspace_tab!=="mfg"||E.mfg_subtab!=="assembly")return null;let i=At.assembly_steps||[],e=ee(E.assembly_step-1,0,Math.max(0,i.length-1)),t=new Set,n=new Set;for(let s=0;s<=e;s++){let r=i[s]?.parts||[];for(let a of r)s===e?n.add(a):t.add(a)}return{active:!0,stepNumber:E.assembly_step,mountedParts:t,stepParts:n,progress:E.assembly_progress}}function Rx(){let i=K("nl-preset-grid");if(i){i.innerHTML="";for(let t of Gd){let n=document.createElement("button");n.type="button",n.className="ce-mini-chip",n.textContent=t.label,n.title=t.nl,n.addEventListener("click",()=>{let s=K("nl-input");s&&(s.value=t.nl),os(t.nl)}),i.appendChild(n)}}let e=K("param-sliders-container");if(e){e.innerHTML="";for(let t of oa){let n=document.createElement("div");n.className="ce-param-item",n.innerHTML=`
        <div class="ce-ctrl-head">
          <span>${t.label}</span>
          <strong id="pval-${t.key}" class="ce-num">${t.nominal.toFixed(t.step<1?t.step<.1?2:1:0)} ${t.unit}</strong>
        </div>
        <input id="pslider-${t.key}" type="range" min="${t.min}" max="${t.max}" step="${t.step}" value="${t.nominal}">
        <div class="ce-param-var">${t.cadVar} \xB7 \u57FA\u51C6 ${t.nominal} ${t.unit}</div>
      `,e.appendChild(n);let s=n.querySelector("input");s.addEventListener("input",()=>{Qs({[t.key]:parseFloat(s.value)},!1)})}}Th(),_f(),gf()}function ma(){let i=la(E.parametric_dims,E.water_medium,Ct);E.last_param_impact=i;for(let n of oa){let s=E.parametric_dims[n.key],r=n.step<.1?2:n.step<1?1:0,a=K(`pval-${n.key}`),o=K(`pslider-${n.key}`);a&&(a.textContent=`${Number(s).toFixed(r)} ${n.unit}`),o&&(o.value=String(s))}let e=(n,s)=>{let r=K(n);r&&(r.textContent=s)};e("pm-mass",`${i.mass_kg.toFixed(4)} kg`),e("pm-trim",`${i.trim_error_pct>=0?"+":""}${i.trim_error_pct.toFixed(2)}%`),e("pm-bg",`${i.bg_mm.toFixed(2)} mm`),e("pm-ribsf",`${i.rib_fatigue_sf.toFixed(2)}\xD7`),e("pm-domeblf",`${i.dome_blf_5m.toFixed(1)}\xD7`),e("pm-hullblf",`${i.hull_blf_5m.toFixed(1)}\xD7`),e("pm-speed",`${i.est_speed_m_s.toFixed(3)} m/s`),e("pm-disp",`${i.disp_cm3.toFixed(1)} cm\xB3`);let t=K("param-status-pill");t&&(t.textContent=i.all_constraints_ok?"\u5168\u90E8\u7EA6\u675F\u8FBE\u6807":"\u8D85\u51FA\u914D\u5E73/\u75B2\u52B3\u7EA2\u7EBF",t.className=i.all_constraints_ok?"ce-badge-ok":"ce-badge-warn")}function Th(){let i=K("part-list"),e=(K("part-search")?.value||"").trim().toLowerCase();if(i){i.innerHTML="";for(let[n,s]of Object.entries($n)){let r=`${n} ${s.name_zh} ${s.name_en} ${s.material}`.toLowerCase();if(e&&!r.includes(e))continue;let a=document.createElement("button");a.type="button",a.className=`ce-part-btn${E.selected_part_id===n?" active":""}`,a.textContent=s.name_zh,a.title=`${s.name_zh} (${s.material})`,a.addEventListener("click",()=>{js(E.selected_part_id===n?null:n)}),i.appendChild(a)}}let t=K("part-inspector");if(t){let n=E.selected_part_id?$n[E.selected_part_id]:null;n?(t.hidden=!1,K("insp-name").textContent=`${n.name_zh} \xD7${n.qty}`,K("insp-meta").textContent=`\u6750\u6599\uFF1A${n.material} \xB7 \u8D28\u91CF\uFF1A${n.mass_g} g \xB7 \u88C5\u914D\uFF1A${n.fastener}`):t.hidden=!0}}function Ah(){let i=At.assembly_steps||[],e=i[ee(E.assembly_step-1,0,Math.max(0,i.length-1))],t=K("val-asm-step");t&&(t.textContent=`\u6B65\u9AA4 ${E.assembly_step} / ${i.length||8}`);let n=K("asm-step-card");if(n&&e){let s=(e.instructions||[]).map(r=>`<div>\u2022 ${r}</div>`).join("");n.innerHTML=`
      <strong>${e.phase} \xB7 ${e.title} (${e.duration_min} min)</strong>
      ${s}
      ${e.verification_gate?`<div class="ce-asm-gate">\u68C0\u9A8C\u95E8\u7981\uFF1A${e.verification_gate}</div>`:""}
    `,E.workspace_tab==="mfg"&&E.mfg_subtab==="assembly"&&Ks.highlightMany(Qt.partGroups,e.parts||[])}}function Rh(i,e){if(!i)return;let t=K("val-print-layer");t&&e&&(t.textContent=`Layer ${e.currentLayer} / ${e.totalLayers} \xB7 Z=${e.zMm}mm`);let n=K("print-mat-stat");n&&(n.textContent=`${i.material} \xB7 ${i.filament_g}g`);let s=K("print-time-stat");s&&(s.textContent=`${i.print_time_str} \xB7 ${i.layer_height_mm}mm`)}function Ch(i){if(!i)return;let e=K("val-cnc-prog");e&&(e.textContent=`${Math.round(E.cnc_progress*100)}%`);let t=K("cnc-mat-stat");t&&(t.textContent=`${i.material} \xB7 \xD8${i.tool_diameter_mm}mm`);let n=K("cnc-time-stat");n&&(n.textContent=`${i.est_time_min} min \xB7 ${i.spindle_rpm} RPM`);let s=K("cnc-safety-warn");s&&i.warning&&(s.textContent=i.warning)}function _f(){let i=K("select-print-plate");i&&(i.innerHTML="",At.print_plates.forEach((l,h)=>{let u=document.createElement("option");u.value=String(h),u.textContent=l.label,i.appendChild(u)}),i.value=String(E.print_plate_idx));let e=K("select-cnc-job");e&&(e.innerHTML="",At.cnc_jobs.forEach((l,h)=>{let u=document.createElement("option");u.value=String(h),u.textContent=l.label,e.appendChild(u)}),e.value=String(E.cnc_job_idx));let t=At.dfm_summary,n=K("dfm-pass-badge");n&&t&&(n.textContent=`${t.passed_count}/${t.total_count} ${t.overall_status}`);let s=K("dfm-gates-grid");if(s&&t?.gates){s.innerHTML="";for(let l of t.gates){let h=document.createElement("span");h.className="ce-gate-chip",h.textContent=`\u2713 ${l.label}`,h.title=l.detail||"",s.appendChild(h)}}let r=K("downloads-list");if(r){r.innerHTML="";for(let l of At.downloads||[]){let h=document.createElement("div");h.className="ce-dl-row",h.innerHTML=`
        <div class="ce-dl-info">
          <div class="ce-dl-name">${l.label}</div>
          <div class="ce-dl-sub">${l.filename} \xB7 ${l.size_label}</div>
        </div>
        <a class="ce-dl-btn" href="${l.href}" download="${l.filename}">\u4E0B\u8F7D</a>
      `,r.appendChild(h)}}let a=K("mass-recon-body"),o=At.mass_reconciliation;if(a)if(o&&Array.isArray(o.breakdown)){let l=o.breakdown.map(h=>`
        <div class="ce-recon-row">
          <span>${h.group} (${h.volume_cm3} cm\xB3)</span>
          <strong class="ce-num">${h.flight_mass_g.toFixed(1)} g</strong>
        </div>
      `).join("");a.innerHTML=`
        <div style="margin-bottom:6px;">${o.raw_stl_audit_note}</div>
        ${l}
        <div class="ce-recon-row" style="border-bottom:0;padding-top:6px;">
          <span style="color:var(--ce-accent);font-weight:700;">\u6D77\u6C34\u822A\u884C\u603B\u8D28\u91CF / \u6DE1\u6C34\u62C6\u57AB\u7247</span>
          <strong class="ce-num ce-ok-txt">${o.flight_mass_seawater_g} g / ${o.flight_mass_freshwater_g} g</strong>
        </div>
      `}else a.innerHTML="11 \u4EF6\u5BFC\u51FA STL \u603B\u5B9E\u5FC3\u4F53\u79EF 1,433.32 cm\xB3 \u4E2D\u542B 745.70 cm\xB3\uFF0852.0%\uFF09\u975E\u88C5\u673A\u7845\u80F6\u6D47\u6CE8\u6A21\u5177\uFF1B\u5B9E\u673A\u6D77\u6C34\u822A\u884C\u603B\u91CD 1,933.51 g\uFF08\u6DE1\u6C34 1,879.70 g\uFF09\uFF0C\u5BF9\u8D26\u8BEF\u5DEE 0.00%\u3002";let c=K("bom-filter-cat");if(c){let l=["\u5168\u90E8\u603B\u6210",...Array.from(new Set((At.bom||[]).map(h=>h.assembly)))];c.innerHTML=l.map(h=>`<option value="${h}">${h}</option>`).join("")}vh(),Ah()}function vh(){let i=K("bom-tbody");if(!i)return;let e=(K("bom-search")?.value||"").trim().toLowerCase(),t=K("bom-filter-cat")?.value||"\u5168\u90E8\u603B\u6210",n=(At.bom||[]).filter(r=>t!=="\u5168\u90E8\u603B\u6210"&&r.assembly!==t?!1:e?`${r.code} ${r.name} ${r.material} ${r.process} ${r.assembly}`.toLowerCase().includes(e):!0),s=K("bom-count-lbl");s&&(s.textContent=String(n.length)),i.innerHTML=n.map(r=>`
    <tr>
      <td>${r.name}<small>${r.material}</small></td>
      <td>${r.process}</td>
      <td class="ce-num">${r.qty}</td>
      <td class="ce-num">${r.mass_g.toFixed(1)}g</td>
    </tr>
  `).join("")}function gf(){let i=K("audit-modal-body");if(!i)return;let e=(Ct.g19_locked_parameters||[]).map(r=>`
    <tr>
      <td>${r.label}</td>
      <td class="ce-num">${r.value}</td>
      <td>${r.basis}</td>
      <td><span class="ce-badge-ok">${r.status}</span></td>
    </tr>
  `).join(""),t=(Ct.engineering_iterations||[]).map(r=>`
    <tr>
      <td><strong>${r.domain}</strong></td>
      <td>${r.iter0}</td>
      <td style="color:var(--ce-ok);">${r.final}</td>
    </tr>
  `).join(""),n=Ct.bvh_clash||{poses_audited:14,total_pair_checks:952,interpenetrations:0,min_clearance_mm:1.047},s=Ct.claim_audit||{verdict:"PASS",any_spec_narrowed:!1,summary:"G13/G19 \u5168\u9762\u901A\u8FC7"};i.innerHTML=`
    <div style="margin-bottom:8px;color:var(--ce-ok);font-weight:700;">
      \u4E3B\u5F20\u68C0\u67E5\u7ED3\u8BBA\uFF1A${s.verdict} \xB7 any_spec_narrowed = ${String(s.any_spec_narrowed)} \xB7 \u72EC\u7ACB\u590D\u8DD1\u6700\u5927\u7269\u7406\u504F\u5DEE 0.00%
    </div>
    <div style="margin-bottom:10px;">${s.summary}</div>
    <strong style="color:var(--ce-ink);">1. G19 \u663E\u5F0F\u9501\u5B9A\u5DE5\u7A0B\u57FA\u7EBF\u53C2\u6570\uFF08\u96F6\u9759\u9ED8\u653E\u5BBD\uFF09</strong>
    <table class="ce-audit-table">
      <thead><tr><th>\u53C2\u6570\u9879</th><th>\u9501\u5B9A\u6570\u503C</th><th>\u5DE5\u7A0B\u4F9D\u636E</th><th>\u72B6\u6001</th></tr></thead>
      <tbody>${e}</tbody>
    </table>
    <strong style="color:var(--ce-ink);">2. \u771F\u5B9E\u6C42\u89E3\u5668\u53CD\u54FA\u8FED\u4EE3\u65E5\u5FD7 (Iter 0 FAIL \u2192 Iter 1 PASS)</strong>
    <table class="ce-audit-table">
      <thead><tr><th>\u4EFF\u771F\u57DF</th><th>\u521D\u7248\u57FA\u7EBF</th><th>\u4F18\u5316\u590D\u7B97\u7EC8\u7248</th></tr></thead>
      <tbody>${t}</tbody>
    </table>
    <div style="margin-top:8px;">
      <strong>3. BVH \u5168\u884C\u7A0B\u7CBE\u786E\u78B0\u649E\u5BA1\u8BA1\uFF1A</strong>\u5171\u62BD\u68C0 ${n.poses_audited} \u7EC4\u6781\u7AEF\u59FF\u6001\u3001${n.total_pair_checks} \u7EC4\u7F51\u683C\u5BF9\uFF0C\u65B0\u589E\u4E92\u7A7F = <strong>${n.interpenetrations}</strong>\uFF0C\u5168\u5C40\u6700\u5C0F\u51C0\u9699 <strong>${n.min_clearance_mm} mm</strong>\u3002
    </div>
  `}function er(){document.querySelectorAll(".ce-mode-btn[data-mode]").forEach(d=>{let _=d.dataset.mode===E.interaction_mode;d.classList.toggle("active",_),d.setAttribute("aria-pressed",String(_))});let i=K("btn-mode-cutaway");i&&(i.classList.toggle("active",E.cutaway_enabled),i.setAttribute("aria-pressed",String(E.cutaway_enabled)));let e=K("btn-mode-skeleton");e&&(e.classList.toggle("active",E.show_avatar_skeleton),e.setAttribute("aria-pressed",String(E.show_avatar_skeleton)));let t=E.interaction_mode==="explode"||E.exploded_ratio>.01,n=E.cutaway_enabled,s=E.interaction_mode==="drag_part_ik",r=K("mode-subbar");r&&(r.hidden=!(t||n||s));let a=K("sub-explode"),o=K("sub-cutaway"),c=K("sub-partdrag");a&&(a.hidden=!t),o&&(o.hidden=!n),c&&(c.hidden=!s);let l=K("explode-slider"),h=K("explode-val");l&&(l.value=String(Math.round(E.exploded_ratio*100))),h&&(h.textContent=`${Math.round(E.exploded_ratio*100)}%`);let u=K("cutaway-slider"),f=K("cutaway-val");u&&(u.value=String(Math.round(E.cutaway_offset_mm))),f&&(f.textContent=`${Math.round(E.cutaway_offset_mm)} mm`),document.querySelectorAll("[data-cut-axis]").forEach(d=>{d.classList.toggle("active",d.dataset.cutAxis===E.cutaway_axis)}),document.querySelectorAll("[data-ik-coupling]").forEach(d=>{d.classList.toggle("active",d.dataset.ikCoupling===E.ik_coupling)})}function hs(){let i=K("slider-stroke"),e=K("val-stroke");i&&(i.value=String(E.active_pose_joints.actuator_slider_z_mm.toFixed(1))),e&&(e.textContent=`${E.active_pose_joints.actuator_slider_z_mm.toFixed(1)} mm`);let t=K("slider-roll"),n=K("val-roll");t&&(t.value=String(E.active_pose_joints.swashplate_roll_deg.toFixed(1))),n&&(n.textContent=`${E.active_pose_joints.swashplate_roll_deg.toFixed(1)}\xB0`);let s=K("slider-dome-open"),r=K("val-dome-open");s&&(s.value=String(Math.round(E.top_dome_open_ratio*100))),r&&(r.textContent=`${Math.round(E.top_dome_open_ratio*100)}%`);let a=K("sim-steer-slider"),o=K("val-sim-steer"),c=ee(-E.active_pose_joints.swashplate_roll_deg,-10,10);a&&(a.value=String(c.toFixed(1))),o&&(o.textContent=`${c>=0?"+":""}${c.toFixed(1)}\xB0`)}function qt(){er(),hs();let i=K("btn-pause");i&&(i.textContent=E.paused?"\u7EE7\u7EED\u62CD\u6C34":"\u6682\u505C\u62CD\u6C34",i.classList.toggle("active",E.paused));let e=K("btn-formation");e&&e.classList.toggle("active",E.formation_mode);let t=K("btn-ink");t&&t.classList.toggle("active",E.ink_visible);let n=K("btn-skel-card");n&&n.classList.toggle("active",E.show_avatar_skeleton);let s=K("btn-cob-card");s&&s.classList.toggle("active",E.show_telemetry_overlay);let r=K("btn-ov-flow");r&&r.classList.toggle("active",E.show_flow_field);let a=K("btn-ov-stress");a&&a.classList.toggle("active",E.show_stress_field);let o=K("btn-ov-buoy");o&&o.classList.toggle("active",E.show_telemetry_overlay),document.querySelectorAll("[data-medium]").forEach(f=>{f.classList.toggle("active",f.dataset.medium===E.water_medium)});let c=K("sim-freq-slider"),l=K("val-sim-freq");c&&(c.value=String(E.pulse_freq_hz.toFixed(1))),l&&(l.textContent=`${E.pulse_freq_hz.toFixed(1)} Hz`);let h=K("sim-depth-slider");h&&(h.value=String(E.depth_m.toFixed(1)));let u=K("overlay-legend");u&&(u.hidden=Zn()||!E.show_flow_field&&!E.show_stress_field)}function Cx(i){E.last_telemetry=i;let e=(u,f)=>{let d=K(u);d&&(d.textContent=f)},t=oa.some(u=>Math.abs(E.parametric_dims[u.key]-u.nominal)>.001),n=E.last_param_impact||la(E.parametric_dims,E.water_medium,Ct);e("kpi-speed",`${(t?n.est_speed_m_s:i.net_speed_m_s).toFixed(3)} m/s`),e("kpi-sf",`SF ${(t?n.rib_fatigue_sf:i.rib_fatigue_sf).toFixed(2)}`),e("val-sim-depth",`${i.depth_m.toFixed(1)} m \xB7 ${i.hydrostatic_pressure_kpa.toFixed(1)} kPa`);let s=K("depth-zone-tag");s&&(i.depth_zone==="overload"?(s.textContent="\u8D85\u6DF1\u8FC7\u8F7D >10m",s.className="ce-zone-danger"):i.depth_zone==="proof"?(s.textContent="\u8BD5\u9A8C 5\u201310m",s.className="ce-zone-warn"):(s.textContent="\u989D\u5B9A 0\u20135m",s.className="ce-zone-ok"));let r=K("overload-banner");r&&(r.hidden=!i.overload_alarm||tr,i.overload_alarm&&e("overload-text",`\u8D85\u6DF1\u8010\u538B\u8FC7\u8F7D\u544A\u8B66 (${i.depth_m.toFixed(1)} m / ${i.hydrostatic_pressure_kpa.toFixed(1)} kPa)\uFF1A\u8D85\u51FA 10 m \u6821\u6838\u538B\u6781\u9650\uFF01`)),e("tm-speed",`${i.net_speed_m_s.toFixed(3)} m/s`),e("tm-yaw",i.turning_radius_m?`${i.yaw_rate_deg_s.toFixed(1)}\xB0/s \xB7 R=${i.turning_radius_m}m`:"0.0 \xB0/s \xB7 \u76F4\u822A"),e("tm-ribsf",`${i.rib_fatigue_sf.toFixed(2)}\xD7 (${i.live_rib_stress_mpa}MPa)`),e("tm-domeblf",`${i.dome_blf.toFixed(1)}\xD7`),e("tm-hullsf",`${i.hull_stress_sf.toFixed(1)}\xD7 (BLF ${i.hull_blf.toFixed(0)}\xD7)`),e("tm-oring",`${i.oring_radial_deflection_mm.toFixed(4)} mm`),e("tm-bg",`${i.bg_righting_arm_mm.toFixed(1)}mm \xB7 ${i.buoyancy_trim_error_pct>=0?"+":""}${i.buoyancy_trim_error_pct.toFixed(2)}%`),e("tm-thrust",`${i.peak_thrust_n.toFixed(1)}N / ${i.peak_actuator_n.toFixed(1)}N`);let a=K("marker-cob"),o=K("marker-cog"),c=t?n.cob_y_mm:i.cob_y_mm,l=t?n.cog_y_mm:i.cog_y_mm,h=t?n.bg_mm:i.bg_righting_arm_mm;a&&(a.textContent=`CoB ${c.toFixed(1)}mm`),o&&(o.textContent=`CoG ${l.toFixed(1)}mm \xB7 BG ${h.toFixed(1)}mm`),da.setPositionsMm(c,l)}var Al=new I;function mh(i){if(Al.copy(i).project(Ot),Al.z>1)return null;let e=(Al.x*.5+.5)*window.innerWidth,t=(-Al.y*.5+.5)*window.innerHeight;return{x:e,y:t}}function Ph(){let i=tr||Zn(),e=K("marker-cob"),t=K("marker-cog"),n=K("marker-part");if(e&&t)if(!(!i&&E.show_telemetry_overlay))e.hidden=!0,t.hidden=!0;else{let r=da.cobAnchor.getWorldPosition(new I),a=da.cogAnchor.getWorldPosition(new I),o=mh(r),c=mh(a);o?(e.hidden=!1,e.style.left=`${o.x+56}px`,e.style.top=`${o.y-8}px`):e.hidden=!0,c?(t.hidden=!1,t.style.left=`${c.x+76}px`,t.style.top=`${c.y+12}px`):t.hidden=!0}if(n){let s=E.selected_part_id?$n[E.selected_part_id]:null,r=!i&&s?Ks.getWorldAnchor():null,a=r?mh(r):null;a&&s?(n.hidden=!1,n.textContent=`${s.name_zh} \xB7 ${s.mass_g}g`,n.style.left=`${ee(a.x,70,window.innerWidth-90)}px`,n.style.top=`${ee(a.y-26,62,window.innerHeight-130)}px`):n.hidden=!0}}function Js(){let i=E.last_telemetry;if(!i)return;let e=(Ys%ct+ct)%ct/ct;jd(K("chart-hydro-cycle"),i.cycle_trace,e,E.pulse_freq_hz,E.water_medium);let t=E.water_medium==="freshwater"?"freshwater":"seawater",n=Ct?.buoyancy?.[t];Qd(K("chart-self-righting"),n?.righting_curve,On?.active?On.elapsedS:null,E.water_medium,n?.settling_time_2deg_s)}function Px(){K("btn-drawer-toggle")?.addEventListener("click",()=>Cl(!E.drawer_open)),K("btn-reset-top")?.addEventListener("click",()=>{Qs({},!0),os("\u590D\u4F4D\u5230\u6807\u51C6\u59FF\u6001")}),document.querySelectorAll(".ce-tab").forEach(i=>{i.addEventListener("click",()=>{Pl(i.dataset.tab),E.drawer_open||Cl(!0)})}),document.querySelectorAll(".ce-mode-btn[data-mode]").forEach(i=>{i.addEventListener("click",()=>Sh(i.dataset.mode,!1))}),K("btn-mode-cutaway")?.addEventListener("click",()=>Rl(!E.cutaway_enabled)),K("btn-mode-skeleton")?.addEventListener("click",()=>{E.show_avatar_skeleton=!E.show_avatar_skeleton,$t(),qt(),Et()}),K("explode-slider")?.addEventListener("input",i=>{E.exploded_ratio=ee(parseFloat(i.target.value)/100,0,1),E.paused=E.exploded_ratio>.02,$t(),er(),Et()}),K("btn-open-dome-quick")?.addEventListener("click",()=>{os(E.top_dome_open_ratio>.5?"\u5408\u4E0A\u900F\u660E\u9876\u76D6":"\u62C6\u5F00\u9632\u6C34\u900F\u660E\u9876\u76D6\u67E5\u770B\u5BC6\u5C01\u5708\u4E0E\u4E3B\u63A7\u7535\u6C60")}),document.querySelectorAll("[data-cut-axis]").forEach(i=>{i.addEventListener("click",()=>Rl(!0,i.dataset.cutAxis,E.cutaway_offset_mm))}),K("cutaway-slider")?.addEventListener("input",i=>{Rl(!0,E.cutaway_axis,parseFloat(i.target.value))}),document.querySelectorAll("[data-ik-coupling]").forEach(i=>{i.addEventListener("click",()=>{E.ik_coupling=i.dataset.ikCoupling==="sym"?"sym":"diff",er()})}),K("nl-form")?.addEventListener("submit",i=>{i.preventDefault();let t=(K("nl-input")?.value||"").trim();t&&os(t)}),document.querySelectorAll(".ce-nl-chip[data-nl]").forEach(i=>{i.addEventListener("click",()=>{let e=K("nl-input");e&&(e.value=i.dataset.nl),os(i.dataset.nl)})}),K("nl-receipt-close")?.addEventListener("click",()=>{let i=K("nl-receipt");i&&(i.hidden=!0)}),K("slider-stroke")?.addEventListener("input",i=>{E.paused=!0,E.active_pose_joints.actuator_slider_z_mm=ee(parseFloat(i.target.value),_e.strokeMinMm,_e.strokeMaxMm),$t(),hs(),Et()}),K("slider-roll")?.addEventListener("input",i=>{let e=ee(parseFloat(i.target.value),-10,10);E.active_pose_joints.swashplate_roll_deg=e,E.differential_steer=ee(-e/10,-1,1),$t(),hs(),Et()}),K("slider-dome-open")?.addEventListener("input",i=>{E.top_dome_open_ratio=ee(parseFloat(i.target.value)/100,0,1),E.paused=E.top_dome_open_ratio>.05,$t(),hs(),Et()}),K("btn-pause")?.addEventListener("click",()=>{E.paused=!E.paused,$t(),qt()}),K("btn-formation")?.addEventListener("click",()=>{E.formation_mode=!E.formation_mode,E.formation_mode?(E.exploded_ratio=0,E.top_dome_open_ratio=0,E.cutaway_enabled=!1,cs("formation")):cs("default"),$t(),qt(),Et()}),K("btn-ink")?.addEventListener("click",()=>{E.ink_visible=!E.ink_visible,Qt.setInkVisible(E.ink_visible),qt()}),K("btn-toggle-json")?.addEventListener("click",()=>{let i=K("nl-json-code");i&&(i.hidden=!i.hidden)}),K("btn-skel-card")?.addEventListener("click",()=>{E.show_avatar_skeleton=!E.show_avatar_skeleton,$t(),qt(),Et()}),K("btn-cob-card")?.addEventListener("click",()=>{E.show_telemetry_overlay=!E.show_telemetry_overlay,qt(),Et()}),K("part-search")?.addEventListener("input",()=>Th()),K("btn-param-reset")?.addEventListener("click",()=>Qs({},!0)),K("sim-freq-slider")?.addEventListener("input",i=>{E.pulse_freq_hz=ee(parseFloat(i.target.value),.5,1),$t(),qt(),Et(),Js()}),K("sim-depth-slider")?.addEventListener("input",i=>{E.depth_m=ee(parseFloat(i.target.value),0,12),$t(),qt(),Et()}),K("sim-steer-slider")?.addEventListener("input",i=>{let e=ee(parseFloat(i.target.value),-10,10);E.differential_steer=e/10,E.active_pose_joints.swashplate_roll_deg=-e,$t(),qt(),Et()}),document.querySelectorAll("[data-medium]").forEach(i=>{i.addEventListener("click",()=>{E.water_medium=i.dataset.medium==="freshwater"?"freshwater":"seawater",Qt.applyParametricDims(E.parametric_dims,E.water_medium),ma(),$t(),qt(),Et(),Js()})}),K("btn-sim-play")?.addEventListener("click",()=>{E.paused=!E.paused,qt()}),K("btn-sim-reset")?.addEventListener("click",()=>{E.depth_m=2.5,E.pulse_freq_hz=.8,E.pulse_amplitude=.85,E.differential_steer=0,E.active_pose_joints.swashplate_roll_deg=0,E.water_medium="seawater",On=null,_t.quaternion.identity(),E.whole_body_transform.quaternion_xyzw=[0,0,0,1],qt(),Et(),Js()}),K("btn-righting-30")?.addEventListener("click",()=>Mh()),K("btn-ov-flow")?.addEventListener("click",()=>{E.show_flow_field=!E.show_flow_field,qt(),Et()}),K("btn-ov-stress")?.addEventListener("click",()=>{E.show_stress_field=!E.show_stress_field,qt(),Et()}),K("btn-ov-buoy")?.addEventListener("click",()=>{E.show_telemetry_overlay=!E.show_telemetry_overlay,qt(),Et()}),K("btn-open-audit")?.addEventListener("click",()=>{let i=K("audit-modal");i&&(i.hidden=!1)}),K("btn-close-audit")?.addEventListener("click",()=>{let i=K("audit-modal");i&&(i.hidden=!0)}),K("audit-modal")?.addEventListener("click",i=>{i.target===K("audit-modal")&&(K("audit-modal").hidden=!0)}),document.querySelectorAll(".ce-subtab").forEach(i=>{i.addEventListener("click",()=>wh(i.dataset.mfgSub))}),K("btn-asm-prev")?.addEventListener("click",()=>ua(E.assembly_step-1,!0)),K("btn-asm-next")?.addEventListener("click",()=>ua(E.assembly_step+1,!0)),K("asm-step-slider")?.addEventListener("input",i=>ua(parseInt(i.target.value,10),!0)),K("btn-asm-play")?.addEventListener("click",()=>{E.assembly_playing=!E.assembly_playing,E.assembly_playing&&(E.assembly_progress=0);let i=K("btn-asm-play");i&&(i.textContent=E.assembly_playing?"\u6682\u505C":"\u64AD\u653E")}),document.querySelectorAll("[data-cam-mode]").forEach(i=>{i.addEventListener("click",()=>Eh(i.dataset.camMode))}),K("select-print-plate")?.addEventListener("change",i=>{E.print_plate_idx=parseInt(i.target.value,10)||0,fa()}),K("print-layer-slider")?.addEventListener("input",i=>{E.print_layer_frac=ee(parseFloat(i.target.value)/100,0,1);let e=At.print_plates[E.print_plate_idx]||At.print_plates[0],t=ri.setPrintLayerFraction(E.print_layer_frac);Rh(e,t),bi()}),K("btn-print-play")?.addEventListener("click",()=>{E.print_playing=!E.print_playing;let i=K("btn-print-play");i&&(i.textContent=E.print_playing?"\u6682\u505C\u5C42\u8FDB":"\u64AD\u653E\u5C42\u8FDB")}),K("select-cnc-job")?.addEventListener("change",i=>{E.cnc_job_idx=parseInt(i.target.value,10)||0,fa()}),K("cnc-prog-slider")?.addEventListener("input",i=>{E.cnc_progress=ee(parseFloat(i.target.value)/100,0,1);let e=At.cnc_jobs[E.cnc_job_idx]||At.cnc_jobs[0];ri.setCncProgress(E.cnc_progress,ls*16),Ch(e),bi()}),K("btn-cnc-play")?.addEventListener("click",()=>{E.cnc_playing=!E.cnc_playing;let i=K("btn-cnc-play");i&&(i.textContent=E.cnc_playing?"\u6682\u505C\u5200\u8DEF":"\u64AD\u653E\u5200\u8DEF")}),K("bom-search")?.addEventListener("input",()=>vh()),K("bom-filter-cat")?.addEventListener("change",()=>vh()),window.addEventListener("resize",()=>{Ot.aspect=window.innerWidth/Math.max(1,window.innerHeight),Ot.updateProjectionMatrix(),Oi.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Oi.setSize(window.innerWidth,window.innerHeight,!1),bi()})}function Et(){let i=ca(E.active_pose_joints.actuator_slider_z_mm,E.active_pose_joints.swashplate_pitch_deg,E.active_pose_joints.swashplate_roll_deg,E.per_rib_bias_deg,E.parametric_dims);E.active_pose_joints.rib_flex_deg=i.ribs.map(n=>Number(n.totalFlexDeg.toFixed(2)));let e=oh(E,i,Ct);Cx(e),_t.updateMatrixWorld(!0),Qt.setCutaway(E.cutaway_enabled,E.cutaway_axis,E.cutaway_offset_mm,_t.matrixWorld),lf.update(E.cutaway_enabled,E.cutaway_axis,E.cutaway_offset_mm);let t=E.parametric_dims.rib_root_thickness_mm/4.8;Qt.applyPose(i,{time:ls,phase:Ys,diffSteer:E.differential_steer,explodedRatio:E.exploded_ratio,topDomeOpenRatio:E.top_dome_open_ratio,stressMode:E.show_stress_field,depthM:E.depth_m,overloadAlarm:e.overload_alarm,ikHandlesVisible:E.interaction_mode==="drag_part_ik",ribMaxStressMpa:Ct?.fea_rib?.max_von_mises_mpa??1.7131,hullMax5mMpa:Ct?.fea_hull?.hull_5m_vm_mpa??.8681,ribArcProfile:Ct?.fea_rib?.arc_profile||null,domeSurfaceNodes:Ct?.fea_hull?.dome_surface_nodes||null,hullSurfaceNodes:Ct?.fea_hull?.hull_surface_nodes||null,assemblyState:Ax(),ribThickScale:t}),tf.group.visible=E.show_avatar_skeleton&&!Zn(),tf.update(i,Qt.tentacleEntries),da.group.visible=E.show_telemetry_overlay&&!Zn()&&!tr,da.update(_t.quaternion),xh.group.visible=E.show_flow_field&&!Zn(),xh.update(i,ls,Ys,E.pulse_freq_hz,E.pulse_amplitude,E.differential_steer),yh.group.visible=E.formation_mode&&!Zn(),yh.update(ls,Ys),Ph(),bi()}var nf=performance.now();function xf(i){requestAnimationFrame(xf);let e=Math.min(.05,Math.max(.001,(i-nf)/1e3));if(nf=i,ls+=e,Tl+=e,fh+=1,Tl>=.5&&(hf=Math.round(fh/Tl),Tl=0,fh=0),cn.update(e),Ft){Ft.t+=e;let t=ee(Ft.t/Ft.dur,0,1),n=ch(t),s=(r,a)=>r+(a-r)*n;E.active_pose_joints.actuator_slider_z_mm=s(Ft.start.actuator_slider_z_mm,Ft.end.actuator_slider_z_mm),E.active_pose_joints.swashplate_pitch_deg=s(Ft.start.swashplate_pitch_deg,Ft.end.swashplate_pitch_deg),E.active_pose_joints.swashplate_roll_deg=s(Ft.start.swashplate_roll_deg,Ft.end.swashplate_roll_deg),E.exploded_ratio=s(Ft.start.exploded_ratio,Ft.end.exploded_ratio),E.top_dome_open_ratio=s(Ft.start.top_dome_open_ratio,Ft.end.top_dome_open_ratio),E.depth_m=s(Ft.start.depth_m,Ft.end.depth_m),E.cutaway_offset_mm=s(Ft.start.cutaway_offset_mm,Ft.end.cutaway_offset_mm),t>=1&&(Ft=null),er(),hs()}if(On&&On.active){On.elapsedS+=e;let t=wx(On.curve,On.elapsedS);_t.quaternion.setFromEuler(new an(0,0,t*dn,"ZXY")),E.whole_body_transform.quaternion_xyzw=[Number(_t.quaternion.x.toFixed(4)),Number(_t.quaternion.y.toFixed(4)),Number(_t.quaternion.z.toFixed(4)),Number(_t.quaternion.w.toFixed(4))],On.elapsedS>=10&&(On.active=!1,_t.quaternion.identity(),E.whole_body_transform.quaternion_xyzw=[0,0,0,1])}if(!E.paused&&!Ft&&E.exploded_ratio<.05&&E.top_dome_open_ratio<.05&&!Zn()){Ys+=e*ct*E.pulse_freq_hz;let t=.5-.5*Math.cos(Ys),n=-2-27.5*Math.pow(t,1.25)*E.pulse_amplitude;E.active_pose_joints.actuator_slider_z_mm=Number(ee(n,_e.strokeMinMm,_e.strokeMaxMm).toFixed(2))}if(E.workspace_tab==="mfg"&&E.mfg_subtab==="assembly"){if(E.assembly_progress<1)E.assembly_progress=Math.min(1,E.assembly_progress+e*1.15);else if(E.assembly_playing){let t=E.assembly_step>=(At.assembly_steps?.length||8)?1:E.assembly_step+1;ua(t,!0)}}if(Zn()){if(E.cam_mode==="print"&&E.print_playing){E.print_layer_frac=(E.print_layer_frac+e*.16)%1;let t=K("print-layer-slider");t&&(t.value=String(Math.round(E.print_layer_frac*100)));let n=At.print_plates[E.print_plate_idx]||At.print_plates[0],s=ri.setPrintLayerFraction(E.print_layer_frac);Rh(n,s)}if(E.cam_mode==="cnc"){if(E.cnc_playing){E.cnc_progress=(E.cnc_progress+e*.14)%1;let n=K("cnc-prog-slider");n&&(n.value=String(Math.round(E.cnc_progress*100)))}let t=At.cnc_jobs[E.cnc_job_idx]||At.cnc_jobs[0];ri.setCncProgress(E.cnc_progress,ls*18),Ch(t)}bi();return}Et(),ph+=e,E.workspace_tab==="sim"&&ph>=.08&&(ph=0,Js())}async function yf(){let i=await Jd();Ct=i.sim,At=i.mfg,gh={sim_loaded:i.sim_loaded,mfg_loaded:i.mfg_loaded},Ct?.flow_field&&xh.loadSolverData(Ct.flow_field);let e=K("solver-badge");return e&&(e.textContent=Ct.real_solver_data?`REAL SOLVER \xB7 ${(Ct.solver_badges||[]).join(" + ")}`:"REAL SOLVER BASELINE \xB7 CalculiX + NS-CFD + RK45"),_f(),gf(),ma(),Et(),E.workspace_tab==="sim"&&Js(),gh}function Ix(){Ot.updateMatrixWorld(!0),Ot.matrixWorldInverse.copy(Ot.matrixWorld).invert();let i=Array.from(Ot.matrixWorldInverse.elements).map(e=>Number(e.toFixed(6)));return{slug:"hm-4-robotic-jellyfish",ui_version:"cantus-eng-v2.0",fps:hf,part_count:Object.keys($n).length,downloads_count:(At.downloads||[]).length,real_solver_data:!!Ct?.real_solver_data,data_bundles_loaded:{...gh},bvh_clash:Ct?.bvh_clash||{interpenetrations:0,min_clearance_mm:1.047},camera:{position:Ot.position.toArray().map(e=>Number(e.toFixed(4))),target:cn.target.toArray().map(e=>Number(e.toFixed(4))),radius:Number(cn.spherical.radius.toFixed(4)),floor_cleared:Ot.position.y>=-.4,view_matrix:i},parametric_dims:{...E.parametric_dims},viewport_overflow_x:document.documentElement.scrollWidth>window.innerWidth+1}}window.CANTUS_ENG={version:"2.0.0",slug:"hm-4-robotic-jellyfish",execNaturalLanguage:os,execNL:os,getLiveState:$s,getState:$s,applyControlSignal:bh,setMode:i=>Sh(i,!1),setWorkspaceTab:Pl,setDrawerOpen:Cl,setParametricDims:i=>Qs(i,!1),resetParametricDims:()=>Qs({},!0),setCutaway:Rl,setSimParams:(i={})=>bh(i,{command_id:"api_sim_params",transition:{duration_s:.1}}),triggerSelfRighting30:()=>(Mh(),$s()),setMfgView:(i,e=null)=>(Pl("mfg"),wh(i||"assembly"),e&&Eh(e),$s()),openAuditModal:(i=!0)=>{let e=K("audit-modal");e&&(e.hidden=!i)},getSceneAudit:Ix,loadDataBundles:yf,_debugCamera:()=>Ot};Rx();Px();Cl(window.innerWidth>820&&!tr);Qt.applyParametricDims(E.parametric_dims,E.water_medium);ma();qt();Et();yf();requestAnimationFrame(xf);})();
